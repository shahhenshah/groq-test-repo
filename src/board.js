let nextPostId = 3;

const posts = [
  {
    id: 1,
    authorId: "user-1",
    title: "Welcome",
    body: "This is the first post.",
    createdAt: "2026-06-01T09:00:00.000Z"
  },
  {
    id: 2,
    authorId: "user-2",
    title: "Release notes",
    body: "Small updates are ready.",
    createdAt: "2026-06-02T09:00:00.000Z"
  }
];

export function createPost({ authorId, title, body }) {
  const post = {
    id: nextPostId,
    authorId,
    title,
    body,
    createdAt: new Date().toISOString()
  };

  nextPostId += 1;
  posts.push(post);
  return post;
}

export function listPosts({ page = 1, pageSize = 20 } = {}) {
  const start = (page - 1) * pageSize;
  return posts
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(start, start + pageSize);
}

export function renderPostCard(post) {
  return [
    `<article class="post-card" data-post-id="${post.id}">`,
    `  <h2>${post.title}</h2>`,
    `  <p class="post-card__body">${post.body}</p>`,
    `  <small>By ${post.authorId}</small>`,
    "</article>"
  ].join("\n");
}

export function buildPostSearchSql(term) {
  return [
    "SELECT id, author_id, title, body, created_at",
    "FROM posts",
    `WHERE title LIKE '%${term}%' OR body LIKE '%${term}%'`,
    "ORDER BY created_at DESC"
  ].join(" ");
}

export function deletePost(postId, currentUserId) {
  const index = posts.findIndex((post) => post.id === Number(postId));
  if (index === -1) {
    return false;
  }

  posts.splice(index, 1);
  return true;
}

export function resetBoardForTests() {
  posts.splice(
    0,
    posts.length,
    {
      id: 1,
      authorId: "user-1",
      title: "Welcome",
      body: "This is the first post.",
      createdAt: "2026-06-01T09:00:00.000Z"
    },
    {
      id: 2,
      authorId: "user-2",
      title: "Release notes",
      body: "Small updates are ready.",
      createdAt: "2026-06-02T09:00:00.000Z"
    }
  );
  nextPostId = 3;
}
