import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookMarked, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getNovelBySlug, getNovels } from "@/lib/novels";

type NovelPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getNovels().map((novel) => ({ slug: novel.slug }));
}

export async function generateMetadata({ params }: NovelPageProps) {
  const { slug } = await params;
  const novel = getNovelBySlug(slug);
  return {
    title: novel ? `${novel.title} - 恐怖书架` : "小说不存在",
  };
}

export default async function NovelDetailPage({ params }: NovelPageProps) {
  const { slug } = await params;
  const novel = getNovelBySlug(slug);
  if (!novel) notFound();

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <section className="mx-auto w-full max-w-[1440px] px-5 py-6 sm:px-8 lg:px-12 lg:py-10">
        <Link className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--ink)]" href="/">
          <ArrowLeft aria-hidden="true" size={16} />
          返回书架
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr] xl:grid-cols-[380px_1fr]">
          <div className="self-start border border-[var(--line)] bg-white p-4">
            <div className="relative aspect-[3/4] overflow-hidden border border-[var(--line)] bg-[var(--paper-strong)]">
              <Image
                src={novel.cover}
                alt={`${novel.title} 封面`}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <div className="border-b border-[var(--line)] pb-8">
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="bg-[var(--teal)] px-3 py-1 text-white">
                  {novel.category}
                </span>
                <span className="border border-[var(--line)] px-3 py-1 text-[var(--muted)]">
                  {novel.status}
                </span>
                <span className="text-[var(--muted)]">
                  {novel.chapters.length} 章
                </span>
              </div>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                {novel.title}
              </h1>
              <p className="mt-3 text-lg text-[var(--muted)]">{novel.author}</p>
              <p className="mt-6 max-w-3xl text-lg leading-9 text-[var(--muted)]">
                {novel.summary}
              </p>
              <Link
                className="mt-8 inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white hover:bg-[var(--teal)]"
                href={`/novels/${novel.slug}/chapters/${novel.chapters[0]?.id}`}
              >
                开始阅读
                <ChevronRight aria-hidden="true" size={16} />
              </Link>
            </div>

            <section className="mt-8">
              <div className="mb-5 flex items-center gap-3">
                <BookMarked aria-hidden="true" size={20} />
                <h2 className="text-2xl font-semibold">章节目录</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {novel.chapters.map((chapter, index) => (
                  <Link
                    key={chapter.id}
                    className="group flex min-h-20 items-center justify-between border border-[var(--line)] bg-white px-4 py-3 hover:border-[var(--teal)]"
                    href={`/novels/${novel.slug}/chapters/${chapter.id}`}
                  >
                    <span>
                      <span className="block text-xs text-[var(--muted)]">
                        Chapter {index + 1}
                      </span>
                      <span className="mt-1 block font-medium text-[var(--ink)]">
                        {chapter.title}
                      </span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      size={18}
                      className="text-[var(--muted)] group-hover:text-[var(--teal)]"
                    />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
