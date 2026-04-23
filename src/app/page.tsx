"use client";

import { useState, useCallback } from "react";
import type { ReviewResult, ReviewState } from "@/types/review";
import { parseReviewResult } from "@/lib/parse-review";
import { FileUpload } from "@/components/file-upload";
import { ReviewResults } from "@/components/review-results";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Home() {
  const [state, setState] = useState<ReviewState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [rawStream, setRawStream] = useState("");
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((f: File) => {
    setFile(f);
    setResult(null);
    setError(null);
    setState("idle");
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!file) return;

    setState("uploading");
    setRawStream("");
    setResult(null);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/review", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || `请求失败 (${response.status})`);
      }

      if (!response.body) {
        throw new Error("服务器未返回流式响应");
      }

      setState("streaming");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        accumulated += text;
        setRawStream(accumulated);
      }

      const parsed = parseReviewResult(accumulated);
      setResult(parsed);
      setState("done");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "发生未知错误";
      setError(message);
      setState("error");
      toast.error(message);
    }
  }, [file]);

  const handleReset = useCallback(() => {
    setFile(null);
    setResult(null);
    setRawStream("");
    setError(null);
    setState("idle");
  }, []);

  const isDisabled = state === "uploading" || state === "streaming";

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">合同审查助手</h1>
        <p className="mt-2 text-muted-foreground">
          上传合同文本文件，AI 将为您分析潜在风险、缺失条款及合规问题
        </p>
      </div>

      <div className="space-y-6">
        <FileUpload
          file={file}
          onFileSelect={handleFileSelect}
          onSubmit={handleSubmit}
          isDisabled={isDisabled}
        />

        {state === "uploading" && <LoadingSkeleton />}

        {state === "streaming" && (
          <Card>
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <div className="size-2 animate-pulse rounded-full bg-primary" />
                <span className="text-sm font-medium">AI 正在分析合同...</span>
              </div>
              <pre className="max-h-64 overflow-auto rounded-lg bg-muted p-4 text-xs leading-relaxed whitespace-pre-wrap">
                {rawStream}
              </pre>
            </CardContent>
          </Card>
        )}

        {state === "done" && result && (
          <>
            <ReviewResults result={result} />
            <div className="flex justify-center">
              <Button variant="outline" onClick={handleReset}>
                审查另一份合同
              </Button>
            </div>
          </>
        )}

        {state === "error" && (
          <Card className="border-destructive/50">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <svg
                className="size-10 text-destructive"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                />
              </svg>
              <p className="text-sm font-medium text-destructive">{error}</p>
              <Button variant="outline" onClick={handleSubmit}>
                重试
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
