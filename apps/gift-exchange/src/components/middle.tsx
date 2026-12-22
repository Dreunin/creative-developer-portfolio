import { useDroppable } from "@dnd-kit/core";
import { Gift } from "~/components/gift";
import type { Game, GameAction } from "~/lib/game";
import { cn } from "~/lib/utils";

type MiddleProps = {
  game: Game;
  dispatch: (action: GameAction) => void;
};

/** The table runner across the middle, where unclaimed gifts lie. */
export function Middle({ game, dispatch }: MiddleProps) {
  const { setNodeRef, isOver } = useDroppable({ id: "middle", data: { owner: null } });
  const gifts = game.gifts.filter(gift => gift.owner === null);
  const scale = gifts.length <= 14 ? 1 : gifts.length <= 30 ? 0.8 : 0.62;

  return (
    <section
      ref={setNodeRef}
      aria-label="Midten af bordet"
      data-testid="middle"
      className={cn(
        "flex min-h-32 flex-wrap content-center items-end justify-center gap-2 border-y-8 border-double border-primary bg-runner px-4 py-4 transition-colors",
        isOver && "bg-[#fff1c9]"
      )}
    >
      {gifts.length === 0 && (
        <p className="self-center text-center text-pretty text-muted-foreground">
          {game.gifts.length === 0
            ? "Træk gaven nederst på skærmen herhen eller hen til en spiller."
            : "Der er ikke flere gaver i midten."}
        </p>
      )}
      {gifts.map(gift => (
        <Gift key={gift.id} gift={gift} players={game.players} scale={scale} dispatch={dispatch} />
      ))}
    </section>
  );
}
