"use client";
import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [platform, setPlatform] = useState("facebook");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    if (!idea.trim()) return;
    setLoading(true);
    setResult("");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea, platform }),
    });
    const data = await res.json();
    setResult(data.post || data.error);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mt-10 mb-2">محتوى</h1>
      <p className="text-zinc-400 mb-8">اكتب فكرتك، واحصل على منشور جاهز</p>

      <div className="w-full max-w-xl bg-zinc-900 rounded-2xl p-5">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="مثال: عرض خاص على البيتزا يوم الجمعة"
          className="w-full h-28 bg-zinc-800 rounded-xl p-3 outline-none resize-none"
        />
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="w-full mt-3 bg-zinc-800 rounded-xl p-3"
        >
          <option value="facebook">فيسبوك</option>
          <option value="instagram">إنستغرام</option>
          <option value="linkedin">لينكدإن</option>
        </select>
        <button
          onClick={generate}
          disabled={loading}
          className="w-full mt-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl p-3 font-bold"
        >
          {loading ? "جاري الإنشاء..." : "أنشئ المنشور"}
        </button>
      </div>

      {result && (
        <div className="w-full max-w-xl mt-5 bg-zinc-900 rounded-2xl p-5 whitespace-pre-wrap">
          {result}
        </div>
      )}
    </main>
  );
}
