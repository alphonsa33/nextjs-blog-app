import Navbar from "@/components/Navbar";
import PostList from "@/components/PostList";

async function getPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=9",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold">
            Welcome to My Blog 🚀
          </h1>

          <p className="text-gray-400 mt-6 text-xl max-w-3xl mx-auto">
            Learn React, Next.js, Tailwind CSS, JavaScript,
            and modern web development through simple tutorials.
          </p>

          <button className="mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl text-lg transition">
            Explore Posts
          </button>
        </section>

        <PostList posts={posts} />
      </main>

      <footer className="border-t border-gray-800 py-8 text-center text-gray-400">
        © 2026 My Blog • Built with Next.js & Tailwind CSS
      </footer>
    </div>
  );
}