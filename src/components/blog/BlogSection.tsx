"use client";

import Image from "next/image";
import { useState } from "react";
import type { BlogPost, PortfolioData } from "@/config/portfolio";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { BlogModal } from "./BlogModal";

interface BlogSectionProps {
  blog: PortfolioData["blog"];
}

export function BlogSection({ blog }: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section
      id="blog"
      className="scroll-mt-[72px] py-[clamp(68px,8vw,96px)] bg-page-alt border-t border-slate-900/6 dark:border-slate-200/5 transition-colors duration-300"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-brand/10 text-brand-strong border border-brand/25">
            {blog.label}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] mb-3.5 text-slate-900 dark:text-slate-100">
            {blog.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] max-w-[640px] mb-3.5 text-slate-600 dark:text-slate-200/75">
            {blog.intro}
          </p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-[1.2fr_1fr_1fr] auto-rows-[268px] max-[900px]:grid-cols-1 max-[900px]:auto-rows-auto gap-3.5 mt-7">
            {blog.posts.map((post) => {
              const isBig = post.layout === "big";
              const isWide = post.layout === "wide";

              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className={`group relative overflow-hidden rounded-[18px] border flex flex-col justify-between text-left cursor-pointer transition-all duration-300 bg-[#080d19] border-slate-900/12 shadow-md hover:border-brand/55 hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-200/12 max-[900px]:min-h-[260px] ${
                    isBig
                      ? "row-span-2 max-[900px]:row-auto p-6"
                      : isWide
                        ? "col-span-2 max-[900px]:col-auto px-[22px] py-5"
                        : "px-[22px] py-5"
                  }`}
                >
                  {/* Custom cover artwork */}
                  <Image
                    src={post.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes={
                      isBig
                        ? "(max-width: 900px) 100vw, 440px"
                        : isWide
                          ? "(max-width: 900px) 100vw, 720px"
                          : "(max-width: 900px) 100vw, 360px"
                    }
                    draggable={false}
                    className={`object-cover select-none transition-transform duration-500 ease-out group-hover:scale-105 ${
                      isBig
                        ? "object-right-top"
                        : isWide
                          ? "object-right"
                          : "object-center"
                    }`}
                  />

                  {/* Layered dark scrim for crisp readability across light & dark modes */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isBig
                        ? "bg-gradient-to-t from-[#070c17]/95 via-[#070c17]/60 to-[#070c17]/35"
                        : isWide
                          ? "bg-gradient-to-r from-[#070c17]/95 via-[#070c17]/75 to-[#070c17]/20"
                          : "bg-gradient-to-t from-[#070c17]/95 via-[#070c17]/75 to-[#070c17]/40"
                    }`}
                  />

                  {/* Subtle brand glow accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 85% 15%, color-mix(in srgb, var(--brand) 18%, transparent), transparent 55%)",
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-[0.04em] uppercase bg-brand text-brand-ink shadow-sm">
                        {post.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-300/85">
                        {post.date}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1 my-3">
                      <strong
                        className={`font-display font-extrabold leading-none tracking-[-0.02em] text-white drop-shadow-sm ${
                          isBig ? "text-[42px]" : "text-[26px]"
                        }`}
                      >
                        {post.metric}
                      </strong>
                      <span className="text-[13px] leading-[1.45] text-slate-300/90 max-w-[34ch]">
                        {post.metricLabel}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3
                      className={`font-display font-bold leading-[1.3] m-0 mb-2.5 text-white ${
                        isBig
                          ? "text-[22px] tracking-[-0.015em]"
                          : isWide
                            ? "text-[17px] max-w-[44ch]"
                            : "text-base"
                      }`}
                    >
                      {post.title}
                    </h3>

                    {isBig && (
                      <p className="m-0 mb-3 text-[13.5px] leading-[1.55] text-slate-300/85 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}

                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-teal-300 transition-transform duration-200 group-hover:translate-x-1">
                      <span>{blog.readMore}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <BlogModal
        post={selectedPost}
        closeLabel={blog.closeLabel}
        onClose={() => setSelectedPost(null)}
      />
    </section>
  );
}
