import { CraftVideoCard } from "@/components/ui/craft-video-card";

import { crafts } from "@/lib/craft";

const page = () => {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-2 p-2 space-y-2">
      {crafts.map((craft) => (
        <CraftVideoCard key={craft.slug} craft={craft} />
      ))}
    </div>
  );
};

export default page;
