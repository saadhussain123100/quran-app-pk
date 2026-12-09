// Static export: pre-render all parah pages (required by output: 'export')
export function generateStaticParams() {
  return Array.from({ length: 30 }, (_, i) => ({ id: String(i + 1) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Parah ${id} (Juz ${id}) — Read Quran Online | پارہ ${id}`,
    description: `Read Parah ${id} (Juz ${id}) of the Holy Quran online with Urdu translation. Free Quran app Pakistan.`,
    alternates: { canonical: `https://quran-app-pk.vercel.app/parah/${id}` },
    openGraph: {
      title: `Parah ${id} — Read Quran Online`,
      description: `Read Juz ${id} of the Holy Quran with Urdu translation.`,
      url: `https://quran-app-pk.vercel.app/parah/${id}`,
      type: "article",
    },
  };
}

export default function Layout({ children }) {
  return children;
}
