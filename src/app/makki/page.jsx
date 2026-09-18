'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

const MAKKI_SURAH_NUMBERS = [1, 6, 7, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 23, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 50, 51, 52, 53, 54, 56, 67, 68, 69, 70, 71, 72, 73, 74, 75, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 111, 112, 113, 114];

export default function MakkiPage() {
  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://api.alquran.cloud/v1/surah')
      .then(res => {
        const all = res.data.data || [];
        setSurahs(all.filter(s => MAKKI_SURAH_NUMBERS.includes(Number(s.number))));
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
      <h1 className="text-3xl font-bold mb-6 text-amber-600">Makki Surahs (مکی سورتیں)</h1>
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