const maxPixels = 160;

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.referrerPolicy = "no-referrer";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The image could not be loaded"));
    image.src = url;
  });
}

/** Checks that a link points straight at an image. The image itself stays where it is; only the link is saved. */
export async function imageFromLink(link: string): Promise<string> {
  const url = new URL(link.trim());
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Only web links are supported");
  await loadImage(url.href);
  return url.href;
}

/** Shrinks an image file so it fits in the browser's storage. It is never uploaded anywhere. */
export async function imageFromFile(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await loadImage(objectUrl);
    // SVG files without a size report 0.
    const width = image.naturalWidth || maxPixels;
    const height = image.naturalHeight || maxPixels;
    const scale = Math.min(1, maxPixels / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/webp", 0.85);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
