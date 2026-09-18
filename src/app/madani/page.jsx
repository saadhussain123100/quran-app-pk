'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

const MADANI_SURAH_NUMBERS = [2, 3, 4, 5, 8, 9, 13, 22, 24, 33, 47, 48, 49, 55, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66];

export default function MadaniPage() {
  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://api.alquran.cloud/v1/surah')
      .then(res => {
        const all = res.data.data || [];
        setSurahs(all.filter(s => MADANI_SURAH_NUMBERS.includes(Number(s.number))));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#e8f0e4] text-[#1a2e1a] p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#d4e8cc] border border-[#b8d4a8] text-xs font-bold">
          <ArrowLeft className="w-4 h-4 text-amber-500" /> Back to Home
        </Link>
      </div>
      <h1 className="text-3xl font-bold mb-6 text-amber-600">Madani Surahs (مدنی سورتیں)</h1>
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-amber-500" /></div>
      ) : (
        <div className="grid sm:grid-cols-3 gap-4">
          {surahs.map(s => (
            <div key={s.number} className="p-5 rounded-2xl bg-[#d4e8cc] border border-[#b8d4a8] flex justify-between items-center shadow-md">
              <div>
                <h3 className="font-bold text-sm">{s.englishName}</h3>
                <p className="text-xs text-gray-600">{s.numberOfAyahs} Ayahs</p>
              </div>
              <span className="font-arabic text-xl font-bold">{s.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}