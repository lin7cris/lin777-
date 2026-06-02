import { BookOpenText } from "lucide-react";
import { NovelExplorer } from "@/components/NovelExplorer";
import { getCategories, getNovelSummaries } from "@/lib/novels";

export default function Home() {
  const novels = getNovelSummaries();
  const categories = getCategories();

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <section className="mx-auto flex w-full max-w-[1680px] flex-col gap-8 px-5 py-6 sm:px-8 lg:px-12 lg:py-10">
        <header className="flex flex-col gap-5 border-b border-[var(--line)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--muted)]">
              <BookOpenText aria-hidden="true" size={16} />
              林叔恐怖小说阅读中心
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              恐怖书架
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              从本地 JSON 读取小说数据，支持搜索、分类筛选、章节阅读、夜间模式和浏览器语音朗读。
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-sm text-[var(--muted)] sm:w-[360px]">
            <div className="border border-[var(--line)] bg-white p-4">
              <strong className="block text-2xl text-[var(--ink)]">
                {novels.length}
              </strong>
              本小说
            </div>
            <div className="border border-[var(--line)] bg-white p-4">
              <strong className="block text-2xl text-[var(--ink)]">
                {categories.length}
              </strong>
              个分类
            </div>
            <div className="border border-[var(--line)] bg-white p-4">
              <strong className="block text-2xl text-[var(--ink)]">0</strong>
              数据库
            </div>
          </div>
        </header>

        <NovelExplorer novels={novels} categories={categories} />
      </section>
    </main>
  );
}
