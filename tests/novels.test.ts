import test from "node:test";
import assert from "node:assert/strict";

import {
  filterNovels,
  getChapterContext,
  getNovelBySlug,
  getNovelSummaries,
} from "../src/lib/novels";

test("filterNovels searches title author summary and category", () => {
  const novels = getNovelSummaries();

  const searchResult = filterNovels(novels, { query: "星港", category: "all" });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0]?.slug, "xing-gang-ye-hang");

  const categoryResult = filterNovels(novels, { query: "", category: "悬疑" });
  assert.equal(categoryResult.length, 1);
  assert.equal(categoryResult[0]?.slug, "wu-sheng-dang-an");
});

test("getChapterContext returns current chapter with previous and next links", () => {
  const novel = getNovelBySlug("xing-gang-ye-hang");
  assert.ok(novel);

  const context = getChapterContext("xing-gang-ye-hang", "2");
  assert.ok(context);
  assert.equal(context.chapter.title, "第二章 玻璃海");
  assert.equal(context.previous?.id, "1");
  assert.equal(context.next?.id, "3");
});
