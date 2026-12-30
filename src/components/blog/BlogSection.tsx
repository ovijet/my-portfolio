"use client";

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
      className="scroll-mt-[72px] py-[clamp(68px,8vw,96px)] bg-[#edf3f8] dark:bg-[#0f1729] border-t border-slate-900/6 dark:border-slate-200/5"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(20px,4vw,72px)]">
        <Reveal>
          <p className="inline-block px-3 py-1 mb-2.5 rounded-full text-[13px] font-medium tracking-[0.01em] bg-teal-600/10 text-teal-700 border border-teal-600/25 dark:bg-[#2dd4bf]/10 dark:text-[#5eead4] dark:border-teal-400/25">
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
          <div className="grid grid-cols-[1.2fr_1fr_1fr] auto-rows-[256px] max-[900px]:grid-cols-1 max-[900px]:auto-rows-auto gap-3.5 mt-7">
            {blog.posts.map((post) => {
              const isBig = post.layout === "big";
              const isWide = post.layout === "wide";

              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className={`group relative overflow-hidden rounded-[18px] border flex flex-col justify-between text-left cursor-pointer transition-all duration-300 bg-[radial-gradient(circle_at_85%_15%,rgba(13,148,136,0.08),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(2,132,199,0.06),transparent_55%),#ffffff] border-slate-900/10 shadow-[0_12px_28px_-18px_rgba(15,23,42,0.14)] hover:border-teal-600/40 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-22px_rgba(15,23,42,0.2)] dark:bg-[radial-gradient(circle_at_85%_15%,rgba(45,212,191,0.14),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(56,189,248,0.1),transparent_55%),#0a101d] dark:border-slate-200/10 dark:hover:border-teal-400/40 dark:hover:shadow-[0_24px_48px_-24px_rgba(2,6,23,0.85)] ${
                    isBig
                      ? "row-span-2 max-[900px]:row-auto p-6"
                      : isWide
                        ? "col-span-2 max-[900px]:col-auto px-[22px] py-5"
                        : "px-[22px] py-5"
                  }`}
                >
                  <div>
                    <p className="m-0 text-[11px] font-semibold tracking-[0.05em] uppercase text-teal-700 dark:text-[#5eead4]">
                      {post.category} · {post.date}
                    </p>

                    <div className="flex flex-col gap-1 my-3">
                      <strong
                        className={`font-display font-extrabold leading-none tracking-[-0.02em] text-teal-600 dark:text-[#2dd4bf] ${
                          isBig ? "text-[44px]" : "text-[28px]"
                        }`}
                      >
                        {post.metric}
                      </strong>
                      <span className="text-[13px] leading-[1.45] text-slate-600 dark:text-slate-300/75">
                        {post.metricLabel}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3
                      className={`font-display font-bold leading-[1.3] m-0 mb-2.5 text-slate-900 dark:text-slate-100 ${
                        isBig
                          ? "text-[22px] tracking-[-0.015em]"
                          : "text-base"
                      }`}
                    >
                      {post.title}
                    </h3>

                    {isBig && (
                      <p className="m-0 mb-3 text-[13.5px] leading-[1.55] text-slate-500 dark:text-slate-400 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}

                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-teal-700 dark:text-[#5eead4] transition-transform duration-200 group-hover:translate-x-1">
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
