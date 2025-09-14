import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { Mic, Send, Volume2 } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";

type Message = { id: string; role: "user" | "assistant"; text: string };

export default function AssistantChat() {
  const { t, lang } = useI18n();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SR: any =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (SR) {
      const rec: SpeechRecognition = new SR();
      rec.lang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
      rec.interimResults = false;
      rec.onresult = (e: any) => {
        const transcript = e.results?.[0]?.[0]?.transcript || "";
        if (transcript) {
          setInput(transcript);
          send(transcript);
        }
      };
      rec.onend = () => setListening(false);
      rec.onerror = () => setListening(false);
      recRef.current = rec;
    }
  }, [lang]);

  const speak = useMemo(
    () => (text: string) => {
      if (!("speechSynthesis" in window)) return;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
      speechSynthesis.speak(utter);
    },
    [lang],
  );

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: content,
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    const res = await fetch("/api/assistant/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: content, lang }),
    });
    const data = await res.json();
    const reply: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      text: data.answer || data.message || "",
    };
    setMessages((m) => [...m, reply]);
    speak(reply.text);
  };

  const toggleMic = () => {
    if (!recRef.current) return alert("Speech recognition not supported");
    if (listening) {
      recRef.current.stop();
      setListening(false);
    } else {
      setListening(true);
      recRef.current.start();
    }
  };

  return (
    <div className="flex h-full flex-col rounded-xl border bg-card/50">
      <div className="flex-1 space-y-3 overflow-auto p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={m.role === "user" ? "text-right" : "text-left"}
          >
            <div
              className={
                "inline-block max-w-[80%] rounded-lg px-3 py-2 text-sm " +
                (m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground")
              }
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t p-3">
        <Button
          variant={listening ? "destructive" : "secondary"}
          onClick={toggleMic}
          className="shrink-0"
          aria-label={t("micTapSpeak")}
        >
          {" "}
          <Mic className="h-4 w-4" />{" "}
        </Button>
        <input
          className="flex-1 rounded-md border bg-background px-3 py-2 text-sm outline-none"
          placeholder={t("micTapSpeak")}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <Button
          onClick={() => speak(input)}
          variant="ghost"
          className="shrink-0"
          aria-label="Speak"
        >
          <Volume2 className="h-4 w-4" />
        </Button>
        <Button onClick={() => send()} className="shrink-0">
          <Send className="h-4 w-4" /> {t("send")}
        </Button>
      </div>
    </div>
  );
}
