"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";
import SearchBar from "./SearchBar";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function PostList({
  posts,
}: {
  posts: Post[];
}) {
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <BlogCard
            key={post.id}
            id={post.id}
            title={post.title}
            description={post.body}
          />
        ))}
      </div>
    </>
  );
}