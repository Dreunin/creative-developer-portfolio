import {
  type Announcements,
  type CollisionDetection,
  DndContext,
  type DragEndEvent,
  DragOverlay,
  PointerSensor,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import { GiftArt, GiftNumber } from "~/components/gift-art";
import { Middle } from "~/components/middle";
import { NameForm } from "~/components/name-form";
import { Seat } from "~/components/seat";
import { TableMenu } from "~/components/table-menu";
import { WrappingBar, wrappingBarId } from "~/components/wrapping-bar";
import { figureIds, figureUrl } from "~/lib/figures";
import { createId, type Gift, type Owner, type Player, useGame } from "~/lib/game";
import { giftWidth, type Wrapping, type WrappingChoice, wrap } from "~/lib/gifts";

/** A gift that is already on the table, or the new one from the wrapping bar. */
type DragData = { gift?: Gift; wrapping?: Wrapping };
type DropData = { owner?: Owner; bin?: boolean };

// Follow the pointer; fall back to the gift's outline when the pointer is in a gap between places.
const collisionDetection: CollisionDetection = args => {
  // The bar stays put while the page scrolls under it, so measure it live and let it win over the seats behind it.
  const bar = args.droppableContainers.find(container => container.id === wrappingBarId);
  const rect = bar?.node.current?.getBoundingClientRect();
  if (bar && rect && args.pointerCoordinates && args.pointerCoordinates.y >= rect.top) return [{ id: bar.id }];

  const places = { ...args, droppableContainers: args.droppableContainers.filter(container => container !== bar) };
  const underPointer = pointerWithin(places);
  return underPointer.length > 0 ? underPointer : rectIntersection(places);
};

const quiet = () => undefined;
const announcements: Announcements = {
  onDragStart: quiet,
  onDragOver: quiet,
  onDragEnd: ({ over }) => (over ? "Gaven er flyttet." : "Gaven blev ikke flyttet."),
  onDragCancel: () => "Gaven blev ikke flyttet.",
};

export function App() {
  const [game, dispatch] = useGame();
  const [choice, setChoice] = useState<WrappingChoice>({ color: "mixed", size: "mixed" });
  const [next, setNext] = useState<Wrapping>(() => wrap(choice));
  const [dragged, setDragged] = useState<DragData>();
  // A few pixels of movement separate a drag from a click that opens the gift's menu.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  function changeChoice(changed: WrappingChoice) {
    setChoice(changed);
    // Only reroll what was changed, so picking a size doesn't also swap the colour.
    const rolled = wrap(changed);
    setNext({
      color: changed.color === choice.color ? next.color : rolled.color,
      size: changed.size === choice.size ? next.size : rolled.size,
    });
  }

  function addGifts(owners: Owner[]) {
    let wrapping = next;
    const gifts = owners.map(owner => {
      const gift = { id: createId(), owner, ...wrapping };
      wrapping = wrap(choice, wrapping);
      return gift;
    });
    dispatch({ type: "addGifts", gifts });
    setNext(wrapping);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    setDragged(undefined);
    const { gift } = active.data.current as DragData;
    const target = over?.data.current as DropData | undefined;
    if (!target) return;
    if (target.bin) {
      if (gift) dispatch({ type: "removeGift", id: gift.id });
    } else if (target.owner !== undefined) {
      if (gift) dispatch({ type: "moveGift", id: gift.id, owner: target.owner });
      else addGifts([target.owner]);
    }
  }

  const addPlayers = (names: string[]) =>
    dispatch({ type: "addPlayers", players: names.map(name => ({ id: createId(), name })) });

  if (game.players.length === 0) return <Welcome onAdd={addPlayers} />;

  // Clockwise around the table: left to right along the top, right to left along the bottom.
  const half = Math.ceil(game.players.length / 2);
  const top = game.players.slice(0, half);
  const bottom = game.players.slice(half).reverse();
  const seat = (side: "top" | "bottom") => (player: Player) => (
    <Seat
      key={player.id}
      side={side}
      player={player}
      players={game.players}
      gifts={game.gifts.filter(gift => gift.owner === player.id)}
      dispatch={dispatch}
      onAddGift={() => addGifts([player.id])}
    />
  );

  const inHand = dragged?.gift ?? dragged?.wrapping;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      // Start scrolling a bit before the pointer reaches the bar, so seats further down can be reached on a phone.
      autoScroll={{ threshold: { x: 0, y: 0.28 } }}
      accessibility={{ announcements, screenReaderInstructions: { draggable: "" } }}
      onDragStart={({ active }) => setDragged(active.data.current as DragData)}
      onDragCancel={() => setDragged(undefined)}
      onDragEnd={handleDragEnd}
    >
      <div className="flex min-h-dvh flex-col bg-cloth-weave">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-cloth px-4 py-3">
          <h1 className="font-display text-3xl text-white">Pakkeleg</h1>
          <NameForm onAdd={addPlayers} className="grow max-sm:order-last max-sm:basis-full sm:max-w-md" />
          <TableMenu dispatch={dispatch} hasGifts={game.gifts.length > 0} />
        </header>
        <main className="flex grow flex-col gap-4 py-4">
          <ul aria-label="Øverst ved bordet" className={seatRow}>
            {top.map(seat("top"))}
          </ul>
          <Middle game={game} dispatch={dispatch} />
          <ul aria-label="Nederst ved bordet" className={seatRow}>
            {bottom.map(seat("bottom"))}
          </ul>
        </main>
        <WrappingBar
          choice={choice}
          onChoiceChange={changeChoice}
          next={next}
          onAddToMiddle={() => addGifts([null])}
          onAddToEveryone={() => addGifts(game.players.map(player => player.id))}
          removing={dragged?.gift !== undefined}
        />
      </div>
      <DragOverlay dropAnimation={null}>
        {inHand && (
          <div style={{ width: giftWidth(inHand.size) }} className="@container relative mx-auto rotate-6 cursor-grabbing">
            <GiftArt color={inHand.color} className="block w-full drop-shadow-[0_10px_6px_rgb(0_0_0/0.35)]" />
            {dragged?.gift && <GiftNumber number={dragged.gift.number} />}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}

const seatRow = "flex grow flex-wrap justify-center gap-x-3 gap-y-6 px-3 py-3 sm:gap-x-4 sm:px-4";

function Welcome({ onAdd }: { onAdd: (names: string[]) => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-cloth-weave p-4">
      <div className="w-full max-w-lg rounded-sm bg-card px-6 pb-8 shadow-[0_3px_0_rgb(0_0_0/0.25)] sm:px-10">
        <div className="-mt-8 mb-4 flex justify-center gap-1" aria-hidden="true">
          {figureIds.slice(0, 3).map(figure => (
            <img key={figure} src={figureUrl(figure)} alt="" className="size-18 object-contain" />
          ))}
        </div>
        <h1 className="text-center font-display text-5xl text-heading">Pakkeleg</h1>
        <p className="mt-3 mb-6 text-center text-pretty">
          Hvem spiller med? 😎👉👉
          <p>
          Nye personer kan tilføjes senere.
          </p>
        </p>
        <NameForm onAdd={onAdd} />
      </div>
    </main>
  );
}
