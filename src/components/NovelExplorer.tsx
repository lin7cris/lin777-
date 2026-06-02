"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { filterNovels } from "@/lib/novels";
import type { NovelSummary } from "@/lib/types";

type NovelExplorerProps = {
  novels: NovelSummary[];
  categories: string[];
};

export function NovelExplorer({ novels, categories }: NovelExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filteredNovels = useMemo(
    () => filterNovels(novels, { query, category }),
    [novels, query, category],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr]">
      <aside className="self-start border border-[var(--line)] bg-white p-4 lg:sticky lg:top-6">
        <label className="block text-sm font-medium text-[var(--ink)]" htmlFor="novel-search">
          搜索
        </label>
        <div className="mt-3 flex items-center gap-3 border border-[var(--line)] bg-[var(--paper)] px-3 py-3">
          <Search aria-hidden="true" size={18} className="text-[var(--muted)]" />
          <input
            id="novel-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="书名、作者、简介"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[var(--muted)]"
          />
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
          <SlidersHorizontal aria-hidden="true" size={17} />
          分类
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["all", ...categories].map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={[
                  "border px-3 py-2 text-sm transition",
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                    : "border-[var(--line)] bg-white text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--ink)]",
                ].join(" ")}
              >
                {item === "all" ? "全部" : item}
              </button>
            );
          })}
        </div>
      </aside>

      <section aria-label="小说列表">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">小说列表</h2>
          <p className="text-sm text-[var(--muted)]">{filteredNovels.length} 本</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredNovels.map((novel) => (
            <Link
              key={novel.slug}
              href={`/novels/${novel.slug}`}
              className="group grid min-h-[260px] grid-cols-[112px_1fr] gap-4 border border-[var(--line)] bg-white p-4 transition hover:border-[var(--teal)] hover:shadow-[0_18px_45px_rgba(39,69,63,0.10)] sm:grid-cols-[132px_1fr]"
            >
              <div className="relative overflow-hidden border border-[var(--line)] bg-[var(--paper-strong)]">
                <Image
                  src={novel.cover}
                  alt={`${novel.title} 封面`}
                  fill
                  sizes="160px"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex min-w-0 flex-col">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-[var(--teal)] px-2 py-1 text-white">
                    {novel.category}
                  </span>
                  <span className="border border-[var(--line)] px-2 py-1 text-[var(--muted)]">
                    {novel.status}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[var(--ink)]">
                  {novel.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{novel.author}</p>
                <p className="mt-3 line-clamp-4 text-sm leading-7 text-[var(--muted)]">
                  {novel.summary}
                </p>
                <p className="mt-auto pt-4 text-sm font-medium text-[var(--teal)]">
                  {novel.chapterCount} 章 · 查看目录
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filteredNovels.length === 0 ? (
          <div className="border border-[var(--line)] bg-white p-8 text-center text-[var(--muted)]">
            没有找到匹配的小说。
          </div>
        ) : null}
      </section>
    </div>
  );
}
