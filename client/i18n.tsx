import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "en" | "te" | "hi";

type Dict = Record<string, { en: string; te: string; hi: string }>;

const dict: Dict = {
  appName: {
    en: "AgroAI Assistant",
    te: "అగ్రోఏఐ అసిస్టెంట్",
    hi: "एग्रोएआई सहायक",
  },
  dashboard: { en: "Dashboard", te: "డాష్‌బోర్డ్", hi: "डैशबोर्ड" },
  aiAssistant: { en: "AI Assistant", te: "ఏఐ సహాయకుడు", hi: "एआई सहायक" },
  soilHealth: { en: "Soil Health", te: "మట్టి ఆరోగ్యం", hi: "मृदा स्वास्थ्य" },
  weatherAlerts: {
    en: "Weather Alerts",
    te: "వాతావరణ హెచ్చరికలు",
    hi: "मौसम चेतावनी",
  },
  pestDetection: { en: "Pest/Disease", te: "కీటకాలు/వ్యాధి", hi: "कीट/रोग" },
  marketPrices: { en: "Market Prices", te: "బజారు ధరలు", hi: "बाज़ार मूल्य" },
  feedback: { en: "Feedback", te: "అభిప్రాయం", hi: "प्रतिपुष्टि" },
  settings: { en: "Settings", te: "అమరికలు", hi: "सेटिंग्स" },
  login: { en: "Login", te: "లాగిన్", hi: "लॉगिन" },
  logout: { en: "Logout", te: "లాగ్ అవుట్", hi: "लॉग आउट" },
  language: { en: "Language", te: "భాష", hi: "भाषा" },
  location: { en: "Location", te: "ప్రాంతం", hi: "स्थान" },
  detectLocation: {
    en: "Detect Location",
    te: "ప్రాంతం గుర్తించండి",
    hi: "स्थान पहचानें",
  },
  advisory: { en: "Advisory", te: "సలహా", hi: "सलाह" },
  weather: { en: "Weather", te: "వాతావరణం", hi: "मौसम" },
  prices: { en: "Prices", te: "ధరలు", hi: "मूल्य" },
  alerts: { en: "Alerts", te: "హెచ్చరికలు", hi: "चेतावनी" },
  micTapSpeak: {
    en: "Tap mic to speak",
    te: "మాట్లాడటానికి మైక్ ను తాకండి",
    hi: "बोलने के लिए माइक टैप करें",
  },
  send: { en: "Send", te: "పంపండి", hi: "भेजें" },
  upload: { en: "Upload", te: "అప్‌లోడ్", hi: "अपलोड" },
  submit: { en: "Submit", te: "సమర్పించు", hi: "जमा करें" },
};

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: keyof typeof dict) => string;
}>({
  lang: "en",
  setLang: () => {},
  t: (k) => dict[k].en,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<Lang>(
    () => (localStorage.getItem("lang") as Lang) || "en",
  );
  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const t = useMemo(() => {
    return (k: keyof typeof dict) => dict[k][lang];
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useI18n = () => useContext(LangContext);
