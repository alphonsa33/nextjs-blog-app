import Link from "next/link";
import type { Metadata } from "next";

async function getPost(id: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);

  return {
    title: post?.title || "Blog Post",
    description: post?.body?.slice(0, 120) || "Blog description",
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1>Post not found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto bg-gray-900 rounded-xl p-8 shadow-lg">
        <Link
          href="/"
          className="text-blue-400 hover:underline"
        >
          ← Back to Home
        </Link>

        <article>
          <h1 className="text-5xl font-bold mt-6 mb-8 capitalize">
            {post.title}
          </h1>

          <p className="text-lg text-gray-300 leading-9">
            {post.body}
          </p>
        </article>
      </div>
    </main>
  );
}