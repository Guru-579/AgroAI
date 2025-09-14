import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { Globe, LogOut, MapPin } from "lucide-react";

export default function Topbar({
  onDetectLocation,
  onMenuToggle,
}: {
  onDetectLocation?: () => void;
  onMenuToggle?: () => void;
}) {
  const { lang, setLang, t } = useI18n();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-3 md:px-4 backdrop-blur">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <button
          className="md:hidden rounded-md p-2"
          onClick={onMenuToggle}
          aria-label="Open menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <MapPin className="h-4 w-4" />
        <button
          onClick={onDetectLocation}
          className="text-sm underline hover:text-foreground"
        >
          {t("detectLocation")}
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-md border px-2 py-1 text-xs">
          <Globe className="h-3.5 w-3.5" />
          <select
            className="bg-transparent outline-none text-sm"
            value={lang}
            onChange={(e) => setLang(e.target.value as any)}
            aria-label={t("language")}
          >
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>
        <Button variant="secondary" size="sm">
          <LogOut className="h-4 w-4" /> {t("logout")}
        </Button>
      </div>
    </header>
  );
}
