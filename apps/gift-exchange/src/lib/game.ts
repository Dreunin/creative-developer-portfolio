import { useEffect, useReducer } from "react";
import * as z from "zod/mini";
import { type Figure, isFigure, nextFigure } from "~/lib/figures";
import { giftColorIds, giftSizeIds, type Wrapping } from "~/lib/gifts";

const playerSchema = z.object({
  id: z.string(),
  name: z.string(),
  figure: z.string(),
  /** The player's own image, shown instead of the figure: a link, or a small data URL made from a file */
  image: z.optional(z.string()),
});
/** `owner` is a player id, or null while the gift lies in the middle of the table. */
const giftSchema = z.object({
  id: z.string(),
  owner: z.nullable(z.string()),
  color: z.enum(giftColorIds),
  size: z.enum(giftSizeIds),
});
const gameSchema = z.object({ players: z.array(playerSchema), gifts: z.array(giftSchema) });

export type Player = z.infer<typeof playerSchema>;
export type Gift = z.infer<typeof giftSchema>;
export type Owner = Gift["owner"];
export type Game = z.infer<typeof gameSchema>;

export type GameAction =
  | { type: "addPlayers"; players: { id: string; name: string }[] }
  | { type: "updatePlayer"; id: string; name?: string; figure?: Figure; image?: string }
  | { type: "removePlayer"; id: string }
  | { type: "addGifts"; gifts: Gift[] }
  | { type: "moveGift"; id: string; owner: Owner }
  | { type: "rewrapGift"; id: string; wrapping: Partial<Wrapping> }
  | { type: "removeGift"; id: string }
  | { type: "gatherGifts" }
  | { type: "clearGifts" }
  | { type: "reset" };

const emptyGame: Game = { players: [], gifts: [] };

function reducer(game: Game, action: GameAction): Game {
  switch (action.type) {
    case "addPlayers": {
      const players = [...game.players];
      for (const { id, name } of action.players) {
        players.push({ id, name, figure: nextFigure(players.map(player => player.figure)) });
      }
      return { ...game, players };
    }
    case "updatePlayer":
      return {
        ...game,
        players: game.players.map(player =>
          player.id === action.id
            ? {
                ...player,
                name: action.name ?? player.name,
                figure: action.figure ?? player.figure,
                // Choosing a figure replaces the player's own image.
                image: action.figure ? undefined : (action.image ?? player.image),
              }
            : player
        ),
      };
    case "removePlayer":
      return {
        players: game.players.filter(player => player.id !== action.id),
        gifts: game.gifts.map(gift => (gift.owner === action.id ? { ...gift, owner: null } : gift)),
      };
    case "addGifts":
      return { ...game, gifts: [...game.gifts, ...action.gifts] };
    case "moveGift": {
      const gift = game.gifts.find(other => other.id === action.id);
      if (!gift || gift.owner === action.owner) return game;
      // Moved gifts go last, so they land at the end of the new owner's row.
      return { ...game, gifts: [...game.gifts.filter(other => other !== gift), { ...gift, owner: action.owner }] };
    }
    case "rewrapGift":
      return {
        ...game,
        gifts: game.gifts.map(gift => (gift.id === action.id ? { ...gift, ...action.wrapping } : gift)),
      };
    case "removeGift":
      return { ...game, gifts: game.gifts.filter(gift => gift.id !== action.id) };
    case "gatherGifts":
      return { ...game, gifts: game.gifts.map(gift => ({ ...gift, owner: null })) };
    case "clearGifts":
      return { ...game, gifts: [] };
    case "reset":
      return emptyGame;
  }
}

const storageKey = "gift-exchange";

function loadGame(): Game {
  try {
    const game = gameSchema.parse(JSON.parse(localStorage.getItem(storageKey) ?? ""));
    // Figures can be deleted from the app after a game was saved. Those players get a new one.
    const taken = game.players.map(player => player.figure).filter(isFigure);
    for (const player of game.players) {
      if (isFigure(player.figure)) continue;
      player.figure = nextFigure(taken);
      taken.push(player.figure);
    }
    return game;
  } catch {
    // Nothing saved yet, storage is blocked, or the saved game is from an incompatible version.
    return emptyGame;
  }
}

/** The game state, kept in the browser so a refresh doesn't lose it. */
export function useGame() {
  const [game, dispatch] = useReducer(reducer, undefined, loadGame);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(game));
    } catch {
      // Storage is blocked or full. The game still works, it just isn't remembered.
    }
  }, [game]);

  return [game, dispatch] as const;
}

let lastId = 0;
/** Unique across reloads. crypto.randomUUID only exists on https, and this may run on a local network. */
export function createId() {
  lastId += 1;
  return `${Date.now().toString(36)}-${lastId}`;
}
