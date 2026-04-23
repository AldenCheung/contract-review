import { NextResponse } from "next/server";
import { glm, MODEL } from "@/lib/glm";
import { getSystemPrompt, getUserPrompt } from "@/lib/prompts";
import {
  MAX_FILE_SIZE,
  ALLOWED_MIME_TYPES,
  MAX_CONTENT_LENGTH,
} from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "请上传合同文件" },
        { status: 400 }
      );
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type) && file.type !== "") {
      return NextResponse.json(
        { error: "仅支持 .txt 纯文本文件" },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "文件大小不能超过 500KB" },
        { status: 400 }
      );
    }

    let content = await file.text();

    if (!content.trim()) {
      return NextResponse.json(
        { error: "文件内容为空" },
        { status: 400 }
      );
    }

    if (content.length > MAX_CONTENT_LENGTH) {
      content =
        content.slice(0, MAX_CONTENT_LENGTH) +
        "\n\n[...内容过长，已截断...]";
    }

    const stream = await glm.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: getSystemPrompt() },
        { role: "user", content: getUserPrompt(content) },
      ],
      stream: true,
      temperature: 0.1,
      response_format: { type: "json_object" },
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (err: unknown) {
    console.error("Review API error:", err);

    if (
      err instanceof Error &&
      "status" in err &&
      (err as { status: number }).status === 429
    ) {
      return NextResponse.json(
        { error: "服务暂时不可用，请稍后重试" },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: "服务器内部错误，请稍后重试" },
      { status: 500 }
    );
  }
}
