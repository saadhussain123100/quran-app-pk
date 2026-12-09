// Static export: pre-render all name pages (required by output: 'export')
export function generateStaticParams() {
  return Array.from({ length: 99 }, (_, i) => ({ id: String(i + 1) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Name of Allah #${id} — 99 Names of Allah with Urdu Meaning`,
    description: `Allah ke 99 naamon mein se naam number ${id} — Arabic, transliteration aur Urdu meaning ke sath.`,
    alternates: { canonical: `https://quran-app-pk.vercel.app/name/${id}` },
    openGraph: {
      title: `99 Names of Allah — #${id}`,
      description: "Asma ul Husna with Urdu meanings.",
      url: `https://quran-app-pk.vercel.app/name/${id}`,
      type: "article",
    },
  };
}

export default function Layout({ children }) {
  return children;
}
