import { useDroppable } from "@dnd-kit/core";
import { PlusIcon, UserMinusIcon } from "lucide-react";
import { useId } from "react";
import { CustomImageForm } from "~/components/custom-image-form";
import { Gift } from "~/components/gift";
import { PlayerImage } from "~/components/player-image";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { type Figure, figureIds, figureLabel, figureUrl } from "~/lib/figures";
import type { Game, GameAction, Gift as GiftType, Player } from "~/lib/game";
import { cn } from "~/lib/utils";

type SeatProps = {
  player: Player;
  players: Game["players"];
  gifts: GiftType[];
  /** The side of the table. The gifts always lie towards the middle. */
  side: "top" | "bottom";
  dispatch: (action: GameAction) => void;
  onAddGift: () => void;
};

export function Seat({ player, players, gifts, side, dispatch, onAddGift }: SeatProps) {
  const { setNodeRef, isOver } = useDroppable({ id: player.id, data: { owner: player.id } });
  // Smaller gifts when the table is full, so everyone still fits on one screen.
  const crowdScale = players.length > 10 ? 0.75 : 1;
  const scale = crowdScale * (gifts.length <= 4 ? 1 : gifts.length <= 9 ? 0.8 : 0.62);

  return (
    <li
      ref={setNodeRef}
      data-testid="seat"
      className={cn(
        "flex min-w-0 max-w-80 flex-[1_1_9.5rem] rounded-sm bg-card shadow-[0_2px_0_rgb(0_0_0/0.25)] transition-[background-color,box-shadow] sm:flex-[1_1_11rem]",
        side === "top" ? "flex-col" : "flex-col-reverse",
        isOver && "bg-[#fff1c9] shadow-[0_0_0_4px_#fcd53f]"
      )}
    >
      <div className="flex min-h-12 items-center gap-1 px-2 py-1">
        <PlayerMenu player={player} side={side} dispatch={dispatch} />
        <Button
          variant="secondary"
          size="icon"
          aria-label={`Giv ${player.name} en gave`}
          title={`Giv ${player.name} en gave`}
          onClick={onAddGift}
        >
          <PlusIcon />
        </Button>
      </div>
      <div
        className={cn(
          "flex min-h-24 grow flex-wrap justify-center gap-1.5 p-3",
          side === "top" ? "content-end items-end" : "content-start items-end"
        )}
      >
        {gifts.map(gift => (
          <Gift key={gift.id} gift={gift} players={players} scale={scale} dispatch={dispatch} />
        ))}
      </div>
    </li>
  );
}

function PlayerMenu({ player, side, dispatch }: Pick<SeatProps, "player" | "side" | "dispatch">) {
  const nameId = useId();
  return (
    <Popover>
      <PopoverTrigger
        className="flex min-w-0 grow items-center gap-1.5 rounded-md text-left outline-none focus-visible:ring-3 focus-visible:ring-ring"
        title="Ret navn og figur"
      >
        <PlayerImage
          player={player}
          className={cn("size-12 shrink-0 sm:size-14", side === "top" ? "-mt-5" : "-mb-5")}
        />
        <span
          className={cn(
            "line-clamp-2 min-w-0 font-display text-base leading-tight text-heading [overflow-wrap:anywhere]",
            player.name.length <= 10 && "sm:text-xl sm:leading-tight"
          )}
        >
          {player.name}
        </span>
      </PopoverTrigger>
      <PopoverContent className="w-72 gap-3 p-3">
        <div className="grid gap-1.5">
          <Label htmlFor={nameId}>Navn</Label>
          <Input
            id={nameId}
            defaultValue={player.name}
            maxLength={40}
            onChange={event => {
              const name = event.target.value.trim();
              if (name) dispatch({ type: "updatePlayer", id: player.id, name });
            }}
          />
        </div>
        <ToggleGroup
          aria-label="Figur"
          className="grid max-h-56 grid-cols-6 overflow-y-auto p-1"
          spacing={1}
          value={player.image ? [] : [player.figure]}
          onValueChange={([figure]) =>
            figure && dispatch({ type: "updatePlayer", id: player.id, figure: figure as Figure })
          }
        >
          {figureIds.map(figure => (
            <ToggleGroupItem
              key={figure}
              value={figure}
              aria-label={figureLabel(figure)}
              title={figureLabel(figure)}
              className="size-9 min-w-0 p-1 aria-pressed:bg-secondary aria-pressed:ring-2 aria-pressed:ring-primary"
            >
              <img src={figureUrl(figure)} alt="" />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <CustomImageForm onChange={image => dispatch({ type: "updatePlayer", id: player.id, image })} />
        <div className="grid gap-1.5">
          <Button variant="destructive" onClick={() => dispatch({ type: "removePlayer", id: player.id })}>
            <UserMinusIcon />
            Kick denne person fra bordet {">"}:)  
          </Button>
          <p className="text-xs text-muted-foreground">Eventuelle gaver bliver lagt i midten.</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
