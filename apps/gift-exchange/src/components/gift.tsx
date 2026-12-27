import { useDraggable } from "@dnd-kit/core";
import { Trash2Icon } from "lucide-react";
import { useId } from "react";
import { GiftArt, GiftNumber } from "~/components/gift-art";
import { Button } from "~/components/ui/button";
import { Label } from "~/components/ui/label";
import { NativeSelect, NativeSelectOption } from "~/components/ui/native-select";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "~/components/ui/popover";
import { ColorPicker, SizePicker } from "~/components/wrapping-picker";
import type { Game, GameAction, Gift as GiftType } from "~/lib/game";
import { describeGift, giftWidth } from "~/lib/gifts";
import { cn } from "~/lib/utils";

const middle = "middle";

type GiftProps = {
  gift: GiftType;
  players: Game["players"];
  /** Shrinks gifts when many lie in the same place */
  scale: number;
  dispatch: (action: GameAction) => void;
};

/** A gift on the table: drag it to someone, or click it to move, rewrap or remove it. */
export function Gift({ gift, players, scale, dispatch }: GiftProps) {
  const { setNodeRef, listeners, isDragging } = useDraggable({ id: gift.id, data: { gift } });
  const ownerSelectId = useId();
  const owner = players.find(player => player.id === gift.owner);

  return (
    <Popover>
      <PopoverTrigger
        ref={setNodeRef}
        aria-label={`Nr. ${gift.number}: ${describeGift(gift)}, ${owner ? `hos ${owner.name}` : "i midten"}`}
        style={{ width: giftWidth(gift.size, scale) }}
        className={cn(
          "@container relative motion-safe:animate-land cursor-grab touch-none rounded-sm outline-none select-none focus-visible:ring-3 focus-visible:ring-ring",
          isDragging && "opacity-25"
        )}
        {...listeners}
      >
        <GiftArt color={gift.color} className="block w-full drop-shadow-[0_2px_1px_rgb(21_56_43/0.3)]" />
        <GiftNumber number={gift.number} />
      </PopoverTrigger>
      <PopoverContent className="w-auto max-w-[calc(100vw-1rem)] gap-3 p-3">
        <PopoverTitle>{`Gave nr. ${gift.number} ${owner ? `hos ${owner.name}` : "i midten"}`}</PopoverTitle>
        <div className="flex items-center gap-2">
          <Label htmlFor={ownerSelectId}>Flyt til</Label>
          <NativeSelect
            id={ownerSelectId}
            className="grow"
            value={gift.owner ?? middle}
            onChange={event => {
              const { value } = event.target;
              dispatch({ type: "moveGift", id: gift.id, owner: value === middle ? null : value });
            }}
          >
            <NativeSelectOption value={middle}>Midten</NativeSelectOption>
            {players.map(player => (
              <NativeSelectOption key={player.id} value={player.id}>
                {player.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="max-w-52">
          <ColorPicker
            mixed={false}
            value={gift.color}
            onChange={color => dispatch({ type: "rewrapGift", id: gift.id, wrapping: { color } })}
          />
        </div>
        <SizePicker
          mixed={false}
          value={gift.size}
          onChange={size => dispatch({ type: "rewrapGift", id: gift.id, wrapping: { size } })}
        />
        <Button variant="destructive" onClick={() => dispatch({ type: "removeGift", id: gift.id })}>
          <Trash2Icon />
          Fjern gaven
        </Button>
      </PopoverContent>
    </Popover>
  );
}
