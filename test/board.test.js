import assert from "node:assert/strict";
import test from "node:test";
import {
  buildPostSearchSql,
  createPost,
  deletePost,
  listPosts,
  renderPostCard,
  resetBoardForTests
} from "../src/board.js";

test("createPost adds a board post", () => {
  resetBoardForTests();

  const post = createPost({
    authorId: "user-3",
    title: "Question",
    body: "How should we test the review bot?"
  });

  assert.equal(post.id, 3);
  assert.equal(listPosts({ page: 1, pageSize: 10 }).length, 3);
});

test("renderPostCard returns a post card snippet", () => {
  resetBoardForTests();

  const html = renderPostCard({
    id: 10,
    authorId: "user-10",
    title: "Hello",
    body: "Plain text"
  });

  assert.match(html, /post-card/);
  assert.match(html, /Hello/);
});

test("buildPostSearchSql includes the search term", () => {
  const sql = buildPostSearchSql("release");

  assert.match(sql, /release/);
  assert.match(sql, /ORDER BY created_at DESC/);
});

test("deletePost removes an existing post", () => {
  resetBoardForTests();

  assert.equal(deletePost(1, "user-2"), true);
  assert.equal(listPosts({ page: 1, pageSize: 10 }).some((post) => post.id === 1), false);
});
