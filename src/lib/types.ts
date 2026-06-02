export type Chapter = {
  id: string;
  title: string;
  content: string[];
};

export type Novel = {
  slug: string;
  title: string;
  author: string;
  category: string;
  status: string;
  cover: string;
  summary: string;
  chapters: Chapter[];
};

export type NovelSummary = Omit<Novel, "chapters"> & {
  chapterCount: number;
};

export type ChapterContext = {
  novel: Novel;
  chapter: Chapter;
  previous: Chapter | null;
  next: Chapter | null;
};
