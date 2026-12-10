import type en from "../locales/en/translation.json";

export type PhotoCaptionKey = keyof (typeof en)["about"]["photos"];

export type Photo = { src: string; captionKey: PhotoCaptionKey };

export const aboutPhotos: Photo[] = [
  { src: "/photos/milo.jpg", captionKey: "milo" },
  { src: "/photos/partner.jpg", captionKey: "partner" },
  { src: "/photos/graduation.jpg", captionKey: "graduation" },
];

export const footballPhoto = "/photos/football.jpg";
