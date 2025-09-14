import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { useState } from "react";

export default function LoginPage() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState("en");

  const login = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, preferred_language: language }),
    });
    const data = await res.json();
    if (data.token) localStorage.setItem("token", data.token);
    window.location.href = "/";
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-sm space-y-3">
        <h2 className="text-xl font-bold">{t("login")}</h2>
        <input
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
          placeholder="Phone or Email"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <select
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="te">తెలుగు</option>
          <option value="hi">हिन्दी</option>
        </select>
        <Button onClick={login}>Continue</Button>
      </div>
    </AppLayout>
  );
}
