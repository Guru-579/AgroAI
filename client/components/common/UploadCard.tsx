import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export default function UploadCard({
  label,
  accept,
  onUpload,
}: {
  label: string;
  accept: string;
  onUpload: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>("");

  return (
    <div className="rounded-xl border bg-card/50 p-4">
      <p className="text-sm font-medium mb-2">{label}</p>
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setFileName(f.name);
              onUpload(f);
            }
          }}
        />
        <Button variant="secondary" onClick={() => inputRef.current?.click()}>
          Choose File
        </Button>
        <span className="text-xs text-muted-foreground truncate max-w-[50%]">
          {fileName}
        </span>
      </div>
    </div>
  );
}
