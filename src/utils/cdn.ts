const CDN_BASE = "https://cdn.iamalive.app";
const MOBILE = "/processed/mobile/";
const PREVIEW = "/processed/preview/";

export const buildImageSources = (src: string) => ({
  preview: `${CDN_BASE}${PREVIEW}${src}`,
  processed: `${CDN_BASE}${MOBILE}${src}`,
  original: `${CDN_BASE}/${src}`,
});

export const buildVideoSources = (src: string) => ({
  videoProcessed: `${CDN_BASE}${MOBILE}${src}`,
  videoOriginal: `${CDN_BASE}/${src}`,
  posterPreview: `${CDN_BASE}${PREVIEW}${src}.webp`,
  posterProcessed: `${CDN_BASE}${MOBILE}${src}.webp`,
  posterOriginal: `${CDN_BASE}/${src}.webp`,
});