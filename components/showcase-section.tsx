import Contact from "./landing/contact";
import DoodleWidget from "./landing/doodle";
import TechStack from "./landing/skills";
import MacOs from "./macos/mac-os";
import PhotosCard from "./photos/photos.card";
import SpotifyPlayer from "./spotify/spotify-player";
import GridLine from "./ui/grid-line";

export default function ShowcaseSection() {
  return (
    <div className="font-sans">
      <div className="pb-2.5 -mx-5">
        <GridLine axis="horizontal" />
      </div>

      {/* Mac Os */}
      <MacOs />

      <div className="py-2.5 -ml-2 -mr-5">
        <GridLine axis="horizontal" />
      </div>

      <div className="relative font-sans sm:grid sm:grid-cols-2 sm:gap-5">
        {/* My stack list */}
        <TechStack />

        <div className="hidden xl:block absolute top-0 bottom-0 left-1/2 -my-2.5">
          <GridLine axis="vertical" />
        </div>

        {/* Doodle Widget */}
        <DoodleWidget />
      </div>

      <div className="py-2.5 -ml-2 -mr-5">
        <GridLine axis="horizontal" />
      </div>

      <div className="relative font-sans sm:grid sm:grid-cols-2 sm:gap-5">
        {/* photos */}
        <PhotosCard />

        <div className="hidden xl:block absolute top-0 bottom-0 left-1/2 -my-2.5">
          <GridLine axis="vertical" />
        </div>

        {/* spotify */}
        <SpotifyPlayer />
      </div>

      <div className="py-2.5 -ml-2 -mr-5">
        <GridLine axis="horizontal" />
      </div>

      {/* Contact form */}
      <Contact />

      <div className="py-2.5 -ml-2 -mr-5">
        <GridLine axis="horizontal" />
      </div>
    </div>
  );
}
