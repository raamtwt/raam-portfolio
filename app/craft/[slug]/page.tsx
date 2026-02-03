import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeftCurved,
  ChevronLeft,
  ChevronRight,
} from "@/components/icons/shared-icons";
import CraftDemo from "@/components/ui/craft-demo";

import { crafts } from "@/lib/craft";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return crafts.map((craft) => ({ slug: craft.slug }));
}

export default async function CraftDetails({ params }: Props) {
  const resolvedParams = await params;
  const index = crafts.findIndex((craft) => craft.slug === resolvedParams.slug);
  if (index === -1) return notFound();

  const craft = crafts[index];
  const prev = crafts[index - 1] ?? null;
  const next = crafts[index + 1] ?? null;

  return (
    <main className="relative mx-auto my-0 py-[80px] px-[24px] max-w-[820px] flex flex-col items-stretch justify-start flex-nowrap">
      <div className="fixed top-0 translate-y-[80px] w-fit -translate-x-[230px]">
        <div className="flex flex-col items-start justify-start gap-2">
          <Link
            href={`/craft`}
            className="relative flex items-center gap-1 group"
          >
            <span className="absolute flex items-center justify-center opacity-0 -left-2 group-hover:-left-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-in-out [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
              <ArrowLeftCurved className="size-4" />
            </span>
            <p className="font-medium text-sm text-foreground group-hover:translate-x-4 transition-all duration-300 ease-in-out [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
              Back to Crafts
            </p>
          </Link>

          {crafts.map((craft) => {
            return (
              <Link
                key={craft.slug}
                href={`/craft/${craft.slug}`}
                className={`text-sm font-medium ${
                  craft.slug === resolvedParams.slug
                    ? "text-foreground"
                    : "text-gray4/80 hover:text-gray4 transition-colors duration-200 ease-in-out"
                } `}
              >
                {craft.title}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="whitespace-nowrap flex items-center justify-between mb-10">
        <div className="flex flex-col items-start justify-start">
          <h1 className="text-foreground text-lg font-semibold">
            {craft.title}
          </h1>
          <p className="text-sm font-normal text-gray4">{craft.createdAt}</p>
        </div>
      </div>
      <section
        className="w-full p-[2px] rounded-lg bg-gray10 border-[1px] border-gray7"
        style={{ height: craft.height }}
      >
        <CraftDemo demoPath={craft.demoPath} />
      </section>
      <hr className="my-10 text-gray7 h-[1px]" />
      <footer className="w-full flex items-stretch justify-between flex-nowrap">
        {prev ? (
          <Link
            href={`/craft/${prev.slug}`}
            className="flex flex-col items-start gap-1"
          >
            <span className="relative flex items-center gap-1 group">
              <span className="absolute flex items-center justify-center opacity-0 -left-2 group-hover:-left-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-in-out [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
                <ChevronLeft className="size-4" />
              </span>
              <p className="font-semibold text-sm text-gray4 group-hover:translate-x-4 transition-all duration-300 ease-in-out [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
                Previous
              </p>
            </span>
            <span className="font-semibold text-[16px] text-foreground">
              {prev.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/craft/${next.slug}`}
            className="flex flex-col items-end gap-1"
          >
            <span className="relative flex items-center gap-1 group">
              <div className="font-semibold text-sm text-gray4 group-hover:-translate-x-4 transition-all duration-300 ease-in-out [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
                Next
              </div>
              <span className="absolute flex items-center justify-center opacity-0 -right-2 group-hover:-right-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-in-out [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
                <ChevronRight className="size-4" />
              </span>
            </span>

            <span className="font-semibold text-[16px] text-foreground">
              {next.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </footer>
    </main>
  );
}
