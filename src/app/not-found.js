import Link from "next/link";

export const metadata = {
  title: "Page Not Found — Al-Quran Kareem",
  description: "Ye page nahi mila. Quran parhne ke liye home page par jayein.",
};

export default function NotFound() {
  return (
    <main
      dir="ltr"
      className="min-h-screen bg-[#e8f0e4] text-[#1a2e1a] flex flex-col items-center justify-center p-6 text-center font-sans"
    >
      <p className="font-arabic text-4xl font-bold text-amber-600 mb-3" dir="rtl">
        القرآن الكريم
      </p>
      <h1 className="text-3xl font-bold mb-2">404 — Page nahi mila</h1>
      <p className="text-sm text-[#4a6b4a] mb-6 max-w-sm">
        Jo page aap dhoond rahe hain wo mojood nahi hai. Quran, namaz ke auqat
        aur baqi features home page par hain.
      </p>
      <div className="flex gap-3 flex-wrap justify-center">
        <Link
          href="/"
          className="px-5 py-3 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-400 transition"
        >
          Home — Quran Parhein
        </Link>
        <Link
          href="/?surah=36"
          className="px-5 py-3 rounded-xl bg-[#d4e8cc] border border-[#b8d4a8] text-sm font-bold hover:bg-[#c5ddb8] transition"
        >
          Surah Yaseen Parhein
        </Link>
      </div>
    </main>
  );
}
