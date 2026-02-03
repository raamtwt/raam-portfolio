import ProfileSection from "@/components/profile-section";
import ShowcaseSection from "@/components/showcase-section";
import GridLine from "@/components/ui/grid-line";

export default function Page() {
  return (
    <div className="relative z-10 grid grid-cols-1 xl:grid-cols-10 gap-5 m-4 sm:m-5">
      
      <div className="hidden xl:block absolute top-0 bottom-0 -left-[10px] -mt-4">
        <GridLine axis="vertical" />
      </div>

      <div className="order-2 xl:order-2 xl:col-span-7 w-full">
        <ShowcaseSection />
      </div>

      <div className="hidden xl:block absolute top-0 bottom-0 left-92 -mt-4">
        <GridLine axis="vertical" />
      </div>

      <div className="order-1 xl:order-1 xl:col-span-3 w-full">
        <ProfileSection />
      </div>

      <div className="hidden xl:block absolute top-0 bottom-0 -right-[10px] -mt-4">
        <GridLine axis="vertical" />
      </div>

    </div>
  );
}
