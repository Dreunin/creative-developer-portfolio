import { type FormEvent, useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { cn } from "~/lib/utils";

type NameFormProps = {
  onAdd: (names: string[]) => void;
  className?: string;
};

/** Adds one name, or several at once when they are separated by commas or line breaks. */
export function NameForm({ onAdd, className }: NameFormProps) {
  const [value, setValue] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const names = value
      .split(/[,;\n]/)
      .map(name => name.trim().slice(0, 40))
      .filter(Boolean);
    if (names.length > 0) onAdd(names);
    setValue("");
  }

  return (
    <form onSubmit={submit} className={cn("flex gap-2", className)}>
      <Input
        autoFocus
        autoComplete="off"
        aria-label="Navn"
        placeholder="Fx Victor, John John, Karma"
        className="h-9 bg-background text-base"
        value={value}
        onChange={event => setValue(event.target.value)}
        onPaste={event => {
          // A single-line field drops line breaks, so keep a pasted list of names apart.
          const text = event.clipboardData.getData("text").trim();
          if (!/[\n\t]/.test(text)) return;
          event.preventDefault();
          setValue(current => [current.trim(), ...text.split(/\s*[\n\t]\s*/)].filter(Boolean).join(", "));
        }}
      />
      <Button type="submit" size="lg" className="px-4">
        Tilføj
      </Button>
    </form>
  );
}
