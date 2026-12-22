import { ShuffleIcon } from "lucide-react";
import { GiftArt } from "~/components/gift-art";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { type GiftColor, type GiftSize, giftColorIds, giftColors, giftSizeIds, giftSizes } from "~/lib/gifts";

type PickerProps<T extends string, Mixed extends boolean> = {
  value: Mixed extends true ? T | "mixed" : T;
  onChange: (value: Mixed extends true ? T | "mixed" : T) => void;
  /** Adds a "Blandet" option */
  mixed: Mixed;
};

export function ColorPicker<Mixed extends boolean>({ value, onChange, mixed }: PickerProps<GiftColor, Mixed>) {
  return (
    <ToggleGroup
      aria-label="Farve"
      className="flex-wrap"
      spacing={0.5}
      value={[value]}
      onValueChange={([next]) => next && onChange(next as typeof value)}
    >
      {mixed && (
        <ToggleGroupItem value="mixed" aria-label="Blandede farver" title="Blandede farver" className={swatchClass}>
          <ShuffleIcon />
        </ToggleGroupItem>
      )}
      {giftColorIds.map(color => (
        <ToggleGroupItem
          key={color}
          value={color}
          aria-label={giftColors[color].label}
          title={giftColors[color].label}
          className={swatchClass}
        >
          <GiftArt color={color} className="size-6" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

const swatchClass = "size-9 min-w-0 p-0 aria-pressed:bg-secondary aria-pressed:ring-2 aria-pressed:ring-primary";

export function SizePicker<Mixed extends boolean>({ value, onChange, mixed }: PickerProps<GiftSize, Mixed>) {
  return (
    <ToggleGroup
      aria-label="Størrelse"
      variant="outline"
      spacing={0}
      value={[value]}
      onValueChange={([next]) => next && onChange(next as typeof value)}
    >
      {mixed && (
        <ToggleGroupItem value="mixed" className={sizeClass}>
          Blandet
        </ToggleGroupItem>
      )}
      {giftSizeIds.map(size => (
        <ToggleGroupItem key={size} value={size} className={sizeClass}>
          {giftSizes[size].label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

const sizeClass = "px-3! aria-pressed:bg-primary aria-pressed:text-primary-foreground";
