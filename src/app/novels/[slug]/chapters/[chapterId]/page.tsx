import { notFound } from "next/navigation";
import { ReaderPanel } from "@/components/ReaderPanel";
import { getChapterContext, getNovels } from "@/lib/novels";

type ChapterPageProps = {
  params: Promise<{ slug: string; chapterId: string }>;
};

export function generateStaticParams() {
  return getNovels().flatMap((novel) =>
    novel.chapters.map((chapter) => ({
      slug: novel.slug,
      chapterId: chapter.id,
    })),
  );
}

export async function generateMetadata({ params }: ChapterPageProps) {
  const { slug, chapterId } = await params;
  const context = getChapterContext(slug, chapterId);
  return {
    title: context
      ? `${context.chapter.title} - ${context.novel.title}`
      : "章节不存在",
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug, chapterId } = await params;
  const context = getChapterContext(slug, chapterId);
  if (!context) notFound();

  const chapterText = context.chapter.content.join("\n\n");

  return (
    <ReaderPanel
      novelTitle={context.novel.title}
      chapterTitle={context.chapter.title}
      paragraphs={context.chapter.content}
      speechText={`${context.novel.title}。${context.chapter.title}。${chapterText}`}
      backHref={`/novels/${context.novel.slug}`}
      previousHref={
        context.previous
          ? `/novels/${context.novel.slug}/chapters/${context.previous.id}`
          : null
      }
      nextHref={
        context.next
          ? `/novels/${context.novel.slug}/chapters/${context.next.id}`
          : null
      }
    />
  );
}
