import OpenAI from "openai";

export const glm = new OpenAI({
  apiKey: process.env.GLM_API_KEY,
  baseURL: process.env.GLM_BASE_URL || "https://open.bigmodel.cn/api/paas/v4/",
});

export const MODEL = process.env.GLM_MODEL || "glm-4-plus";
