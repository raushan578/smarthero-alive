import { useEffect } from "react";
import { Image } from "react-native";
import { buildImageSources, buildVideoSources } from "../../../utils/cdn";
import { PageLayout } from '../types/types';
export const usePrefetch = (
  pages: PageLayout[],
  currentIndex: number
) => {
  useEffect(() => {
    const next = pages[currentIndex + 1];
    if (!next) return;

    const items = [next.left, next.rightTop, next.rightBottom];

    items.forEach(item => {
      if (item.type === "image") {
        const src = buildImageSources(item.src);
        Image.prefetch(src.processed);
      } else {
        const src = buildVideoSources(item.src);
        Image.prefetch(src.posterProcessed);
      }
    });
  }, [currentIndex, pages]);
};