
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const evaluateWriting = async (prompt: string, content: string, type: 'TASK_1' | 'TASK_2') => {
  const model = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: `Bạn là một giám khảo chấm thi VSTEP (CEFR Việt Nam). 
    Hãy đánh giá bài viết sau đây (Writing ${type}).
    Đề bài: ${prompt}
    Bài làm: ${content}
    
    YÊU CẦU: Phản hồi bằng TIẾNG VIỆT hoàn toàn.
    Cung cấp điểm số (thang điểm 10) và nhận xét chi tiết về Ngữ pháp (Grammar), Từ vựng (Vocabulary), Cấu trúc (Structure), và các Gợi ý sửa lỗi (Suggestions).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          grammar: { type: Type.STRING },
          vocabulary: { type: Type.STRING },
          structure: { type: Type.STRING },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["score", "grammar", "vocabulary", "structure", "suggestions"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return null;
  }
};
