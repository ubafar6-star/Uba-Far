import { SportType } from '../types';

export const calculateBMI = (weight: number, height: number): string => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return bmi.toFixed(1);
};

export const getBMIStatus = (bmiValue: string): { status: string; color: string } => {
  const bmi = parseFloat(bmiValue);
  if (bmi < 18.5) return { status: "نحافة", color: "text-yellow-400" };
  if (bmi < 25) return { status: "وزن مثالي ✅", color: "text-emerald-400" };
  if (bmi < 30) return { status: "زيادة وزن", color: "text-orange-400" };
  return { status: "سمنة ⚠️", color: "text-red-400" };
};

export const calculateCalories = (weight: number, sport: SportType): number => {
  const baseCalories = weight * 24;
  let multiplier = 1.3; 

  switch (sport) {
    case SportType.BODYBUILDING:
      multiplier = 1.5;
      break;
    case SportType.FOOTBALL:
    case SportType.CROSSFIT:
      multiplier = 1.7;
      break;
    case SportType.RUNNING:
    case SportType.SWIMMING:
      multiplier = 1.6;
      break;
    default:
      multiplier = 1.3;
  }
  
  return Math.round(baseCalories * multiplier);
};

export const getSportTip = (sport: SportType): string => {
  switch (sport) {
    case SportType.FOOTBALL:
      return "ركز على تمارين التحمل المتقطع (HIIT) وتقوية الأربطة.";
    case SportType.BODYBUILDING:
      return "السر يكمن في (Time Under Tension) والتغذية البروتينية العالية.";
    case SportType.RUNNING:
      return "حافظ على إيقاع خطواتك وتنفسك، ولا تهمل تمارين الإطالة.";
    case SportType.CROSSFIT:
      return "ركز على التوافق العصبي العضلي والسرعة في الأداء.";
    case SportType.SWIMMING:
      return "التنفس الصحيح هو مفتاح الاستمرار لمسافات طويلة.";
    case SportType.YOGA:
      return "التركيز على الثبات والمرونة أهم من القوة العضلية البحتة.";
    default:
      return "الاستمرارية هي مفتاح النجاح في أي رياضة.";
  }
};