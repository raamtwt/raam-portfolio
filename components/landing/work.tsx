import { works } from "@/lib/work";

const Work = () => {
  return (
    <div className="w-full rounded-[12px] bento-outer p-1 font-sans">
      <div className="p-3 bento-inner rounded-[8px]">
        <h2 className="text-xl text-start font-bold mb-4">Work</h2>
        <div className="flex flex-col gap-4">
          {works.map((work, idx) => (
            <div key={idx} className="flex items-center justify-between flex-1">
              <div className="flex items-center justify-center gap-3">
                <div className="size-12 rounded-[10px] shadow-custom bg-orange-1" />
                <div className="flex flex-col items-start">
                  <p className="font-semibold text-sm">
                    {work.name}
                  </p>
                  <p className="font-normal text-gray-11 text-sm">{work.role}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="font-semibold text-sm">
                  {work.from} - {work.to}
                </p>
                <p className="font-normal text-gray-11 text-sm">{work.place}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
