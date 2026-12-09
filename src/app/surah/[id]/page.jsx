'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, Loader2, BookMarked } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SurahDetailPage() {
  const params = useParams();
  const id = params.id;
  const [surahData, setSurahData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    axios.get(`https://api.alquran.cloud/v1/surah/${id}/quran-uthmani`)
      .then(res => {
        setSurahData(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-screen bg-[#e8f0e4] text-[#1a2e1a] p-4 sm:p-8 max-w-4xl mx-auto font-sans">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#d4e8cc] border border-[#b8d4a8] text-xs font-bold hover:bg-[#c5ddb8] transition">
          <ArrowLeft className="w-4 h-4 text-amber-500" /> Back to Home
        </Link>
        <Link href={`/?surah=${id}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-400 transition ml-2">
          Open in App Reader (Urdu Translation)
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <p className="text-xs font-bold text-gray-600">Loading Surah...</p>
        </div>
      ) : surahData ? (
        <div>
          <div className="p-6 sm:p-8 rounded-2xl bg-[#d4e8cc] border border-[#b8d4a8] text-center mb-6 shadow-xl">
            <h1 className="text-3xl sm:text-4xl font-bold font-arabic mb-2" dir="rtl">{surahData.name}</h1>
            <p className="text-sm font-bold text-amber-600">{surahData.englishName} — ({surahData.englishNameTranslation})</p>
            <p className="text-xs text-gray-600 mt-1">{surahData.revelationType} • {surahData.numberOfAyahs} Ayahs</p>
          </div>

          <div className="space-y-4">
            {surahData.ayahs.map(ayah => (
              <div key={ayah.number} className="p-6 rounded-2xl bg-[#d4e8cc]/60 border border-[#b8d4a8] shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <span className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-600 text-xs font-bold flex items-center justify-center">
                    {ayah.numberInSurah}
                  </span>
                </div>
                <p className="font-arabic text-2xl sm:text-3xl text-right leading-[2.6]" dir="rtl">{ayah.text}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 font-bold text-red-500">Surah not found.</div>
      )}
    </div>
  );
}