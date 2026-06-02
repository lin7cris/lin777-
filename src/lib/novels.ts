import novelsData from "../../data/novels.json";
import type { ChapterContext, Novel, NovelSummary } from "./types";

const novels = novelsData.novels as Novel[];

export function getNovels(): Novel[] {
  return novels;
}

export function getNovelSummaries(): NovelSummary[] {
  return novels.map(({ chapters, ...novel }) => ({
    ...novel,
    chapterCount: chapters.length,
  }));
}

export function getCategories(): string[] {
  return Array.from(new Set(novels.map((novel) => novel.category)));
}

export function getNovelBySlug(slug: string): Novel | null {
  return novels.find((novel) => novel.slug === slug) ?? null;
}

export function filterNovels(
  source: NovelSummary[],
  options: { query: string; category: string },
): NovelSummary[] {
  const query = options.query.trim().toLocaleLowerCase();

  return source.filter((novel) => {
    const matchesCategory =
      options.category === "all" || novel.category === options.category;
    const searchable = [
      novel.title,
      novel.author,
      novel.category,
      novel.status,
      novel.summary,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesCategory && (!query || searchable.includes(query));
  });
}

export function getChapterContext(
  slug: string,
  chapterId: string,
): ChapterContext | null {
  const novel = getNovelBySlug(slug);
  if (!novel) return null;

  const chapterIndex = novel.chapters.findIndex(
    (chapter) => chapter.id === chapterId,
  );
  if (chapterIndex === -1) return null;

  return {
    novel,
    chapter: novel.chapters[chapterIndex],
    previous: novel.chapters[chapterIndex - 1] ?? null,
    next: novel.chapters[chapterIndex + 1] ?? null,
  };
}
