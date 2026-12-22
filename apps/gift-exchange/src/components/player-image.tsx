import { useState } from "react";
import { figureUrl } from "~/lib/figures";
import type { Player } from "~/lib/game";
import { cn } from "~/lib/utils";

type PlayerImageProps = {
  player: Player;
  className?: string;
};

/** The player's own image, or their figure when they have none or it can't be loaded. */
export function PlayerImage({ player, className }: PlayerImageProps) {
  const [failed, setFailed] = useState<string>();
  const custom = player.image !== failed ? player.image : undefined;
  return (
    <img
      src={custom ?? figureUrl(player.figure)}
      alt=""
      draggable={false}
      referrerPolicy="no-referrer"
      onError={() => setFailed(player.image)}
      className={cn("object-contain", className)}
    />
  );
}
