"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-blue-600 text-white shadow">

      <h1 className="text-xl font-bold">Travel Experiences</h1>

      <div className="flex gap-4">

        <Link href="/feed">
          <button className="hover:underline">Feed</button>
        </Link>

        <Link href="/create">
          <button className="hover:underline">Create</button>
        </Link>

        <Link href="/login">
          <button className="bg-white text-blue-600 px-3 py-1 rounded">
            Login
          </button>
        </Link>

      </div>

    </nav>
  );
}