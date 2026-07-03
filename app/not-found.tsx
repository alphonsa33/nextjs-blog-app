import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-5xl font-bold mb-4">
        404
      </h1>

      <p className="text-gray-400 mb-6">
        Page not found.
      </p>

      <Link
        href="/"
        className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Go Home
      </Link>
    </div>
  );
}