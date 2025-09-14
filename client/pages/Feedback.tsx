import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { useLocationManager } from "@/hooks/useLocationManager";
import { useState } from "react";

export default function FeedbackPage() {
  const { request } = useLocationManager();
  const [rating, setRating] = useState<number>(5);
  const [comments, setComments] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const submit = async () => {
    await fetch("/api/feedback/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comments }),
    });
    setSubmitted(true);
  };

  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto max-w-xl space-y-4">
        <div className="rounded-xl border bg-card/50 p-4">
          <label className="mb-2 block text-sm font-medium">Rating</label>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setRating(i + 1)}
                className={
                  i + 1 <= rating ? "text-amber-500" : "text-muted-foreground"
                }
                aria-label={`Rate ${i + 1}`}
              >
                ★
              </button>
            ))}
          </div>
          <label className="mt-4 block text-sm font-medium">Comments</label>
          <textarea
            className="mt-1 w-full rounded-md border bg-background p-2 text-sm"
            rows={4}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
          />
          <div className="mt-3">
            <Button onClick={submit}>Submit</Button>
          </div>
        </div>
        {submitted && (
          <div className="rounded-md border bg-green-50 p-3 text-green-800 text-sm">
            Thank you for your feedback!
          </div>
        )}
      </div>
    </AppLayout>
  );
}
