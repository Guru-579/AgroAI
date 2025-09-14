import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { Home, Bot, FileText, Coins, MessageSquare } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function AppLayout({
  children,
  onDetectLocation,
}: {
  children: React.ReactNode;
  onDetectLocation?: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onDetectLocation={onDetectLocation}
          onMenuToggle={() => setMobileOpen((s) => !s)}
        />
        <main className="min-h-0 flex-1 overflow-auto p-3 md:p-6 lg:p-8">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around border-t bg-sidebar px-4 md:hidden">
          <NavLink
            to="/"
            className="flex flex-col items-center text-xs text-muted-foreground"
          >
            <Home className="h-5 w-5" />
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/assistant"
            className="flex flex-col items-center text-xs text-muted-foreground"
          >
            <Bot className="h-5 w-5" />
            <span>Assistant</span>
          </NavLink>
          <button
            onClick={() => setMobileOpen(true)}
            className="flex flex-col items-center text-xs text-muted-foreground"
          >
            <FileText className="h-5 w-5" />
            <span>Menu</span>
          </button>
          <NavLink
            to="/market"
            className="flex flex-col items-center text-xs text-muted-foreground"
          >
            <Coins className="h-5 w-5" />
            <span>Market</span>
          </NavLink>
          <NavLink
            to="/feedback"
            className="flex flex-col items-center text-xs text-muted-foreground"
          >
            <MessageSquare className="h-5 w-5" />
            <span>Feedback</span>
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
