"use client";
import { useState } from "react";

const posts = [
  {
    id: 1,
    title: "What Living in 3 Countries Taught Me About Identity",
    excerpt: "Mongolia gave me my roots. Shanghai gave me my edge. New York gave me my ambition. But somewhere between three cities and three languages, I had to figure out who I actually was.",
    category: "Life & Personal",
    date: "Feb 10, 2026",
    readTime: "4 min read",
  },
  {
    id: 2,
    title: "What Nobody Tells You About Being a CS Major Who Loves Fashion",
    excerpt: "People look at you funny. Your CS friends think it's frivolous. Your fashion friends think it's nerdy. And you're just sitting there knowing that the best products in the world live exactly at this intersection.",
    category: "Tech & Coding",
    date: "Jan 22, 2026",
    readTime: "3 min read",
  },
  {
    id: 3,
    title: "Shanghai: A Love Story I Didn't See Coming",
    excerpt: "I arrived in Shanghai convinced I'd hate it. The pollution, the crowds, the language barrier. Three years later, leaving felt like losing a part of myself I didn't know I had.",
    category: "Travel",
    date: "Jan 5, 2026",
    readTime: "5 min read",
  },
];

const categories = ["All Posts", "Tech & Coding", "Life & Personal", "Business & Career", "Fashion & Style", "Travel"];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All Posts");
  const [search, setSearch] = useState("");

  const filtered = posts.filter((post) => {
    const matchesCategory = activeCategory === "All Posts" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* OPENER */}
      <section className="px-12 pt-40 pb-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Blog</p>
        <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[1.0] tracking-tight">
          Thoughts,<br />
          <em className="text-[#9a9a97]">written down.</em>
        </h1>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SEARCH + FILTER */}
      <section className="px-12 py-10 max-w-[1100px] mx-auto flex flex-col gap-6">

        {/* Search */}
        <div className="flex items-center gap-3 border border-[#e8e7e3] rounded-full px-5 py-3 bg-white max-w-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9a9a97" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Type here to search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-[0.82rem] text-[#0e0e0e] placeholder-[#9a9a97] outline-none w-full"
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[0.75rem] px-4 py-1.5 rounded-full transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#0e0e0e] text-white"
                  : "border border-[#e8e7e3] text-[#9a9a97] hover:text-[#0e0e0e] hover:border-[#0e0e0e]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="px-12 pb-28 max-w-[1100px] mx-auto">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-[1.5rem] text-[#9a9a97]">No posts found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <article
                key={post.id}
                className={`rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300 cursor-pointer ${
                  i === 0 ? "bg-[#0e0e0e]" : "bg-white border border-[#e8e7e3]"
                }`}
              >
                {/* Placeholder image */}
                <div className={`w-full h-44 flex-shrink-0 ${
                  i === 0
                    ? "bg-gradient-to-br from-[#2e2e2e] to-[#1a1a1a]"
                    : i === 1
                    ? "bg-gradient-to-br from-[#d4d2cc] to-[#9a9893]"
                    : "bg-gradient-to-br from-[#c8c6c0] to-[#b8b5ae]"
                }`} />

                {/* Content */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[0.65rem] tracking-[0.1em] uppercase ${i === 0 ? "text-[#9a9a97]" : "text-[#9a9a97]"}`}>
                        {post.date}
                      </span>
                      <span className={`text-[#9a9a97]`}>·</span>
                      <span className={`text-[0.65rem] ${i === 0 ? "text-[#9a9a97]" : "text-[#9a9a97]"}`}>
                        {post.readTime}
                      </span>
                    </div>
                    <span className={`text-[0.65rem] tracking-[0.08em] uppercase border rounded-full px-2.5 py-0.5 ${
                      i === 0 ? "border-[#3a3a3a] text-[#9a9a97]" : "border-[#e8e7e3] text-[#9a9a97]"
                    }`}>
                      {post.category}
                    </span>
                  </div>

                  <h2 className={`font-serif text-[1.05rem] leading-snug ${i === 0 ? "text-white" : "text-[#0e0e0e]"}`}>
                    {post.title}
                  </h2>

                  <p className={`text-[0.78rem] font-light leading-relaxed flex-1 ${i === 0 ? "text-[#9a9a97]" : "text-[#4a4a47]"}`}>
                    {post.excerpt}
                  </p>

                  <a
                    href={`/blog/${post.id}`}
                    className={`text-[0.75rem] font-medium mt-2 hover:opacity-70 transition-opacity ${
                      i === 0 ? "text-white" : "text-[#0e0e0e]"
                    }`}
                  >
                    Read more →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}