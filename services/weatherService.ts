
export interface WeatherData {
  temperature: number;
  windspeed: number;
  weathercode: number;
  time: string;
}

export interface WeatherAdvice {
  status: 'success' | 'warning' | 'danger';
  msg: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
}

export const checkWeather = async (lat: number, lon: number): Promise<WeatherData | null> => {
  try {
    // Fetch current weather data from Open-Meteo API
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await response.json();
    return data.current_weather;
  } catch (error) {
    console.error("Weather API Error:", error);
    return null;
  }
};

export const analyzeWeatherForSport = (temperature: number): WeatherAdvice => {
  if (temperature > 30) {
    return { 
      status: "danger", 
      msg: "🔥 الجو حار جداً للجري، تمرن في الصالة!", 
      bgClass: "bg-red-500/10",
      textClass: "text-red-200",
      borderClass: "border-red-500/50"
    };
  }
  if (temperature < 10) {
    return { 
      status: "warning", 
      msg: "❄️ الجو بارد، ارتدِ ملابس ثقيلة.", 
      bgClass: "bg-amber-500/10",
      textClass: "text-amber-200",
      borderClass: "border-amber-500/50"
    };
  }
  return { 
    status: "success", 
    msg: "✅ الجو مثالي لممارسة الرياضة الخارجية.", 
    bgClass: "bg-emerald-500/10",
    textClass: "text-emerald-200",
    borderClass: "border-emerald-500/50"
  };
};
