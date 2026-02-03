import { Url } from "next/dist/shared/lib/router/router";

export type Featured = {
  title?: string;
  description: string;
  aspect: number;
  videoUrl: string;
  thumbUrl: string;
  link: Url;
};

export const featured: Featured[] = [
  {
    title: "Orbital Animation",
    description:
      "A mesmerizing constellation of my favorite design engineers in orbit.",
    aspect: 1.2608695652,
    videoUrl:
      "https://pub-7a7e79a23e2c41afba4868ea7a5837e1.r2.dev/design-orbit.mp4",
    thumbUrl:
      "https://pub-7a7e79a23e2c41afba4868ea7a5837e1.r2.dev/design-orbit.jpg",
    link: "/craft/orbiting-designengg",
  },
  {
    title: "Spotify Now-Playing Widget",
    description:
      "A Spotify now-playing widget with a dot-matrix animation that visualizes audio waves.",
    aspect: 1.7843137255,
    videoUrl:
      "https://pub-7a7e79a23e2c41afba4868ea7a5837e1.r2.dev/spotify-widget.mp4",
    thumbUrl:
      "https://pub-7a7e79a23e2c41afba4868ea7a5837e1.r2.dev/spotify-widget.jpg",
    link: "/craft/nowplaying-widget",
  },
];
