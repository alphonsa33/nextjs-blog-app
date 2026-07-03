"use client";

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">
        Something went wrong!
      </h1>

      <button
        onClick={() => reset()}
        className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Try Again
      </button>
    </div>
  );
}