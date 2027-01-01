import type { PostSummary } from "./posts";
import { categoryName } from "./site";

const TITLE_BOOST = 3;

/**
 * 띄어 쓴 단어가 모두 들어 있는 글을 찾는다. 없으면 오류 문장을 통째로 붙여 넣은
 * 것으로 보고, 겹치는 단어가 많은 글부터 보여 준다.
 */
export function searchPosts(posts: PostSummary[], query: string): PostSummary[] {
  const words = query
    .toLowerCase()
    .split(/[\s"'“”‘’.,]+/)
    .filter(Boolean);
  if (words.length === 0) return posts;

  const indexed = posts.map((post) => ({
    post,
    text: [
      post.title,
      post.description,
      post.tags.join(" "),
      categoryName(post.category),
      post.cover,
    ]
      .join(" ")
      .toLowerCase(),
  }));

  const exact = indexed.filter(({ text }) =>
    words.every((word) => text.includes(word)),
  );
  if (exact.length > 0) return exact.map(({ post }) => post);

  // 드문 단어일수록, 제목에 있을수록 점수를 높게 준다.
  const weights = words
    .filter((word) => word.length > 1)
    .map((word) => ({
      word,
      weight: Math.log(
        posts.length /
          (indexed.filter(({ text }) => text.includes(word)).length || 1) +
          1,
      ),
    }));
  const scoreOf = (title: string, text: string) =>
    weights.reduce((sum, { word, weight }) => {
      if (title.includes(word)) return sum + weight * TITLE_BOOST;
      return text.includes(word) ? sum + weight : sum;
    }, 0);

  return indexed
    .map(({ post, text }) => ({
      post,
      score: scoreOf(post.title.toLowerCase(), text),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ post }) => post);
}
