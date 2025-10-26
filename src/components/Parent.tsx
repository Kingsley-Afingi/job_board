"use client";

import PageContent from "@/app/content/page";
import { useState } from "react";

export default function Parent() {
  const [page, setPage] = useState("home");

  const buttonClass =
    "px-4 py-2 rounded-lg mx-2 text-white font-semibold transition-all duration-200";

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        🌐 Simple Page Switcher
      </h1>

      {/* Buttons */}
      <div className="flex gap-3 mb-10">
        <button
          className={`${buttonClass} ${
            page === "home" ? "bg-green-600" : "bg-green-400 hover:bg-green-600"
          }`}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={`${buttonClass} ${
            page === "about" ? "bg-blue-600" : "bg-blue-400 hover:bg-blue-600"
          }`}
          onClick={() => setPage("about")}
        >
          About
        </button>
        <button
          className={`${buttonClass} ${
            page === "contact"
              ? "bg-purple-600"
              : "bg-purple-400 hover:bg-purple-600"
          }`}
          onClick={() => setPage("contact")}
        >
          Contact
        </button>
      </div>

      {/* Render selected page */}
      <div className="bg-white shadow-lg p-8 rounded-2xl w-full max-w-md">
        <PageContent currentPage={page} />
      </div>
    </div>
  );
}
