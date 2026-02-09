import InfiniteMarquee from "@/components/ui/marquee";

const Skills = () => {
  const skills = ["CSS", "Next.js", "React", "Javascript", "Typescript"];

  return (
    <div className="w-full max-h-[300px] rounded-[12px] max-sm:mb-5 bento-outer p-1">
      <div className="h-full p-3 bento-inner rounded-[8px]">
        <div className="text-xl text-start font-bold mb-4">Skills</div>
       {/*  <InfiniteMarquee speed={10} items={skills} /> */}
      </div>
    </div>
  );
};

export default Skills;