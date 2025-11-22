import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, TrainingPlan } from "../types";

const getClient = () => {
    const apiKey = process.env.API_KEY;
    // Ideally, we throw if no key, but for demo resilience we might return null and handle gracefully in UI
    if (!apiKey) return null;
    return new GoogleGenAI({ apiKey });
};

export const generateTrainingPlan = async (user: UserProfile): Promise<TrainingPlan> => {
  const ai = getClient();

  // Calculate BMI context for the AI
  const heightInMeters = user.height / 100;
  const bmi = (user.weight / (heightInMeters * heightInMeters)).toFixed(1);

  // Fallback for demo if no API key is present in environment
  if (!ai) {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay
    return {
      overview: `أهلاً كابتن ${user.name}. بناءً على وزنك (${user.weight} كجم) وطولك (${user.height} سم)، قمنا بإعداد خطة تجريبية لرياضة ${user.sport}.`,
      dailyRoutine: [
        "إحماء لمدة 10 دقائق (جري خفيف).",
        "تمرين أساسي: 3 مجموعات من تمارين الضغط.",
        "تمرين تخصصي: تدريبات المهارة الأساسية.",
        "تهدئة وإطالات لمدة 5 دقائق."
      ],
      nutritionTips: [
        "شرب 3 لتر ماء يومياً.",
        "تناول البروتين بعد التمرين مباشرة.",
        "الابتعاد عن السكريات المصنعة."
      ]
    };
  }

  const prompt = `
    قم بإنشاء خطة تدريبية رياضية مخصصة واحترافية.
    
    بيانات اللاعب:
    - الاسم: ${user.name}
    - الرياضة: ${user.sport}
    - المستوى: ${user.experienceLevel}
    - الوزن: ${user.weight} كجم
    - الطول: ${user.height} سم
    - مؤشر كتلة الجسم (BMI): ${bmi}
    
    المطلوب:
    1. نظرة عامة تحفيزية قصيرة تأخذ بعين الاعتبار حالة الجسم (الوزن والطول).
    2. روتين يومي مقترح (قائمة بـ 4-5 نقاط).
    3. 3 نصائح غذائية مهمة تتناسب مع الرياضة والوزن الحالي.
    
    أجب باللغة العربية الفصحى وبنبرة مدرب محترف.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            dailyRoutine: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            nutritionTips: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["overview", "dailyRoutine", "nutritionTips"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as TrainingPlan;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};