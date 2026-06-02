import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--paper)] px-5 text-[var(--ink)]">
      <div className="max-w-md border border-[var(--line)] bg-white p-8 text-center">
        <p className="text-sm text-[var(--muted)]">404</p>
        <h1 className="mt-3 text-3xl font-semibold">页面没有找到</h1>
        <p className="mt-4 leading-7 text-[var(--muted)]">
          这本书或章节可能已经被移走。返回书架重新选择一本小说。
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white hover:bg-[var(--teal)]"
        >
          返回首页
        </Link>
      </div>
    </main>
  );
}
