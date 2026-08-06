import { Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

type FileDropzoneProps = {
  label: string;
  required?: boolean;
  accept?: string;
  hint?: string;
  value: File | null;
  onChange: (file: File | null) => void;
};

export function FileDropzone({
  label,
  required,
  accept,
  hint,
  value,
  onChange,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback(
    (file: File | null) => {
      onChange(file);
    },
    [onChange],
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <p className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
        {label} {required && <span className="text-gold">*</span>}
      </p>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`mt-3 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 transition-colors ${
          dragging ? "border-gold/50 bg-gold/5" : "border-border bg-black/30 hover:border-gold/30"
        }`}
      >
        <Upload className="h-8 w-8 text-muted-foreground" />
        {value ? (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-foreground">{value.name}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleFile(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="rounded-full p-1 hover:bg-accent"
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-sm text-muted-foreground">
              Drag and drop or <span className="text-gold">browse</span>
            </p>
            {hint && <p className="mt-1 text-xs text-muted-foreground/70">{hint}</p>}
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />
      </div>
    </div>
  );
}
