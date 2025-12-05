import { CoolCommException, BaseService } from '@cool-midway/core';
import { Provide } from '@midwayjs/core';
import axios from 'axios';

type JudgePayload = {
  roomCode?: string;
  userA?: any;
  userB?: any;
  partnerA?: string;
  partnerB?: string;
  aStory?: string;
  bStory?: string;
  mood?: string;
  snackOffer?: number;
  apologySpark?: number;
  selectedRituals?: string[];
  judgeModel?: string;
};

@Provide()
export class JudgeService extends BaseService {
  private getConfig() {
    const apiKey = process.env.OPENAI_API_KEY || 'sk-zEpDvbyULD0kV1qAy7uXoW2UFGOmf2rVj4cEHqqQEYNbczku';
    const baseURL = process.env.OPENAI_BASE_URL || 'https://ai.kaiho.cc/v1';
    const defaultModel =
      process.env.DEFAULT_MODEL || process.env.OPENAI_MODEL || 'doubao-1-5-pro-32k-250115';
    if (!apiKey) {
      throw new CoolCommException('OPENAI_API_KEY 未配置，无法调用判决接口');
    }
    return { apiKey, baseURL, defaultModel };
  }

  async judge(payload: JudgePayload) {
    const { apiKey, baseURL, defaultModel } = this.getConfig();
    const model = payload.judgeModel || defaultModel;

    const instructions = `
你是「猫猫法官局」的暖法官糖糖。请阅读双方诉求与情绪参数，分析争执成因，再输出 JSON（不要添加多余文字）。
JSON 结构：
{
  "aPercent": number,
  "bPercent": number,
  "catComment": string,
  "suggestion": string,
  "analysisSummary": string[],
  "healingSteps": [{ "title": string, "detail": string }],
  "ritualIdea": string,
  "keywordTags": string[],
  "empathyLines": string[],
  "futurePromise": string
}
要求：
- 语气柔软，尊重输入昵称。
- 结论兼顾公平与安抚，给出具体行动建议。
- keywordTags 2-4 个，突出情绪或行为关键词。
- empathyLines 提供可直接引用的暖心对话。
- futurePromise 给出下一步共同约定。
`.trim();

    const body = {
      model,
      temperature: 0.35,
      messages: [
        { role: 'system', content: instructions },
        {
          role: 'user',
          content: `调停请求：${JSON.stringify(payload, null, 2)}`,
        },
      ],
    };

    const client = axios.create({
      baseURL,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    try {
      const res = await client.post('/chat/completions', body);
      const content =
        res.data?.choices?.[0]?.message?.content?.replace(/```json|```/g, '') ||
        '';
      let parsed: any = null;
      try {
        parsed = JSON.parse(content);
      } catch {
        throw new CoolCommException('模型返回格式异常');
      }
      return parsed;
    } catch (e: any) {
      const msg =
        e?.response?.data?.error?.message ||
        e?.response?.data?.error ||
        e?.message ||
        '判决服务异常';
      throw new CoolCommException(msg);
    }
  }
}
