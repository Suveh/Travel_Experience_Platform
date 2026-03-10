"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">

      <h1 className="text-4xl font-bold mb-6">
        🌍 Travel Experience Platform
      </h1>

      <p className="mb-8 text-lg text-gray-600 text-center max-w-md">
        Discover amazing travel experiences shared by local guides around the world.
      </p>

      <div className="flex gap-4">

        <Link href="/register">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
            Register
          </button>
        </Link>

        <Link href="/login">
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg">
            Login
          </button>
        </Link>

        <Link href="/feed">
          <button className="bg-gray-800 text-white px-6 py-2 rounded-lg">
            View Experiences
          </button>
        </Link>

      </div>

    </div>
  );
}