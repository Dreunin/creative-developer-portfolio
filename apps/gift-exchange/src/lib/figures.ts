const files = import.meta.glob<string>("../assets/figures/*.svg", { eager: true, query: "?url", import: "default" });

const labels = {
  "santa-claus": "Julemand",
  fox: "Ræv",
  penguin: "Pingvin",
  "mrs-claus": "Julekone",
  "snowman-without-snow": "Snemand",
  owl: "Ugle",
  deer: "Rensdyr",
  "rabbit-face": "Kanin",
  bear: "Bjørn",
  "cat-face": "Kat",
  "polar-bear": "Isbjørn",
  hedgehog: "Pindsvin",
  "dog-face": "Hund",
  moose: "Elg",
  "pig-face": "Gris",
  panda: "Panda",
  frog: "Frø",
  "mouse-face": "Mus",
  lion: "Løve",
  koala: "Koala",
  unicorn: "Enhjørning",
  "tiger-face": "Tiger",
  raccoon: "Vaskebjørn",
  "mx-claus": "Nisse",
} as const;

export type Figure = keyof typeof labels;
export const figureIds = Object.keys(labels) as [Figure, ...Figure[]];

export const figureLabel = (figure: Figure) => labels[figure];
export const figureUrl = (figure: Figure) => files[`../assets/figures/${figure}.svg`];

/** The least used figure, so everyone gets their own until all of them are taken. */
export function nextFigure(taken: Figure[]): Figure {
  const uses = (figure: Figure) => taken.filter(other => other === figure).length;
  return figureIds.reduce((best, figure) => (uses(figure) < uses(best) ? figure : best));
}
