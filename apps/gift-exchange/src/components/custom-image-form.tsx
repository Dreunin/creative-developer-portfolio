import { UploadIcon } from "lucide-react";
import { type FormEvent, useId, useRef, useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { imageFromFile, imageFromLink } from "~/lib/custom-image";

/** Lets a player use an image from a link or from their own device. */
export function CustomImageForm({ onChange }: { onChange: (image: string) => void }) {
  const linkId = useId();
  const errorId = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState("");
  const [error, setError] = useState<string>();

  async function apply(image: Promise<string>, message: string) {
    setError(undefined);
    try {
      onChange(await image);
      setLink("");
    } catch {
      setError(message);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (link.trim()) {
      apply(imageFromLink(link), "Billedet kunne ikke hentes. Brug et link direkte til billedet, ikke til siden.");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-1.5">
      <Label htmlFor={linkId}>Eget billede</Label>
      <div className="flex gap-1.5">
        <Input
          id={linkId}
          inputMode="url"
          autoComplete="off"
          placeholder="Link til et billede"
          value={link}
          aria-invalid={error !== undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={event => setLink(event.target.value)}
        />
        <Button type="submit" variant="secondary">
          Brug
        </Button>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Vælg en billedfil"
          title="Vælg en billedfil"
          onClick={() => fileInput.current?.click()}
        >
          <UploadIcon />
        </Button>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          hidden
          onChange={event => {
            const file = event.target.files?.[0];
            if (file) apply(imageFromFile(file), "Filen kunne ikke åbnes som et billede.");
            event.target.value = "";
          }}
        />
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
