'use client';
import React from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function NameDetailPage() {
  const params = useParams();
  const id = params.id;

  return (
    <div className="min-h-screen bg-[#e8f0e4] text-[#1a2e1a] p-4 sm:p-8 max-w-xl mx-auto font-sans">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#d4e8cc] border border-[#b8d4a8] text-xs font-bold hover:bg-[#c5ddb8] transition">
          <ArrowLeft className="w-4 h-4 text-amber-500" /> Back to Home
        </Link>
      </div>

      <div className="p-8 sm:p-12 rounded-2xl bg-[#d4e8cc] border border-[#b8d4a8] shadow-2xl text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 text-[10px] font-bold uppercase tracking-widest mb-4">
          <Star className="w-3.5 h-3.5" /> Asma Ul Husna #{id}
        </div>
        <h1 className="font-arabic text-5xl sm:text-7xl font-bold my-6 text-[#1a2e1a]" dir="rtl">الله</h1>
        <p className="text-sm font-bold uppercase tracking-widest text-amber-600">Name of Allah</p>
      </div>
    </div>
  );
}