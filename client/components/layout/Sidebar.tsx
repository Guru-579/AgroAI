import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";
import {
  Bot,
  CloudSun,
  Coins,
  FileText,
  Home,
  Image,
  Languages,
  LineChart,
  MessageSquare,
  Settings,
  X,
} from "lucide-react";

const navItems = [
  { to: "/", icon: Home, key: "dashboard" },
  { to: "/assistant", icon: Bot, key: "aiAssistant" },
  { to: "/soil", icon: FileText, key: "soilHealth" },
  { to: "/weather", icon: CloudSun, key: "weatherAlerts" },
  { to: "/pest", icon: Image, key: "pestDetection" },
  { to: "/market", icon: Coins, key: "marketPrices" },
  { to: "/feedback", icon: MessageSquare, key: "feedback" },
  { to: "/settings", icon: Settings, key: "settings" },
];

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  const { t } = useI18n();
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block h-full w-64 shrink-0 border-r bg-sidebar p-4">
        <div className="mb-6 flex items-center gap-2 px-2">
          <LineChart className="h-6 w-6 text-primary" />
          <span className="text-lg font-extrabold tracking-tight">
            {t("appName")}
          </span>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-md px-3 py-3 text-base font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )
              }
            >
              <item.icon className="h-5 w-5" />
              <span>{t(item.key as any)}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 rounded-md bg-gradient-to-br from-primary/10 to-secondary/10 p-4 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">{t("language")}</p>
          <div className="mt-2 flex items-center gap-2 text-foreground">
            <Languages className="h-4 w-4" />
            <p>English • తెలుగు • हिन्दी</p>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`fixed inset-0 bg-black/40 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={onClose}
        />
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 transform overflow-y-auto border-r bg-sidebar p-4 transition-transform ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LineChart className="h-6 w-6 text-primary" />
              <span className="text-lg font-extrabold tracking-tight">
                {t("appName")}
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-md p-2 hover:bg-accent/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-md px-3 py-3 text-base font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )
                }
              >
                <item.icon className="h-5 w-5" />
                <span>{t(item.key as any)}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 rounded-md bg-gradient-to-br from-primary/10 to-secondary/10 p-3 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">{t("language")}</p>
            <div className="mt-2 flex items-center gap-2 text-foreground">
              <Languages className="h-4 w-4" />
              <p>English • తెలుగు • हिन्दी</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
