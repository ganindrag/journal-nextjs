"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
import toast, { Toaster } from "react-hot-toast";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function Home() {
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const textOnly = content.replace(/<[^>]+>/g, "").trim();
  const wordCount = textOnly ? textOnly.split(/\s+/).length : 0;
  const charCount = textOnly.length;

  async function handleSubmit() {
    if (!content.trim()) {
      toast.error("Journal content cannot be empty.");
      return;
    }

    setSubmitting(true);
    const res = await fetch("/api/journals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (res.ok) {
      toast.success("Journal saved successfully!");
      setContent("");
    } else {
      toast.error("Failed to save journal.");
    }

    setSubmitting(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <Toaster position="top-center" />
      <h1 className="text-2xl font-bold text-center">📝 Write Journal</h1>
      <ReactQuill value={content} onChange={setContent} />
      <div className="flex justify-between text-sm text-gray-500">
        <span>{wordCount} words</span>
        <span>{charCount} characters</span>
      </div>
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white p-2 rounded"
      >
        {submitting ? "Saving..." : "Save Journal"}
      </button>
    </div>
  );
}
