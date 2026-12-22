import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Trash2Icon } from "lucide-react";
import { GiftArt } from "~/components/gift-art";
import { Button } from "~/components/ui/button";
import { ColorPicker, SizePicker } from "~/components/wrapping-picker";
import { giftSizes, type Wrapping, type WrappingChoice } from "~/lib/gifts";
import { cn } from "~/lib/utils";

export const wrappingBarId = "wrapping-bar";

type WrappingBarProps = {
  choice: WrappingChoice;
  onChoiceChange: (choice: WrappingChoice) => void;
  /** The gift that is added next */
  next: Wrapping;
  onAddToMiddle: () => void;
  onAddToEveryone: () => void;
  /** True while a gift from the table is dragged: the bar then becomes the place to remove it */
  removing: boolean;
};

export function WrappingBar(props: WrappingBarProps) {
  const { choice, onChoiceChange, next, onAddToMiddle, onAddToEveryone, removing } = props;
  const { setNodeRef, listeners, isDragging } = useDraggable({ id: "new-gift", data: { wrapping: next } });
  const bin = useDroppable({ id: wrappingBarId, data: { bin: true } });

  return (
    <section ref={bin.setNodeRef} aria-label="Ny gave" className="sticky bottom-0 z-10 bg-background">
      <div
        className={cn(
          "mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 px-3 py-2 max-sm:gap-x-3",
          removing && "invisible"
        )}
      >
        <div
          ref={setNodeRef}
          data-testid="new-gift"
          title="Træk gaven ind på bordet"
          className={cn(
            "flex size-20 shrink-0 cursor-grab touch-none items-center justify-center select-none max-sm:order-1 max-sm:size-12",
            isDragging && "opacity-25"
          )}
          {...listeners}
        >
          <GiftArt color={next.color} style={{ width: giftSizes[next.size].px }} className="max-w-full" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <ColorPicker mixed value={choice.color} onChange={color => onChoiceChange({ ...choice, color })} />
          <SizePicker mixed value={choice.size} onChange={size => onChoiceChange({ ...choice, size })} />
        </div>
        <div className="flex gap-2 max-sm:order-1">
          <Button size="lg" onClick={onAddToMiddle}>
            Læg i midten
          </Button>
          <Button size="lg" variant="outline" onClick={onAddToEveryone}>
            GIV ALLE EN PAKKE! (JUHU!)
          </Button>
        </div>
      </div>
      {removing && (
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center gap-2 font-medium text-destructive transition-colors",
            bin.isOver && "bg-destructive text-white"
          )}
        >
          <Trash2Icon className="size-5" />
          Slip gaven her for at fjerne den
        </div>
      )}
    </section>
  );
}
