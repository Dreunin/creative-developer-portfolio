import { EllipsisVerticalIcon } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import type { GameAction } from "~/lib/game";

const confirmations = {
  clearGifts: {
    title: "Fjern alle gaver?",
    description: "Alle bliver siddende ved bordet, men gaverne forsvinder.",
    action: "Fjern alle gaver",
  },
  reset: {
    title: "Start forfra?",
    description: "Både spillere og gaver forsvinder fra bordet.",
    action: "Start forfra",
  },
};

type TableMenuProps = {
  dispatch: (action: GameAction) => void;
  hasGifts: boolean;
};

export function TableMenu({ dispatch, hasGifts }: TableMenuProps) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<keyof typeof confirmations>("reset");

  function confirm(action: keyof typeof confirmations) {
    setPending(action);
    setOpen(true);
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline" size="icon-lg" aria-label="Flere valg" title="Flere valg" />}
        >
          <EllipsisVerticalIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuItem disabled={!hasGifts} onClick={() => dispatch({ type: "gatherGifts" })}>
            Saml alle gaver i midten
          </DropdownMenuItem>
          <DropdownMenuItem disabled={!hasGifts} onClick={() => confirm("clearGifts")}>
            Fjern alle gaver
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => confirm("reset")}>Start forfra</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem render={<a href="./licenses.txt" target="_blank" rel="noreferrer" />}>
            Grafik og skrifttyper
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirmations[pending].title}</AlertDialogTitle>
            <AlertDialogDescription>{confirmations[pending].description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuller</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                dispatch({ type: pending });
                setOpen(false);
              }}
            >
              {confirmations[pending].action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
