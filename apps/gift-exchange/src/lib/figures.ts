/** Every image in these two folders can be chosen. Add or delete a file, and the choice follows. */
const files = import.meta.glob<string>("../assets/{figures,emotes}/*.{svg,webp,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

/** A figure's id is its file name without the extension. */
export type Figure = string;

const urls = new Map<Figure, string>(
  Object.entries(files).map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ""), url])
);

/** Danish names for screen readers and tooltips. A file without one is shown by its file name. */
const labels: Record<Figure, string> = {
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
  "dragon-face": "Drage",
  troll: "Trold",
  "man-elf": "Elver",
  ninja: "Ninja",
  ghost: "Spøgelse",
  skull: "Kranie",
  spider: "Edderkop",
  bat: "Flagermus",
  wolf: "Ulv",
  eagle: "Ørn",
  "t-rex": "T-rex",
  octopus: "Blæksprutte",
  robot: "Robot",
  alien: "Rumvæsen",
  "crossed-swords": "Sværd",
  crown: "Krone",
  "video-game": "Controller",
  camping: "Telt",
  mask: "Rød maske",
  "thumbs-up": "Tommel op",
  team: "Holdet",
  beard: "Skæg og briller",
  "failed-face": "Dumpet",
  dog: "Hunden",
  monster: "Blåt monster",
  flushed: "Store øjne",
  heart: "XL med hjerte",
};

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j] as T, shuffled[i] as T];
  }
  return shuffled;
}

/** All figures in a random order that is new on every page load, but steady while the page is open. */
export const figureIds: Figure[] = shuffle([...urls.keys()]);

export const isFigure = (id: string) => urls.has(id);
export const figureLabel = (figure: Figure) => labels[figure] ?? figure;
export const figureUrl = (figure: Figure) => urls.get(figure);

/** The least used figure, so everyone gets their own until all of them are taken. */
export function nextFigure(taken: Figure[]): Figure {
  const uses = (figure: Figure) => taken.filter(other => other === figure).length;
  return figureIds.reduce((best, figure) => (uses(figure) < uses(best) ? figure : best));
}
