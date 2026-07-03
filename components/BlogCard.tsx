import Link from "next/link";

interface BlogCardProps {
  id: number;
  title: string;
  description: string;
}

export default function BlogCard({
  id,
  title,
  description,
}: BlogCardProps) {
  return (
    <article className="bg-gray-900 rounded-xl border border-gray-700 p-6 shadow-lg hover:scale-105 hover:shadow-blue-500/20 transition duration-300">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {title}
      </h2>

      <p className="text-gray-400 mb-6">
        {description.slice(0, 100)}...
      </p>

      <Link
        href={`/blog/${id}`}
        aria-label={`Read more about ${title}`}
        className="inline-block bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition"
      >
        Read More
      </Link>
    </article>
  );
}