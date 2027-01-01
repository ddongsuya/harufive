"use client";

import { useEffect } from "react";
import { countPostView } from "@/lib/visitor-stats";

/** 글을 열면 조회수를 한 번 올린다. 화면에는 아무것도 그리지 않는다. */
export function PostViewCounter({ slug }: { slug: string }) {
  useEffect(() => countPostView(slug), [slug]);
  return null;
}
