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
    <section className="blog-section" id="blog">
      <div className="wrapper">
        <Reveal>
          <p className="section-label">{blog.label}</p>
          <h2 className="section-heading">{blog.heading}</h2>
          <p className="section-text">{blog.intro}</p>
        </Reveal>

        <Reveal>
          <div className="case-cards">
            {blog.posts.map((post) => {
              const layoutClass =
                post.layout === "big"
                  ? " is-big"
                  : post.layout === "wide"
                    ? " is-wide"
                    : "";

              return (
                <button
                  key={post.id}
                  type="button"
                  className={`case-card${layoutClass}`}
                  onClick={() => setSelectedPost(post)}
                >
                  <div>
                    <p className="case-card-label">
                      {post.category} · {post.date}
                    </p>

                    <div className="case-card-fact">
                      <strong>{post.metric}</strong>
                      <span>{post.metricLabel}</span>
                    </div>
                  </div>

                  <div>
                    <h3>{post.title}</h3>
                    {post.layout === "big" && (
                      <p className="case-card-excerpt">{post.excerpt}</p>
                    )}
                    <span className="case-card-more">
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

