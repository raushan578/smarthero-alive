import { GalleryItem, PageLayout } from "../features/gallery/types/types";

const TARGET_RATIO = 9 / 16;

function ratioScore(r?: number) {
  if (!r) return Number.MAX_SAFE_INTEGER;
  return Math.abs(r - TARGET_RATIO);
}

export function buildPages(
  items: GalleryItem[],
  opts?: { lookahead?: number }
): PageLayout[] {
  const lookahead = opts?.lookahead ?? 12;

  const remaining = [...items];
  const pages: PageLayout[] = [];

  while (remaining.length >= 3) {
    const window = remaining.slice(0, lookahead);

    // 1️⃣ Find best video in window
    const videoCandidates = window
      .map((item, index) => ({ item, index }))
      .filter(v => v.item.type === "video");

    let selectedVideoIndex: number | null = null;

    if (videoCandidates.length) {
      videoCandidates.sort((a, b) => {
        const diff =
          ratioScore(a.item.aspectRatio) -
          ratioScore(b.item.aspectRatio);

        if (diff !== 0) return diff;
        return a.index - b.index; // tie breaker
      });

      selectedVideoIndex = videoCandidates[0].index;
    }

    const pageItems: GalleryItem[] = [];

    // 2️⃣ Take video first if available
    if (selectedVideoIndex !== null) {
      pageItems.push(remaining[selectedVideoIndex]);
      remaining.splice(selectedVideoIndex, 1);
    }

    // 3️⃣ Fill remaining slots preserving order
    let i = 0;
    while (pageItems.length < 3 && i < remaining.length) {
      const item = remaining[i];

      // only one video per page
      if (item.type === "video" && selectedVideoIndex !== null) {
        i++;
        continue;
      }

      pageItems.push(item);
      remaining.splice(i, 1);
    }

    if (pageItems.length < 3) break;

    // 4️⃣ Layout logic
    let left: GalleryItem;
    let rightTop: GalleryItem;
    let rightBottom: GalleryItem;

    const video = pageItems.find(i => i.type === "video");
    const images = pageItems.filter(i => i.type === "image");

    if (video && images.length >= 2) {
      // ideal case
      left = video;
      rightTop = images[0];
      rightBottom = images[1];
    } else {
      // fallback layout (preserve order)
      left = pageItems[0];
      rightTop = pageItems[1];
      rightBottom = pageItems[2];
    }

    pages.push({ left, rightTop, rightBottom });
  }

  return pages;
}