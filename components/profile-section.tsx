import AboutMe from "./landing/about-me";
import FeaturedCrafts from "./landing/featured-crafts";
import Work from "./landing/work";
import GridLine from "./ui/grid-line";

export default function ProfileSection() {
  return (
    <div className="relative w-full h-full sm:grid sm:grid-cols-2 sm:gap-5 xl:block font-sans">

      <div className="pb-2.5 -ml-5">
        <GridLine axis="horizontal" />
      </div>

      {/* About me */}
      <AboutMe />

      <div className="py-2.5 -mr-3 -ml-5">
        <GridLine axis="horizontal" />
      </div>

      {/* Featured crafts */}
      <FeaturedCrafts />

      <div className="py-2.5 -mr-3 -ml-5">
        <GridLine axis="horizontal" />
      </div>

      {/* Work */}
      <Work />

      <div className="py-2.5 -mr-3 -ml-5">
        <GridLine axis="horizontal" />
      </div>
      
    </div>
  );
}
