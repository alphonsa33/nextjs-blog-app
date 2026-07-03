import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        <h1 className="text-3xl font-bold text-white">
          🚀 My Blog
        </h1>

        <div className="space-x-8">
          <Link href="/" className="hover:text-blue-500 transition">
            Home
          </Link>

          <Link href="/" className="hover:text-blue-500 transition">
            Posts
          </Link>

          <Link href="/" className="hover:text-blue-500 transition">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}