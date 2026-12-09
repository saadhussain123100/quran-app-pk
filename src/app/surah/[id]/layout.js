// Static export: pre-render all surah pages (required by output: 'export')
export function generateStaticParams() {
  return Array.from({ length: 114 }, (_, i) => ({ id: String(i + 1) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Surah ${id} — Read Online with Urdu Translation | قرآن پاک`,
    description: `Read and listen to Surah ${id} of the Holy Quran online with Urdu translation by Fateh Muhammad Jalandhari. Free, no ads.`,
    alternates: { canonical: `https://quran-app-pk.vercel.app/surah/${id}` },
    openGraph: {
      title: `Surah ${id} — Quran with Urdu Translation`,
      description: `Read Surah ${id} online with Urdu translation and audio recitation.`,
      url: `https://quran-app-pk.vercel.app/surah/${id}`,
      type: "article",
    },
  };
}

export default function Layout({ children }) {
  return children;
}
