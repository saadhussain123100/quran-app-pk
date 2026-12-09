'use client';

import { HERO_MOSQUE, RAMADAN_BG, QURAN_REHAL } from './bg-images';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Search,
  Download,
  BookOpen,
  Grid,
  X,
  Clock,
  Sparkles,
  Calendar,
  Home,
  Building2,
  Flame,
  Bookmark,
  Languages,
  Loader2,
  Volume2,
  Menu,
  Moon,
  Star,
  Heart,
  RotateCcw,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Sun,
  CheckCircle2,
  Compass,
  RotateCw,
  FastForward,
  Rewind,
  Smile,
  Frown,
  Shield,
  Award,
  ZapOff,
  Zap,
  AlertTriangle,
  RefreshCw,
  Check,
  Bell,
  Info,
  ArrowLeft,
  MapPin,
  Bot,
  Send,
  Settings,
  BookMarked,
  BookmarkCheck,
  BookOpenCheck,
  Landmark,
  MoonStar,
  Sparkle,
  HeartHandshake,
  Lightbulb,
  Compass as CompassIcon,
  Droplets,
  Leaf,
  ChevronDown,
  Hand,
  HandHeart,
  Waves,
  CircleDot,
  Footprints,
  PersonStanding,
  ChevronsRight,
  ListChecks,
  ScrollText,
  Gem,
  Crown,
  Flower2,
  Wind,
  CloudSun,
  Book,
  Library,
  Notebook,
  PenLine,
  Type,
  HelpCircle,
  MessageCircle,
  MessagesSquare,
  SendHorizonal,
  Sparkles as SparklesIcon,
} from 'lucide-react';
import axios from 'axios';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { App } from '@capacitor/app';

/* =========================================================
    CITIES DATABASE FOR PRAYER TIMES
========================================================= */

const CITIES_LIST = [
  { city: 'Faisalabad', country: 'Pakistan', label: 'فیصل آباد (Faisalabad)', lat: 31.4504, lng: 73.135 },
  { city: 'Lahore', country: 'Pakistan', label: 'لاہور (Lahore)', lat: 31.5497, lng: 74.3436 },
  { city: 'Karachi', country: 'Pakistan', label: 'کراچی (Karachi)', lat: 24.8608, lng: 67.0011 },
  { city: 'Islamabad', country: 'Pakistan', label: 'اسلام آباد (Islamabad)', lat: 33.7294, lng: 73.0931 },
  { city: 'Rawalpindi', country: 'Pakistan', label: 'راولپنڈی (Rawalpindi)', lat: 33.5651, lng: 73.0169 },
  { city: 'Peshawar', country: 'Pakistan', label: 'پشاور (Peshawar)', lat: 34.0151, lng: 71.5249 },
  { city: 'Quetta', country: 'Pakistan', label: 'کوئٹہ (Quetta)', lat: 30.1798, lng: 66.975 },
  { city: 'Multan', country: 'Pakistan', label: 'ملتان (Multan)', lat: 30.1575, lng: 71.5249 },
  { city: 'Gujranwala', country: 'Pakistan', label: 'گوجرانوالہ (Gujranwala)', lat: 32.1877, lng: 74.1945 },
  { city: 'Sialkot', country: 'Pakistan', label: 'سیالکوٹ (Sialkot)', lat: 32.4945, lng: 74.5229 },
  { city: 'Makkah', country: 'Saudi Arabia', label: 'مکہ مکرمہ (Makkah)', lat: 21.3891, lng: 39.8579 },
  { city: 'Madinah', country: 'Saudi Arabia', label: 'مدینہ منورہ (Madinah)', lat: 24.5247, lng: 39.5692 },
  { city: 'Riyadh', country: 'Saudi Arabia', label: 'ریاض (Riyadh)', lat: 24.7136, lng: 46.6753 },
  { city: 'Dubai', country: 'United Arab Emirates', label: 'دبئی (Dubai)', lat: 25.2048, lng: 55.2708 },
  { city: 'London', country: 'United Kingdom', label: 'لندن (London)', lat: 51.5074, lng: -0.1278 },
  { city: 'New York', country: 'United States', label: 'نیویارک (New York)', lat: 40.7128, lng: -74.006 },
];

/* =========================================================
    NAMAZ KA TAREEQA - STEP BY STEP
========================================================= */

const NAMAZ_STEPS = [
  {
    step: 1,
    title: 'نیّت اور تکبیرِ تحریمہ',
    arabic: 'اللَّهُ أَكْبَرُ',
    urdu: 'دل میں نماز کی نیت کریں، پھر دونوں ہاتھ کانوں تک اٹھا کر "اللہ اکبر" کہیں۔',
    icon: HandHeart,
    details: 'نیت کا مطلب ہے کہ دل میں یہ عزم ہو کہ میں فلاں نماز اللہ کی رضا کے لیے پڑھ رہا ہوں۔',
  },
  {
    step: 2,
    title: 'قیام اور ثناء',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
    urdu: 'دونوں ہاتھ باندھیں اور ثناء پڑھیں۔',
    icon: PersonStanding,
    details: 'ناف کے نیچے ہاتھ باندھنا سنت ہے۔',
  },
  {
    step: 3,
    title: 'سورۃ الفاتحہ',
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۔۔۔',
    urdu: 'سورۃ الفاتحہ پڑھیں، پھر کوئی سورت یا تین آیات۔',
    icon: BookMarked,
    details: 'فاتحہ ہر رکعت میں پڑھنا ضروری ہے۔',
  },
  {
    step: 4,
    title: 'رکوع',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    urdu: 'اللہ اکبر کہہ کر جھکیں، گھٹنوں پر ہاتھ رکھیں، تین بار تسبیح پڑھیں۔',
    icon: ChevronsRight,
    details: 'رکوع میں پیٹھ سیدھی رکھیں۔',
  },
  {
    step: 5,
    title: 'قومہ اور سجدہ',
    arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۔۔۔ سُبْحَانَ رَبِّيَ الْأَعْلَى',
    urdu: 'رکوع سے اٹھ کر سیدھے کھڑے ہوں، پھر سجدہ کریں اور تین بار تسبیح پڑھیں۔',
    icon: CircleDot,
    details: 'سجدہ میں پیشانی، ناک، دونوں ہاتھ، گھٹنے اور پاؤں کے پنجے زمین پر لگیں۔',
  },
  {
    step: 6,
    title: 'تشہد اور سلام',
    arabic: 'التَّحِيَّاتُ لِلَّهِ ۔۔۔ السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    urdu: 'آخری قعدہ میں تشہد، درود، دعا پڑھیں، پھر دائیں بائیں سلام پھیریں۔',
    icon: CheckCircle2,
    details: 'سلام پھیرنے سے نماز مکمل ہو جاتی ہے۔',
  },
];

/* =========================================================
    WAZU KA TAREEQA - STEP BY STEP
========================================================= */

const WAZU_STEPS = [
  {
    step: 1,
    title: 'نیت اور بسم اللہ',
    arabic: 'بِسْمِ اللَّهِ',
    urdu: 'دل میں وضو کی نیت کریں اور "بسم اللہ" پڑھیں۔',
    icon: Droplets,
    details: 'وضو کی نیت کرنا سنت ہے۔',
  },
  {
    step: 2,
    title: 'دونوں ہاتھ دھونا',
    arabic: '',
    urdu: 'دونوں ہاتھ کلائیوں سمیت تین بار دھوئیں۔',
    icon: Hand,
    details: 'پہلے دائیں ہاتھ کو تین بار، پھر بائیں ہاتھ کو تین بار دھوئیں۔',
  },
  {
    step: 3,
    title: 'کلی کرنا',
    arabic: '',
    urdu: 'تین بار کلی کریں۔',
    icon: Waves,
    details: 'روزے کی حالت میں کلی کرتے وقت خیال رکھیں۔',
  },
  {
    step: 4,
    title: 'ناک میں پانی ڈالنا',
    arabic: '',
    urdu: 'تین بار ناک میں پانی چڑھائیں اور صاف کریں۔',
    icon: Wind,
    details: 'ناک کے نرم حصے تک پانی پہنچانا ضروری ہے۔',
  },
  {
    step: 5,
    title: 'چہرہ دھونا',
    arabic: '',
    urdu: 'پیشانی کے بالوں سے ٹھوڑی تک اور ایک کان سے دوسرے کان تک چہرہ تین بار دھوئیں۔',
    icon: Smile,
    details: 'چہرہ دھونا وضو کا فرض ہے۔',
  },
  {
    step: 6,
    title: 'دونوں بازو دھونا',
    arabic: '',
    urdu: 'دائیں بازو کو کہنی سمیت تین بار، پھر بائیں بازو کو تین بار دھوئیں۔',
    icon: PersonStanding,
    details: 'کہنی سمیت دھونا ضروری ہے۔',
  },
  {
    step: 7,
    title: 'مسح سر',
    arabic: '',
    urdu: 'گیلے ہاتھوں سے پورے سر کا مسح کریں۔',
    icon: HandHeart,
    details: 'ایک بار مسح کرنا فرض ہے۔',
  },
  {
    step: 8,
    title: 'کانوں کا مسح',
    arabic: '',
    urdu: 'شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے باہر مسح کریں۔',
    icon: Waves,
    details: 'کانوں کا مسح سنت ہے۔',
  },
  {
    step: 9,
    title: 'دونوں پاؤں دھونا',
    arabic: '',
    urdu: 'دائیں پاؤں کو ٹخنوں سمیت تین بار، پھر بائیں پاؤں کو تین بار دھوئیں۔',
    icon: Footprints,
    details: 'ٹخنوں سمیت دھونا ضروری ہے۔',
  },
  {
    step: 10,
    title: 'کلمہ شہادت',
    arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    urdu: 'وضو کے بعد کلمہ شہادت پڑھیں۔',
    icon: Star,
    details: 'وضو کے بعد دعا پڑھنا سنت ہے۔',
  },
];

/* =========================================================
    MOOD-BASED QURANIC VERSES DATABASE
========================================================= */

const MOOD_VERSES = [
  {
    id: 'sad',
    label: 'غمگین یا اداس',
    icon: Frown,
    color: 'from-amber-500/10 via-white/5 to-transparent border-amber-500/20',
    arabic: 'لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا',
    urdu: 'پریشان نہ ہو، بے شک اللہ ہمارے ساتھ ہے۔',
    surah: 'التوبہ (40)',
  },
  {
    id: 'anxious',
    label: 'بے چین یا پریشان',
    icon: ZapOff,
    color: 'from-amber-500/10 via-white/5 to-transparent border-amber-500/20',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    urdu: 'خبردار! اللہ کے ذکر سے ہی دلوں کو اطمینان ملتا ہے۔',
    surah: 'الرعد (28)',
  },
  {
    id: 'grateful',
    label: 'شکرگزار',
    icon: Smile,
    color: 'from-amber-500/10 via-white/5 to-transparent border-amber-500/20',
    arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    urdu: 'اگر تم شکر ادا کرو گے تو میں تمہیں اور زیادہ دوں گا۔',
    surah: 'ابراہیم (7)',
  },
  {
    id: 'fear',
    label: 'خوف یا ڈر',
    icon: Shield,
    color: 'from-amber-500/10 via-white/5 to-transparent border-amber-500/20',
    arabic: 'فَاللَّهُ خَيْرٌ حَافِظًا ۖ وَهُوَ أَرْحَمُ الرَّاحِمِينَ',
    urdu: 'پس اللہ ہی بہترین محافظ ہے اور وہ سب سے زیادہ رحم فرمانے والا ہے۔',
    surah: 'یوسف (64)',
  },
];

/* =========================================================
    DAILY HADITH VERIFIED POOL
========================================================= */

const DAILY_HADITH_POOL = [
  {
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    urdu: "تم میں سے بہترین شخص وہ ہے جو قرآن سیکھے اور سکھائے۔",
    source: "صحیح البخاری (5027)",
    book: "Sahih Al-Bukhari"
  },
  {
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    urdu: "اعمال کا دارومدار صرف نیتوں پر ہے۔",
    source: "صحیح البخاری (1)",
    book: "Sahih Al-Bukhari"
  },
  {
    arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    urdu: "جو شخص علم کی تلاش میں کسی راستے پر چلتا ہے، اللہ تعالیٰ اس کے لیے جنت کا راستہ آسان فرما دیتا ہے۔",
    source: "صحیح مسلم (2699)",
    book: "Sahih Muslim"
  },
  {
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    urdu: "مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔",
    source: "صحیح البخاری (10)",
    book: "Sahih Al-Bukhari"
  },
  {
    arabic: "لاَ يَرْحَمُ اللَّهُ مَنْ لاَ يَرْحَمُ النَّاسَ",
    urdu: "اللہ تعالیٰ اس شخص پر رحم نہیں فرماتا جو لوگوں پر رحم نہیں کرتا۔",
    source: "صحیح البخاری (7376)",
    book: "Sahih Al-Bukhari"
  },
  {
    arabic: "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    urdu: "دعا ہی اصل عبادت ہے۔",
    source: "جامع الترمذی (2969)",
    book: "Jami At-Tirmidhi"
  },
  {
    arabic: "الطَّهُورُ شَطْرُ الإِيمَانِ",
    urdu: "پاگیزگی اور صفائی آدھا ایمان ہے۔",
    source: "صحیح مسلم (223)",
    book: "Sahih Muslim"
  }
];

/* =========================================================
    HEALING & SHIFA DATABASE
========================================================= */

const HEALING_DATA = [
  {
    id: 1,
    category: 'ayat',
    title: 'آیتِ شفا (سورۃ التوبہ)',
    arabic: 'وَيَشْفِ صُدُورَ قَوْمٍ مُّؤْمِنِينَ',
    urdu: 'اور مسلمانوں کے سینوں کو شفا (اور تسکین) دے گا۔',
    source: 'سورۃ التوبہ (14)',
    benefit: 'دل کے سکون اور اللہ کی رحمت کی امید کے لیے یہ آیت پڑھیں۔'
  },
  {
    id: 2,
    category: 'ayat',
    title: 'حضرت ایوب علیہ السلام کی دعا',
    arabic: 'وَأَيُّوبَ إِذْ نَادَى رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ',
    urdu: 'اور ایوب (علیہ السلام) کو جب انہوں نے اپنے رب کو پکارا کہ مجھے تکلیف پہنچی ہے اور تو سب سے بڑھ کر رحم کرنے والا ہے۔',
    source: 'سورۃ الانبیاء (83)',
    benefit: 'طویل بیماری اور جسمانی تکلیف کے وقت کثرت سے پڑھنے کی دعا۔'
  },
  {
    id: 3,
    category: 'ayat',
    title: 'شفاء الصدور',
    arabic: 'يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ',
    urdu: 'اے لوگو! تمہارے پاس تمہارے رب کی طرف سے نصیحت آ چکی ہے اور جو دلوں میں (بیماریاں) ہیں ان کے لیے شفا ہے۔',
    source: 'سورۃ یونس (57)',
    benefit: 'دل کی بے چینی میں اللہ کے کلام سے سکون حاصل کرنے کے لیے۔'
  },
  {
    id: 4,
    category: 'ayat',
    title: 'شفاء مطلق',
    arabic: 'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ',
    urdu: 'اور جب میں بیمار ہوتا ہوں تو وہی مجھے شفا دیتا ہے۔',
    source: 'سورۃ الشعراء (80)',
    benefit: 'حضرت ابراہیم علیہ السلام کا توکل — دوا کے ساتھ شفاء الٰہی کا یقین۔'
  },
  {
    id: 5,
    category: 'ayat',
    title: 'شفا اور رحمت',
    arabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ',
    urdu: 'اور ہم قرآن میں وہ چیز نازل کرتے ہیں جو ایمان والوں کے لیے شفا اور رحمت ہے۔',
    source: 'سورۃ الإسراء (82)',
    benefit: 'قرآن پاک کی تلاوت دل کے سکون اور شفا کی دعا کے لیے۔'
  },
  {
    id: 6,
    category: 'hadith',
    title: 'نبوی دعا (صحیح البخاری)',
    arabic: 'أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    urdu: 'اے لوگوں کے رب! اس تکلیف کو دور کر دے اور شفا عطا فرما، تو ہی شفا دینے والا ہے، تیری ہی شفا شفا ہے جو کسی بیماری کو باقی نہیں چھوڑتی۔',
    source: 'صحیح البخاری (5742)',
    benefit: 'مریض پر ہاتھ رکھ کر دم کرنے کی مسنون دعا۔'
  },
  {
    id: 7,
    category: 'hadith',
    title: 'تین بار درد کی جگہ دعا',
    arabic: 'بِسْمِ اللَّهِ (تین بار) — أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سات بار)',
    urdu: 'اللہ کے نام سے (تین بار)، اور میں اللہ کی پناہ مانگتا ہوں اور اس کی قدرت کی اس چیز کے شر سے جو میں پا رہا ہوں اور جس سے ڈر رہا ہوں (سات بار)۔',
    source: 'صحیح مسلم (2202)',
    benefit: 'جسم میں کسی بھی حصے پر درد یا تکلیف کی صورت میں پڑھنے کا مسنون طریقہ۔'
  }
];

/* =========================================================
    HELPERS & DATA
========================================================= */

const formatTo12Hour = (time24) => {
  if (!time24) return '--:--';
  const cleanTime = String(time24).trim().split(' ')[0];
  let [hours, minutes] = cleanTime.split(':');
  hours = parseInt(hours, 10);
  if (Number.isNaN(hours)) return time24;
  const ampm = hours >= 12 ? 'PM' : 'AM';
  if (hours === 0) hours = 12;
  else if (hours > 12) hours = hours - 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
};

const playAllahHuAkbarSound = () => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.frequency.value = 523.25;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    oscillator.start();
    setTimeout(() => {
      oscillator.stop();
      audioCtx.close();
    }, 400);
  } catch (e) {
    console.log('Sound error:', e);
  }
};

const playTasbeehClickSound = () => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (e) {}
};

const triggerHapticFeedback = async () => {
  if (Capacitor.isNativePlatform()) {
    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch (e) {}
  } else if (typeof window !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(20);
  }
};

// ✅ IMPORTANT: Request permission for notifications
const requestMobileNotificationPermission = async () => {
  if (!Capacitor.isNativePlatform()) {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch (e) {}
    }
    return true;
  }
  
  try {
    const permStatus = await LocalNotifications.checkPermissions();
    if (permStatus.display === 'granted') {
      try {
        await LocalNotifications.createChannel({
          id: 'prayer_alarm_channel',
          name: 'Prayer Alarms',
          description: 'Namaz ke waqt ki notification - with Azan sound',
          importance: 5,
          sound: 'azan_beep.mp3',
          vibration: true,
          visibility: 1,
          lights: true,
          lightColor: '#F59E0B',
        });
      } catch (e) {}
      return true;
    }
    
    if (permStatus.display === 'denied') {
      return false;
    }
    
    const result = await LocalNotifications.requestPermissions();
    if (result.display === 'granted') {
      try {
        await LocalNotifications.createChannel({
          id: 'prayer_alarm_channel',
          name: 'Prayer Alarms',
          description: 'Namaz ke waqt ki notification - with Azan sound',
          importance: 5,
          sound: 'azan_beep.mp3',
          vibration: true,
          visibility: 1,
          lights: true,
          lightColor: '#F59E0B',
        });
      } catch (e) {}
      return true;
    }
    return false;
  } catch (error) {
    return false;
  }
};

/* =========================================================
    ✅ SCHEDULE ALL PRAYER NOTIFICATIONS - WORKS EVEN WHEN APP IS CLOSED
========================================================= */

// Browser/PWA notification with Quran App branding (icon + short title).
// Note: Chrome still shows the site origin in small text — that part is
// controlled by the browser and cannot be removed by website code.
const showBrowserNotification = async (title, body, tag) => {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;
  const options = {
    body,
    icon: '/icon.png',
    badge: '/icon.png',
    tag: tag || 'quran-app-notification',
    requireInteraction: true,
    vibrate: [200, 100, 200],
  };
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.showNotification) { await reg.showNotification(title, options); return; }
    }
  } catch (e) {}
  try { new Notification(title, options); } catch (e) {}
};

const scheduleAllPrayerNotifications = async (prayerTimesData, alarmsData, cityName) => {
  if (!Capacitor.isNativePlatform()) return;
  if (!prayerTimesData) return;

  try {
    // Cancel all existing scheduled notifications first
    const pending = await LocalNotifications.pending();
    if (pending.notifications.length > 0) {
      await LocalNotifications.cancel({
        notifications: pending.notifications.map(n => ({ id: n.id }))
      });
    }

    // Ensure channel exists
    await LocalNotifications.createChannel({
      id: 'prayer_alarm_channel',
      name: 'Prayer Alarms',
      description: 'Namaz ke waqt ki notification - with Azan sound',
      importance: 5,
      sound: 'azan_beep.mp3',
      vibration: true,
      visibility: 1,
      lights: true,
      lightColor: '#F59E0B',
    });

    const notificationsToSchedule = [];
    let idCounter = 1000;
    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

    // ✅ Schedule NEXT 30 DAYS with each day's REAL prayer times
    // (times shift 1-2 min/day, so reusing today's times drifts).
    // Fetch Aladhan calendar for the months covering the next 30 days;
    // fall back to today's times if the fetch fails (offline).
    let calendarByDate = {};
    try {
      const monthsNeeded = [];
      for (let d = 0; d < 30; d += 15) {
        const dt = new Date(Date.now() + d * 86400000);
        const key = `${dt.getFullYear()}-${dt.getMonth() + 1}`;
        if (!monthsNeeded.find((m) => m.key === key)) monthsNeeded.push({ key, y: dt.getFullYear(), m: dt.getMonth() + 1 });
      }
      for (const { y, m } of monthsNeeded) {
        const res = await axios.get(
          `https://api.aladhan.com/v1/calendarByCity/${y}/${m}?city=${encodeURIComponent(cityName)}&country=Pakistan&method=1`,
          { timeout: 8000 }
        );
        (res.data.data || []).forEach((day) => {
          const g = day.date.gregorian;
          calendarByDate[`${g.year}-${Number(g.month.number)}-${Number(g.day)}`] = day.timings;
        });
      }
    } catch (e) { calendarByDate = {}; }

    for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
      const targetDay = new Date();
      targetDay.setDate(targetDay.getDate() + dayOffset);
      const dayTimings = calendarByDate[`${targetDay.getFullYear()}-${targetDay.getMonth() + 1}-${targetDay.getDate()}`];
      prayers.forEach((prayerName) => {
        const timeStr = (dayTimings && dayTimings[prayerName]) || prayerTimesData[prayerName];
        if (!timeStr || !alarmsData[prayerName]) return;
        const cleanTime = String(timeStr).trim().split(' ')[0];
        const [hours, minutes] = cleanTime.split(':');
        if (hours === undefined || minutes === undefined) return;
        const targetDate = new Date(
          targetDay.getFullYear(), targetDay.getMonth(), targetDay.getDate(),
          parseInt(hours, 10), parseInt(minutes, 10), 0
        );
        if (targetDate <= new Date()) return;
        notificationsToSchedule.push({
          title: `🕌 Quran App — ${prayerName} Time`,
          body: `${cityName} mein ${prayerName} ka waqt ho gaya hai. (${formatTo12Hour(cleanTime)}) — Allah Akbar!`,
          id: idCounter++,
          schedule: { at: targetDate, allowWhileIdle: true },
          sound: 'azan_beep.mp3',
          channelId: 'prayer_alarm_channel',
          smallIcon: 'ic_launcher',
          largeIcon: 'ic_launcher',
          ongoing: false,
          autoCancel: true,
        });
      });
    }

    if (notificationsToSchedule.length > 0) {
      await LocalNotifications.schedule({
        notifications: notificationsToSchedule,
      });
      console.log(`✅ Scheduled ${notificationsToSchedule.length} prayer notifications for 30 days`);
    }
  } catch (error) {
    console.log('Schedule notification error:', error);
  }
};

const formatAudioTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

const toRad = (deg) => (deg * Math.PI) / 180;
const toDeg = (rad) => (rad * 180) / Math.PI;

const calculateQiblaBearing = (lat, lng) => {
  const phi1 = toRad(lat);
  const phi2 = toRad(KAABA_LAT);
  const deltaLambda = toRad(KAABA_LNG - lng);

  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);

  let bearing = toDeg(Math.atan2(y, x));
  bearing = (bearing + 360) % 360;
  return bearing;
};

const bearingToCompassLabel = (bearing) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(bearing / 45) % 8;
  return dirs[idx];
};

/* =========================================================
    SEARCH NORMALIZATION
    Matches surah number, Arabic name and common
    transliteration spellings (Fatihah / Al-Faatiha / 36 / الكهف)
========================================================= */
const stripArabicDiacritics = (text = '') =>
  String(text)
    .normalize('NFD')
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/ٱ/g, 'ا')
    .replace(/إ|أ|آ/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ـ/g, '');

const normalizeLatinSearch = (text = '') =>
  String(text)
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[-_]/g, ' ')
    .replace(/\baa\b/g, 'a')
    .replace(/aa/g, 'a')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/^(al|ar|as|ash|at|az|ad|an)\s+/, '')
    .replace(/\s+/g, '')
    .replace(/h$/, ''); // Fatihah -> fatiha

const surahMatchesSearch = (surah, rawTerm) => {
  const term = String(rawTerm || '').trim();
  if (!term) return true;
  // Exact surah number, e.g. "36"
  if (/^\d+$/.test(term)) return Number(surah.number) === Number(term);
  // Arabic name, e.g. "الكهف" or "كهف"
  const arabicTerm = stripArabicDiacritics(term).replace(/^(سورة|سورۃ)\s*/, '').trim();
  if (/[\u0600-\u06FF]/.test(term)) {
    const arabicName = stripArabicDiacritics(surah.name || '');
    return arabicName.includes(arabicTerm) || arabicName.replace(/^سوره\s*/, '').includes(arabicTerm);
  }
  // Latin transliteration variants + English meaning
  const needle = normalizeLatinSearch(term);
  if (!needle) return true;
  return (
    normalizeLatinSearch(surah.englishName || '').includes(needle) ||
    normalizeLatinSearch(surah.englishNameTranslation || '').includes(needle)
  );
};

// ✅ SIDEBAR - Namaz & Wazu REMOVED from here
const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'ai-assistant', label: 'Islamic Q&A', icon: Bot },
  { id: 'surahs', label: 'All Surahs', icon: BookMarked },
  { id: 'parahs', label: '30 Parahs', icon: Grid },
  { id: 'makki', label: 'Makki Surahs', icon: Landmark },
  { id: 'madani', label: 'Madani Surahs', icon: Flame },
  { id: 'sajjda', label: 'Sajdah Index', icon: Bookmark },
  { id: 'translation', label: 'Urdu Translation', icon: Languages },
  { id: 'verse-search', label: 'Verse Search', icon: Search },
  { id: 'names', label: '99 Names of Allah', icon: Star },
  { id: 'tasbeeh', label: 'Tasbeeh Counter', icon: RotateCw },
  { id: 'qibla', label: 'Qibla Finder', icon: CompassIcon },
  { id: 'healing', label: 'بیماری سے شفا', icon: Shield },
  { id: 'bookmarks', label: 'Bookmarks', icon: BookmarkCheck },
  { id: 'adhkar', label: 'Daily Adhkar', icon: Sun },
  { id: 'ramadan', label: 'Ramadan', icon: MoonStar },
  { id: 'progress', label: 'Khatam Tracker', icon: ListChecks },
  { id: 'zakat', label: 'Zakat Calculator', icon: Gem },
];

const BASE_QUESTIONS = [
  {
    question: 'قرآن مجید کی کس سورت میں بسم اللہ دو بار آئی ہے؟',
    options: ['سورۃ النمل', 'سورۃ البقرہ', 'سورۃ التوبہ', 'سورۃ یٰسین'],
    correct: 0,
    explanation: 'سورۃ النمل کی آیت نمبر 30 میں حضرت سلیمان علیہ السلام کے خط کے ذکر میں بسم اللہ دوبارہ آئی ہے۔',
  },
  {
    question: 'قرآن مجید کی سب سے بڑی سورت کون سی ہے؟',
    options: ['سورۃ آل عمران', 'سورۃ البقرہ', 'سورۃ النساء', 'سورۃ المائدہ'],
    correct: 1,
    explanation: 'سورۃ البقرہ قرآن پاک کی سب سے لمبی سورت ہے جس میں 286 آیات ہیں۔',
  },
  {
    question: 'آیت الکرسی کس سورت میں ہے؟',
    options: ['سورۃ آل عمران', 'سورۃ البقرہ', 'سورۃ الکہف', 'سورۃ یٰسین'],
    correct: 1,
    explanation: 'آیت الکرسی سورۃ البقرہ کی آیت نمبر 255 ہے۔',
  },
  {
    question: 'قرآن پاک کی کس سورت کے شروع میں بسم اللہ نہیں ہے؟',
    options: ['سورۃ التوبہ', 'سورۃ الانفال', 'سورۃ الحشر', 'سورۃ الملک'],
    correct: 0,
    explanation: 'سورۃ التوبہ واحد سورت ہے جس کے شروع میں بسم اللہ نہیں پڑھی جاتی۔',
  },
  {
    question: 'کس سورت میں آیت «فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ» بار بار دہرائی گئی ہے؟',
    options: ['سورۃ الواقعہ', 'سورۃ الرحمن', 'سورۃ النبأ', 'سورۃ المُلک'],
    correct: 1,
    explanation: 'سورۃ الرحمن میں یہ آیت 31 مرتبہ دہرائی گئی ہے۔',
  },
  {
    question: 'قرآن مجید کی سب سے چھوٹی سورت کون سی ہے؟',
    options: ['سورۃ الاخلاص', 'سورۃ الکوثر', 'سورۃ الناس', 'سورۃ الفلق'],
    correct: 1,
    explanation: 'سورۃ الکوثر قرآن پاک کی سب سے چھوٹی سورت ہے جس میں صرف 3 آیات ہیں۔',
  },
  {
    question: 'اسلام کے پہلے خلیفہ راشد کون ہیں؟',
    options: ['حضرت عمر فاروق رَضِیَ اللہُ عَنْہُ', 'حضرت ابوبکر صدیق رَضِیَ اللہُ عَنْہُ', 'حضرت عثمان غنی رَضِیَ اللہُ عَنْہُ', 'حضرت علی المرتضیٰ رَضِیَ اللہُ عَنْہُ'],
    correct: 1,
    explanation: 'حضرت ابوبکر صدیق رَضِیَ اللہُ عَنْہُ اسلام کے پہلے خلیفہ راشد ہیں۔',
  },
  {
    question: 'قرآن مجید میں کل کتنے پارے ہیں؟',
    options: ['25 پارے', '30 پارے', '40 پارے', '114 پارے'],
    correct: 1,
    explanation: 'قرآن پاک کی تلاوت کی سہولت کے لیے 30 مساوی حصوں (پاروں) میں تقسیم کیا گیا ہے۔',
  },
  {
    question: 'قرآن مجید میں کل کتنی سورتیں ہیں؟',
    options: ['112', '114', '66', '30'],
    correct: 1,
    explanation: 'قرآن مجید میں کل 114 سورتیں (86 مکی اور 28 مدنی) ہیں۔',
  },
  {
    question: 'نمازِ جمعہ کی پہلی اذان کس خلیفہ کے دور میں شروع ہوئی؟',
    options: ['حضرت ابوبکر صدیق رَضِیَ اللہُ عَنْہُ', 'حضرت عمر فاروق رَضِیَ اللہُ عَنْہُ', 'حضرت عثمان غنی رَضِیَ اللہُ عَنْہُ', 'حضرت علی رَضِیَ اللہُ عَنْہُ'],
    correct: 2,
    explanation: 'مدینہ منورہ کی آبادی بڑھنے پر حضرت عثمان غنی رَضِیَ اللہُ عَنْہُ نے جمعہ کی دوسری (پہلی) اذان کا حکم دیا تھا۔',
  },
];

const QUIZ_POOL_SIZE = BASE_QUESTIONS.length;

const AZKAR_LIST = [
  { id: 1, title: 'سُبْحَانَ اللهِ', translation: 'SubhanAllah (Glory be to Allah)' },
  { id: 2, title: 'الْحَمْدُ لِلَّهِ', translation: 'Alhamdulillah (Praise be to Allah)' },
  { id: 3, title: 'اللهُ أَكْبَرُ', translation: 'Allahu Akbar (Allah is the Greatest)' },
  { id: 4, title: 'لَا إِلَهَ إِلَّا اللهُ', translation: 'La ilaha illallah (There is no god but Allah)' },
  { id: 5, title: 'أَسْتَغْفِرُ اللهَ', translation: 'Astaghfirullah (I seek forgiveness from Allah)' },
];

const MAKKI_SURAH_NUMBERS = [
  1, 6, 7, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 23, 25, 26, 27, 28, 29,
  30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 50, 51, 52,
  53, 54, 56, 67, 68, 69, 70, 71, 72, 73, 74, 75, 77, 78, 79, 80, 81, 82, 83,
  84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 100, 101, 102, 103,
  104, 105, 106, 107, 108, 109, 111, 112, 113, 114,
];

const MADANI_SURAH_NUMBERS = [
  2, 3, 4, 5, 8, 9, 13, 22, 24, 33, 47, 48, 49, 55, 57, 58, 59, 60, 61, 62, 63,
  64, 65, 66,
];

const SAJDAH_SURAHS = [7, 13, 16, 17, 19, 22, 25, 27, 32, 38, 41, 53, 84, 96];

// Sajdah verse in each surah (14 sajdahs — Hanafi count; some madhahib count 15)
const SAJDAH_AYAH = {
  7: 206, 13: 15, 16: 50, 17: 109, 19: 58, 22: 18, 25: 60,
  27: 26, 32: 15, 38: 24, 41: 38, 53: 62, 84: 21, 96: 19,
};

const ALLAH_NAMES = [
  { number: 1, arabic: 'الرَّحْمَنُ', transliteration: 'Ar-Rahman', urdu: 'نہایت مہربان' },
  { number: 2, arabic: 'الرَّحِيمُ', transliteration: 'Ar-Raheem', urdu: 'بہت رحم فرمانے والا' },
  { number: 3, arabic: 'الْمَلِكُ', transliteration: 'Al-Malik', urdu: 'بادشاہ، حقیقی مالک' },
  { number: 4, arabic: 'الْقُدُّوسُ', transliteration: 'Al-Quddus', urdu: 'نہایت پاک' },
  { number: 5, arabic: 'السَّلَامُ', transliteration: 'As-Salam', urdu: 'سلامتی دینے والا' },
  { number: 6, arabic: 'الْمُؤْمِنُ', transliteration: 'Al-Mumin', urdu: 'امن دینے والا' },
  { number: 7, arabic: 'الْمُهَيْمِنُ', transliteration: 'Al-Muhaymin', urdu: 'نگہبان' },
  { number: 8, arabic: 'الْعَزِيزُ', transliteration: 'Al-Aziz', urdu: 'زبردست، غالب' },
  { number: 9, arabic: 'الْجَبَّارُ', transliteration: 'Al-Jabbar', urdu: 'زبردست اقتدار والا' },
  { number: 10, arabic: 'الْمُتَكَبِّرُ', transliteration: 'Al-Mutakabbir', urdu: 'بڑائی والا' },
  { number: 11, arabic: 'الْخَالِقُ', transliteration: 'Al-Khaliq', urdu: 'پیدا کرنے والا' },
  { number: 12, arabic: 'الْبَارِئُ', transliteration: 'Al-Bari', urdu: 'وجود میں لانے والا' },
  { number: 13, arabic: 'الْمُصَوِّرُ', transliteration: 'Al-Musawwir', urdu: 'صورت بنانے والا' },
  { number: 14, arabic: 'الْغَفَّارُ', transliteration: 'Al-Ghaffar', urdu: 'بہت بخشنے والا' },
  { number: 15, arabic: 'الْقَهَّارُ', transliteration: 'Al-Qahhar', urdu: 'سب پر غالب' },
  { number: 16, arabic: 'الْوَهَّابُ', transliteration: 'Al-Wahhab', urdu: 'بہت عطا کرنے والا' },
  { number: 17, arabic: 'الرَّزَّاقُ', transliteration: 'Ar-Razzaq', urdu: 'رزق دینے والا' },
  { number: 18, arabic: 'الْفَتَّاحُ', transliteration: 'Al-Fattah', urdu: 'کشادگی دینے والا' },
  { number: 19, arabic: 'الْعَلِيمُ', transliteration: 'Al-Alim', urdu: 'سب کچھ جاننے والا' },
  { number: 20, arabic: 'الْقَابِضُ', transliteration: 'Al-Qabid', urdu: 'تنگی کرنے والا' },
  { number: 21, arabic: 'الْبَاسِطُ', transliteration: 'Al-Basit', urdu: 'کشادگی دینے والا' },
  { number: 22, arabic: 'الْخَافِضُ', transliteration: 'Al-Khafid', urdu: 'پست کرنے والا' },
  { number: 23, arabic: 'الرَّافِعُ', transliteration: 'Ar-Rafi', urdu: 'بلند کرنے والا' },
  { number: 24, arabic: 'الْمُعِزُّ', transliteration: 'Al-Muizz', urdu: 'عزت دینے والا' },
  { number: 25, arabic: 'الْمُذِلُّ', transliteration: 'Al-Mudhill', urdu: 'ذلت دینے والا' },
  { number: 26, arabic: 'السَّمِيعُ', transliteration: 'As-Sami', urdu: 'سب کچھ سننے والا' },
  { number: 27, arabic: 'الْبَصِيرُ', transliteration: 'Al-Basir', urdu: 'سب کچھ دیکھنے والا' },
  { number: 28, arabic: 'الْحَكَمُ', transliteration: 'Al-Hakam', urdu: 'فیصلہ کرنے والا' },
  { number: 29, arabic: 'الْعَدْلُ', transliteration: 'Al-Adl', urdu: 'نہایت انصاف والا' },
  { number: 30, arabic: 'اللَّطِيفُ', transliteration: 'Al-Latif', urdu: 'نہایت مہربان و باریک بین' },
  { number: 31, arabic: 'الْخَبِيرُ', transliteration: 'Al-Khabir', urdu: 'باخبر' },
  { number: 32, arabic: 'الْحَلِيمُ', transliteration: 'Al-Halim', urdu: 'بہت بردبار' },
  { number: 33, arabic: 'الْعَظِيمُ', transliteration: 'Al-Azim', urdu: 'عظمت والا' },
  { number: 34, arabic: 'الْغَفُورُ', transliteration: 'Al-Ghafur', urdu: 'بہت بخشنے والا' },
  { number: 35, arabic: 'الشَّكُورُ', transliteration: 'Ash-Shakur', urdu: 'قدردان' },
  { number: 36, arabic: 'الْعَلِيُّ', transliteration: 'Al-Ali', urdu: 'سب سے بلند' },
  { number: 37, arabic: 'الْكَبِيرُ', transliteration: 'Al-Kabir', urdu: 'بہت بڑا' },
  { number: 38, arabic: 'الْحَفِيظُ', transliteration: 'Al-Hafiz', urdu: 'حفاظت کرنے والا' },
  { number: 39, arabic: 'الْمُقِيتُ', transliteration: 'Al-Muqit', urdu: 'روزی پہنچانے والا' },
  { number: 40, arabic: 'الْحَسِيبُ', transliteration: 'Al-Hasib', urdu: 'حساب لینے والا' },
  { number: 41, arabic: 'الْجَلِيلُ', transliteration: 'Al-Jalil', urdu: 'بزرگ و جلیل' },
  { number: 42, arabic: 'الْكَرِيمُ', transliteration: 'Al-Karim', urdu: 'بہت کرم والا' },
  { number: 43, arabic: 'الرَّقِيبُ', transliteration: 'Ar-Raqib', urdu: 'نگرانی کرنے والا' },
  { number: 44, arabic: 'الْمُجِيبُ', transliteration: 'Al-Mujib', urdu: 'دعا قبول کرنے والا' },
  { number: 45, arabic: 'الْوَاسِعُ', transliteration: 'Al-Wasi', urdu: 'وسعت والا' },
  { number: 46, arabic: 'الْحَكِيمُ', transliteration: 'Al-Hakim', urdu: 'حکمت والا' },
  { number: 47, arabic: 'الْوَدُودُ', transliteration: 'Al-Wadud', urdu: 'محبت کرنے والا' },
  { number: 48, arabic: 'الْمَجِيدُ', transliteration: 'Al-Majid', urdu: 'بزرگی والا' },
  { number: 49, arabic: 'الْبَاعِثُ', transliteration: 'Al-Baith', urdu: 'اٹھانے والا' },
  { number: 50, arabic: 'الشَّهِيدُ', transliteration: 'Ash-Shahid', urdu: 'گواہ' },
  { number: 51, arabic: 'الْحَقُّ', transliteration: 'Al-Haqq', urdu: 'حق' },
  { number: 52, arabic: 'الْوَكِيلُ', transliteration: 'Al-Wakil', urdu: 'کارساز، مددگار' },
  { number: 53, arabic: 'الْقَوِيُّ', transliteration: 'Al-Qawiyy', urdu: 'بہت طاقتور' },
  { number: 54, arabic: 'الْمَتِينُ', transliteration: 'Al-Matin', urdu: 'مضبوط' },
  { number: 55, arabic: 'الْوَلِيُّ', transliteration: 'Al-Waliyy', urdu: 'دوست و مددگار' },
  { number: 56, arabic: 'الْحَمِيدُ', transliteration: 'Al-Hamid', urdu: 'قابلِ حمد' },
  { number: 57, arabic: 'الْمُحْصِي', transliteration: 'Al-Muhsi', urdu: 'شمار کرنے والا' },
  { number: 58, arabic: 'الْمُبْدِئُ', transliteration: 'Al-Mubdi', urdu: 'پہلی بار پیدا کرنے والا' },
  { number: 59, arabic: 'الْمُعِيدُ', transliteration: 'Al-Muid', urdu: 'دوبارہ پیدا کرنے والا' },
  { number: 60, arabic: 'الْمُحْيِي', transliteration: 'Al-Muhyi', urdu: 'زندگی دینے والا' },
  { number: 61, arabic: 'الْمُمِيتُ', transliteration: 'Al-Mumit', urdu: 'موت دینے والا' },
  { number: 62, arabic: 'الْحَيُّ', transliteration: 'Al-Hayy', urdu: 'ہمیشہ زندہ' },
  { number: 63, arabic: 'الْقَيُّومُ', transliteration: 'Al-Qayyum', urdu: 'سب کو قائم رکھنے والا' },
  { number: 64, arabic: 'الْوَاجِدُ', transliteration: 'Al-Wajid', urdu: 'پانے والا' },
  { number: 65, arabic: 'الْمَاجِدُ', transliteration: 'Al-Majid (Al-Maajid)', urdu: 'بزرگی والا' },
  { number: 66, arabic: 'الْوَاحِدُ', transliteration: 'Al-Wahid', urdu: 'ایک' },
  { number: 67, arabic: 'الْأَحَدُ', transliteration: 'Al-Ahad', urdu: 'یکتا' },
  { number: 68, arabic: 'الصَّمَدُ', transliteration: 'As-Samad', urdu: 'بے نیاز' },
  { number: 69, arabic: 'الْقَادِرُ', transliteration: 'Al-Qadir', urdu: 'قدرت والا' },
  { number: 70, arabic: 'الْمُقْتَدِرُ', transliteration: 'Al-Muqtadir', urdu: 'بڑی قدرت والا' },
  { number: 71, arabic: 'الْمُقَدِّمُ', transliteration: 'Al-Muqaddim', urdu: 'آگے کرنے والا' },
  { number: 72, arabic: 'الْمُؤَخِّرُ', transliteration: 'Al-Muakhkhir', urdu: 'پیچھے کرنے والا' },
  { number: 73, arabic: 'الْأَوَّلُ', transliteration: 'Al-Awwal', urdu: 'سب سے پہلا' },
  { number: 74, arabic: 'الْآخِرُ', transliteration: 'Al-Akhir', urdu: 'سب سے آخر' },
  { number: 75, arabic: 'الظَّاهِرُ', transliteration: 'Az-Zahir', urdu: 'ظاہر' },
  { number: 76, arabic: 'الْبَاطِنُ', transliteration: 'Al-Batin', urdu: 'پوشیدہ' },
  { number: 77, arabic: 'الْوَالِي', transliteration: 'Al-Wali', urdu: 'حاکم' },
  { number: 78, arabic: 'الْمُتَعَالِي', transliteration: 'Al-Mutaali', urdu: 'بہت بلند' },
  { number: 79, arabic: 'الْبَرُّ', transliteration: 'Al-Barr', urdu: 'نیکی کرنے والا' },
  { number: 80, arabic: 'التَّوَابُ', transliteration: 'At-Tawwab', urdu: 'توبہ قبول کرنے والا' },
  { number: 81, arabic: 'الْمُنْتَقِمُ', transliteration: 'Al-Muntaqim', urdu: 'بدلہ لینے والا' },
  { number: 82, arabic: 'الْعَفُوُّ', transliteration: 'Al-Afuww', urdu: 'معاف کرنے والا' },
  { number: 83, arabic: 'الرَّؤُوفُ', transliteration: 'Ar-Rauf', urdu: 'نہایت شفیق' },
  { number: 84, arabic: 'مَالِكُ الْمُلْكِ', transliteration: 'Malik-ul-Mulk', urdu: 'بادشاہی کا مالک' },
  { number: 85, arabic: 'ذُو الْجَلَالِ وَالْإِكْرَامِ', transliteration: 'Dhul-Jalali wal-Ikram', urdu: 'جلال اور اکرام والا' },
  { number: 86, arabic: 'الْمُقْسِطُ', transliteration: 'Al-Muqsit', urdu: 'انصاف کرنے والا' },
  { number: 87, arabic: 'الْجَامِعُ', transliteration: 'Al-Jami', urdu: 'جمع کرنے والا' },
  { number: 88, arabic: 'الْغَنِيُّ', transliteration: 'Al-Ghani', urdu: 'بے نیاز' },
  { number: 89, arabic: 'الْمُغْنِي', transliteration: 'Al-Mughni', urdu: 'بے نیاز کرنے والا' },
  { number: 90, arabic: 'الْمَانِعُ', transliteration: 'Al-Mani', urdu: 'روکنے والا' },
  { number: 91, arabic: 'الضَّارُّ', transliteration: 'Ad-Darr', urdu: 'ضرر پہنچانے پر قادر' },
  { number: 92, arabic: 'النَّافِعُ', transliteration: 'An-Nafi', urdu: 'نفع پہنچانے والا' },
  { number: 93, arabic: 'النُّورُ', transliteration: 'An-Nur', urdu: 'نور' },
  { number: 94, arabic: 'الْهَادِي', transliteration: 'Al-Hadi', urdu: 'ہدایت دینے والا' },
  { number: 95, arabic: 'الْبَدِيعُ', transliteration: 'Al-Badi', urdu: 'بے مثال پیدا کرنے والا' },
  { number: 96, arabic: 'الْبَاقِي', transliteration: 'Al-Baqi', urdu: 'ہمیشہ باقی رہنے والا' },
  { number: 97, arabic: 'الْوَارِثُ', transliteration: 'Al-Warith', urdu: 'وارث' },
  { number: 98, arabic: 'الرَّشِيدُ', transliteration: 'Ar-Rashid', urdu: 'درست راہ دکھانے والا' },
  { number: 99, arabic: 'الصَّبُورُ', transliteration: 'As-Sabur', urdu: 'بہت صبر کرنے والا' },
];

/* =========================================================
    RECITERS (cdn.islamic.network editions)
========================================================= */
const RECITERS = [
  { id: 'ar.alafasy', label: 'Mishary Rashid Alafasy' },
  { id: 'ar.husary', label: 'Mahmoud Khalil Al-Husary' },
  { id: 'ar.abdulbasitmurattal', label: 'Abdul Basit (Murattal)', bitrate: 192 },
  { id: 'ar.abdurrahmaansudais', label: 'Abdurrahman As-Sudais', bitrate: 192 },
  { id: 'ar.mahermuaiqly', label: 'Maher Al-Muaiqly' },
  { id: 'ar.minshawi', label: 'Mohamed Siddiq El-Minshawi' },
  { id: 'ar.shaatree', label: 'Abu Bakr Ash-Shaatree' },
];

/* =========================================================
    DAILY ADHKAR — morning & evening (sourced)
========================================================= */
const ADHKAR = {
  morning: [
    { arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ', urdu: 'اے اللہ! تیرے ہی نام سے ہم نے صبح کی اور تیرے ہی نام سے شام کی، تیرے ہی نام سے ہم جیتے اور مرتے ہیں اور تیری ہی طرف اٹھ کر جانا ہے۔', count: 1, source: 'سنن ابی داؤد (5068)' },
    { arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', urdu: 'ہم نے صبح کی اور ساری بادشاہی اللہ کی ہے، سب تعریف اللہ کے لیے ہے، اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے۔', count: 1, source: 'صحیح مسلم (2723)' },
    { arabic: 'سَيِّدُ الِاسْتِغْفَارِ: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', urdu: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں، میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں، میں تیری نعمت کا اقرار کرتا ہوں اور اپنے گناہ کا بھی اقرار کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہ نہیں بخش سکتا۔', count: 1, source: 'صحیح البخاری (6306)' },
    { arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', urdu: 'اللہ پاک ہے اور اسی کی تعریف ہے۔ (100 مرتبہ پڑھنے سے گناہ معاف ہوتے ہیں، چاہے سمندر کی جھاگ کے برابر ہوں)', count: 100, source: 'صحیح مسلم (2692)' },
    { arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', urdu: 'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے۔', count: 10, source: 'جامع الترمذی (3474)' },
    { arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', urdu: 'مجھے اللہ کافی ہے، اس کے سوا کوئی معبود نہیں، اسی پر میں نے بھروسا کیا اور وہ عرشِ عظیم کا رب ہے۔', count: 7, source: 'سنن ابی داؤد (5081)' },
  ],
  evening: [
    { arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ', urdu: 'اے اللہ! تیرے ہی نام سے ہم نے شام کی اور تیرے ہی نام سے صبح کی، تیرے ہی نام سے ہم جیتے اور مرتے ہیں اور تیری ہی طرف لوٹ کر جانا ہے۔', count: 1, source: 'سنن ابی داؤد (5068)' },
    { arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', urdu: 'ہم نے شام کی اور ساری بادشاہی اللہ کی ہے، سب تعریف اللہ کے لیے ہے، اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے۔', count: 1, source: 'صحیح مسلم (2723)' },
    { arabic: 'سَيِّدُ الِاسْتِغْفَارِ: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', urdu: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں، میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں، میں تیری نعمت کا اقرار کرتا ہوں اور اپنے گناہ کا بھی اقرار کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہ نہیں بخش سکتا۔', count: 1, source: 'صحیح البخاری (6306)' },
    { arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', urdu: 'اللہ پاک ہے اور اسی کی تعریف ہے۔', count: 100, source: 'صحیح مسلم (2692)' },
    { arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', urdu: 'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے۔', count: 10, source: 'جامع الترمذی (3474)' },
    { arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', urdu: 'مجھے اللہ کافی ہے، اس کے سوا کوئی معبود نہیں، اسی پر میں نے بھروسا کیا اور وہ عرشِ عظیم کا رب ہے۔', count: 7, source: 'سنن ابی داؤد (5081)' },
  ],
};

/* =========================================================
    RAMADAN DUAS (sourced)
========================================================= */
const RAMADAN_DUAS = [
  { title: 'افطار کی دعا', arabic: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ', urdu: 'پیاس بجھ گئی، رگیں تر ہو گئیں اور ان شاء اللہ اجر ثابت ہو گیا۔', source: 'سنن ابی داؤد (2357)' },
  { title: 'روزے کی نیت', arabic: '', urdu: 'نیت دل کے ارادے کا نام ہے — سحری کے وقت دل میں یہ ارادہ کر لیں کہ آج اللہ کی رضا کے لیے روزہ رکھ رہا ہوں۔ زبان سے کوئی مخصوص الفاظ حدیث سے ثابت نہیں، اس لیے دل کی نیت کافی ہے۔', source: 'نیت دل سے ہوتی ہے' },
  { title: 'لیلۃ القدر کی دعا', arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي', urdu: 'اے اللہ! تو بہت معاف کرنے والا ہے اور معافی کو پسند کرتا ہے، پس مجھے معاف فرما دے۔', source: 'جامع الترمذی (3513)' },
];

/* =========================================================
    HIJRI CALENDAR HELPERS (Intl islamic-umalqura)
========================================================= */
const hijriFormatter = typeof Intl !== 'undefined'
  ? new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' })
  : null;
const getHijriParts = (date) => {
  if (!hijriFormatter) return null;
  const parts = {};
  hijriFormatter.formatToParts(date).forEach((part) => { parts[part.type] = part.value; });
  return { day: Number(parts.day), month: Number(parts.month), year: Number(parts.year) };
};
const HIJRI_MONTHS = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul-Qadah', 'Dhul-Hijjah'];
// Days until next 1 Ramadan (0 if today is in Ramadan), computed — never hardcoded
const daysUntilRamadan = () => {
  const today = new Date();
  const h = getHijriParts(today);
  if (!h) return null;
  if (h.month === 9) return { inRamadan: true, days: 0, hijri: h };
  for (let i = 1; i <= 400; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const hd = getHijriParts(d);
    if (hd && hd.month === 9 && hd.day === 1) return { inRamadan: false, days: i, startDate: d, hijri: h };
  }
  return { inRamadan: false, days: null, hijri: h };
};
// Build current Hijri month grid: [{ gregorian: Date, hijriDay }]
const buildHijriMonth = () => {
  const today = new Date();
  const h = getHijriParts(today);
  if (!h) return { days: [], hijri: null };
  const first = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (h.day - 1));
  const days = [];
  for (let i = 0; i < 31; i++) {
    const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i);
    const hd = getHijriParts(d);
    if (!hd || hd.month !== h.month) break;
    days.push({ gregorian: d, hijriDay: hd.day, isToday: hd.day === h.day });
  }
  return { days, hijri: h };
};

/* =========================================================
    DASHBOARD FEATURES - Namaz & Wazu ONLY SHOW HERE
========================================================= */

const DASHBOARD_FEATURES = [
  { id: 'namaz', label: 'Namaz Tareeqa', labelUrdu: 'نماز کا طریقہ', icon: PersonStanding, color: 'bg-purple-500/10 border-purple-500/20 text-purple-500' },
  { id: 'wazu', label: 'Wazu Tareeqa', labelUrdu: 'وضو کا طریقہ', icon: Droplets, color: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-500' },
  { id: 'ai-assistant', label: 'Islamic Q&A', labelUrdu: 'سوال و جواب', icon: Bot, color: 'bg-amber-500/10 border-amber-500/20 text-amber-500' },
  { id: 'daily-ayat', label: 'Daily Ayat', labelUrdu: 'روزانہ آیت', icon: BookMarked, color: 'bg-amber-500/10 border-amber-500/20 text-amber-500' },
  { id: 'daily-hadith', label: 'Daily Ahadees', labelUrdu: 'روزانہ احادیث', icon: HeartHandshake, color: 'bg-blue-500/10 border-blue-500/20 text-blue-500' },
  { id: 'healing', label: 'Shifa', labelUrdu: 'بیماری سے شفا', icon: Shield, color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' },
  { id: 'daily-quiz', label: 'Daily Quiz', labelUrdu: 'روزانہ کوئز', icon: Lightbulb, color: 'bg-orange-500/10 border-orange-500/20 text-orange-500' },
  { id: 'about-app', label: 'About App', labelUrdu: 'ایپ کے بارے میں', icon: Info, color: 'bg-gray-500/10 border-gray-500/20 text-gray-500' },
];

/* =========================================================
    AI CHATBOT TOPICS - FOR DROPDOWN
========================================================= */

const AI_TOPICS = {
  roman: [
    'Rizq / Rozi ke baray mein batao',
    'Sabar aur mushkil waqt ki dua',
    'Namaz ke baray mein hadees',
    'Shifa ki ayat batao',
    'Dua kabool hone ke adab',
    'Dil ka sukoon kaise hasil karein',
    'Tawbah aur maafi ke baray mein',
    'Jannat ki tafseel batao',
    'Islam ke paanch arkan kya hain?',
    'Wazu ka tareeqa batao',
  ],
  english: [
    'What does Quran say about Rizq (Wealth)?',
    'Patience and hardship in Islam',
    'Hadith about Prayer (Salah)',
    'Verses about Healing (Shifa)',
    'Etiquettes of Making Dua',
    'How to find Inner Peace in Islam?',
    'About Forgiveness and Tawbah',
    'Description of Paradise (Jannah)',
    'What are the five pillars of Islam?',
    'How to perform Wudu (ablution)?',
  ],
  urdu: [
    'رزق اور روزی کے بارے میں بتائیں',
    'صبر اور مشکل وقت کی دعا',
    'نماز کے بارے میں حدیث',
    'شفا کی آیت بتائیں',
    'دعا قبول ہونے کے آداب',
    'دل کا سکون کیسے حاصل کریں',
    'توبہ اور معافی کے بارے میں',
    'جنت کی تفصیل بتائیں',
    'اسلام کے پانچ ارکان کیا ہیں؟',
    'وضو کا طریقہ بتائیں',
  ],
};

/* =========================================================
    ANIMATED EQUALIZER WAVEFORM
========================================================= */

function AudioEqualizer() {
  return (
    <div className="flex items-end gap-1 h-4">
      <motion.span
        animate={{ height: ['20%', '100%', '30%', '80%', '20%'] }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
        className="w-1 bg-amber-400 rounded-full"
      />
      <motion.span
        animate={{ height: ['60%', '30%', '90%', '40%', '60%'] }}
        transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut' }}
        className="w-1 bg-yellow-400 rounded-full"
      />
      <motion.span
        animate={{ height: ['30%', '80%', '20%', '100%', '30%'] }}
        transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
        className="w-1 bg-amber-300 rounded-full"
      />
      <motion.span
        animate={{ height: ['90%', '40%', '70%', '20%', '90%'] }}
        transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
        className="w-1 bg-yellow-300 rounded-full"
      />
    </div>
  );
}

/* =========================================================
    MAIN DASHBOARD
========================================================= */

export default function IslamicDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [surahs, setSurahs] = useState([]);
  const [parahs] = useState(Array.from({ length: 30 }, (_, index) => index + 1));
  const [loading, setLoading] = useState(true);
  const [surahError, setSurahError] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const [aiQuery, setAiQuery] = useState('');
  const [aiLanguage, setAiLanguage] = useState('roman');
  const [aiResponse, setAiResponse] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [showAiDropdown, setShowAiDropdown] = useState(false);

  const [currentActiveAyahNumber, setCurrentActiveAyahNumber] = useState(null);

  const [prayerTimes, setPrayerTimes] = useState(null);
  const [prayerError, setPrayerError] = useState(false);
  const [userCity, setUserCity] = useState('Loading location...');
  const [hijriDate, setHijriDate] = useState('');

  const [selectedCityObj, setSelectedCityObj] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('quran_user_city');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return CITIES_LIST[0];
  });

  const [prayerAlarms, setPrayerAlarms] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('quran_prayer_alarms');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      Fajr: false,
      Dhuhr: false,
      Asr: false,
      Maghrib: false,
      Isha: false
    };
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('quran_prayer_alarms', JSON.stringify(prayerAlarms));
    }
  }, [prayerAlarms]);

  const [playingId, setPlayingId] = useState(null);
  const [playingType, setPlayingType] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [isTranslationAudio, setIsTranslationAudio] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);
  const nextAudioRef = useRef(null);
  const activeParahIndex = useRef(0);
  const isParahActive = useRef(false);

  const [selectedItem, setSelectedItem] = useState(null);
  const [readingSurahsData, setReadingSurahsData] = useState([]);
  const [readingLoading, setReadingLoading] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [translationMode, setTranslationMode] = useState('urdu'); // urdu | english | both
  const [tafsirState, setTafsirState] = useState({}); // key -> {loading, muyassar, ibnKathir, words, error}
  const [verseSearch, setVerseSearch] = useState({ query: '', lang: 'urdu', loading: false, results: null, error: '' });
  const [fontSize, setFontSize] = useState(26);

  const [bookmarks, setBookmarks] = useState([]);
  const [lastRead, setLastRead] = useState(null);
  const [todayAyah, setTodayAyah] = useState(null);
  const [todayHadith, setTodayHadith] = useState(DAILY_HADITH_POOL[0]);

  const [tasbeehCount, setTasbeehCount] = useState(0);
  const [selectedZikr, setSelectedZikr] = useState(AZKAR_LIST[0]);
  const [targetCount, setTargetCount] = useState(33);
  const [isCompletedBurst, setIsCompletedBurst] = useState(false);

  const [readerTheme, setReaderTheme] = useState('pista');

  const [heroSlide, setHeroSlide] = useState(0);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [hasCompletedTodayQuiz, setHasCompletedTodayQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [toast, setToast] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [pendingAyah, setPendingAyah] = useState(null); // { surah, ayah } to scroll to in reader
  const [nowTick, setNowTick] = useState(() => new Date());
  const [qiblaCity, setQiblaCity] = useState(null);
  const [reciter, setReciter] = useState('ar.alafasy');
  const [repeatAyah, setRepeatAyah] = useState(false);
  const [jumpAyahInput, setJumpAyahInput] = useState('');
  const [adhkarTab, setAdhkarTab] = useState('morning');
  const [adhkarCounts, setAdhkarCounts] = useState({});
  const [completedParahs, setCompletedParahs] = useState([]);
  const [fastingDays, setFastingDays] = useState({}); // { [hijriYear]: { [day]: 'fasted'|'missed' } }
  const [taraweeh, setTaraweeh] = useState({ date: '', rakah: 0, target: 20, checklist: {} });
  const [ramadanTimetable, setRamadanTimetable] = useState(null);
  const [ramadanLoading, setRamadanLoading] = useState(false);
  const [zakatInputs, setZakatInputs] = useState({ cash: '', goldGrams: '', goldPrice: '', silverGrams: '', silverPrice: '', business: '', debts: '' });

  const [dailyStreak, setDailyStreak] = useState(1);
  const [activeMood, setActiveMood] = useState(MOOD_VERSES[0]);

  const [qiblaBearing, setQiblaBearing] = useState(null);
  const [deviceHeading, setDeviceHeading] = useState(0);
  const [qiblaStatus, setQiblaStatus] = useState('idle');
  const [qiblaCoords, setQiblaCoords] = useState(null);
  const [compassSupported, setCompassSupported] = useState(false);
  const [isQiblaAligned, setIsQiblaAligned] = useState(false);

  const [appDisturbanceAlert, setAppDisturbanceAlert] = useState(false);

  const [currentNamazStep, setCurrentNamazStep] = useState(0);
  const [currentWazuStep, setCurrentWazuStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  // Clock tick for next-prayer countdown (every 30s is enough)
  useEffect(() => {
    const t = setInterval(() => setNowTick(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  // Restore saved settings (theme / font size / audio speed)
  const settingsLoadedRef = useRef(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('quran_settings') || 'null');
      if (saved) {
        if (saved.theme) setReaderTheme(saved.theme);
        if (saved.fontSize) setFontSize(saved.fontSize);
        if (saved.playbackRate) setPlaybackRate(saved.playbackRate);
        if (saved.reciter) setReciter(saved.reciter);
        if (saved.translationMode) setTranslationMode(saved.translationMode);
      }
    } catch (e) {}
    settingsLoadedRef.current = true;
  }, []);

  useEffect(() => {
    if (!settingsLoadedRef.current) return;
    try {
      localStorage.setItem(
        'quran_settings',
        JSON.stringify({ theme: readerTheme, fontSize, playbackRate, reciter, translationMode })
      );
    } catch (e) {}
  }, [readerTheme, fontSize, playbackRate, reciter, translationMode]);

  // Scroll reader to a requested ayah (bookmark / sajdah jump)
  useEffect(() => {
    if (!pendingAyah || readingLoading || readingSurahsData.length === 0) return;
    const t = setTimeout(() => {
      const el = document.getElementById(`ayah-${pendingAyah.surah}-${pendingAyah.ayah}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setCurrentActiveAyahNumber(pendingAyah.ayah);
      }
      setPendingAyah(null);
    }, 350);
    return () => clearTimeout(t);
  }, [pendingAyah, readingLoading, readingSurahsData]);

  // ✅ INIT - Request Notification permission on app startup
  useEffect(() => {
    const initNativeNotifications = async () => {
      if (Capacitor.isNativePlatform()) {
        try {
          await requestMobileNotificationPermission();
        } catch (e) {}
      } else {
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().then(() => {});
        }
      }
    };
    initNativeNotifications();
  }, []);

  /* =========================================================
      ✅ PRAYER ALARM SYSTEM - Works in Background even when app is CLOSED
  ========================================================= */
  useEffect(() => {
    if (!prayerTimes) return;

    // Schedule all notifications for next 30 days (works even when app is closed)
    scheduleAllPrayerNotifications(prayerTimes, prayerAlarms, userCity);

    // Also set up in-app checking (when app is open)
    const alarmInterval = setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const currentSeconds = String(now.getSeconds()).padStart(2, '0');
      const currentTimeFormatted = `${currentHours}:${currentMinutes}`;

      const prayers = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
      
      prayers.forEach((prayerName) => {
        if (prayerAlarms[prayerName] && prayerTimes[prayerName]) {
          const prayerTimeClean = String(prayerTimes[prayerName]).trim().split(' ')[0];
          
          if (currentTimeFormatted === prayerTimeClean && parseInt(currentSeconds) < 1) {
            const notificationKey = `${prayerName}_${currentTimeFormatted}_${new Date().toDateString()}`;
            
            if (!window._lastNotification || window._lastNotification !== notificationKey) {
              window._lastNotification = notificationKey;
              
              // Play sound when app is OPEN
              playAllahHuAkbarSound();
              
              showBrowserNotification(
                `🕌 Quran App — ${prayerName} Time`,
                `${userCity} mein ${prayerName} ka waqt ho gaya hai. (${formatTo12Hour(prayerTimes[prayerName])})`,
                `prayer_${prayerName}_${new Date().toDateString()}`
              );
              
              setTimeout(() => {
                window._lastNotification = null;
              }, 30000);
            }
          }
        }
      });
    }, 1000);

    return () => clearInterval(alarmInterval);
  }, [prayerTimes, prayerAlarms, userCity]);

  /* =========================================================
      ✅ LISTEN FOR APP RESUME - Re-schedule notifications when app comes to foreground
  ========================================================= */
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const listener = App.addListener('appStateChange', ({ isActive }) => {
      if (isActive && prayerTimes) {
        // Re-schedule when app becomes active (in case some were cancelled)
        scheduleAllPrayerNotifications(prayerTimes, prayerAlarms, userCity);
      }
    });

    return () => {
      listener.then(l => l.remove());
    };
  }, [prayerTimes, prayerAlarms, userCity]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const todayStr = new Date().toISOString().split('T')[0];

        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = now - start;
        const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hadithIdx = dayOfYear % DAILY_HADITH_POOL.length;
        setTodayHadith(DAILY_HADITH_POOL[hadithIdx]);

        const streakData = localStorage.getItem('quran_user_streak');
        if (streakData) {
          const parsedStreak = JSON.parse(streakData);
          const lastDate = new Date(parsedStreak.lastVisitDate);
          const todayDate = new Date(todayStr);
          const diffTime = Math.abs(todayDate - lastDate);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (parsedStreak.lastVisitDate === todayStr) {
            setDailyStreak(parsedStreak.count || 1);
          } else if (diffDays === 1) {
            const newStreak = (parsedStreak.count || 0) + 1;
            setDailyStreak(newStreak);
            localStorage.setItem(
              'quran_user_streak',
              JSON.stringify({ lastVisitDate: todayStr, count: newStreak })
            );
          } else {
            setDailyStreak(1);
            localStorage.setItem(
              'quran_user_streak',
              JSON.stringify({ lastVisitDate: todayStr, count: 1 })
            );
          }
        } else {
          setDailyStreak(1);
          localStorage.setItem(
            'quran_user_streak',
            JSON.stringify({ lastVisitDate: todayStr, count: 1 })
          );
        }

        setQuizIndex(0);
        setSelectedOption(null);
        setShowExplanation(false);
        setHasCompletedTodayQuiz(false);
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    fetchSurahs();
    fetchLocationAndPrayerTimes();
    fetchTodayAyah();

    if (typeof window !== 'undefined') {
      try {
        const savedBookmarks = localStorage.getItem('quran_bookmarks');
        if (savedBookmarks) {
          setBookmarks(JSON.parse(savedBookmarks));
        }
        const savedLastRead = localStorage.getItem('quran_last_read');
        if (savedLastRead) {
          setLastRead(JSON.parse(savedLastRead));
        }
        const savedKhatam = localStorage.getItem('quran_khatam_parahs');
        if (savedKhatam) setCompletedParahs(JSON.parse(savedKhatam));
        const savedFasting = localStorage.getItem('quran_fasting_tracker');
        if (savedFasting) setFastingDays(JSON.parse(savedFasting));
        const savedTaraweeh = localStorage.getItem('quran_taraweeh');
        if (savedTaraweeh) {
          const parsed = JSON.parse(savedTaraweeh);
          if (parsed.date === new Date().toDateString()) setTaraweeh(parsed);
          else setTaraweeh({ date: new Date().toDateString(), rakah: 0, target: parsed.target || 20, checklist: {} });
        }
      } catch (e) {}
    }

    return () => {
      stopAudio();
    };
  }, []);

  /* =========================================================
      AI SEARCH
  ========================================================= */
  const INAPPROPRIATE_WORDS = [
    'badword', 'gali', 'fuck', 'shit', 'chutiya', 'bhenchod', 
    'kamina', 'harami', 'kutta', 'bakwas', 'bastard'
  ];

  const DYNAMIC_ISLAMIC_KNOWLEDGE = [
    {
      keywords: ['rizq', 'rozi', 'paisa', 'wealth', 'money', 'رزق', 'روزی', 'آمدن'],
      topicName: { roman: 'Rizq / Rozi', english: 'Rizq & Wealth', urdu: 'رزق اور روزی' },
      arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ",
      urdu: "اور جو اللہ سے ڈرے گا، اللہ اس کے لیے نکلنے کا راستہ بنا دے گا اور اسے ایسی جگہ سے رزق دے گا جہاں کا اسے گمان بھی نہ ہو گا۔",
      source: "سورۃ الطلاق (2-3)",
    },
    {
      keywords: ['sabar', 'patience', 'mushkil', 'hardship', 'صبر', 'مشکل', 'تکلیف'],
      topicName: { roman: 'Sabar / Mushkil', english: 'Patience & Hardship', urdu: 'صبر اور مشکلات' },
      arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
      urdu: "اے ایمان والو! صبر اور نماز کے ذریعے مدد چاہو، بے شک اللہ صبر کرنے والوں کے ساتھ ہے۔",
      source: "سورۃ البقرہ (153)",
    },
    {
      keywords: ['namaz', 'prayer', 'salah', 'نماز', 'عبادت'],
      topicName: { roman: 'Namaz / Ibadat', english: 'Prayer / Salah', urdu: 'نماز اور عبادت' },
      arabic: "إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ",
      urdu: "بے شک نماز بے حیائی اور برائی کے کاموں سے روکتی ہے۔",
      source: "سورۃ العنکبوت (45)",
    },
    {
      keywords: ['shifa', 'bimar', 'health', 'healing', 'sick', 'شفا', 'بیمار', 'درد', 'صحت'],
      topicName: { roman: 'Shifa / Sehat', english: 'Healing & Health', urdu: 'شفاء اور صحت' },
      arabic: "وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ",
      urdu: "اور جب میں بیمار ہوتا ہوں تو وہی مجھے شفا دیتا ہے۔",
      source: "سورۃ الشعراء (80)",
    },
    {
      keywords: ['dua', 'supplication', 'maangna', 'دعا', 'پکار'],
      topicName: { roman: 'Dua / Iltaja', english: 'Supplication (Dua)', urdu: 'دعا اور التجا' },
      arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
      urdu: "اور تمہارے رب نے فرمایا: مجھ سے دعا کرو، میں تمہاری دعا قبول کروں گا۔",
      source: "سورۃ غافر (60)",
    },
    {
      keywords: ['pareshan', 'anxious', 'peace', 'sukoon', 'دل', 'سکون', 'پریشانی'],
      topicName: { roman: 'Sukoon / Pareshani', english: 'Inner Peace', urdu: 'دل کا سکون' },
      arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
      urdu: "خبردار! اللہ کے ذکر سے ہی دلوں کو اطمینان اور سکون ملتا ہے۔",
      source: "سورۃ الرعد (28)",
    },
    {
      keywords: ['gunah', 'tawbah', 'forgiveness', 'maafi', 'توبہ', 'گناہ', 'معافی'],
      topicName: { roman: 'Tawbah / Maafi', english: 'Forgiveness', urdu: 'توبہ اور معافی' },
      arabic: "إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ",
      urdu: "بے شک اللہ تمام گناہوں کو بخش دیتا ہے، وہ بہت بخشنے والا نہایت رحم فرمانے والا ہے۔",
      source: "سورۃ الزمر (53)",
    },
    {
      keywords: ['arkan', 'pillar', 'five pillars', 'paanch', 'panch', 'ارکان', 'پانچ'],
      topicName: { roman: 'Islam ke Paanch Arkan', english: 'Five Pillars of Islam', urdu: 'اسلام کے پانچ ارکان' },
      arabic: "بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ",
      urdu: "اسلام کی بنیاد پانچ چیزوں پر ہے: (1) اس بات کی گواہی کہ اللہ کے سوا کوئی معبود نہیں اور محمد ﷺ اللہ کے رسول ہیں، (2) نماز قائم کرنا، (3) زکوٰۃ دینا، (4) حج کرنا، (5) رمضان کے روزے رکھنا۔",
      source: "صحیح البخاری (8)، صحیح مسلم (16)",
    },
    {
      keywords: ['wazu', 'wudu', 'ablution', 'وضو'],
      topicName: { roman: 'Wazu ka Tareeqa', english: 'How to Perform Wudu', urdu: 'وضو کا طریقہ' },
      arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ",
      urdu: "اے ایمان والو! جب تم نماز کے لیے کھڑے ہو تو اپنے چہرے اور کہنیوں تک ہاتھ دھو لو، سروں کا مسح کرو اور ٹخنوں تک پاؤں دھو لو۔ مکمل مرحلہ وار طریقہ ایپ کے Wazu Tareeqa حصے میں دیکھیں۔",
      source: "سورۃ المائدہ (6)",
    },
    {
      keywords: ['jannat', 'paradise', 'jannah', 'جنت'],
      topicName: { roman: 'Jannat', english: 'Paradise (Jannah)', urdu: 'جنت' },
      arabic: "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ",
      urdu: "اور اپنے رب کی بخشش اور اس جنت کی طرف تیزی سے بڑھو جس کی وسعت آسمانوں اور زمین کے برابر ہے۔",
      source: "سورۃ آل عمران (133)",
    }
  ];

  const handleAiSearch = async (queryOverride) => {
    const finalQuery = queryOverride || aiQuery;
    if (!finalQuery.trim()) return;
    setAiLoading(true);
    setAiResponse(null);
    setShowAiDropdown(false);

    const queryLower = finalQuery.trim().toLowerCase();

    const containsAbuse = INAPPROPRIATE_WORDS.some(word => queryLower.includes(word));

    if (containsAbuse) {
      setTimeout(() => {
        setAiResponse({
          isWarning: true,
          arabic: "وَقُولُوا لِلنَّاسِ حُسْنًا",
          urdu: "Logon se achhi aur ba-adaab baat kiya karo. (Surah Al-Baqarah: 83)",
          guidance: aiLanguage === 'english' 
            ? "Please use respectful and polite language when asking Islamic questions."
            : aiLanguage === 'urdu'
            ? "براہِ کرم اسلامی سوالات پوچھتے وقت باادب اور شائستہ الفاظ کا استعمال کریں۔"
            : "Meharbani karke islami sawalat puchte waqt ba-adaab aur shaishta alfaz ka istemal karein."
        });
        setAiLoading(false);
      }, 400);
      return;
    }

    setTimeout(() => {
      let matchedItem = DYNAMIC_ISLAMIC_KNOWLEDGE.find(item =>
        item.keywords.some(kw => queryLower.includes(kw))
      );

      if (!matchedItem) {
        const healingMatch = HEALING_DATA.find(d => 
          d.benefit.toLowerCase().includes(queryLower) || 
          d.title.toLowerCase().includes(queryLower)
        );
        if (healingMatch) {
          matchedItem = {
            arabic: healingMatch.arabic,
            urdu: healingMatch.urdu,
            source: healingMatch.source
          };
        }
      }

      if (!matchedItem) {
        let fallbackMsg = "";
        if (aiLanguage === 'english') {
          fallbackMsg = `Sorry, I don't have information regarding "${finalQuery}" in this app's database. You can ask about the following topics:`;
        } else if (aiLanguage === 'urdu') {
          fallbackMsg = `معذرت، اس ایپ کے ڈیٹا بیس میں "${finalQuery}" سے متعلق معلومات موجود نہیں ہیں۔ آپ نیچے دیے گئے موضوعات پر سوال پوچھ سکتے ہیں:`;
        } else {
          fallbackMsg = `Sorry, is app ke database mein "${finalQuery}" se related data filhal majood nahi hai. Aap darj zail topics ke baray mein puch sakte hain:`;
        }

        setAiResponse({
          notFound: true,
          guidance: fallbackMsg,
          topics: DYNAMIC_ISLAMIC_KNOWLEDGE.map(t => t.topicName[aiLanguage] || t.topicName['roman'])
        });
        setAiLoading(false);
        return;
      }

      let responseText = "";
      if (aiLanguage === 'english') {
        responseText = `Islamic guidance regarding "${finalQuery}":`;
      } else if (aiLanguage === 'urdu') {
        responseText = `آپ کے سوال "${finalQuery}" کے بارے میں اسلامی رہنمائی درج ذیل ہے:`;
      } else {
        responseText = `Aap ke sawal "${finalQuery}" ke baray mein Islami rahnumai darj zail hai:`;
      }

      setAiResponse({
        notFound: false,
        isWarning: false,
        arabic: matchedItem.arabic,
        urdu: matchedItem.urdu,
        source: matchedItem.source,
        guidance: responseText
      });
      setAiLoading(false);
    }, 500);
  };

  const persistBookmarks = (updated) => {
    setBookmarks(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('quran_bookmarks', JSON.stringify(updated));
    }
  };

  const isBookmarked = (surahNumber, ayahNumber) =>
    bookmarks.some((b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);

  const saveBookmark = (surahNumber, surahName, ayahNumber) => {
    if (isBookmarked(surahNumber, ayahNumber)) {
      persistBookmarks(
        bookmarks.filter((b) => !(b.surahNumber === surahNumber && b.ayahNumber === ayahNumber))
      );
      showToast('Bookmark removed ✓');
      return;
    }
    const item = { surahNumber, surahName, ayahNumber, time: new Date().toLocaleDateString() };
    persistBookmarks([item, ...bookmarks]);
    showToast(`Bookmarked ✓ Surah ${surahNumber}, Ayah ${ayahNumber}`);
  };

  const removeBookmark = (surahNumber, ayahNumber) => {
    persistBookmarks(
      bookmarks.filter((b) => !(b.surahNumber === surahNumber && b.ayahNumber === ayahNumber))
    );
    showToast('Bookmark removed ✓');
  };

  const setLastReadPosition = (id, type, surahName, ayahNumber = 1) => {
    const data = { id, type, surahName, ayahNumber };
    setLastRead(data);
    if (typeof window !== 'undefined') {
      localStorage.setItem('quran_last_read', JSON.stringify(data));
    }
  };

  const fetchSurahs = async () => {
    setLoading(true);
    setSurahError(false);
    try {
      const response = await axios.get('https://api.alquran.cloud/v1/surah');
      setSurahs(response.data.data || []);
      setAppDisturbanceAlert(false);
    } catch (error) {
      setSurahError(true);
      setAppDisturbanceAlert(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchTodayAyah = async () => {
    try {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const diff = now - start;
      const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
      const ayahNumber = (dayOfYear % 6236) + 1;

      const response = await axios.get(
        `https://api.alquran.cloud/v1/ayah/${ayahNumber}`
      );
      const ayahData = response.data.data;

      const translationRes = await axios.get(
        `https://api.alquran.cloud/v1/ayah/${ayahNumber}/ur.jalandhry`
      );

      setTodayAyah({
        arabic: ayahData.text,
        urdu: translationRes.data.data.text,
        surah: ayahData.surah.name,
        surahNumber: ayahData.surah.number,
        ayahNumber: ayahData.numberInSurah,
      });
    } catch (error) {
      setTodayAyah({
        arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        urdu: 'بے شک مشکل کے ساتھ آسانی ہے',
        surah: 'الشرح',
        surahNumber: 94,
        ayahNumber: 5,
      });
      setAppDisturbanceAlert(true);
    }
  };

  const fetchLocationAndPrayerTimes = async () => {
    try {
      if (Capacitor.isNativePlatform()) {
        const perm = await Geolocation.checkPermissions();
        if (perm.location !== 'granted') {
          await Geolocation.requestPermissions();
        }
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 7000,
      });

      const { latitude, longitude } = position.coords;
      fetchPrayerTimesByCoords(latitude, longitude);
      setQiblaCoords({ lat: latitude, lng: longitude });
      setQiblaBearing(calculateQiblaBearing(latitude, longitude));
    } catch (error) {
      fetchPrayerTimesByCity(selectedCityObj.city, selectedCityObj.country);
    }
  };

  const fetchPrayerTimesByCoords = async (lat, lng) => {
    setPrayerError(false);
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=1`
      );
      const data = response.data.data;
      setPrayerTimes(data.timings);
      const h = data.date.hijri;
      setHijriDate(`${h.day} ${h.month.ar} ${h.year} AH`);
      setUserCity(selectedCityObj.city);
    } catch (error) {
      fetchPrayerTimesByCity(selectedCityObj.city, selectedCityObj.country);
    }
  };

  const fetchPrayerTimesByCity = async (city, country) => {
    setPrayerError(false);
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
          city
        )}&country=${encodeURIComponent(country)}&method=1`
      );
      const data = response.data.data;
      setPrayerTimes(data.timings);
      const h = data.date.hijri;
      setHijriDate(`${h.day} ${h.month.ar} ${h.year} AH`);
      setUserCity(city);
    } catch (error) {
      setPrayerError(true);
      setAppDisturbanceAlert(true);
    }
  };

  const handleCityChange = (e) => {
    const chosenCity = CITIES_LIST.find((c) => c.city === e.target.value);
    if (chosenCity) {
      setSelectedCityObj(chosenCity);
      if (typeof window !== 'undefined') {
        localStorage.setItem('quran_user_city', JSON.stringify(chosenCity));
      }
      fetchPrayerTimesByCity(chosenCity.city, chosenCity.country);
    }
  };

  const requestQiblaLocation = async () => {
    setQiblaStatus('loading');
    try {
      if (Capacitor.isNativePlatform()) {
        const perm = await Geolocation.checkPermissions();
        if (perm.location !== 'granted') {
          const req = await Geolocation.requestPermissions();
          if (req.location !== 'granted') {
            setQiblaStatus('denied');
            return;
          }
        }
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
      });

      const { latitude, longitude } = position.coords;
      setQiblaCoords({ lat: latitude, lng: longitude });
      setQiblaBearing(calculateQiblaBearing(latitude, longitude));
      setQiblaStatus('ready');
    } catch (err) {
      setQiblaStatus('error');
    }
  };

  const fetchRamadanTimetable = async () => {
    setRamadanLoading(true);
    try {
      const info = daysUntilRamadan();
      const start = info?.inRamadan ? new Date() : info?.startDate || new Date();
      // Ramadan spans up to two Gregorian months — fetch both, keep Hijri month 9
      const months = [
        { y: start.getFullYear(), m: start.getMonth() + 1 },
        { y: start.getMonth() === 11 ? start.getFullYear() + 1 : start.getFullYear(), m: (start.getMonth() + 1) % 12 + 1 },
      ];
      // If already in Ramadan, also include previous month for early days
      if (info?.inRamadan) {
        const prev = new Date(start.getFullYear(), start.getMonth() - 1, 1);
        months.unshift({ y: prev.getFullYear(), m: prev.getMonth() + 1 });
      }
      const all = [];
      for (const { y, m } of months) {
        const res = await axios.get(
          `https://api.aladhan.com/v1/calendarByCity/${y}/${m}?city=${encodeURIComponent(selectedCityObj.city)}&country=${encodeURIComponent(selectedCityObj.country)}&method=1`
        );
        (res.data.data || []).forEach((day) => {
          if (Number(day.date.hijri.month.number) === 9) all.push(day);
        });
      }
      const seen = new Set();
      const unique = all
        .filter((d) => {
          const key = d.date.hijri.day;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .sort((a, b) => Number(a.date.hijri.day) - Number(b.date.hijri.day));
      setRamadanTimetable(unique);
      if (unique.length === 0) showToast('Timetable load nahi hua — dobara koshish karein');
    } catch (e) {
      showToast('Timetable load nahi hua — internet check karein');
    } finally {
      setRamadanLoading(false);
    }
  };

  const toggleKhatamParah = (parah) => {
    const updated = completedParahs.includes(parah)
      ? completedParahs.filter((x) => x !== parah)
      : [...completedParahs, parah].sort((a, b) => a - b);
    setCompletedParahs(updated);
    try { localStorage.setItem('quran_khatam_parahs', JSON.stringify(updated)); } catch (e) {}
  };

  const cycleFastingDay = (hijriYear, day) => {
    const yearData = { ...(fastingDays[hijriYear] || {}) };
    const current = yearData[day];
    if (!current) yearData[day] = 'fasted';
    else if (current === 'fasted') yearData[day] = 'missed';
    else delete yearData[day];
    const updated = { ...fastingDays, [hijriYear]: yearData };
    setFastingDays(updated);
    try { localStorage.setItem('quran_fasting_tracker', JSON.stringify(updated)); } catch (e) {}
  };

  const updateTaraweeh = (patch) => {
    const updated = { ...taraweeh, date: new Date().toDateString(), ...patch };
    setTaraweeh(updated);
    try { localStorage.setItem('quran_taraweeh', JSON.stringify(updated)); } catch (e) {}
  };

  const handleQiblaCitySelect = (cityName) => {
    const city = CITIES_LIST.find((c) => c.city === cityName);
    if (!city || city.lat === undefined) return;
    setQiblaCity(city);
    setQiblaCoords({ lat: city.lat, lng: city.lng });
    setQiblaBearing(calculateQiblaBearing(city.lat, city.lng));
    setQiblaStatus('ready');
  };

  useEffect(() => {
    if (activeTab !== 'qibla') return;
    if (qiblaBearing === null) {
      requestQiblaLocation();
    }

    const handleOrientation = (e) => {
      let compassHeading = null;
      if (e.webkitCompassHeading !== undefined && e.webkitCompassHeading !== null) {
        compassHeading = e.webkitCompassHeading;
      } else if (e.alpha !== undefined && e.alpha !== null) {
        compassHeading = 360 - e.alpha;
      }

      if (compassHeading !== null) {
        setCompassSupported(true);
        setDeviceHeading(compassHeading);

        if (qiblaBearing !== null) {
          const delta = Math.abs((compassHeading - qiblaBearing + 360) % 360);
          const aligned = delta <= 5 || delta >= 355;
          setIsQiblaAligned(aligned);

          if (aligned && navigator.vibrate) {
            navigator.vibrate(30);
          }
        }
      }
    };

    if (typeof window !== 'undefined') {
      if ('ondeviceorientationabsolute' in window) {
        window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      } else if ('ondeviceorientation' in window) {
        window.addEventListener('deviceorientation', handleOrientation, true);
      }
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
        window.removeEventListener('deviceorientation', handleOrientation, true);
      }
    };
  }, [activeTab, qiblaBearing]);

  const requestCompassPermission = async () => {
    try {
      if (
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function'
      ) {
        const result = await DeviceOrientationEvent.requestPermission();
        if (result === 'granted') {
          setCompassSupported(true);
        }
      } else {
        setCompassSupported(true);
      }
    } catch (e) {}
  };

  const compassDialRotation = -deviceHeading;
  const qiblaNeedleRotation = qiblaBearing !== null ? qiblaBearing - deviceHeading : 0;

  const handleTasbeehTap = () => {
    const nextVal = tasbeehCount + 1;
    setTasbeehCount(nextVal);

    playTasbeehClickSound();
    triggerHapticFeedback();

    if (nextVal >= targetCount) {
      setIsCompletedBurst(true);
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
      setTimeout(() => setIsCompletedBurst(false), 2500);
    }
  };

  const filteredList = useMemo(() => {
    let list = [...surahs];
    if (activeTab === 'makki') {
      list = list.filter((surah) => MAKKI_SURAH_NUMBERS.includes(Number(surah.number)));
    } else if (activeTab === 'madani') {
      list = list.filter((surah) => MADANI_SURAH_NUMBERS.includes(Number(surah.number)));
    } else if (activeTab === 'sajjda') {
      list = list.filter((surah) => SAJDAH_SURAHS.includes(Number(surah.number)));
    }
    if (searchTerm.trim()) {
      list = list.filter((surah) => surahMatchesSearch(surah, searchTerm));
    }
    return list;
  }, [surahs, activeTab, searchTerm]);

  const normalizeArabic = (text = '') =>
    text
      .normalize('NFD')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/ٱ/g, 'ا')
      .replace(/إ|أ|آ/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ـ/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const BISMILLAH_NORMALIZED = normalizeArabic(
    'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
  );

  const isBismillahOnly = (text = '') => {
    const normalized = normalizeArabic(text);
    return normalized === BISMILLAH_NORMALIZED;
  };

  const getCleanVerseText = (ayah, surahNumber) => {
    const rawText = ayah?.text || '';
    const normalized = normalizeArabic(rawText);

    // Surah Al-Faatiha: Bismillah IS ayah 1 — keep it as a numbered verse
    if (surahNumber === 1 && ayah?.numberInSurah === 1) {
      return rawText;
    }
    if (ayah?.numberInSurah === 1 && isBismillahOnly(rawText)) {
      return '';
    }

    if (
      ayah?.numberInSurah === 1 &&
      surahNumber !== 9 &&
      normalized.startsWith(BISMILLAH_NORMALIZED)
    ) {
      const bismillahWords = rawText.trim().split(/\s+/);
      const prefix = bismillahWords.slice(0, 4).join(' ');
      return rawText.slice(prefix.length).trim();
    }

    return rawText;
  };

  const getDisplayAyahs = (surahData) =>
    (surahData?.ayahs || []).filter(
      (ayah) =>
        // Never drop Al-Faatiha 1:1 (Bismillah is its first ayah);
        // for other surahs drop a standalone Bismillah ayah if the API sends one
        surahData?.number === 1 ||
        !(ayah?.numberInSurah === 1 && isBismillahOnly(ayah?.text || ''))
    );

  const stopAudio = () => {
    isParahActive.current = false;
    setCurrentActiveAyahNumber(null);

    if (nextAudioRef.current) {
      try {
        nextAudioRef.current.pause();
        nextAudioRef.current.src = '';
      } catch (e) {}
      nextAudioRef.current = null;
    }

    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.onended = null;
        audioRef.current.ontimeupdate = null;
        audioRef.current.onloadedmetadata = null;
        audioRef.current.src = '';
        audioRef.current.load();
      } catch (e) {}
      audioRef.current = null;
    }

    setIsPlaying(false);
    setPlayingId(null);
    setPlayingType(null);
    setIsTranslationAudio(false);
    setAudioLoading(false);
    setCurrentTime(0);
    setDuration(0);
  };

  const attachAudioListeners = (audio) => {
    audio.ontimeupdate = () => {
      setCurrentTime(audio.currentTime);
    };
    audio.onloadedmetadata = () => {
      setDuration(audio.duration);
    };
  };

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleSkipTime = (seconds) => {
    if (audioRef.current) {
      const newTime = Math.min(Math.max(audioRef.current.currentTime + seconds, 0), duration);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handlePlayArabicAudio = async (surahNumber) => {
    if (playingId === surahNumber && playingType === 'surah' && isPlaying && !isTranslationAudio) {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    stopAudio();

    if (reciter !== 'ar.alafasy') {
      // Other reciters: stream ayah-by-ayah from the chosen edition
      setAudioLoading(true);
      setPlayingId(surahNumber);
      setPlayingType('surah');
      setIsTranslationAudio(false);
      isParahActive.current = true;
      try {
        const response = await axios.get(
          `https://api.alquran.cloud/v1/surah/${surahNumber}/${reciter}`
        );
        const ayahs = response.data.data.ayahs || [];
        let idx = 0;
        const playNext = () => {
          if (!isParahActive.current || idx >= ayahs.length) { stopAudio(); return; }
          const current = ayahs[idx];
          setCurrentActiveAyahNumber(current.numberInSurah);
          const audio = new Audio(current.audio);
          audio.playbackRate = playbackRate;
          audioRef.current = audio;
          attachAudioListeners(audio);
          audio.play().then(() => { setIsPlaying(true); setAudioLoading(false); }).catch(() => { idx++; playNext(); });
          audio.onended = () => { idx++; playNext(); };
        };
        playNext();
      } catch (e) {
        stopAudio();
        showToast('Audio load nahi hua — internet check karein');
      }
      return;
    }

    const formattedNum = String(surahNumber).padStart(3, '0');
    const audioUrl = `https://server8.mp3quran.net/afs/${formattedNum}.mp3`;

    setAudioLoading(true);
    setPlayingId(surahNumber);
    setPlayingType('surah');
    setIsTranslationAudio(false);

    const audio = new Audio(audioUrl);
    audio.playbackRate = playbackRate;
    audio.preload = 'metadata';
    audioRef.current = audio;
    attachAudioListeners(audio);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAudioLoading(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setAudioLoading(false);
        });
    }

    audio.onended = () => {
      setIsPlaying(false);
      setPlayingId(null);
      setPlayingType(null);
    };
  };

  const handlePlayBismillahAudio = async () => {
    stopAudio();
    setAudioLoading(true);
    setPlayingId('bismillah');
    setPlayingType('bismillah');

    const audioUrl = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3`;
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    attachAudioListeners(audio);

    audio.play().then(() => {
      setIsPlaying(true);
      setAudioLoading(false);
    }).catch(() => {
      setIsPlaying(false);
      setAudioLoading(false);
    });

    audio.onended = () => {
      setIsPlaying(false);
      setPlayingId(null);
    };
  };

  const handlePlayParahAudio = async (juzNumber) => {
    if (playingId === juzNumber && playingType === 'parah' && isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    stopAudio();

    setAudioLoading(true);
    setPlayingId(juzNumber);
    setPlayingType('parah');
    setIsTranslationAudio(false);
    isParahActive.current = true;

    try {
      const response = await axios.get(
        `https://api.alquran.cloud/v1/juz/${juzNumber}/ar.alafasy`
      );
      const ayahs = response.data.data.ayahs || [];
      activeParahIndex.current = 0;

      const preloadNext = (idx) => {
        const url = ayahs[idx]?.audio;
        if (!url) {
          nextAudioRef.current = null;
          return;
        }
        const next = new Audio(url);
        next.preload = 'auto';
        next.playbackRate = playbackRate;
        nextAudioRef.current = next;
      };

      const playCurrentAyah = () => {
        if (!isParahActive.current) return;
        if (activeParahIndex.current >= ayahs.length) {
          stopAudio();
          return;
        }

        const currentAyahObj = ayahs[activeParahIndex.current];
        if (currentAyahObj) {
          setCurrentActiveAyahNumber(currentAyahObj.numberInSurah);
        }

        const useAudio = nextAudioRef.current || new Audio(currentAyahObj?.audio);
        if (!currentAyahObj?.audio && !nextAudioRef.current) {
          activeParahIndex.current++;
          playCurrentAyah();
          return;
        }

        useAudio.playbackRate = playbackRate;
        audioRef.current = useAudio;
        attachAudioListeners(useAudio);

        preloadNext(activeParahIndex.current + 1);

        const playPromise = useAudio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setAudioLoading(false);
            })
            .catch(() => {
              activeParahIndex.current++;
              playCurrentAyah();
            });
        }

        useAudio.onended = () => {
          if (isParahActive.current) {
            activeParahIndex.current++;
            playCurrentAyah();
          }
        };
      };

      playCurrentAyah();
    } catch (error) {
      stopAudio();
    }
  };

  const handlePlayTranslationAudio = async (surahNumber) => {
    if (playingId === surahNumber && playingType === 'translation' && isPlaying && isTranslationAudio) {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    stopAudio();

    setAudioLoading(true);
    setPlayingId(surahNumber);
    setPlayingType('translation');
    setIsTranslationAudio(true);

    try {
      const [arabicRes, urduRes] = await Promise.all([
        axios.get(`https://api.alquran.cloud/v1/surah/${surahNumber}/ar.alafasy`),
        axios.get(`https://api.alquran.cloud/v1/surah/${surahNumber}/ur.khan`),
      ]);

      const arabicAyahs = arabicRes.data.data.ayahs || [];
      const urduAyahs = urduRes.data.data.ayahs || [];
      let index = 0;

      const playNextPair = () => {
        if (index >= arabicAyahs.length) {
          stopAudio();
          return;
        }

        const currentArabic = arabicAyahs[index];
        if (currentArabic) {
          setCurrentActiveAyahNumber(currentArabic.numberInSurah);
        }

        const arabicUrl = currentArabic?.audio;
        const urduUrl = urduAyahs[index]?.audio;

        if (!arabicUrl) {
          index++;
          playNextPair();
          return;
        }

        const arabicAudio = new Audio(arabicUrl);
        arabicAudio.playbackRate = playbackRate;
        audioRef.current = arabicAudio;
        attachAudioListeners(arabicAudio);

        const playPromise = arabicAudio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setAudioLoading(false);
            })
            .catch(() => {
              stopAudio();
            });
        }

        arabicAudio.onended = () => {
          if (urduUrl) {
            const urduAudio = new Audio(urduUrl);
            urduAudio.playbackRate = playbackRate;
            audioRef.current = urduAudio;
            attachAudioListeners(urduAudio);

            const urduPromise = urduAudio.play();
            if (urduPromise !== undefined) {
              urduPromise.catch(() => {
                index++;
                playNextPair();
              });
            }

            urduAudio.onended = () => {
              index++;
              playNextPair();
            };
          } else {
            index++;
            playNextPair();
          }
        };
      };

      playNextPair();
    } catch (error) {
      stopAudio();
    }
  };

  const handlePlayVerse = (ayah) => {
    stopAudio();
    const audio = new Audio(
      `https://cdn.islamic.network/quran/audio/${RECITERS.find((r) => r.id === reciter)?.bitrate || 128}/${reciter}/${ayah.number}.mp3`
    );
    audio.playbackRate = playbackRate;
    audioRef.current = audio;
    attachAudioListeners(audio);
    setPlayingId(ayah.number);
    setPlayingType('verse');
    setCurrentActiveAyahNumber(ayah.numberInSurah);
    audio.play().then(() => setIsPlaying(true)).catch(() => showToast('Audio load nahi hua'));
    audio.onended = () => {
      if (repeatAyah) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        setIsPlaying(false);
        setPlayingId(null);
        setPlayingType(null);
      }
    };
  };

  const copyVerse = async (surahData, ayah) => {
    const text = `${getCleanVerseText(ayah, surahData.number)}\n${ayah.urduText || ''}\n— Surah ${surahData.englishName} (${surahData.number}:${ayah.numberInSurah})`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied ✓ Ayat copy ho gayi');
    } catch (e) {
      showToast('Copy nahi ho saka');
    }
  };

  const shareVerse = async (surahData, ayah) => {
    const text = `${getCleanVerseText(ayah, surahData.number)}\n${ayah.urduText || ''}\n— Surah ${surahData.englishName} (${surahData.number}:${ayah.numberInSurah})`;
    const url = `https://quran-app-pk.vercel.app/?surah=${surahData.number}&ayah=${ayah.numberInSurah}`;
    if (navigator.share) {
      try { await navigator.share({ title: `Surah ${surahData.englishName} ${surahData.number}:${ayah.numberInSurah}`, text, url }); } catch (e) {}
    } else {
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        showToast('Copied ✓ Share text copy ho gaya');
      } catch (e) {
        showToast('Share nahi ho saka');
      }
    }
  };

  const handleReadAllahName = (name) => {
    setSelectedItem({
      id: name.number,
      type: 'name',
      name,
    });
    setReadingSurahsData([]);
    setShowTranslation(true);
  };

  const handleNextAllahName = () => {
    if (!selectedItem || selectedItem.type !== 'name') return;
    const currentIndex = ALLAH_NAMES.findIndex((n) => n.number === selectedItem.name.number);
    if (currentIndex !== -1 && currentIndex < ALLAH_NAMES.length - 1) {
      handleReadAllahName(ALLAH_NAMES[currentIndex + 1]);
    }
  };

  const handlePrevAllahName = () => {
    if (!selectedItem || selectedItem.type !== 'name') return;
    const currentIndex = ALLAH_NAMES.findIndex((n) => n.number === selectedItem.name.number);
    if (currentIndex > 0) {
      handleReadAllahName(ALLAH_NAMES[currentIndex - 1]);
    }
  };

  // Tafsir (Arabic Muyassar via AlQuran Cloud + English Ibn Kathir Abridged via quran.com)
  // and word-by-word (quran.com). Loaded lazily per ayah, cached in state.
  const loadTafsir = async (surahNumber, ayahNumber) => {
    const key = `${surahNumber}:${ayahNumber}`;
    if (tafsirState[key]?.open) {
      setTafsirState((prev) => ({ ...prev, [key]: { ...prev[key], open: false } }));
      return;
    }
    if (tafsirState[key]?.loaded) {
      setTafsirState((prev) => ({ ...prev, [key]: { ...prev[key], open: true } }));
      return;
    }
    setTafsirState((prev) => ({ ...prev, [key]: { open: true, loading: true } }));
    try {
      const [muyassarRes, ibnKathirRes, wordsRes] = await Promise.allSettled([
        axios.get(`https://api.alquran.cloud/v1/ayah/${key}/ar.muyassar`),
        axios.get(`https://api.quran.com/api/v4/tafsirs/169/by_ayah/${key}`),
        axios.get(`https://api.quran.com/api/v4/verses/by_key/${key}?words=true&word_fields=text_uthmani`),
      ]);
      const stripHtml = (html) => String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      setTafsirState((prev) => ({
        ...prev,
        [key]: {
          open: true,
          loading: false,
          loaded: true,
          muyassar: muyassarRes.status === 'fulfilled' ? muyassarRes.value.data.data.text : '',
          ibnKathir: ibnKathirRes.status === 'fulfilled' ? stripHtml(ibnKathirRes.value.data.tafsir?.text) : '',
          words: wordsRes.status === 'fulfilled'
            ? (wordsRes.value.data.verse?.words || []).filter((w) => w.char_type_name === 'word')
            : [],
        },
      }));
    } catch (e) {
      setTafsirState((prev) => ({ ...prev, [key]: { open: true, loading: false, error: true } }));
    }
  };

  // Verse search in Urdu (Jalandhari) or English (Saheeh International) translation
  const runVerseSearch = async () => {
    const q = verseSearch.query.trim();
    if (q.length < 3) { showToast('Kam az kam 3 harf likhein'); return; }
    setVerseSearch((prev) => ({ ...prev, loading: true, error: '', results: null }));
    try {
      const edition = verseSearch.lang === 'urdu' ? 'ur.jalandhry' : 'en.sahih';
      const res = await axios.get(
        `https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/${edition}`
      );
      const matches = (res.data.data.matches || []).slice(0, 50);
      setVerseSearch((prev) => ({ ...prev, loading: false, results: matches }));
    } catch (e) {
      setVerseSearch((prev) => ({ ...prev, loading: false, results: [], error: 'Search nahi ho saka — internet check karein ya doosra lafz try karein.' }));
    }
  };

  const handleReadText = async (id, type, withTranslation = false, targetAyah = null) => {
    if (targetAyah && type === 'surah') {
      setPendingAyah({ surah: id, ayah: targetAyah });
    }
    setReadingLoading(true);
    setSelectedItem({ id, type });
    setShowTranslation(withTranslation);
    setReadingSurahsData([]);

    try {
      const arabicEndpoint =
        type === 'surah'
          ? `https://api.alquran.cloud/v1/surah/${id}/quran-uthmani`
          : `https://api.alquran.cloud/v1/juz/${id}/quran-uthmani`;

      const urduEndpoint =
        type === 'surah'
          ? `https://api.alquran.cloud/v1/surah/${id}/ur.jalandhry`
          : `https://api.alquran.cloud/v1/juz/${id}/ur.jalandhry`;

      const englishEndpoint =
        type === 'surah'
          ? `https://api.alquran.cloud/v1/surah/${id}/en.sahih`
          : `https://api.alquran.cloud/v1/juz/${id}/en.sahih`;

      const arabicRes = await axios.get(arabicEndpoint);
      let urduRes = null;
      let englishRes = null;

      if (withTranslation) {
        [urduRes, englishRes] = await Promise.all([
          axios.get(urduEndpoint),
          axios.get(englishEndpoint).catch(() => null),
        ]);
      }

      if (type === 'surah') {
        const arabicData = arabicRes.data.data;
        const urduAyahs = withTranslation && urduRes ? urduRes.data.data.ayahs : [];
        const englishAyahs = withTranslation && englishRes ? englishRes.data.data.ayahs : [];
        const merged = {
          ...arabicData,
          ayahs: arabicData.ayahs.map((ayah, index) => ({
            ...ayah,
            urduText: urduAyahs[index]?.text || '',
            englishText: englishAyahs[index]?.text || '',
          })),
        };
        setReadingSurahsData([merged]);
        setLastReadPosition(id, 'surah', arabicData.name);
      } else {
        const ayahs = arabicRes.data.data.ayahs;
        const urduAyahs = withTranslation && urduRes ? urduRes.data.data.ayahs : [];
        const englishAyahs = withTranslation && englishRes ? englishRes.data.data.ayahs : [];
        const grouped = [];

        ayahs.forEach((ayah, index) => {
          let surah = grouped.find((item) => item.number === ayah.surah.number);
          if (!surah) {
            surah = {
              number: ayah.surah.number,
              name: ayah.surah.name,
              englishName: ayah.surah.englishName,
              revelationType: ayah.surah.revelationType,
              numberOfAyahs: ayah.surah.numberOfAyahs,
              ayahs: [],
            };
            grouped.push(surah);
          }
          surah.ayahs.push({
            ...ayah,
            urduText: urduAyahs[index]?.text || '',
            englishText: englishAyahs[index]?.text || '',
          });
        });

        setReadingSurahsData(grouped);
        setLastReadPosition(id, 'parah', `Parah ${id}`);
      }
    } catch (error) {
      setAppDisturbanceAlert(true);
    } finally {
      setReadingLoading(false);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearchTerm('');
    setShowAllFeatures(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Deep links: /?surah=36&ayah=1  or  /?parah=2  or  /?tab=ramadan
  const deepLinkHandledRef = useRef(false);
  useEffect(() => {
    if (deepLinkHandledRef.current || typeof window === 'undefined') return;
    deepLinkHandledRef.current = true;
    const params = new URLSearchParams(window.location.search);
    const surahParam = Number(params.get('surah'));
    const parahParam = Number(params.get('parah'));
    const ayahParam = Number(params.get('ayah'));
    const tabParam = params.get('tab');
    if (surahParam >= 1 && surahParam <= 114) {
      handleReadText(surahParam, 'surah', true, ayahParam >= 1 ? ayahParam : null);
    } else if (parahParam >= 1 && parahParam <= 30) {
      handleReadText(parahParam, 'parah', false);
    } else if (tabParam) {
      setActiveTab(tabParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Next prayer + countdown (recomputed every 30s via nowTick)
  const nextPrayerInfo = (() => {
    if (!prayerTimes) return null;
    const order = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    const toMinutes = (t) => {
      const [h, m] = String(t || '').trim().split(' ')[0].split(':').map(Number);
      return Number.isNaN(h) ? null : h * 60 + (m || 0);
    };
    const nowMin = nowTick.getHours() * 60 + nowTick.getMinutes();
    for (const name of order) {
      const mins = toMinutes(prayerTimes[name]);
      if (mins !== null && mins > nowMin) {
        return { name, inMinutes: mins - nowMin, tomorrow: false };
      }
    }
    const fajr = toMinutes(prayerTimes.Fajr);
    return fajr !== null
      ? { name: 'Fajr', inMinutes: fajr + 24 * 60 - nowMin, tomorrow: true }
      : null;
  })();
  const countdownLabel = nextPrayerInfo
    ? nextPrayerInfo.inMinutes >= 60
      ? `${Math.floor(nextPrayerInfo.inMinutes / 60)}h ${nextPrayerInfo.inMinutes % 60}m`
      : `${nextPrayerInfo.inMinutes}m`
    : '';

  const prayerList = prayerTimes
    ? [
        { name: 'Fajr', arabic: 'فجر', time: prayerTimes.Fajr, icon: MoonStar },
        { name: 'Sunrise', arabic: 'طلوعِ آفتاب', time: prayerTimes.Sunrise, icon: CloudSun },
        { name: 'Dhuhr', arabic: 'ظہر', time: prayerTimes.Dhuhr, icon: Sun },
        { name: 'Asr', arabic: 'عصر', time: prayerTimes.Asr, icon: Clock },
        { name: 'Maghrib', arabic: 'مغرب', time: prayerTimes.Maghrib, icon: Sparkle },
        { name: 'Isha', arabic: 'عشاء', time: prayerTimes.Isha, icon: MoonStar },
      ]
    : [];

  const isPistaTheme = readerTheme === 'pista';
  const isDarkTheme = readerTheme === 'dark';
  const bgColor = isDarkTheme ? 'bg-[#07130d]' : isPistaTheme ? 'bg-[#e8f0e4]' : 'bg-[#faf8f5]';
  const bgCard = isDarkTheme ? 'bg-[#0e241a]' : isPistaTheme ? 'bg-[#d4e8cc]' : 'bg-[#f0ebe3]';
  const bgCardLight = isDarkTheme ? 'bg-[#123024]' : isPistaTheme ? 'bg-[#e0eed8]' : 'bg-[#f8f5f0]';
  const borderColor = isDarkTheme ? 'border-[#1e4a38]' : isPistaTheme ? 'border-[#b8d4a8]' : 'border-[#d9d0c2]';
  const textColor = isDarkTheme ? 'text-[#e8f5ec]' : isPistaTheme ? 'text-[#1a2e1a]' : 'text-[#2d2a24]';
  const textMuted = isDarkTheme ? 'text-[#9fc4ae]' : isPistaTheme ? 'text-[#4a6b4a]' : 'text-[#6b6358]';
  const heroGradient = isDarkTheme
    ? 'from-[#0e2a1e] via-[#123524] to-[#07130d]'
    : isPistaTheme
    ? 'from-[#c5ddb8] via-[#d4e8cc] to-[#e8f0e4]'
    : 'from-[#e5ddd0] via-[#f0ebe3] to-[#faf8f5]';

  const visibleFeatures = showAllFeatures
    ? DASHBOARD_FEATURES
    : DASHBOARD_FEATURES.slice(0, 3);

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} overflow-x-hidden selection:bg-amber-500/30 font-sans pb-24 md:pb-0 transition-colors duration-300`}>

      {/* BACKGROUND GLOW LIGHTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute -top-40 -left-40 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full ${isPistaTheme ? 'bg-emerald-500/5' : 'bg-amber-500/5'} blur-[130px]`} />
        <div className={`absolute top-1/4 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full ${isPistaTheme ? 'bg-teal-500/5' : 'bg-orange-500/5'} blur-[150px]`} />
      </div>

      {/* TOP HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-40 px-3 sm:px-8 py-3 ${bgCard}/90 ${borderColor} ${textColor} backdrop-blur-xl border-b flex items-center justify-between gap-2`}>

        <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap">

          <button
            onClick={() => setShowSettingsModal(true)}
            aria-label="Open Settings"
            className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center hover:bg-amber-500/20 transition cursor-pointer shadow-sm shrink-0`}
            title="Settings"
          >
            <Settings className="w-4 h-4 text-amber-500" />
            {appDisturbanceAlert && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            )}
            <span className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${appDisturbanceAlert ? 'bg-red-500' : 'bg-amber-500'} animate-pulse`} />
          </button>

          <div className={`hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-xl ${bgCardLight} border ${borderColor} ${textMuted} text-xs font-medium`}>
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span>{hijriDate || 'Islamic Date'}</span>
          </div>

          <button
            onClick={() => setReaderTheme(isDarkTheme ? 'pista' : 'dark')}
            aria-label={isDarkTheme ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkTheme ? 'Light mode' : 'Dark mode'}
            className={`w-11 h-11 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center hover:bg-amber-500/20 transition cursor-pointer shadow-sm shrink-0`}
          >
            {isDarkTheme ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-amber-500" />}
          </button>

          <div className="flex items-center shrink-0">
  <button
    onClick={() => {
      const APK_URL = "https://github.com/saadhussain123100/quran-app-pk/releases/latest/download/app-debug.apk";
      showToast('App download shuru ho raha hai… agar download na ho to browser menu se "Add to Home Screen" kar lein.');
      window.location.href = APK_URL;
    }}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-xs sm:text-sm shadow-lg hover:scale-105 transition-all cursor-pointer"
  >
    <Download className="w-4 h-4" />
    Install App
  </button>
</div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className={`font-arabic text-sm sm:text-lg ${textColor} font-bold`} dir="rtl">القرآن الكريم</span>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label="Toggle Navigation Sidebar"
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center hover:bg-amber-500/20 transition cursor-pointer shadow-sm shrink-0`}
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5 text-amber-500" />
          </button>
        </div>

      </header>

      {/* SETTINGS MODAL */}
      <AnimatePresence>
        {showSettingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`w-full max-w-md ${bgCard} ${textColor} rounded-2xl border ${borderColor} shadow-2xl overflow-hidden`}
            >
              <div className={`px-6 py-5 border-b ${borderColor} flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base">Settings</h3>
                    <p className={`text-[10px] ${textMuted}`}>App Preferences</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className={`w-9 h-9 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center hover:bg-red-500/20 transition cursor-pointer`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={`text-[10px] font-bold ${textMuted} uppercase tracking-widest`}>Notification Status</label>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${appDisturbanceAlert ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${appDisturbanceAlert ? 'bg-red-500' : 'bg-emerald-500'} animate-pulse`} />
                      {appDisturbanceAlert ? 'Disturbance' : 'All Systems OK'}
                    </span>
                  </div>
                  <div className={`p-3 rounded-xl ${bgCardLight} border ${borderColor} flex items-center gap-3`}>
                    <Bell className="w-4 h-4 text-amber-500" />
                    <p className={`text-[11px] ${textMuted}`}>
                      {appDisturbanceAlert
                        ? 'App is experiencing a disturbance or API issue.'
                        : 'All app systems and APIs are running smoothly.'}
                    </p>
                  </div>
                </div>

                <div>
                  <label className={`text-[10px] font-bold ${textMuted} uppercase tracking-widest block mb-3`}>Portal Customization</label>

                  <div className="mb-4">
                    <p className={`text-[10px] font-bold ${textMuted} mb-2`}>Theme</p>
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        onClick={() => setReaderTheme('pista')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition font-bold shadow-sm cursor-pointer ${
                          readerTheme === 'pista' ? 'bg-amber-500/20 border-amber-500 text-amber-600' : `${bgCardLight} ${borderColor} ${textMuted}`
                        }`}
                      >
                        <Leaf className="w-4 h-4 text-amber-500" />
                        <span className="text-xs">Pista Green</span>
                      </button>
                      <button
                        onClick={() => setReaderTheme('dark')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition font-bold shadow-sm cursor-pointer ${
                          readerTheme === 'dark' ? 'bg-amber-500/20 border-amber-500 text-amber-600' : `${bgCardLight} ${borderColor} ${textMuted}`
                        }`}
                      >
                        <Moon className="w-4 h-4 text-amber-500" />
                        <span className="text-xs">Dark</span>
                      </button>
                      <button
                        onClick={() => setReaderTheme('cream')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition font-bold shadow-sm cursor-pointer ${
                          readerTheme === 'cream' ? 'bg-amber-500/20 border-amber-500 text-amber-600' : `${bgCardLight} ${borderColor} ${textMuted}`
                        }`}
                      >
                        <Sun className="w-4 h-4 text-amber-500" />
                        <span className="text-xs">Cream Sand</span>
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className={`text-[10px] font-bold ${textMuted}`}>Arabic Font Size</p>
                      <span className="text-xs text-amber-500 font-bold">{fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min="18"
                      max="42"
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div className="mb-4">
                    <p className={`text-[10px] font-bold ${textMuted} mb-2`}>Reciter (Qari)</p>
                    <select
                      value={reciter}
                      onChange={(e) => setReciter(e.target.value)}
                      className={`w-full h-11 rounded-xl ${bgCardLight} ${borderColor} ${textColor} border px-3 text-xs font-bold outline-none focus:border-amber-500 cursor-pointer`}
                      dir="ltr"
                    >
                      {RECITERS.map((r) => (
                        <option key={r.id} value={r.id}>{r.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className={`text-[10px] font-bold ${textMuted} mb-2`}>Audio Speed</p>
                    <div className="flex items-center gap-1.5">
                      {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                        <button
                          key={rate}
                          onClick={() => {
                            setPlaybackRate(rate);
                            if (audioRef.current) audioRef.current.playbackRate = rate;
                          }}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold border transition shadow-sm cursor-pointer ${
                            playbackRate === rate ? 'bg-amber-500/20 border-amber-500 text-amber-600' : `${bgCardLight} ${borderColor} ${textMuted}`
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`px-6 py-4 border-t ${borderColor} text-center`}>
                <p className={`text-[10px] ${textMuted} font-arabic`} dir="rtl">الْقُرْآنُ الْكَرِيمُ — هُدًى وَرَحْمَةٌ لِّلْمُؤْمِنِينَ</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP SIDEBAR */}
      <aside className={`hidden lg:flex fixed left-5 top-5 bottom-5 w-64 z-30 rounded-2xl border ${bgCard}/95 ${borderColor} ${textColor} backdrop-blur-xl shadow-2xl flex-col overflow-hidden transition-all duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-[120%]'
      }`}>
        <button onClick={() => changeTab('dashboard')} className={`px-6 py-5 border-b ${borderColor} text-center cursor-pointer hover:bg-black/5 transition`}>
          <div className="mx-auto mb-2 w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-sm">
            <BookMarked className="w-6 h-6 text-amber-500" />
          </div>
          <h2 className={`font-arabic text-2xl ${textColor} font-bold`} dir="rtl">الْقُرْآنُ الْكَرِيمُ</h2>
          <p className={`text-[10px] font-arabic ${textMuted} mt-0.5`} dir="rtl">کلامُ اللهِ المَجِید</p>
        </button>

        <div className="px-4 pt-4">
          <div className={`p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-row items-center justify-between`} dir="ltr">
            <div className="flex items-center gap-2.5 text-left">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shadow-sm shrink-0">
                <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              </div>
              <div className="text-left">
                <p className="text-[9px] uppercase tracking-wider text-amber-600 font-bold">Personal Streak</p>
                <p className={`text-xs font-bold ${textColor}`}>{dailyStreak} Days Active</p>
              </div>
            </div>
            <Award className="w-4 h-4 text-amber-500 shrink-0" />
          </div>
        </div>

        {lastRead && (
          <div className="px-4 pt-2.5">
            <button
              onClick={() => handleReadText(lastRead.id, lastRead.type, false)}
              className={`w-full text-right p-2.5 rounded-xl ${bgCardLight} ${borderColor} ${textColor} flex items-center justify-between group hover:bg-amber-500/10 transition`}
              dir="rtl"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-500 group-hover:-rotate-180 transition-transform duration-500" />
              <div className="text-right">
                <p className={`text-[9px] uppercase tracking-wider ${textMuted}`}>Resume Reading</p>
                <p className="text-xs font-semibold mt-0.5 truncate">{lastRead.surahName}</p>
              </div>
            </button>
          </div>
        )}

        <nav className="p-4 flex-1 overflow-y-auto my-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                whileHover={{ x: 4 }}
                key={item.id}
                onClick={() => changeTab(item.id)}
                className={`relative w-full flex flex-row items-center justify-start gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-amber-500/20 to-transparent text-amber-500 border border-amber-500/30 font-semibold shadow-sm'
                    : `${textMuted} hover:${textColor} hover:bg-amber-500/10`
                }`}
                dir="ltr"
              >
                {activeTab === item.id && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-amber-500" />
                )}
                <Icon className={`w-4 h-4 shrink-0 ${activeTab === item.id ? 'text-amber-500' : 'text-emerald-500/70'}`} />
                <span className="text-left">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </aside>

      {/* MOBILE DRAWER SIDEBAR */}
      <AnimatePresence>
        {isSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`w-72 ${bgCard} ${textColor} border-r ${borderColor} h-full p-4 flex flex-col justify-between shadow-2xl overflow-y-auto z-10`}
            >
              <div>
                <div className={`flex items-center justify-between pb-4 border-b ${borderColor} mb-3`} dir="ltr">
                  <span className="text-sm font-bold text-amber-500 uppercase tracking-widest">Navigation Menu</span>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    aria-label="Close Navigation Menu"
                    className={`w-8 h-8 rounded-lg ${bgCardLight} border ${borderColor} flex items-center justify-center cursor-pointer`}
                  >
                    <X className="w-4 h-4 text-amber-500" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className={`p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-row items-center justify-between`} dir="ltr">
                    <div className="flex items-center gap-2.5 text-left">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shadow-sm shrink-0">
                        <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                      </div>
                      <div className="text-left">
                        <p className="text-[9px] uppercase tracking-wider text-amber-600 font-bold">Personal Streak</p>
                        <p className={`text-xs font-bold ${textColor}`}>{dailyStreak} Days Active</p>
                      </div>
                    </div>
                    <Award className="w-4 h-4 text-amber-500 shrink-0" />
                  </div>
                </div>

                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          changeTab(item.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`w-full flex flex-row items-center justify-start gap-3 px-4 py-3 rounded-xl text-sm transition cursor-pointer ${
                          activeTab === item.id
                            ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30 font-bold'
                            : `${textMuted} hover:bg-amber-500/10`
                        }`}
                        dir="ltr"
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${activeTab === item.id ? 'text-amber-500' : 'text-emerald-500/70'}`} />
                        <span className="text-left">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT AREA */}
      <main className={`min-h-screen relative z-10 pt-20 px-4 sm:px-8 lg:px-12 w-full max-w-[1440px] mx-auto transition-all duration-300 ${
        isSidebarOpen ? 'lg:pl-80' : 'lg:pl-12'
      }`}>

        {/* HERO CAROUSEL BANNER */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative rounded-2xl overflow-hidden border ${borderColor} ${textColor} p-6 sm:p-10 shadow-2xl`}
            >
              <img src={HERO_MOSQUE} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
              <div className={`absolute inset-0 ${isDarkTheme ? 'bg-gradient-to-br from-[#07130d]/92 via-[#0e2a1e]/85 to-[#07130d]/70' : 'bg-gradient-to-br from-[#faf8f5]/92 via-[#e8f0e4]/85 to-[#faf8f5]/65'}`} />
              <div className="absolute -right-10 -top-10 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-wrap items-center gap-2 mb-4" dir="ltr">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 backdrop-blur border border-white/20 text-white text-[10px] sm:text-[11px] font-bold">
                  Assalam-o-Alaikum
                </span>
                {hijriDate && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 backdrop-blur border border-white/20 text-amber-200 text-[10px] sm:text-[11px] font-bold" dir="auto">
                    {hijriDate}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 backdrop-blur border border-white/20 text-white text-[10px] sm:text-[11px] font-bold">
                  {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <div className="relative z-10 min-h-[200px] flex items-center">
                {heroSlide === 0 && (
                  <div className="grid md:grid-cols-2 gap-6 items-center w-full">
                    <div className="space-y-3 text-left">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 text-[10px] font-bold tracking-widest uppercase">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Start of Every Surah
                      </div>
                      <h1 className={`text-xl sm:text-3xl font-arabic font-bold ${textColor} leading-relaxed`} dir="rtl">
                        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                      </h1>
                      <p className={`text-xs sm:text-sm ${textMuted}`} dir="rtl">
                        شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔
                      </p>
                      <div className="pt-2 flex items-center justify-start gap-3">
                        <button
                          onClick={handlePlayBismillahAudio}
                          className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-xs sm:text-sm shadow-lg hover:scale-105 transition flex items-center gap-2 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          Listen Bismillah
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-end">
                      <div className="w-24 h-24 rounded-full border-4 border-amber-500/40 bg-amber-500/10 flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                        <Star className="w-12 h-12 text-amber-500" />
                      </div>
                    </div>
                  </div>
                )}

                {heroSlide === 1 && (
                  <div className="grid md:grid-cols-2 gap-6 items-center w-full">
                    <div className="space-y-3 text-left">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 text-[10px] font-bold tracking-widest uppercase">
                        <BookMarked className="w-3 h-3 text-amber-500" />
                        Surah Al-Fatihah
                      </div>
                      <h1 className={`text-2xl sm:text-3xl font-bold ${textColor}`} dir="rtl">
                        سورۃ الفاتحہ
                      </h1>
                      <p className={`text-xs sm:text-sm ${textMuted}`} dir="rtl">
                        قرآن پاک کی پہلی اور انتہائی عظمت والی سورت مبارکہ۔
                      </p>
                      <div className="pt-2 flex items-center justify-start gap-3">
                        <button
                          onClick={() => handleReadText(1, 'surah', false)}
                          className={`px-5 py-2.5 rounded-xl ${bgCardLight} border ${borderColor} ${textColor} font-bold text-xs sm:text-sm hover:bg-amber-500/10 transition flex items-center gap-2 cursor-pointer`}
                        >
                          <BookMarked className="w-4 h-4 text-amber-500" />
                          Begin
                        </button>
                        <button
                          onClick={() => handlePlayArabicAudio(1)}
                          className="px-5 py-2.5 rounded-xl bg-amber-500 text-white font-bold text-xs sm:text-sm shadow-lg hover:scale-105 transition flex items-center gap-2 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          Listen
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-end">
                      <div className="w-24 h-24 rounded-full border-4 border-amber-500/40 bg-amber-500/10 flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                        <BookMarked className="w-12 h-12 text-amber-500" />
                      </div>
                    </div>
                  </div>
                )}

                {heroSlide === 2 && (
                  <div className="grid md:grid-cols-2 gap-6 items-center w-full">
                    <div className="space-y-3 text-left">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 text-[10px] font-bold tracking-widest uppercase">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Digital Tasbeeh
                      </div>
                      <h1 className={`text-2xl sm:text-4xl font-bold ${textColor}`}>
                        Start Tasbih Tracking
                      </h1>
                      <p className={`text-xs sm:text-sm ${textMuted}`} dir="rtl">
                        اپنے روزانہ کے اذکار اور تسبیحات کا شمار انتہائی خوبصورتی سے کریں۔
                      </p>
                      <div className="pt-2 flex items-center justify-start gap-3">
                        <button
                          onClick={() => changeTab('tasbeeh')}
                          className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-xs sm:text-sm shadow-lg hover:scale-105 transition flex items-center gap-2 cursor-pointer"
                        >
                          <RotateCw className="w-4 h-4" />
                          Start Counter
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-end">
                      <div className="w-24 h-24 rounded-full border-4 border-amber-500/40 bg-amber-500/10 flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                        <RotateCw className="w-12 h-12 text-amber-500" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 mt-6">
                <span className={`w-6 h-2 rounded-full transition-all ${heroSlide === 0 ? 'bg-amber-500' : 'bg-black/20'}`} />
                <span className={`w-2 h-2 rounded-full transition-all ${heroSlide === 1 ? 'bg-amber-500' : 'bg-black/20'}`} />
                <span className={`w-2 h-2 rounded-full transition-all ${heroSlide === 2 ? 'bg-amber-500' : 'bg-black/20'}`} />
              </div>
            </motion.div>

            {(() => {
              const ramadanInfo = daysUntilRamadan();
              if (!ramadanInfo || (!ramadanInfo.inRamadan && (ramadanInfo.days === null || ramadanInfo.days > 30))) return null;
              return (
                <button
                  onClick={() => changeTab('ramadan')}
                  className="w-full text-left rounded-2xl border border-amber-500/50 bg-gradient-to-r from-amber-500/20 to-emerald-500/10 p-4 sm:p-5 shadow-lg hover:border-amber-500 transition cursor-pointer"
                  dir="ltr"
                >
                  <span className="flex items-center gap-3">
                    <MoonStar className="w-7 h-7 text-amber-500 shrink-0" />
                    <span>
                      <span className={`block text-sm sm:text-base font-bold ${textColor}`}>
                        {ramadanInfo.inRamadan
                          ? `Ramadan Mubarak! Aaj ${ramadanInfo.hijri.day} Ramadan hai`
                          : `Ramadan mein sirf ${ramadanInfo.days} din baqi hain`}
                      </span>
                      <span className={`block text-xs ${textMuted} mt-0.5`}>
                        Sehri/Iftar countdown, timetable, roza tracker aur duayein — tap karein
                      </span>
                    </span>
                  </span>
                </button>
              );
            })()}


            {/* QUICK ACTIONS */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3" dir="ltr">
              {[
                { label: 'Continue', sub: lastRead ? (lastRead.type === 'parah' ? `Parah ${lastRead.id}` : `Surah ${lastRead.id}`) : 'Reading', Icon: BookOpen, action: () => lastRead ? handleReadText(lastRead.id, lastRead.type, false) : changeTab('surahs') },
                { label: 'Tasbeeh', sub: 'Counter', Icon: RotateCw, action: () => changeTab('tasbeeh') },
                { label: 'Qibla', sub: 'Direction', Icon: CompassIcon, action: () => changeTab('qibla') },
                { label: 'Ramadan', sub: 'Sehri/Iftar', Icon: MoonStar, action: () => changeTab('ramadan') },
              ].map(({ label, sub, Icon, action }) => (
                <button key={label} onClick={action} aria-label={`${label} ${sub}`}
                  className={`premium-card rounded-2xl border ${bgCard} ${borderColor} ${textColor} p-3 sm:p-4 flex flex-col items-center gap-1.5 cursor-pointer min-h-[84px] justify-center`}>
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/25 to-emerald-500/15 border border-amber-500/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-amber-500" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold leading-none">{label}</span>
                  <span className={`text-[9px] sm:text-[10px] font-semibold ${textMuted} leading-none`}>{sub}</span>
                </button>
              ))}
            </div>

            {/* FEATURES SECTION - 3 SHOWN, SEE ALL BUTTON */}
            <div className="space-y-4">
              <div className="flex items-center justify-between" dir="ltr">
                <h3 className={`text-lg sm:text-xl font-bold ${textColor}`}>Features</h3>
                <button
                  onClick={() => setShowAllFeatures(!showAllFeatures)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-600 text-xs font-bold hover:bg-amber-500 hover:text-white transition cursor-pointer"
                >
                  {showAllFeatures ? 'Show Less' : 'See All'}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllFeatures ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4"
                dir="ltr"
              >
                <AnimatePresence>
                  {visibleFeatures.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <motion.button
                        key={feat.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => {
                          if (feat.id === 'daily-ayat') setSelectedItem({ type: 'daily-ayat' });
                          else if (feat.id === 'daily-hadith') setSelectedItem({ type: 'daily-hadith' });
                          else if (feat.id === 'daily-quiz') {
                            setQuizIndex(0);
                            setQuizScore(0);
                            setSelectedOption(null);
                            setShowExplanation(false);
                            setQuizFinished(false);
                            setSelectedItem({ type: 'daily-quiz' });
                          }
                          else if (feat.id === 'about-app') setSelectedItem({ type: 'about-app' });
                          else changeTab(feat.id);
                        }}
                        className={`group rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-4 sm:p-6 text-center premium-card hover:border-amber-500/60 transition-all shadow-lg flex flex-col items-center justify-center gap-3 cursor-pointer min-h-[130px]`}
                      >
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${feat.color} border flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className={`text-xs sm:text-sm font-bold ${textColor}`}>{feat.label}</span>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* PRAYER ALARM SECTION */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2" dir="ltr">
                <div>
                  <h3 className={`text-lg sm:text-xl font-bold ${textColor}`}>
                    Prayer Alarm
                  </h3>
                  <p className={`text-xs ${textMuted}`}>
                    Active Location: <span className="text-amber-500 font-bold">{userCity}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:w-60">
                    <select
                      value={selectedCityObj.city}
                      onChange={handleCityChange}
                      className={`w-full h-10 pl-3 pr-8 rounded-xl ${bgCardLight} ${borderColor} ${textColor} border text-xs font-bold outline-none focus:border-amber-500 transition cursor-pointer appearance-none`}
                    >
                      {CITIES_LIST.map((c) => (
                        <option key={c.city} value={c.city} className={`${bgCard} ${textColor}`}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <MapPin className="w-3.5 h-3.5 text-amber-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <button
                    onClick={fetchLocationAndPrayerTimes}
                    title="Detect Live GPS Location"
                    className={`p-2.5 rounded-xl ${bgCardLight} ${borderColor} ${textColor} border hover:bg-amber-500/20 hover:text-amber-500 transition cursor-pointer shrink-0`}
                  >
                    <CompassIcon className="w-4 h-4 text-amber-500" />
                  </button>
                </div>
              </div>

              {prayerTimes ? (
                <div className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-4 sm:p-6 shadow-2xl space-y-3`} dir="ltr">
                  {nextPrayerInfo && (
                    <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40">
                      <span className="text-xs sm:text-sm font-bold text-amber-600">
                        Next: {nextPrayerInfo.name}
                        {nextPrayerInfo.tomorrow ? ' (tomorrow)' : ''} — {formatTo12Hour(prayerTimes[nextPrayerInfo.name])}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-amber-600">in {countdownLabel}</span>
                    </div>
                  )}
                  {prayerList.map((prayer) => {
                    const Icon = prayer.icon;
                    return (
                      <div
                        key={prayer.name}
                        className={`flex flex-row items-center justify-between p-3.5 sm:p-4 rounded-xl ${bgCardLight} hover:border-amber-500/30 transition shadow-sm ${
                          nextPrayerInfo?.name === prayer.name && !nextPrayerInfo.tomorrow
                            ? 'border-2 border-amber-500 ring-2 ring-amber-500/30'
                            : `border ${borderColor}`
                        }`}
                      >
                        <div className="flex flex-row items-center justify-start gap-3.5">
                          <button
                            onClick={async () => {
                              const nextState = !prayerAlarms[prayer.name];
                              setPrayerAlarms(prev => ({ ...prev, [prayer.name]: nextState }));

                              if (nextState) {
                                // Request permissions first
                                await requestMobileNotificationPermission();
                                
                                // ✅ Re-schedule ALL alarms (for next 30 days) - works in background
                                await scheduleAllPrayerNotifications(
                                  prayerTimes,
                                  { ...prayerAlarms, [prayer.name]: true },
                                  userCity
                                );

                                // Play confirmation sound
                                if (Capacitor.isNativePlatform()) {
                                  try {
                                    await LocalNotifications.schedule({
                                      notifications: [{
                                        title: `⏰ Alarm Set: ${prayer.name}`,
                                        body: `${prayer.name} ka alarm set ho gaya hai! (${formatTo12Hour(prayer.time)}) — 30 days active`,
                                        id: Math.floor(Math.random() * 10000),
                                        schedule: { at: new Date(Date.now() + 1000) },
                                        sound: 'azan_beep.mp3',
                                        channelId: 'prayer_alarm_channel',
                                      }]
                                    });
                                  } catch (error) {}
                                } else {
                                  playAllahHuAkbarSound();
                                  showBrowserNotification(
                                    `🕌 Quran App — Alarm Set`,
                                    `${prayer.name} ka alarm set ho gaya hai (${formatTo12Hour(prayer.time)}). Browser khula ho to alarm bajega; mobile app mein band honay par bhi bajta hai.`,
                                    `alarm_set_${prayer.name}`
                                  );
                                }
                              } else {
                                // Re-schedule without this prayer
                                await scheduleAllPrayerNotifications(
                                  prayerTimes,
                                  { ...prayerAlarms, [prayer.name]: false },
                                  userCity
                                );
                              }
                            }}
                            aria-label={`Toggle ${prayer.name} alarm`}
                            className={`w-12 h-7 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${
                              prayerAlarms[prayer.name] ? 'bg-amber-500' : `${bgCardLight}`
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                                prayerAlarms[prayer.name] ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex flex-row items-center justify-end gap-3.5">
                          <div className="text-left">
                            <p className={`text-sm font-bold ${textColor}`}>{prayer.name}</p>
                            <p className={`text-xs font-bold ${textMuted} mt-0.5`} dir="ltr">{formatTo12Hour(prayer.time)}{nextPrayerInfo?.name === prayer.name && !nextPrayerInfo.tomorrow ? ` • in ${countdownLabel}` : ''}</p>
                          </div>
                          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shadow-inner shrink-0">
                            <Icon className="w-4 h-4 text-amber-500" />
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3" aria-label="Loading prayer times">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={`h-16 rounded-xl ${bgCardLight} border ${borderColor} animate-pulse`} />
                  ))}
                  <p className={`text-center text-xs font-bold ${textMuted}`}>Namaz ke auqat load ho rahe hain…</p>
                </div>
              )}
            </div>

            {/* EMOTIONAL GUIDANCE SECTION */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-6 sm:p-8 shadow-2xl`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6" dir="ltr">
                <div className="text-left">
                  <div className="inline-flex items-center gap-2 text-amber-500 text-[10px] uppercase tracking-[0.25em] font-bold">
                    <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    Emotional Guidance
                  </div>
                  <h3 className={`text-lg sm:text-xl font-bold ${textColor} mt-1`}>How are you feeling today?</h3>
                  <p className={`text-xs ${textMuted} mt-1`}>Select your mood to receive Quranic peace and comfort.</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap justify-end" dir="rtl">
                  {MOOD_VERSES.map((m) => {
                    const Icon = m.icon;
                    const isSelected = activeMood.id === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setActiveMood(m)}
                        className={`px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-500 text-amber-600 font-bold shadow-sm'
                            : `${bgCardLight} ${borderColor} ${textMuted} hover:bg-amber-500/10`
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-500' : 'text-emerald-500/70'}`} />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMood.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-xl border ${bgCardLight} ${borderColor} p-6 sm:p-8 text-right relative overflow-hidden shadow-inner`}
                >
                  <p className={`font-arabic text-2xl sm:text-3xl ${textColor} font-bold leading-relaxed`} dir="rtl">
                    {activeMood.arabic}
                  </p>
                  <p className={`font-arabic text-base sm:text-lg ${textMuted} mt-3 leading-relaxed font-medium`} dir="rtl">
                    "{activeMood.urdu}"
                  </p>
                  <span className={`inline-block mt-4 px-4 py-1.5 rounded-full ${bgCard} border border-amber-500/30 text-amber-600 text-[10px] font-bold tracking-wider`} dir="rtl">
                    سورۃ {activeMood.surah}
                  </span>
                </motion.div>
              </AnimatePresence>
            </motion.div>

          </div>
        )}

        {/* AI ISLAMIC ASSISTANT TAB */}
        {activeTab === 'ai-assistant' && (
          <section className="py-6 max-w-3xl mx-auto">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl text-center relative overflow-hidden`}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                <Bot className="w-3.5 h-3.5" />
                ISLAMIC Q&A — سوال و جواب
              </div>
              <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">اسلامی سوال و جواب اور رہنمائی</h2>
              <p className={`font-arabic text-xs sm:text-sm ${textMuted} mt-2`} dir="rtl">
                قرآن و حدیث کی روشنی میں موضوع منتخب کریں یا سوال لکھیں۔ یہ ایپ کے اندر موجود منتخب موضوعات سے جواب دیتا ہے، AI چیٹ بوٹ نہیں ہے۔
              </p>
            </div>

            <div className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} p-6 sm:p-8 shadow-2xl space-y-6`}>

              <div className="flex items-center justify-center gap-2 pb-2 flex-wrap">
                <span className="text-[11px] font-bold text-amber-500 mr-2">Language:</span>
                {[
                  { id: 'roman', label: 'Roman Urdu' },
                  { id: 'english', label: 'English' },
                  { id: 'urdu', label: 'اردو' }
                ].map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => {
                      setAiLanguage(lang.id);
                      setShowAiDropdown(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      aiLanguage === lang.id
                        ? 'bg-amber-500/20 border-amber-500 text-amber-600'
                        : `${bgCardLight} ${borderColor} ${textMuted}`
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <button
                  onClick={() => setShowAiDropdown(!showAiDropdown)}
                  className={`w-full h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} px-4 text-xs sm:text-sm font-bold outline-none focus:border-amber-500 transition flex items-center justify-between cursor-pointer`}
                >
                  <span className={`${textMuted} text-[11px]`}>
                    {aiLanguage === 'urdu' ? 'موضوع منتخب کریں...' : aiLanguage === 'english' ? 'Select a topic...' : 'Topic select karein...'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-amber-500 transition-transform ${showAiDropdown ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {showAiDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`absolute top-14 left-0 right-0 z-20 ${bgCard} border ${borderColor} rounded-xl shadow-2xl max-h-64 overflow-y-auto`}
                    >
                      {AI_TOPICS[aiLanguage].map((topic, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setAiQuery(topic);
                            handleAiSearch(topic);
                          }}
                          className={`w-full text-left px-4 py-3 text-xs sm:text-sm font-medium ${textColor} hover:bg-amber-500/20 hover:text-amber-600 transition border-b ${borderColor} last:border-b-0 cursor-pointer ${
                            aiLanguage === 'urdu' ? 'text-right font-arabic' : 'text-left'
                          }`}
                          dir={aiLanguage === 'urdu' ? 'rtl' : 'ltr'}
                        >
                          {topic}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={
                      aiLanguage === 'english'
                        ? "Or type your question..."
                        : aiLanguage === 'urdu'
                        ? "یا اپنا سوال لکھیں..."
                        : "Ya apna sawal likhein..."
                    }
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                    className={`flex-1 h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} px-4 text-xs sm:text-sm font-bold outline-none focus:border-amber-500 transition ${aiLanguage === 'urdu' ? 'text-right font-arabic' : 'text-left'}`}
                    dir={aiLanguage === 'urdu' ? 'rtl' : 'ltr'}
                  />
                  <button
                    onClick={() => handleAiSearch()}
                    disabled={aiLoading}
                    className="px-5 h-12 rounded-xl bg-amber-500 text-white font-bold text-xs shadow-lg hover:bg-amber-400 transition flex items-center gap-2 cursor-pointer shrink-0"
                  >
                    {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <SendHorizonal className="w-4 h-4" />}
                    {aiLanguage === 'urdu' ? 'تلاش' : 'Search'}
                  </button>
                </div>
              </div>

              {aiResponse && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-xl border ${aiResponse.isWarning ? 'bg-red-500/10 border-red-500/30' : aiResponse.notFound ? 'bg-blue-500/10 border-blue-500/30' : 'bg-amber-500/10 border-amber-500/30'} space-y-4 text-right`} dir={aiLanguage === 'urdu' ? 'rtl' : 'ltr'}>

                  <p className={`text-xs font-bold ${aiResponse.isWarning ? 'text-red-500' : aiResponse.notFound ? 'text-blue-500' : 'text-amber-500'}`}>
                    {aiResponse.guidance}
                  </p>

                  {aiResponse.notFound ? (
                    <div className="flex flex-wrap gap-2 pt-2 justify-start" dir="ltr">
                      {aiResponse.topics.map((topic, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setAiQuery(topic);
                            setTimeout(() => handleAiSearch(topic), 100);
                          }}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/20 border border-amber-500/40 text-amber-600 hover:bg-amber-500 hover:text-white transition cursor-pointer"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className={`font-arabic text-2xl font-bold ${textColor}`} dir="rtl">
                        {aiResponse.arabic}
                      </p>
                      <p className={`font-arabic text-base ${textMuted}`} dir="rtl">
                        "{aiResponse.urdu}"
                      </p>
                      <span className="inline-block text-xs font-bold text-amber-600" dir="rtl">
                        — {aiResponse.source}
                      </span>
                    </>
                  )}
                </motion.div>
              )}
            </div>
          </section>
        )}

        {/* NAMAZ KA TAREEQA SECTION */}
        {activeTab === 'namaz' && (
          <section className="py-6 max-w-4xl mx-auto">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl text-center`}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                <PersonStanding className="w-3.5 h-3.5" />
                NAMAZ KA TAREEQA
              </div>
              <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">نماز پڑھنے کا مکمل طریقہ</h2>
              <p className={`font-arabic text-xs sm:text-sm ${textMuted} mt-2`} dir="rtl">
                مرحلہ وار نماز کا طریقہ (حنفی طریقے کے مطابق)، عربی دعائیں اور اردو ترجمہ کے ساتھ۔
              </p>
            </div>

            <div className="space-y-4">
              {NAMAZ_STEPS.map((stepData, idx) => {
                const Icon = stepData.icon;
                const isActive = currentNamazStep === idx;
                return (
                  <motion.div
                    key={stepData.step}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setCurrentNamazStep(idx)}
                    className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} p-5 sm:p-6 shadow-lg hover:border-amber-500/50 transition-all cursor-pointer ${
                      isActive ? 'ring-2 ring-amber-500/40' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-inner shrink-0">
                        <Icon className="w-6 h-6 text-amber-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap mb-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold">
                            Step {stepData.step}
                          </span>
                          <h3 className={`font-arabic text-base sm:text-lg font-bold ${textColor}`} dir="rtl">
                            {stepData.title}
                          </h3>
                        </div>
                        {stepData.arabic && (
                          <p className={`font-arabic text-xl sm:text-2xl font-bold ${textColor} mb-3 leading-relaxed`} dir="rtl">
                            {stepData.arabic}
                          </p>
                        )}
                        <p className={`font-arabic text-sm sm:text-base ${textMuted} leading-relaxed mb-2`} dir="rtl">
                          {stepData.urdu}
                        </p>
                        <p className={`text-xs ${textMuted} italic`} dir="rtl">
                          💡 {stepData.details}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}

        {/* WAZU KA TAREEQA SECTION */}
        {activeTab === 'wazu' && (
          <section className="py-6 max-w-4xl mx-auto">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl text-center`}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                <Droplets className="w-3.5 h-3.5" />
                WAZU KA TAREEQA
              </div>
              <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">وضو کرنے کا مکمل طریقہ</h2>
              <p className={`font-arabic text-xs sm:text-sm ${textMuted} mt-2`} dir="rtl">
                مرحلہ وار وضو کا طریقہ، ہر قدم کی تفصیل کے ساتھ۔
              </p>
            </div>

            <div className="space-y-4">
              {WAZU_STEPS.map((stepData, idx) => {
                const Icon = stepData.icon;
                const isActive = currentWazuStep === idx;
                return (
                  <motion.div
                    key={stepData.step}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setCurrentWazuStep(idx)}
                    className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} p-5 sm:p-6 shadow-lg hover:border-amber-500/50 transition-all cursor-pointer ${
                      isActive ? 'ring-2 ring-amber-500/40' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-inner shrink-0">
                        <Icon className="w-6 h-6 text-cyan-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap mb-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-600 text-[10px] font-bold">
                            Step {stepData.step}
                          </span>
                          <h3 className={`font-arabic text-base sm:text-lg font-bold ${textColor}`} dir="rtl">
                            {stepData.title}
                          </h3>
                        </div>
                        {stepData.arabic && (
                          <p className={`font-arabic text-xl sm:text-2xl font-bold ${textColor} mb-3 leading-relaxed`} dir="rtl">
                            {stepData.arabic}
                          </p>
                        )}
                        <p className={`font-arabic text-sm sm:text-base ${textMuted} leading-relaxed mb-2`} dir="rtl">
                          {stepData.urdu}
                        </p>
                        <p className={`text-xs ${textMuted} italic`} dir="rtl">
                          💡 {stepData.details}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}

        {/* HEALING & SHIFA SECTION */}
        {activeTab === 'healing' && (
          <section className="py-6 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">روحانی و جسمانی شفا</span>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-6 sm:p-12 mb-8 shadow-xl relative overflow-hidden text-center`}>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-xs font-bold uppercase tracking-widest shadow-inner">
                  <Shield className="w-4 h-4 text-amber-500" />
                  HEALING FROM ILLNESS
                </div>

                <h2 className="font-arabic text-2xl sm:text-5xl font-bold text-amber-600 tracking-wide leading-tight drop-shadow-sm" dir="rtl">
                  بیماری سے شفا کی دعائیں اور آیات
                </h2>

                <p className={`font-arabic text-xs sm:text-base ${textMuted} leading-relaxed max-w-xl mx-auto`} dir="rtl">
                  اللہ تعالیٰ کی رحمت اور قرآن کی برکت سے بیماری میں شفا پانے کے لیے قرآن و حدیث سے ماخوذ دعائیں اور آیات یہاں جمع کی گئی ہیں۔
                </p>

                <div className="pt-2 flex items-center justify-center gap-2 text-amber-500/80">
                  <span className="h-px w-16 bg-gradient-to-r from-transparent to-amber-500/50" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500/50" />
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 mb-6 text-center space-y-1`}>
              <p className="font-arabic text-sm sm:text-base font-bold text-amber-600" dir="rtl">
                نوٹ: یہ دعائیں روحانی سکون اور اللہ سے شفا مانگنے کے لیے ہیں، یہ طبی علاج کا متبادل نہیں ہیں۔ بیماری کی صورت میں ڈاکٹر سے ضرور رجوع کریں اور دوا جاری رکھیں۔
              </p>
              <p className={`text-[11px] sm:text-xs font-medium ${textMuted}`} dir="ltr">
                Note: These duas are for spiritual comfort and seeking healing from Allah. They are not a substitute for medical treatment — please consult a doctor and continue your medicine.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" dir="rtl">
              {HEALING_DATA.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-5 shadow-xl flex flex-col justify-between overflow-hidden group hover:border-amber-500/50 transition-all`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${item.category === 'ayat' ? 'bg-amber-500/20 text-amber-600 border border-amber-500/30' : 'bg-blue-500/20 text-blue-600 border border-blue-500/30'} text-[10px] font-bold uppercase tracking-wider`}>
                        <Sparkles className="w-3 h-3" />
                        {item.category === 'ayat' ? 'قرآنی آیت' : 'نبوتی حدیث'}
                      </span>
                      <span className={`text-[11px] font-bold ${textMuted}`}>{item.source}</span>
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-amber-600 mb-2 text-right">{item.title}</h3>

                    <p className={`font-arabic text-lg sm:text-xl ${textColor} font-bold leading-relaxed mb-3 text-right break-words`}>
                      {item.arabic}
                    </p>

                    <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed mb-3 text-right break-words`}>
                      "{item.urdu}"
                    </p>
                  </div>

                  <div className={`pt-3 border-t ${borderColor} flex items-center justify-between gap-2`}>
                    <span className={`text-[10px] font-medium ${textMuted} text-right leading-relaxed`}>
                      💡 {item.benefit}
                    </span>
                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard?.writeText(`${item.arabic}\n\n${item.urdu}\n— ${item.source}`);
                          setCopiedId(item.id);
                          showToast('Copied ✓ دعاء کا متن کاپی ہو گیا ہے');
                          setTimeout(() => setCopiedId(null), 2000);
                        } catch (e) {
                          showToast('Copy nahi ho saka — text select karke copy karein');
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg ${bgCardLight} ${borderColor} ${textColor} text-[11px] font-bold hover:bg-amber-500/20 hover:text-amber-500 transition cursor-pointer shrink-0`}
                    >
                      {copiedId === item.id ? 'Copied ✓' : 'Copy'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* TASBEEH COUNTER */}
        {activeTab === 'tasbeeh' && (
          <section className="py-6 max-w-2xl mx-auto">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl relative overflow-hidden text-center`}>
              <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest">
                  <RotateCw className="w-3.5 h-3.5" />
                  DIGITAL ZIKR COUNTER
                </div>
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">ڈیجیٹل تسبیح و اذکار</h2>
                <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed`} dir="rtl">
                  اپنے روزانہ کے مسنون اذکار اور درود شریف کا شمار انتہائی آسانی اور تسلی کے ساتھ کریں۔
                </p>
              </div>
            </div>

            <div className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-2xl p-6 sm:p-10 text-center relative overflow-hidden shadow-2xl`}>

              {isCompletedBurst && (
                <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className={`absolute inset-0 z-30 ${bgCard}/95 backdrop-blur-md flex flex-col items-center justify-center p-6`}>
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-bold ${textColor} font-arabic`}>مَا شَاءَ اللَّهُ</h3>
                  <p className={`text-xs sm:text-sm ${textMuted} font-medium mt-2`}>Target of {targetCount} Recitations Completed!</p>
                </motion.div>
              )}

              <div className="max-w-md mx-auto mb-6 text-left" dir="ltr">
                <label className={`text-[10px] font-bold ${textMuted} uppercase tracking-widest block mb-2`}>Select Dhikr</label>
                <select
                  value={selectedZikr.id}
                  onChange={(e) => {
                    const z = AZKAR_LIST.find((item) => item.id === Number(e.target.value));
                    if (z) {
                      setSelectedZikr(z);
                      setTasbeehCount(0);
                    }
                  }}
                  className={`w-full h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} px-4 text-xs sm:text-sm font-bold outline-none cursor-pointer focus:border-amber-500`}
                >
                  {AZKAR_LIST.map((z) => (
                    <option key={z.id} value={z.id} className={`${bgCard} ${textColor}`}>
                      {z.title} - {z.translation}
                    </option>
                  ))}
                </select>
              </div>

              <div className="my-6">
                <p className={`font-arabic text-3xl sm:text-5xl ${textColor} leading-relaxed font-bold`} dir="rtl">
                  {selectedZikr.title}
                </p>
                <p className={`text-xs font-medium ${textMuted} mt-1`}>{selectedZikr.translation}</p>
              </div>

              <div className="my-8 flex justify-center items-center">
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={handleTasbeehTap}
                  aria-label="Tap to count zikr"
                  className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full flex flex-col items-center justify-center cursor-pointer group outline-none shrink-0"
                >
                  <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="42%"
                      className={`stroke-current ${isPistaTheme ? 'text-black/10' : 'text-black/10'} fill-none`}
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="50%"
                      cy="50%"
                      r="42%"
                      className="stroke-amber-500 fill-none"
                      strokeWidth="8"
                      pathLength="100"
                      strokeDasharray="100"
                      strokeDashoffset={100 - (100 * Math.min(tasbeehCount, targetCount)) / targetCount}
                      strokeLinecap="round"
                      transition={{ duration: 0.2 }}
                    />
                  </svg>

                  <div className={`w-40 h-40 sm:w-48 sm:h-48 rounded-full ${bgCardLight} ${borderColor} border flex flex-col items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.1)] group-hover:shadow-[0_0_50px_rgba(251,191,36,0.3)] transition-all`}>
                    <span className={`text-5xl sm:text-6xl font-bold ${textColor} tracking-wider`}>
                      {tasbeehCount}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 mt-1">
                      Target: {targetCount}
                    </span>
                  </div>
                </motion.button>
              </div>

              <div className="flex items-center justify-center gap-3 flex-wrap">
                <button
                  onClick={() => setTasbeehCount(0)}
                  className={`px-5 py-2.5 rounded-xl ${bgCardLight} ${borderColor} ${textColor} font-bold hover:bg-amber-500/10 text-xs flex items-center gap-2 transition cursor-pointer`}
                >
                  <RotateCw className="w-3.5 h-3.5 text-amber-500" />
                  Reset Counter
                </button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2">
                {[33, 100, 500, 1000].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTargetCount(t);
                      setTasbeehCount(0);
                    }}
                    className={`px-3.5 py-2 rounded-xl font-bold text-xs border transition cursor-pointer ${
                      targetCount === t ? 'bg-amber-500/20 border-amber-500 text-amber-600' : `${bgCardLight} ${borderColor} ${textMuted} hover:bg-amber-500/10`
                    }`}
                  >
                    {t} Target
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* QIBLA FINDER */}
        {activeTab === 'qibla' && (
          <section className="py-6 max-w-2xl mx-auto">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl relative overflow-hidden text-center`}>
              <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest">
                  <CompassIcon className="w-3.5 h-3.5" />
                  QIBLA DIRECTION SENSOR
                </div>
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">خانہ کعبہ کی درست سمت</h2>
                <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed`} dir="rtl">
                  اپنے مقام سے خانہ کعبہ (قبلہ) کا درست زاویہ اور لائیو کمپاس کے ذریعے سمت معلوم کریں۔
                </p>
              </div>
            </div>

            <div className={`rounded-2xl border transition-all duration-700 ${bgCard} ${textColor} backdrop-blur-2xl p-6 sm:p-10 text-center relative overflow-hidden shadow-2xl ${
              isQiblaAligned ? 'border-amber-500 shadow-[0_0_50px_rgba(251,191,36,0.3)]' : borderColor
            }`}>

              {qiblaStatus === 'loading' && qiblaBearing === null && (
                <div className={`py-12 flex flex-col items-center justify-center ${textMuted} gap-3`}>
                  <Loader2 className="w-6 h-6 animate-spin text-amber-500" />
                  <span className="text-xs sm:text-sm font-bold">Calculating GPS Coordinates...</span>
                </div>
              )}

              {(qiblaStatus === 'denied' || qiblaStatus === 'error') && qiblaBearing === null && (
                <div className={`py-12 flex flex-col items-center justify-center ${textMuted} gap-3`}>
                  <AlertTriangle className="w-6 h-6 text-amber-500" />
                  <span className="text-xs sm:text-sm max-w-xs font-medium">
                    {qiblaStatus === 'denied'
                      ? 'Location access was denied. Enable GPS to find Qibla.'
                      : "Couldn't determine your position right now."}
                  </span>
                  <button
                    onClick={requestQiblaLocation}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                    Try Again
                  </button>
                  <div className="w-full max-w-xs space-y-2 pt-2" dir="ltr">
                    <p className="text-[11px] font-bold text-amber-500">Ya apna sheher select karein / Or select your city:</p>
                    <select
                      defaultValue=""
                      onChange={(e) => handleQiblaCitySelect(e.target.value)}
                      className={`w-full h-11 rounded-xl ${bgCardLight} ${borderColor} ${textColor} border px-3 text-xs font-bold outline-none focus:border-amber-500 cursor-pointer`}
                    >
                      <option value="" disabled>Select city…</option>
                      {CITIES_LIST.map((c) => (
                        <option key={c.city} value={c.city}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {qiblaBearing !== null && (
                <>
                  <div className="mb-4">
                    {isQiblaAligned ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-600 text-xs font-bold animate-pulse">
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        Facing Qibla Perfectly!
                      </span>
                    ) : (
                      <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full ${bgCardLight} ${borderColor} ${textMuted} text-xs font-bold`}>
                        <CompassIcon className="w-3.5 h-3.5 text-amber-500" />
                        Rotate Phone to Align
                      </span>
                    )}
                  </div>

                  <div className="relative my-8 flex items-center justify-center">
                    <div className={`w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 ${bgCardLight} ${borderColor} relative flex items-center justify-center overflow-hidden shadow-inner shrink-0`}>

                      <motion.div
                        animate={{ rotate: compassDialRotation }}
                        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
                        className="w-full h-full absolute inset-0 flex items-center justify-center"
                      >
                        <span className="absolute top-3 text-xs text-amber-500 font-bold">N</span>
                        <span className={`absolute bottom-3 text-xs ${textMuted} font-bold`}>S</span>
                        <span className={`absolute left-3 text-xs ${textMuted} font-bold`}>W</span>
                        <span className={`absolute right-3 text-xs ${textMuted} font-bold`}>E</span>
                        <div className={`w-full h-px ${borderColor} absolute`} />
                        <div className={`h-full w-px ${borderColor} absolute`} />
                      </motion.div>

                      <motion.div
                        animate={{ rotate: qiblaNeedleRotation }}
                        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
                        className="w-full h-full absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                      >
                        <div className="w-1.5 h-32 sm:h-36 bg-gradient-to-t from-transparent via-amber-500 to-amber-400 rounded-full relative shadow-[0_0_20px_rgba(251,191,36,0.8)]">
                          <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full ${bgCard} border-2 border-amber-500 flex items-center justify-center text-xs shadow-md`}>
                            🕋
                          </div>
                        </div>
                      </motion.div>

                      <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full ${bgCardLight} ${borderColor} border flex flex-col items-center justify-center z-10 shadow-lg`}>
                        <span className={`text-xl sm:text-2xl font-bold ${textColor}`}>
                          {Math.round(qiblaBearing)}°
                        </span>
                        <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider mt-0.5">
                          {bearingToCompassLabel(qiblaBearing)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {!compassSupported && (
                    <button
                      onClick={requestCompassPermission}
                      className={`mb-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl ${bgCardLight} ${borderColor} ${textColor} font-bold text-xs hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
                    >
                      <CompassIcon className="w-3.5 h-3.5 text-amber-500" />
                      Enable Motion Sensors
                    </button>
                  )}

                  <div className={`p-3.5 rounded-xl ${bgCardLight} ${borderColor} ${textMuted} max-w-md mx-auto text-xs font-medium space-y-3`} dir="ltr">
                    <p>
                      Qibla bearing{qiblaCity ? ` from ${qiblaCity.city}` : ''}:{' '}
                      <span className="text-amber-500 font-bold">
                        {Math.round(qiblaBearing)}° {bearingToCompassLabel(qiblaBearing)}
                      </span>
                      {' '}(clockwise from North)
                    </p>
                    <select
                      value={qiblaCity?.city || ''}
                      onChange={(e) => handleQiblaCitySelect(e.target.value)}
                      className={`w-full h-10 rounded-xl ${bgCardLight} ${borderColor} ${textColor} border px-3 text-xs font-bold outline-none focus:border-amber-500 cursor-pointer`}
                    >
                      <option value="" disabled>Sheher badlein / Change city…</option>
                      {CITIES_LIST.map((c) => (
                        <option key={c.city} value={c.city}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {/* ALL SURAHS / MAKKI / MADANI / SAJJDA SECTIONS */}
        {['surahs', 'makki', 'madani', 'sajjda'].includes(activeTab) && (
          <section className="py-6">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl relative overflow-hidden text-center`}>
              <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest">
                  <BookMarked className="w-3.5 h-3.5" />
                  QURANIC INDEX & CHAPTERS
                </div>
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">
                  {activeTab === 'surahs' && 'تمام سورتیں (All Surahs)'}
                  {activeTab === 'makki' && 'مکی سورتیں (Makki Surahs)'}
                  {activeTab === 'madani' && 'مدنی سورتیں (Madani Surahs)'}
                  {activeTab === 'sajjda' && 'آیاتِ سجدہ (Sajdah Index)'}
                </h2>
                <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed`} dir="rtl">
                  قرآن مجید کی مبارک سورتوں کی فہرست، تلاوت اور معتبر ترجمہ کے ساتھ مطالعہ کریں۔
                </p>
                {activeTab === 'sajjda' && (
                  <p className={`text-[11px] font-medium ${textMuted} mt-2`} dir="ltr">
                    14 sajdah verses listed (Hanafi count; some madhahib count 15). Read dabane se seedha sajdah wali ayat par jayenge.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6" dir="ltr">
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 mb-1">Quran Library</div>
                <h2 className={`text-xl sm:text-3xl font-bold ${textColor}`}>
                  {activeTab === 'surahs' && 'All Surahs'}
                  {activeTab === 'makki' && 'Makki Surahs'}
                  {activeTab === 'madani' && 'Madani Surahs'}
                  {activeTab === 'sajjda' && 'Sajdah Index'}
                </h2>
                <p className={`text-xs ${textMuted} mt-1`}>Explore the Holy Quran with a peaceful reading experience.</p>
              </div>
              <div className="relative w-full md:w-80" dir="ltr">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500/60" />
                <input
                  type="text"
                  placeholder="Search Surah..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} pl-10 pr-4 text-xs sm:text-sm font-bold placeholder:${textMuted} outline-none focus:border-amber-500 transition shadow-sm text-left`}
                />
              </div>
            </div>

            {loading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4" aria-label="Loading surahs">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className={`h-44 rounded-2xl ${bgCard} border ${borderColor} animate-pulse`} />
                ))}
              </div>
            ) : surahError ? (
              <div className={`py-20 flex flex-col items-center justify-center ${textMuted} gap-3`}>
                <AlertTriangle className="w-6 h-6 text-amber-500" />
                <span className="text-xs sm:text-sm font-bold">Couldn't load Surah list.</span>
                <button
                  onClick={fetchSurahs}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} font-bold text-xs hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                  Retry
                </button>
              </div>
            ) : filteredList.length === 0 ? (
              <div className={`py-20 text-center text-xs sm:text-sm ${textMuted} font-bold`}>No Surah found.</div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4" dir="ltr">
                {filteredList.map((surah) => (
                  <motion.div
                    key={surah.number}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    className={`group rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-5 relative overflow-hidden hover:border-amber-500/50 hover:shadow-2xl transition-all shadow-lg min-h-[180px] flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center text-xs font-bold text-amber-500 shrink-0 shadow-inner`}>
                          {surah.number}
                        </div>
                        <div className="text-left">
                          <h3 className={`text-sm font-bold ${textColor}`}>{surah.englishName}</h3>
                          <p className={`text-[10px] font-bold ${textMuted} mt-0.5`}>
                            {MAKKI_SURAH_NUMBERS.includes(Number(surah.number)) ? 'Makki' : 'Madani'} • {surah.numberOfAyahs} Ayahs
                            {activeTab === 'sajjda' && SAJDAH_AYAH[surah.number] && (
                              <span className="text-amber-500"> • Sajdah: Ayah {SAJDAH_AYAH[surah.number]}</span>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className={`font-arabic font-bold text-xl ${textColor}`} dir="rtl">{surah.name}</div>
                    </div>
                    <div className={`mt-auto pt-4 border-t ${borderColor} flex gap-2`}>
                      <button
                        onClick={() => handlePlayArabicAudio(surah.number)}
                        className={`flex-1 flex items-center justify-center gap-1.5 h-10 rounded-xl font-bold text-xs transition shadow-sm cursor-pointer ${
                          playingId === surah.number && playingType === 'surah' && isPlaying
                            ? 'bg-amber-500 text-white border border-amber-400'
                            : `${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40`
                        }`}
                      >
                        {playingId === surah.number && playingType === 'surah' && audioLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : playingId === surah.number && playingType === 'surah' && isPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className={`w-3.5 h-3.5 ${playingId === surah.number && playingType === 'surah' && isPlaying ? 'text-white' : 'text-amber-500'}`} />
                        )}
                        {playingId === surah.number && playingType === 'surah' && isPlaying ? 'Pause' : 'Listen'}
                      </button>
                      <button
                        onClick={() =>
                          activeTab === 'sajjda' && SAJDAH_AYAH[surah.number]
                            ? handleReadText(surah.number, 'surah', true, SAJDAH_AYAH[surah.number])
                            : handleReadText(surah.number, 'surah', false)
                        }
                        className={`flex-1 flex items-center justify-center gap-1.5 h-10 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40 transition shadow-sm cursor-pointer`}
                      >
                        <BookMarked className="w-3.5 h-3.5 text-amber-500" />
                        {activeTab === 'sajjda' ? 'Read Sajdah Ayah' : 'Read'}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TRANSLATION SECTION */}
        {activeTab === 'translation' && (
          <section className="py-6">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl relative overflow-hidden text-center`}>
              <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest">
                  <Languages className="w-3.5 h-3.5" />
                  URDU TRANSLATION STUDY
                </div>
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">قرآن پاک بمع اردو ترجمہ</h2>
                <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed`} dir="rtl">
                  ہر سورت کو عربی متن اور با محاورہ اردو ترجمہ کے ساتھ پڑھیں اور سمجھیں۔
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6" dir="ltr">
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 mb-1">Urdu Translation</div>
                <h2 className={`text-xl sm:text-3xl font-bold ${textColor}`}>Quran with Urdu Translation</h2>
                <p className={`text-xs ${textMuted} mt-1`}>Read or listen to Quran with Urdu translation.</p>
              </div>
              <div className="relative w-full md:w-80" dir="ltr">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500/60" />
                <input
                  type="text"
                  placeholder="Search Surah..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} pl-10 pr-4 text-xs sm:text-sm font-bold outline-none placeholder:${textMuted} focus:border-amber-500 transition shadow-sm text-left`}
                />
              </div>
            </div>

            {surahs.filter((surah) => surahMatchesSearch(surah, searchTerm)).length === 0 ? (
              <div className={`py-20 text-center text-xs sm:text-sm ${textMuted} font-bold`} dir="ltr">
                No Surah found. Number (e.g. 36), naam (e.g. Kahf) ya Arabic naam likh kar dekhein.
              </div>
            ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4" dir="ltr">
              {surahs
                .filter((surah) => surahMatchesSearch(surah, searchTerm))
                .map((surah) => (
                  <motion.div key={surah.number} whileHover={{ y: -4 }} className={`group rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-5 hover:border-amber-500/50 hover:shadow-2xl transition-all shadow-lg min-h-[180px] flex flex-col justify-between`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center text-xs font-bold text-amber-500 shrink-0 shadow-inner`}>
                          {surah.number}
                        </div>
                        <div className="text-left">
                          <h3 className={`text-sm font-bold ${textColor}`}>{surah.englishName}</h3>
                          <p className={`text-[10px] font-bold ${textMuted} mt-0.5`}>Arabic + Urdu</p>
                        </div>
                      </div>
                      <span className={`font-arabic font-bold text-xl ${textColor}`} dir="rtl">{surah.name}</span>
                    </div>
                    <div className={`grid grid-cols-2 gap-2 mt-4 pt-4 border-t ${borderColor}`}>
                      <button
                        onClick={() => handlePlayTranslationAudio(surah.number)}
                        className={`h-10 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm cursor-pointer ${
                          playingId === surah.number && playingType === 'translation' && isPlaying
                            ? 'bg-amber-500 text-white border border-amber-400'
                            : `${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40`
                        }`}
                      >
                        {playingId === surah.number && playingType === 'translation' && audioLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : playingId === surah.number && playingType === 'translation' && isPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className={`w-3.5 h-3.5 ${playingId === surah.number && playingType === 'translation' && isPlaying ? 'text-white' : 'text-amber-500'}`} />
                        )}
                        Listen
                      </button>
                      <button
                        onClick={() => handleReadText(surah.number, 'surah', true)}
                        className={`h-10 rounded-xl ${bgCardLight} ${borderColor} ${textColor} font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40 transition shadow-sm cursor-pointer`}
                      >
                        <BookMarked className="w-3.5 h-3.5 text-amber-500" />
                        Read
                      </button>
                    </div>
                  </motion.div>
                ))}
            </div>
            )}
          </section>
        )}

        {/* 30 PARAHS SECTION */}
        {activeTab === 'parahs' && (
          <section className="py-6">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} font-bold text-xs hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl relative overflow-hidden text-center`}>
              <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest">
                  <Grid className="w-3.5 h-3.5" />
                  THIRTY JUZ OF QURAN
                </div>
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">قرآن پاک کے ۳۰ پارے</h2>
                <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed`} dir="rtl">
                  تلاوت کی آسانی کے لیے تقسیم شدہ تیس پاروں میں سے کسی بھی پارے کا انتخاب کریں اور تلاوت سنیں۔
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6" dir="ltr">
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 mb-1">Quran Structure</div>
                <h2 className={`text-xl sm:text-3xl font-bold ${textColor}`}>30 Parahs</h2>
                <p className={`text-xs ${textMuted} mt-1`}>Explore all thirty Juz of the Holy Quran.</p>
              </div>
              <div className="relative w-full md:w-80" dir="ltr">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500/60" />
                <input
                  type="text"
                  placeholder="Search Parah..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} pl-10 pr-4 text-xs sm:text-sm font-bold placeholder:${textMuted} outline-none focus:border-amber-500 transition shadow-sm text-left`}
                />
              </div>
            </div>

            {parahs.filter((juz) => {
              const term = searchTerm.trim().toLowerCase();
              if (!term) return true;
              const digits = term.replace(/[^0-9]/g, '');
              if (digits && /(parah|juz|پار)/.test(term)) return juz === Number(digits);
              return String(juz).includes(term);
            }).length === 0 ? (
              <div className={`py-20 text-center text-xs sm:text-sm ${textMuted} font-bold`} dir="ltr">
                No Parah found. 1 se 30 tak ka number likhein, maslan "Parah 2".
              </div>
            ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4" dir="ltr">
              {parahs
                .filter((juz) => {
                  const term = searchTerm.trim().toLowerCase();
                  if (!term) return true;
                  const digits = term.replace(/[^0-9]/g, '');
                  if (digits && /(parah|juz|پار)/.test(term)) return juz === Number(digits);
                  return String(juz).includes(term);
                })
                .map((juz) => (
                <motion.div
                  key={juz}
                  whileHover={{ y: -4 }}
                  className={`relative group rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-5 text-center overflow-hidden hover:border-amber-500/50 hover:shadow-2xl transition-all shadow-lg min-h-[180px] flex flex-col justify-between`}
                >
                  <div className="mx-auto w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl font-bold text-amber-500 shadow-inner">
                    {juz}
                  </div>
                  <h3 className={`mt-3 text-sm font-bold ${textColor}`}>Parah {juz}</h3>
                  <p className={`text-[10px] font-bold ${textMuted} mt-0.5`}>Juz {juz}</p>
                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <button
                      onClick={() => handlePlayParahAudio(juz)}
                      className={`h-9 rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition shadow-sm cursor-pointer ${
                        playingId === juz && playingType === 'parah' && isPlaying
                          ? 'bg-amber-500 text-white border border-amber-400'
                          : `${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40`
                      }`}
                    >
                      {playingId === juz && playingType === 'parah' && audioLoading ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : playingId === juz && playingType === 'parah' && isPlaying ? (
                        <Pause className="w-3 h-3" />
                      ) : (
                        <Play className={`w-3 h-3 ${playingId === juz && playingType === 'parah' && isPlaying ? 'text-white' : 'text-amber-500'}`} />
                      )}
                      {playingId === juz && playingType === 'parah' && isPlaying ? 'Pause' : 'Listen'}
                    </button>
                    <button
                      onClick={() => handleReadText(juz, 'parah', false)}
                      className={`h-9 rounded-xl ${bgCardLight} ${borderColor} ${textColor} font-bold text-xs flex items-center justify-center gap-1 hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40 transition shadow-sm cursor-pointer`}
                    >
                      <BookMarked className="w-3 h-3 text-amber-500" />
                      Read
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            )}
          </section>
        )}

        {/* DAILY ADHKAR SECTION */}
        {activeTab === 'adhkar' && (
          <section className="py-6 max-w-3xl mx-auto">
            <div className="flex justify-start mb-5" dir="ltr">
              <button onClick={() => changeTab('dashboard')} className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}>
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" /> Back to Dashboard
              </button>
            </div>
            <h2 className={`text-xl sm:text-3xl font-bold ${textColor} mb-1`} dir="ltr">Daily Adhkar — صبح و شام کے اذکار</h2>
            <p className={`text-xs ${textMuted} mb-5`} dir="ltr">Har zikr par tap karke gintee mukammal karein. Hawala har dua ke neeche diya hai.</p>
            <div className="flex gap-2 mb-5" dir="ltr">
              {[
                { id: 'morning', label: '☀️ Morning / صبح' },
                { id: 'evening', label: '🌙 Evening / شام' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setAdhkarTab(t.id)}
                  className={`flex-1 min-h-[48px] rounded-xl border text-sm font-bold cursor-pointer transition ${adhkarTab === t.id ? 'bg-amber-500 text-white border-amber-500' : `${bgCardLight} ${borderColor} ${textColor}`}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="space-y-4">
              {ADHKAR[adhkarTab].map((dua, idx) => {
                const key = `${adhkarTab}-${idx}`;
                const done = adhkarCounts[key] || 0;
                const complete = done >= dua.count;
                return (
                  <div key={key} className={`rounded-2xl border ${complete ? 'border-emerald-500/60' : borderColor} ${bgCard} p-5 shadow-sm`}>
                    <p className={`font-arabic text-xl sm:text-2xl font-bold leading-[2.2] text-right ${textColor}`} dir="rtl">{dua.arabic}</p>
                    <p className={`font-arabic text-sm sm:text-base leading-[2] text-right mt-3 ${textMuted}`} dir="rtl">{dua.urdu}</p>
                    <div className="flex items-center justify-between gap-3 mt-4 flex-wrap" dir="ltr">
                      <span className={`text-[11px] font-bold ${textMuted}`} dir="rtl">{dua.source}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setAdhkarCounts((prev) => ({ ...prev, [key]: 0 }))}
                          aria-label="Reset counter"
                          className={`min-w-[44px] min-h-[44px] rounded-xl ${bgCardLight} border ${borderColor} text-xs font-bold cursor-pointer`}
                        >
                          Reset
                        </button>
                        <button
                          onClick={() => {
                            if (complete) return;
                            triggerHapticFeedback();
                            setAdhkarCounts((prev) => ({ ...prev, [key]: Math.min(dua.count, (prev[key] || 0) + 1) }));
                          }}
                          className={`min-h-[48px] px-5 rounded-xl text-sm font-bold cursor-pointer transition ${complete ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white hover:bg-amber-400'}`}
                        >
                          {complete ? 'Mukammal ✓' : `${done} / ${dua.count} — Tap`}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* KHATAM / READING PROGRESS SECTION */}
        {activeTab === 'progress' && (
          <section className="py-6 max-w-3xl mx-auto" dir="ltr">
            <div className="flex justify-start mb-5">
              <button onClick={() => changeTab('dashboard')} className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}>
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" /> Back to Dashboard
              </button>
            </div>
            <h2 className={`text-xl sm:text-3xl font-bold ${textColor} mb-1`}>Khatam Tracker — ختمِ قرآن</h2>
            <p className={`text-xs ${textMuted} mb-5`}>Jo parah parh liya, us par tap karke tick kar dein. Progress isi phone/browser mein save rehta hai.</p>
            <div className={`rounded-2xl border ${bgCard} ${borderColor} p-5 sm:p-6 shadow-sm mb-5`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-bold ${textColor}`}>{completedParahs.length} / 30 Parahs</span>
                <span className="text-sm font-bold text-amber-500">{Math.round((completedParahs.length / 30) * 100)}%</span>
              </div>
              <div className={`h-3 rounded-full ${bgCardLight} border ${borderColor} overflow-hidden`}>
                <div className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-500" style={{ width: `${(completedParahs.length / 30) * 100}%` }} />
              </div>
              {lastRead && (
                <p className={`text-xs ${textMuted} mt-3`}>
                  Last read: <span className="font-bold text-amber-500">{lastRead.type === 'parah' ? `Parah ${lastRead.id}` : `Surah ${lastRead.id}`}</span>
                  {' '}— <button onClick={() => handleReadText(lastRead.id, lastRead.type, false)} className="font-bold text-amber-500 underline cursor-pointer">wahi se jaari rakhein</button>
                </p>
              )}
              {completedParahs.length === 30 && (
                <p className="text-sm font-bold text-emerald-500 mt-3">🎉 MashaAllah! Khatam mukammal — Allah qabool farmaye.</p>
              )}
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
              {parahs.map((parah) => {
                const done = completedParahs.includes(parah);
                return (
                  <button
                    key={parah}
                    onClick={() => toggleKhatamParah(parah)}
                    aria-pressed={done}
                    aria-label={`Parah ${parah}${done ? ' completed' : ''}`}
                    className={`min-h-[56px] rounded-xl border text-sm font-bold cursor-pointer transition ${done ? 'bg-emerald-500 text-white border-emerald-500' : `${bgCardLight} ${borderColor} ${textColor} hover:border-amber-500/50`}`}
                  >
                    {done ? '✓ ' : ''}{parah}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => {
                setCompletedParahs([]);
                try { localStorage.removeItem('quran_khatam_parahs'); } catch (e) {}
                showToast('Khatam tracker reset ho gaya');
              }}
              className={`mt-5 px-4 min-h-[44px] rounded-xl ${bgCardLight} border ${borderColor} text-xs font-bold text-red-500 cursor-pointer`}
            >
              Naya Khatam Shuru Karein (Reset)
            </button>
          </section>
        )}

        {/* ZAKAT CALCULATOR SECTION */}
        {activeTab === 'zakat' && (() => {
          const num = (v) => Number(v) || 0;
          const goldValue = num(zakatInputs.goldGrams) * num(zakatInputs.goldPrice);
          const silverValue = num(zakatInputs.silverGrams) * num(zakatInputs.silverPrice);
          const totalAssets = num(zakatInputs.cash) + goldValue + silverValue + num(zakatInputs.business);
          const zakatable = Math.max(0, totalAssets - num(zakatInputs.debts));
          const nisabGold = num(zakatInputs.goldPrice) > 0 ? 87.48 * num(zakatInputs.goldPrice) : null;
          const nisabSilver = num(zakatInputs.silverPrice) > 0 ? 612.36 * num(zakatInputs.silverPrice) : null;
          const nisab = nisabSilver !== null && nisabGold !== null ? Math.min(nisabSilver, nisabGold) : nisabSilver ?? nisabGold;
          const zakatDue = nisab !== null && zakatable >= nisab ? zakatable * 0.025 : 0;
          const fields = [
            { key: 'cash', label: 'Cash / Bank balance (Rs)' },
            { key: 'goldGrams', label: 'Sona — wazan (gram)' },
            { key: 'goldPrice', label: 'Sone ki qeemat (Rs per gram)' },
            { key: 'silverGrams', label: 'Chandi — wazan (gram)' },
            { key: 'silverPrice', label: 'Chandi ki qeemat (Rs per gram)' },
            { key: 'business', label: 'Karobari maal / assets (Rs)' },
            { key: 'debts', label: 'Qarz jo dena hai (Rs) — minus hoga' },
          ];
          return (
            <section className="py-6 max-w-2xl mx-auto" dir="ltr">
              <div className="flex justify-start mb-5">
                <button onClick={() => changeTab('dashboard')} className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}>
                  <ArrowLeft className="w-3.5 h-3.5 text-amber-500" /> Back to Dashboard
                </button>
              </div>
              <h2 className={`text-xl sm:text-3xl font-bold ${textColor} mb-1`}>Zakat Calculator — زکوٰۃ</h2>
              <p className={`text-xs ${textMuted} mb-5`}>
                Nisab: sona 87.48 gram (7.5 tola) ya chandi 612.36 gram (52.5 tola) ki qeemat.
                Jo maal nisab se zyada ho aur us par saal guzar jaye, us par 2.5% zakat hai.
              </p>
              <div className={`rounded-2xl border ${bgCard} ${borderColor} p-5 sm:p-6 shadow-sm space-y-4`}>
                {fields.map((f) => (
                  <label key={f.key} className="block">
                    <span className={`text-xs font-bold ${textMuted} block mb-1.5`}>{f.label}</span>
                    <input
                      type="number"
                      min="0"
                      inputMode="decimal"
                      value={zakatInputs[f.key]}
                      onChange={(e) => setZakatInputs((prev) => ({ ...prev, [f.key]: e.target.value }))}
                      placeholder="0"
                      className={`w-full h-12 rounded-xl ${bgCardLight} border ${borderColor} ${textColor} px-4 text-sm font-bold outline-none focus:border-amber-500`}
                    />
                  </label>
                ))}
                <div className={`rounded-xl ${bgCardLight} border ${borderColor} p-4 space-y-1.5 text-sm`}>
                  <p className={textMuted}>Kul maal: <span className={`font-bold ${textColor}`}>Rs {totalAssets.toLocaleString()}</span></p>
                  <p className={textMuted}>Qarz ke baad zakat wala maal: <span className={`font-bold ${textColor}`}>Rs {zakatable.toLocaleString()}</span></p>
                  <p className={textMuted}>
                    Nisab: {nisab !== null ? <span className={`font-bold ${textColor}`}>Rs {Math.round(nisab).toLocaleString()}</span> : <span className="font-bold text-amber-500">sona ya chandi ki qeemat likhein</span>}
                  </p>
                  <p className="text-base pt-1">
                    {nisab === null ? (
                      <span className="font-bold text-amber-500">Nisab maloom karne ke liye sone/chandi ki aaj ki qeemat likhein.</span>
                    ) : zakatable >= nisab ? (
                      <span className="font-bold text-emerald-500">Aap ki zakat: Rs {Math.round(zakatDue).toLocaleString()} (2.5%)</span>
                    ) : (
                      <span className={`font-bold ${textColor}`}>Maal nisab se kam hai — is par zakat farz nahi.</span>
                    )}
                  </p>
                </div>
                <p className={`text-[11px] leading-relaxed ${textMuted}`}>
                  Note: Ye sirf rehnumai ke liye hisaab hai. Zakat ke masail (maslan zevar, karobari maal, qarz ki tafseel)
                  ke liye apne muqami mufti/aalim se tasdeeq zaroor karein.
                </p>
              </div>
            </section>
          );
        })()}

        {/* RAMADAN SECTION */}
        {activeTab === 'ramadan' && (() => {
          const info = daysUntilRamadan();
          const hijri = info?.hijri || getHijriParts(new Date());
          const hijriYear = hijri?.year || 1448;
          const yearFasting = fastingDays[hijriYear] || {};
          const fastedCount = Object.values(yearFasting).filter((v) => v === 'fasted').length;
          const qazaCount = Object.values(yearFasting).filter((v) => v === 'missed').length;
          const monthGrid = buildHijriMonth();
          // Sehri (Fajr) / Iftar (Maghrib) countdown from today's prayer times
          let sehriIftar = null;
          if (prayerTimes) {
            const toDate = (t) => {
              const [h, m] = String(t || '').trim().split(' ')[0].split(':').map(Number);
              const d = new Date(nowTick);
              d.setHours(h || 0, m || 0, 0, 0);
              return d;
            };
            const fajr = toDate(prayerTimes.Fajr);
            const maghrib = toDate(prayerTimes.Maghrib);
            if (nowTick < fajr) sehriIftar = { label: 'Sehri khatam (Fajr)', at: fajr, mins: Math.round((fajr - nowTick) / 60000) };
            else if (nowTick < maghrib) sehriIftar = { label: 'Iftar (Maghrib)', at: maghrib, mins: Math.round((maghrib - nowTick) / 60000) };
            else {
              const tomorrowFajr = new Date(fajr.getTime() + 24 * 60 * 60000);
              sehriIftar = { label: 'Kal ki Sehri khatam (Fajr)', at: tomorrowFajr, mins: Math.round((tomorrowFajr - nowTick) / 60000) };
            }
          }
          const countdownText = sehriIftar
            ? sehriIftar.mins >= 60
              ? `${Math.floor(sehriIftar.mins / 60)} ghante ${sehriIftar.mins % 60} minute`
              : `${sehriIftar.mins} minute`
            : '';
          return (
            <section className="py-6 max-w-3xl mx-auto" dir="ltr">
              <div className="flex justify-start mb-5">
                <button onClick={() => changeTab('dashboard')} className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}>
                  <ArrowLeft className="w-3.5 h-3.5 text-amber-500" /> Back to Dashboard
                </button>
              </div>

              <div className={`relative overflow-hidden rounded-2xl border ${borderColor} ${textColor} p-6 sm:p-8 mb-6 shadow-xl text-center`}>
                <img src={RAMADAN_BG} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className={`absolute inset-0 ${isDarkTheme ? 'bg-[#07130d]/82' : 'bg-[#faf8f5]/82'}`} />
                <div className="relative z-10">
                <MoonStar className="w-10 h-10 text-amber-500 mx-auto mb-2" />
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">رمضان المبارک</h2>
                <p className={`text-sm font-bold ${textColor} mt-2`}>
                  {info?.inRamadan
                    ? `Aaj ${hijri.day} Ramadan ${hijriYear} AH hai — Ramadan Mubarak!`
                    : info?.days !== null && info?.days !== undefined
                    ? `Ramadan mein taqreeban ${info.days} din baqi hain`
                    : 'Ramadan ki tayyari karein'}
                </p>
                <p className={`text-[11px] ${textMuted} mt-1`}>
                  Aaj ki Hijri tareekh: {hijri ? `${hijri.day} ${HIJRI_MONTHS[hijri.month - 1]} ${hijri.year} AH` : '—'}
                  {' '}(Hijri calendar se hisaab — chand dekhne se ek din ka farq mumkin hai)
                </p>
                {sehriIftar && (
                  <div className="mt-4 inline-flex flex-col items-center gap-1 px-5 py-3 rounded-2xl bg-amber-500/15 border border-amber-500/40">
                    <span className="text-xs font-bold text-amber-600">
                      {sehriIftar.label}: {formatTo12Hour(`${String(sehriIftar.at.getHours()).padStart(2, '0')}:${String(sehriIftar.at.getMinutes()).padStart(2, '0')}`)} ({selectedCityObj.city})
                    </span>
                    <span className={`text-lg font-bold ${textColor}`}>{countdownText} baqi</span>
                  </div>
                )}
                {prayerTimes && (
                  <p className={`text-xs ${textMuted} mt-3`}>
                    Aaj — Sehri khatam (Fajr): <span className="font-bold text-amber-500">{formatTo12Hour(prayerTimes.Fajr)}</span>
                    {' • '}Iftar (Maghrib): <span className="font-bold text-amber-500">{formatTo12Hour(prayerTimes.Maghrib)}</span>
                  </p>
                )}
                </div>
              </div>

              {/* Hijri month calendar */}
              <div className={`rounded-2xl border ${bgCard} ${borderColor} p-5 shadow-sm mb-5`}>
                <h3 className={`text-sm font-bold ${textColor} mb-3`}>
                  Hijri Calendar — {hijri ? `${HIJRI_MONTHS[hijri.month - 1]} ${hijri.year} AH` : ''}
                </h3>
                <div className="grid grid-cols-7 gap-1.5">
                  {monthGrid.days.map(({ gregorian, hijriDay, isToday }) => {
                    const isQadrNight = hijri?.month === 9 && hijriDay >= 21 && hijriDay % 2 === 1;
                    return (
                      <div
                        key={hijriDay}
                        className={`rounded-lg border p-1.5 text-center ${isToday ? 'bg-amber-500 text-white border-amber-500' : isQadrNight ? 'border-amber-500/60 bg-amber-500/10' : `${bgCardLight} ${borderColor}`}`}
                        title={isQadrNight ? 'Laylatul Qadr ki mumkinah raat (taaq raat)' : ''}
                      >
                        <div className="text-sm font-bold">{hijriDay}</div>
                        <div className={`text-[9px] ${isToday ? 'text-white/80' : textMuted}`}>
                          {gregorian.getDate()}/{gregorian.getMonth() + 1}
                        </div>
                        {isQadrNight && <div className="text-[9px]">🌙</div>}
                      </div>
                    );
                  })}
                </div>
                {hijri?.month === 9 && (
                  <p className={`text-[11px] ${textMuted} mt-2`}>🌙 = Laylatul Qadr ki mumkinah taaq raatein (21, 23, 25, 27, 29)</p>
                )}
              </div>

              {/* Fasting tracker */}
              <div className={`rounded-2xl border ${bgCard} ${borderColor} p-5 shadow-sm mb-5`}>
                <h3 className={`text-sm font-bold ${textColor} mb-1`}>Roza Tracker — Ramadan {hijriYear} AH</h3>
                <p className={`text-[11px] ${textMuted} mb-3`}>
                  Din par tap karein: pehli tap = roza rakha ✓, dusri tap = chhoota (qaza), teesri tap = saaf.
                  {' '}Rakhay: <span className="font-bold text-emerald-500">{fastedCount}</span>
                  {' • '}Qaza baqi: <span className="font-bold text-red-500">{qazaCount}</span>
                </p>
                <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                    const status = yearFasting[day];
                    const isQadr = day >= 21 && day % 2 === 1;
                    return (
                      <button
                        key={day}
                        onClick={() => cycleFastingDay(hijriYear, day)}
                        aria-label={`Ramadan day ${day}${status ? ` ${status}` : ''}`}
                        className={`min-h-[52px] rounded-xl border text-sm font-bold cursor-pointer transition ${
                          status === 'fasted'
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : status === 'missed'
                            ? 'bg-red-500/15 text-red-500 border-red-500/50'
                            : `${bgCardLight} ${isQadr ? 'border-amber-500/60' : borderColor} ${textColor}`
                        }`}
                      >
                        {status === 'fasted' ? '✓ ' : status === 'missed' ? '✗ ' : ''}{day}
                        {isQadr && <span className="block text-[9px]">🌙 Qadr?</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Taraweeh counter */}
              <div className={`rounded-2xl border ${bgCard} ${borderColor} p-5 shadow-sm mb-5`}>
                <h3 className={`text-sm font-bold ${textColor} mb-3`}>Taraweeh Counter — آج کی رات</h3>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    {[8, 20].map((t) => (
                      <button
                        key={t}
                        onClick={() => updateTaraweeh({ target: t })}
                        className={`min-h-[44px] px-4 rounded-xl border text-xs font-bold cursor-pointer ${taraweeh.target === t ? 'bg-amber-500 text-white border-amber-500' : `${bgCardLight} ${borderColor} ${textColor}`}`}
                      >
                        {t} Rakat
                      </button>
                    ))}
                  </div>
                  <span className={`text-2xl font-bold ${textColor}`}>{taraweeh.rakah} / {taraweeh.target}</span>
                </div>
                <div className={`h-3 rounded-full ${bgCardLight} border ${borderColor} overflow-hidden mt-3`}>
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all" style={{ width: `${Math.min(100, (taraweeh.rakah / taraweeh.target) * 100)}%` }} />
                </div>
                <div className="flex gap-2 mt-4 flex-wrap">
                  <button
                    onClick={() => updateTaraweeh({ rakah: Math.min(taraweeh.target, taraweeh.rakah + 2) })}
                    className="flex-1 min-h-[48px] rounded-xl bg-amber-500 text-white text-sm font-bold cursor-pointer hover:bg-amber-400 transition"
                  >
                    +2 Rakat parh li
                  </button>
                  <button
                    onClick={() => updateTaraweeh({ rakah: 0, checklist: {} })}
                    className={`min-h-[48px] px-4 rounded-xl ${bgCardLight} border ${borderColor} text-xs font-bold cursor-pointer`}
                  >
                    Reset
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {[
                    { id: 'isha', label: 'Isha jamaat se' },
                    { id: 'taraweeh', label: 'Taraweeh mukammal' },
                    { id: 'witr', label: 'Witr' },
                    { id: 'dua', label: 'Raat ki dua / Tahajjud' },
                  ].map((item) => {
                    const checked = !!taraweeh.checklist?.[item.id];
                    return (
                      <button
                        key={item.id}
                        onClick={() => updateTaraweeh({ checklist: { ...(taraweeh.checklist || {}), [item.id]: !checked } })}
                        aria-pressed={checked}
                        className={`min-h-[48px] rounded-xl border text-xs font-bold cursor-pointer transition ${checked ? 'bg-emerald-500 text-white border-emerald-500' : `${bgCardLight} ${borderColor} ${textColor}`}`}
                      >
                        {checked ? '✓ ' : ''}{item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ramadan duas */}
              <div className="space-y-4 mb-5">
                {RAMADAN_DUAS.map((dua) => (
                  <div key={dua.title} className={`rounded-2xl border ${bgCard} ${borderColor} p-5 shadow-sm`}>
                    <h3 className="font-arabic text-base font-bold text-amber-600 text-right mb-2" dir="rtl">{dua.title}</h3>
                    {dua.arabic && (
                      <p className={`font-arabic text-xl sm:text-2xl font-bold leading-[2.2] text-right ${textColor}`} dir="rtl">{dua.arabic}</p>
                    )}
                    <p className={`font-arabic text-sm leading-[2] text-right mt-2 ${textMuted}`} dir="rtl">{dua.urdu}</p>
                    <p className={`text-[11px] font-bold ${textMuted} mt-2 text-right`} dir="rtl">{dua.source}</p>
                  </div>
                ))}
              </div>

              {/* Quick links */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <button onClick={() => changeTab('progress')} className={`min-h-[52px] rounded-2xl border ${bgCard} ${borderColor} ${textColor} text-sm font-bold cursor-pointer hover:border-amber-500/50 transition`}>
                  📖 Khatam Plan (1 Parah / din)
                </button>
                <button onClick={() => changeTab('zakat')} className={`min-h-[52px] rounded-2xl border ${bgCard} ${borderColor} ${textColor} text-sm font-bold cursor-pointer hover:border-amber-500/50 transition`}>
                  💰 Zakat Calculator
                </button>
              </div>

              {/* Timetable */}
              <div className={`rounded-2xl border ${bgCard} ${borderColor} p-5 shadow-sm`}>
                <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                  <h3 className={`text-sm font-bold ${textColor}`}>Ramadan Timetable — {selectedCityObj.city}</h3>
                  <button
                    onClick={fetchRamadanTimetable}
                    disabled={ramadanLoading}
                    className="min-h-[44px] px-4 rounded-xl bg-amber-500 text-white text-xs font-bold cursor-pointer hover:bg-amber-400 transition disabled:opacity-60"
                  >
                    {ramadanLoading ? 'Load ho raha hai…' : ramadanTimetable ? 'Dobara Load Karein' : 'Timetable Load Karein'}
                  </button>
                </div>
                <p className={`text-[11px] ${textMuted} mb-3`}>
                  Sehri = Fajr ka waqt, Iftar = Maghrib ka waqt. Sheher dashboard ke Prayer Alarm se badlein.
                  Tareekhein Hijri calendar ke hisaab se hain — chand nazar aane par ek din ka farq ho sakta hai.
                </p>
                {ramadanTimetable && ramadanTimetable.length > 0 ? (
                  <div className="overflow-x-auto -mx-1 px-1">
                    <table className="w-full text-xs sm:text-sm">
                      <thead>
                        <tr className={textMuted}>
                          <th className="text-left py-2 pr-2 font-bold">Ramadan</th>
                          <th className="text-left py-2 pr-2 font-bold">Date</th>
                          <th className="text-left py-2 pr-2 font-bold">Sehri (Fajr)</th>
                          <th className="text-left py-2 font-bold">Iftar (Maghrib)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ramadanTimetable.map((day) => {
                          const hijriDay = Number(day.date.hijri.day);
                          const isQadr = hijriDay >= 21 && hijriDay % 2 === 1;
                          const isTodayRow = info?.inRamadan && hijriDay === hijri.day;
                          return (
                            <tr key={hijriDay} className={`border-t ${borderColor} ${isTodayRow ? 'bg-amber-500/15 font-bold' : ''}`}>
                              <td className="py-2 pr-2">{hijriDay}{isQadr ? ' 🌙' : ''}</td>
                              <td className="py-2 pr-2">{day.date.gregorian.day} {day.date.gregorian.month.en}</td>
                              <td className="py-2 pr-2">{formatTo12Hour(day.timings.Fajr)}</td>
                              <td className="py-2">{formatTo12Hour(day.timings.Maghrib)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className={`text-xs ${textMuted}`}>Upar wala button dabayein — {selectedCityObj.city} ke 30 din ke auqat aa jayenge.</p>
                )}
              </div>
            </section>
          );
        })()}

        {/* VERSE SEARCH SECTION */}
        {activeTab === 'verse-search' && (
          <section className="py-6 max-w-3xl mx-auto" dir="ltr">
            <div className="flex justify-start mb-5">
              <button onClick={() => changeTab('dashboard')} className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}>
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" /> Back to Dashboard
              </button>
            </div>
            <div className={`relative overflow-hidden rounded-2xl border ${borderColor} ${textColor} p-6 sm:p-8 mb-6 shadow-xl text-center`}>
              <img src={QURAN_REHAL} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className={`absolute inset-0 ${isDarkTheme ? 'bg-[#07130d]/88' : 'bg-[#faf8f5]/88'}`} />
              <div className="relative z-10">
                <Search className="w-10 h-10 text-amber-500 mx-auto mb-2" />
                <h2 className="text-2xl sm:text-3xl font-bold">Verse Search — آیت تلاش کریں</h2>
                <p className={`text-xs sm:text-sm ${textMuted} mt-2`}>
                  Urdu tarjume (Jalandhari) ya English tarjume (Saheeh International) mein lafz likh kar ayat dhoondein.
                </p>
                <div className="flex items-center justify-center gap-2 mt-4" role="group" aria-label="Search language">
                  {[{ id: 'urdu', label: 'اردو' }, { id: 'english', label: 'English' }].map((opt) => (
                    <button key={opt.id} onClick={() => setVerseSearch((prev) => ({ ...prev, lang: opt.id }))}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer min-h-[40px] ${verseSearch.lang === opt.id ? 'bg-amber-500 text-white border-amber-400' : `${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/10`}`}>
                      {opt.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 mt-4 max-w-lg mx-auto">
                  <input
                    value={verseSearch.query}
                    onChange={(e) => setVerseSearch((prev) => ({ ...prev, query: e.target.value }))}
                    onKeyDown={(e) => { if (e.key === 'Enter') runVerseSearch(); }}
                    placeholder={verseSearch.lang === 'urdu' ? 'مثال: رحمت، صبر، نماز…' : 'e.g. mercy, patience, prayer…'}
                    aria-label="Search verses"
                    className={`flex-1 min-w-0 px-4 py-3 rounded-xl border ${borderColor} ${bgCardLight} ${textColor} text-sm font-medium outline-none focus:border-amber-500`}
                  />
                  <button onClick={runVerseSearch} disabled={verseSearch.loading}
                    className="px-5 py-3 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-400 transition cursor-pointer min-h-[44px] disabled:opacity-60">
                    {verseSearch.loading ? '…' : 'Search'}
                  </button>
                </div>
              </div>
            </div>
            {verseSearch.error && <p className="text-sm font-bold text-red-500 text-center mb-4">{verseSearch.error}</p>}
            {verseSearch.results !== null && !verseSearch.loading && (
              verseSearch.results.length === 0 ? (
                <div className={`rounded-2xl border ${borderColor} ${bgCardLight} p-8 text-center`}>
                  <p className={`font-bold ${textColor}`}>Koi ayat nahi mili</p>
                  <p className={`text-xs ${textMuted} mt-1`}>Doosra lafz ya spelling try karein.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className={`text-xs font-bold ${textMuted}`}>{verseSearch.results.length} results (pehle 50)</p>
                  {verseSearch.results.map((m) => (
                    <button key={`${m.surah.number}-${m.numberInSurah}-${m.number}`}
                      onClick={() => handleReadText(m.surah.number, 'surah', true, m.numberInSurah)}
                      className={`w-full text-left rounded-2xl border ${borderColor} ${bgCardLight} p-4 sm:p-5 shadow-sm hover:border-amber-500/50 transition cursor-pointer`}>
                      <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">
                        Surah {m.surah.englishName} — {m.surah.number}:{m.numberInSurah}
                      </span>
                      <span className={`block mt-2 text-sm leading-relaxed ${textColor} ${verseSearch.lang === 'urdu' ? 'font-arabic text-base text-right' : ''}`} dir={verseSearch.lang === 'urdu' ? 'rtl' : 'ltr'}>
                        {m.text}
                      </span>
                    </button>
                  ))}
                </div>
              )
            )}
          </section>
        )}

        {/* BOOKMARKS SECTION */}
        {activeTab === 'bookmarks' && (
          <section className="py-6 max-w-3xl mx-auto" dir="ltr">
            <div className="flex justify-start mb-5">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>
            <h2 className={`text-xl sm:text-3xl font-bold ${textColor} mb-1`}>My Bookmarks</h2>
            <p className={`text-xs ${textMuted} mb-6`}>Saved ayat — tap karein to seedha usi ayat par khul jayegi.</p>
            {bookmarks.length === 0 ? (
              <div className={`rounded-2xl border ${bgCard} ${borderColor} p-10 text-center space-y-3`}>
                <Bookmark className="w-8 h-8 text-amber-500 mx-auto" />
                <p className={`text-sm font-bold ${textColor}`}>Abhi koi bookmark nahi hai</p>
                <p className={`text-xs ${textMuted}`}>
                  Urdu Translation mein koi surah kholein aur ayat ke upar "Bookmark" dabayein — wo yahan save ho jayegi.
                </p>
                <button
                  onClick={() => changeTab('translation')}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-400 transition cursor-pointer"
                >
                  Urdu Translation kholein
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {bookmarks.map((b) => (
                  <div
                    key={`${b.surahNumber}-${b.ayahNumber}`}
                    className={`rounded-2xl border ${bgCard} ${borderColor} ${textColor} p-4 flex items-center justify-between gap-3 shadow-sm`}
                  >
                    <button
                      onClick={() => handleReadText(b.surahNumber, 'surah', true, b.ayahNumber)}
                      className="flex items-center gap-3 text-left cursor-pointer flex-1 min-w-0"
                    >
                      <span className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-xs font-bold text-amber-500 shrink-0">
                        {b.surahNumber}:{b.ayahNumber}
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-sm font-bold ${textColor} truncate`}>
                          Surah {b.surahNumber} — Ayah {b.ayahNumber}
                        </span>
                        <span className={`block font-arabic text-sm ${textMuted} truncate`} dir="rtl">{b.surahName}</span>
                      </span>
                    </button>
                    <button
                      onClick={() => removeBookmark(b.surahNumber, b.ayahNumber)}
                      aria-label="Remove bookmark"
                      className={`px-3 py-2 rounded-xl ${bgCardLight} border ${borderColor} text-xs font-bold text-red-500 hover:bg-red-500/10 transition cursor-pointer shrink-0`}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 99 NAMES OF ALLAH SECTION */}
        {activeTab === 'names' && (
          <section className="py-6">
            <div className="flex justify-start mb-5" dir="ltr">
              <button
                onClick={() => changeTab('dashboard')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/10 transition shadow-sm cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                Back to Dashboard
              </button>
            </div>

            <div className={`rounded-2xl border bg-gradient-to-r ${heroGradient} ${borderColor} ${textColor} p-8 mb-6 shadow-2xl relative overflow-hidden text-center`}>
              <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 text-[10px] font-bold uppercase tracking-widest">
                  <Star className="w-3.5 h-3.5" />
                  ASMA UL HUSNA
                </div>
                <h2 className="font-arabic text-3xl sm:text-4xl font-bold text-amber-600" dir="rtl">اللہ تعالیٰ کے ۹۹ نام</h2>
                <p className={`font-arabic text-xs sm:text-sm ${textMuted} leading-relaxed`} dir="rtl">
                  اللہ رب العزت کے پیارے اور مبارک نام ان کے معانی کے ساتھ ملاحظہ کریں۔
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6" dir="ltr">
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 mb-1">Asma Ul Husna</div>
                <h2 className={`text-xl sm:text-3xl font-bold ${textColor}`}>99 Names of Allah</h2>
                <p className={`text-xs ${textMuted} mt-1`}>Explore and read beautiful names of Allah with Urdu meanings.</p>
              </div>
              <div className="relative w-full md:w-64" dir="ltr">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500/60" />
                <input
                  type="text"
                  placeholder="Search Name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full h-12 rounded-xl ${bgCardLight} ${borderColor} ${textColor} pl-10 pr-4 font-bold text-xs sm:text-sm placeholder:${textMuted} outline-none focus:border-amber-500 transition shadow-sm text-left`}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4" dir="ltr">
              {ALLAH_NAMES.filter((name) => {
                if (!searchTerm.trim()) return true;
                const term = searchTerm.toLowerCase().trim();
                return (
                  name.arabic.includes(searchTerm) ||
                  name.transliteration.toLowerCase().includes(term) ||
                  name.urdu.includes(term)
                );
              }).map((name) => (
                <motion.div
                  key={name.number}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-2xl border ${bgCard} ${borderColor} ${textColor} backdrop-blur-xl p-5 relative overflow-hidden hover:border-amber-500/50 hover:shadow-2xl transition-all shadow-lg min-h-[180px] flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center text-xs font-bold text-amber-500 shrink-0 shadow-inner`}>
                        {name.number}
                      </div>
                      <div className="text-left">
                        <h3 className={`text-sm font-bold ${textColor}`}>{name.transliteration}</h3>
                        <p className={`text-[10px] font-bold ${textMuted} mt-0.5`}>Name of Allah</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 text-center" dir="rtl">
                    <p className={`font-arabic font-bold text-3xl sm:text-4xl ${textColor} leading-relaxed`}>{name.arabic}</p>
                  </div>
                  <div className={`mt-auto pt-4 border-t ${borderColor} text-center`}>
                    <p className={`font-arabic font-bold text-lg ${textColor}`} dir="rtl">{name.urdu}</p>
                    <p className={`text-[10px] font-bold ${textMuted} mt-1`}>Urdu Meaning</p>
                  </div>
                  <div className="mt-4">
                    <button
                      onClick={() => handleReadAllahName(name)}
                      className={`w-full h-10 rounded-xl ${bgCardLight} ${borderColor} ${textColor} text-xs font-bold hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40 transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer`}
                    >
                      <BookMarked className="w-3.5 h-3.5 text-amber-500" />
                      Read Detail
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className={`relative z-10 border-t ${borderColor} mt-10 px-4 sm:px-8 py-8 pb-28 md:pb-8 text-center`} dir="ltr">
        <p className={`font-arabic text-xl font-bold ${textColor}`} dir="rtl">القرآن الكريم</p>
        <p className={`text-xs ${textMuted} mt-2 max-w-xl mx-auto leading-relaxed`}>
          Arabic text: Quran Uthmani script via AlQuran Cloud · Urdu translation: Fateh Muhammad Jalandhari ·
          English translation: Saheeh International · Tafsir: Al-Muyassar (Arabic) &amp; Ibn Kathir Abridged (English, via Quran.com) ·
          Prayer times: Aladhan · Word-by-word: Quran.com
        </p>
        <p className={`text-[11px] ${textMuted} mt-2`}>
          Ye app sirf tilawat aur seekhne ki sahulat ke liye hai. Kisi deeni maslay mein muqami mufti/aalim se rujoo karein.
          Aap ka data (bookmarks, settings) sirf aap ke phone/browser mein save hota hai.
        </p>
      </footer>

      {/* MOBILE BOTTOM NAVBAR */}
      <nav
        aria-label="Main navigation"
        className={`lg:hidden fixed bottom-3 left-3 right-3 z-40 ${bgCard}/95 ${borderColor} backdrop-blur-2xl border rounded-2xl p-2 shadow-2xl flex items-center justify-around`}
        dir="ltr"
      >
        {[
          { id: 'dashboard', label: 'Home', Icon: Home },
          { id: 'surahs', label: 'Surahs', Icon: BookMarked },
          { id: 'ramadan', label: 'Ramadan', Icon: MoonStar },
          { id: 'bookmarks', label: 'Saved', Icon: BookmarkCheck },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => changeTab(id)}
            aria-label={`${label} tab`}
            aria-current={activeTab === id ? 'page' : undefined}
            className={`flex flex-col items-center justify-center min-w-[56px] min-h-[48px] px-2 rounded-xl transition cursor-pointer ${
              activeTab === id ? 'bg-gradient-to-b from-amber-400 to-amber-600 text-white font-bold shadow-lg shadow-amber-500/40 scale-105' : `${textMuted}`
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-0.5">{label}</span>
          </button>
        ))}
        <button
          onClick={() => setIsSidebarOpen(true)}
          aria-label="More options menu"
          className={`flex flex-col items-center justify-center min-w-[56px] min-h-[48px] px-2 rounded-xl transition cursor-pointer ${textMuted}`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">More</span>
        </button>
      </nav>

      {/* FLOATING AUDIO PLAYER */}
      <AnimatePresence>
        {playingId !== null && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-20 left-3 right-3 lg:bottom-4 lg:left-auto lg:right-6 lg:w-[400px] z-50"
          >
            <div className={`rounded-2xl border ${bgCard}/95 ${borderColor} ${textColor} backdrop-blur-2xl shadow-2xl p-4 space-y-3`} dir="ltr">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 shadow-sm">
                  {isPlaying ? <AudioEqualizer /> : <Volume2 className="w-5 h-5 text-amber-500" />}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className={`text-sm font-bold truncate ${textColor}`}>
                    {playingType === 'bismillah'
                      ? 'Bismillah Recitation'
                      : isTranslationAudio
                      ? 'Arabic + Urdu Translation'
                      : playingType === 'parah'
                      ? `Parah ${playingId} Recitation`
                      : `Surah ${playingId} Recitation`}
                  </p>
                  <p className={`text-[10px] font-bold ${textMuted} truncate mt-0.5`}>
                    {RECITERS.find((r) => r.id === reciter)?.label || 'Mishary Rashid Alafasy'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleSkipTime(-10)}
                    aria-label="Rewind 10 Seconds"
                    className={`p-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/20 transition shadow-sm cursor-pointer`}
                  >
                    <Rewind className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (audioRef.current) {
                        if (isPlaying) {
                          audioRef.current.pause();
                          setIsPlaying(false);
                        } else {
                          const playPromise = audioRef.current.play();
                          if (playPromise !== undefined) {
                            playPromise
                              .then(() => setIsPlaying(true))
                              .catch(() => {});
                          }
                        }
                      }
                    }}
                    aria-label={isPlaying ? "Pause Audio" : "Play Audio"}
                    className="w-10 h-10 rounded-xl bg-amber-500 border border-amber-600 flex items-center justify-center text-white hover:bg-amber-400 transition shadow-md cursor-pointer"
                  >
                    {audioLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => handleSkipTime(10)}
                    aria-label="Skip Forward 10 Seconds"
                    className={`p-2 rounded-xl ${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/20 transition shadow-sm cursor-pointer`}
                  >
                    <FastForward className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  onClick={stopAudio}
                  aria-label="Close Audio Player"
                  className={`w-8 h-8 rounded-xl ${bgCardLight} ${borderColor} ${textMuted} flex items-center justify-center hover:text-amber-500 transition shadow-sm cursor-pointer`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className={`pt-2 border-t ${borderColor}`}>
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1 bg-black/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className={`flex items-center justify-between text-[10px] font-bold ${textMuted} mt-1`}>
                  <span>{formatAudioTime(currentTime)}</span>
                  <span>{formatAudioTime(duration)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* READER MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-xl flex items-center justify-center p-0 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              className={`w-full max-w-5xl h-full sm:h-[94vh] rounded-none sm:rounded-2xl overflow-hidden border ${borderColor} shadow-2xl flex flex-col ${bgCard} ${textColor}`}
            >
              <div className={`shrink-0 px-6 py-4 border-b flex items-center justify-between gap-2 ${borderColor} ${bgCardLight}`}>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedItem(null)}
                    aria-label="Go Back"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-600 font-bold text-xs hover:bg-amber-500/30 transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                  <h3 className="font-bold text-sm sm:text-base truncate">
                    {selectedItem.type === 'surah'
                      ? 'Surah Reading'
                      : selectedItem.type === 'parah'
                      ? `Parah ${selectedItem.id}`
                      : selectedItem.type === 'name'
                      ? 'Name of Allah'
                      : selectedItem.type === 'daily-ayat'
                      ? 'Daily Ayat'
                      : selectedItem.type === 'daily-hadith'
                      ? 'Daily Ahadees'
                      : selectedItem.type === 'daily-quiz'
                      ? 'Daily Quiz'
                      : selectedItem.type === 'about-app'
                      ? 'About App'
                      : ''}
                  </h3>
                </div>
                <div className="flex items-center gap-2 flex-wrap justify-end" dir="ltr">
                  {(selectedItem.type === 'surah' || selectedItem.type === 'parah') && (
                    <>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setFontSize((v) => Math.max(18, v - 2))}
                          aria-label="Decrease Arabic font size"
                          className={`min-w-[40px] min-h-[40px] px-2 rounded-xl ${bgCard} border ${borderColor} text-xs font-bold cursor-pointer`}
                        >A-</button>
                        <button
                          onClick={() => setFontSize((v) => Math.min(42, v + 2))}
                          aria-label="Increase Arabic font size"
                          className={`min-w-[40px] min-h-[40px] px-2 rounded-xl ${bgCard} border ${borderColor} text-sm font-bold cursor-pointer`}
                        >A+</button>
                      </div>
                      <button
                        onClick={() => setRepeatAyah((v) => !v)}
                        aria-label="Toggle verse repeat"
                        aria-pressed={repeatAyah}
                        className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold cursor-pointer ${repeatAyah ? 'bg-amber-500 text-white border-amber-500' : `${bgCard} ${borderColor}`}`}
                      >
                        Repeat {repeatAyah ? 'On' : 'Off'}
                      </button>
                      <form
                        className="flex items-center gap-1"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const n = Number(jumpAyahInput);
                          if (!n || n < 1) return;
                          const el =
                            selectedItem.type === 'surah'
                              ? document.getElementById(`ayah-${selectedItem.id}-${n}`)
                              : document.querySelector(`[id$="-${n}"]`);
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            setCurrentActiveAyahNumber(n);
                          } else {
                            showToast('Ye ayat is reader mein nahi mili');
                          }
                        }}
                      >
                        <input
                          type="number"
                          min="1"
                          value={jumpAyahInput}
                          onChange={(e) => setJumpAyahInput(e.target.value)}
                          placeholder="Ayah #"
                          aria-label="Jump to ayah number"
                          className={`w-20 h-10 rounded-xl ${bgCard} border ${borderColor} px-2 text-xs font-bold outline-none focus:border-amber-500`}
                        />
                        <button type="submit" className="min-h-[40px] px-3 rounded-xl bg-amber-500 text-white text-xs font-bold cursor-pointer">
                          Go
                        </button>
                      </form>
                    </>
                  )}
                  <button
                    onClick={() => setSelectedItem(null)}
                    aria-label="Close Reader Modal"
                    className={`w-10 h-10 rounded-xl ${bgCardLight} border ${borderColor} flex items-center justify-center shadow-sm cursor-pointer`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-4 sm:px-10 py-8">
                {selectedItem.type === 'daily-ayat' && todayAyah && (
                  <div className="max-w-2xl mx-auto space-y-6 text-center">
                    <div className={`p-8 rounded-2xl ${bgCardLight} border ${borderColor} shadow-2xl space-y-6`}>
                      <span className="px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-600 text-xs font-bold uppercase tracking-wider">
                        Surah {todayAyah.surah} (Ayah {todayAyah.ayahNumber})
                      </span>
                      <p className={`font-arabic text-3xl sm:text-4xl ${textColor} leading-relaxed font-bold`} dir="rtl">
                        {todayAyah.arabic}
                      </p>
                      <p className={`font-arabic text-lg sm:text-xl ${textMuted} leading-relaxed font-medium`} dir="rtl">
                        {todayAyah.urdu}
                      </p>
                    </div>
                  </div>
                )}

                {selectedItem.type === 'daily-hadith' && todayHadith && (
                  <div className="max-w-2xl mx-auto space-y-6 text-center">
                    <div className={`p-8 rounded-2xl ${bgCardLight} border ${borderColor} shadow-2xl space-y-6`}>
                      <span className="px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        {todayHadith.book}
                      </span>
                      <p className={`font-arabic text-3xl sm:text-4xl ${textColor} leading-relaxed font-bold`} dir="rtl">
                        {todayHadith.arabic}
                      </p>
                      <p className={`font-arabic text-lg sm:text-xl ${textMuted} leading-relaxed font-medium`} dir="rtl">
                        {todayHadith.urdu}
                      </p>
                      <span className="inline-block text-xs font-bold text-amber-500">
                        {todayHadith.source}
                      </span>
                    </div>
                  </div>
                )}

                {selectedItem.type === 'daily-quiz' && (
                  <div className="max-w-xl mx-auto space-y-6">
                    <div className={`p-8 rounded-2xl ${bgCardLight} border ${borderColor} shadow-2xl space-y-6 text-center`}>
                      <span className="px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-600 text-xs font-bold uppercase tracking-wider" dir="ltr">
                        {quizFinished ? 'Quiz Complete' : `Question ${quizIndex + 1} of ${QUIZ_POOL_SIZE} • Score: ${quizScore}`}
                      </span>
                      {quizFinished ? (
                        <div className="space-y-4 py-4" dir="ltr">
                          <Award className="w-12 h-12 text-amber-500 mx-auto" />
                          <p className={`text-2xl font-bold ${textColor}`}>
                            Score: {quizScore} / {QUIZ_POOL_SIZE}
                          </p>
                          <p className={`text-sm ${textMuted}`}>
                            {quizScore === QUIZ_POOL_SIZE
                              ? 'MashaAllah! Sab jawab durust.'
                              : quizScore >= QUIZ_POOL_SIZE / 2
                              ? 'Bohat khoob! Thodi aur practice karein.'
                              : 'Koi baat nahi — dobara koshish karein, seekhna hi asal kamyabi hai.'}
                          </p>
                          <button
                            onClick={() => {
                              setQuizIndex(0);
                              setQuizScore(0);
                              setSelectedOption(null);
                              setShowExplanation(false);
                              setQuizFinished(false);
                              setHasCompletedTodayQuiz(false);
                            }}
                            className="px-5 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-400 transition cursor-pointer"
                          >
                            Dobara Quiz Khelein
                          </button>
                        </div>
                      ) : (
                      <>
                      <h3 className={`font-arabic text-2xl sm:text-3xl font-bold ${textColor} leading-relaxed`} dir="rtl">
                        {BASE_QUESTIONS[quizIndex].question}
                      </h3>
                      <div className="space-y-3 pt-4">
                        {BASE_QUESTIONS[quizIndex].options.map((opt, idx) => {
                          const isSelected = selectedOption === idx;
                          const isCorrect = idx === BASE_QUESTIONS[quizIndex].correct;
                          let btnStyle = `${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/10`;
                          if (showExplanation) {
                            if (isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-600 font-bold';
                            else if (isSelected) btnStyle = 'bg-red-500/20 border-red-400 text-red-600';
                          }
                          return (
                            <button
                              key={idx}
                              disabled={selectedOption !== null}
                              onClick={() => {
                                setSelectedOption(idx);
                                setShowExplanation(true);
                                if (idx === BASE_QUESTIONS[quizIndex].correct) {
                                  setQuizScore((prev) => prev + 1);
                                }
                              }}
                              className={`w-full p-4 rounded-xl border text-sm font-bold transition flex items-center justify-between cursor-pointer ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {showExplanation && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                            </button>
                          );
                        })}
                      </div>
                      {showExplanation && (
                        <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-600 font-medium leading-relaxed" dir="rtl">
                          {BASE_QUESTIONS[quizIndex].explanation}
                        </div>
                      )}
                      {selectedOption !== null && (
                        <button
                          onClick={() => {
                            if (quizIndex + 1 >= QUIZ_POOL_SIZE) {
                              setQuizFinished(true);
                              setHasCompletedTodayQuiz(true);
                              try {
                                localStorage.setItem('quran_quiz_progress', JSON.stringify({
                                  completedIndex: quizIndex,
                                  score: quizScore,
                                  lastAnsweredDate: new Date().toISOString().split('T')[0],
                                }));
                              } catch (e) {}
                            } else {
                              setQuizIndex(quizIndex + 1);
                              setSelectedOption(null);
                              setShowExplanation(false);
                            }
                          }}
                          className="mt-4 px-6 py-3 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-400 transition cursor-pointer"
                          dir="ltr"
                        >
                          {quizIndex + 1 >= QUIZ_POOL_SIZE ? 'Result Dekhein ✓' : 'Next Question →'}
                        </button>
                      )}
                      </>
                      )}
                    </div>
                  </div>
                )}

                {selectedItem.type === 'about-app' && (
                  <div className="max-w-2xl mx-auto space-y-6 text-right" dir="rtl">
                    <div className={`p-8 rounded-2xl ${bgCardLight} border ${borderColor} ${textColor} shadow-2xl space-y-6`}>

                      <div className="text-center space-y-2">
                        <div className="w-14 h-14 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-inner">
                          <BookMarked className="w-7 h-7 text-amber-500" />
                        </div>
                        <h2 className="text-2xl font-bold font-arabic">القرآن الكريم — تعارف ایپ</h2>
                        <p className="text-sm text-amber-500 font-bold uppercase tracking-widest">Developer: Saad</p>
                      </div>

                      <div className={`p-4 rounded-xl ${bgCard} border ${borderColor} text-base leading-relaxed`}>
                        <p>
                          یہ ایپ محض نیکی کی دعوت اور امتِ مسلمہ کو قرآن کریم سے آسانی کے ساتھ جوڑنے کے لیے بنائی گئی ہے۔ اس کا مقصد کسی بھی مسلک یا فرقے کی دل آزاری نہیں بلکہ خالصتاً تلاوتِ قرآن اور ذکرِ الٰہی کی سہولت فراہم کرنا ہے۔
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-bold text-amber-500 uppercase">تلاوت اور ترجمہ کی تفصیل:</h3>
                        <ul className="space-y-2 text-xs sm:text-sm">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-base sm:text-lg"><strong>تلاوت:</strong> مشاری راشد العفاسی سمیت کئی قراء کی تلاوت دستیاب ہے۔</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-base sm:text-lg"><strong>ترجمہ:</strong> حضرت مولانا فتح محمد جالندھری رحمۃ اللہ علیہ کا مستند اور مقبولِ عام ترجمہ۔</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-base sm:text-lg"><strong>ماخذ:</strong> عربی متن اور ترجمہ AlQuran Cloud سے، تفسیر تفسیرِ میسر (عربی) اور ابنِ کثیر مختصر (انگریزی) سے لی گئی ہے۔ نماز و وضو کا طریقہ حنفی طریقے کے مطابق بیان کیا گیا ہے۔</span>
                          </li>
                        </ul>
                      </div>

                    </div>
                  </div>
                )}

                {(selectedItem.type === 'daily-ayat' || selectedItem.type === 'daily-hadith' || selectedItem.type === 'daily-quiz' || selectedItem.type === 'about-app') ? null : selectedItem.type === 'name' ? (
                  <div className="min-h-full flex items-center justify-center relative">
                    <motion.div
                      key={selectedItem.name.number}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className={`w-full max-w-2xl rounded-2xl border p-8 sm:p-12 text-center relative ${bgCardLight} ${borderColor}`}
                    >
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 font-bold text-[10px] uppercase tracking-[0.25em]">
                        <Star className="w-3.5 h-3.5" />
                        Asma Ul Husna
                      </div>
                      <div className="mt-6">
                        <div className="mx-auto w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-500 text-sm font-bold shadow-inner">
                          {selectedItem.name.number}
                        </div>
                      </div>
                      <p
                        className={`font-arabic font-bold text-5xl sm:text-7xl ${textColor} leading-relaxed mt-6`}
                        dir="rtl"
                      >
                        {selectedItem.name.arabic}
                      </p>
                      <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent mx-auto my-6" />
                      <p className="text-xs font-bold uppercase tracking-widest text-amber-500">{selectedItem.name.transliteration}</p>
                      <p className={`font-arabic font-bold text-2xl sm:text-3xl ${textColor} mt-4`} dir="rtl">{selectedItem.name.urdu}</p>

                      <div className={`mt-8 pt-6 border-t ${borderColor} flex items-center justify-between gap-3`}>
                        <button
                          onClick={handlePrevAllahName}
                          disabled={selectedItem.name.number === 1}
                          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border font-bold text-xs transition shadow-sm cursor-pointer ${
                            selectedItem.name.number === 1
                              ? 'opacity-30 border-black/5 cursor-not-allowed'
                              : `${bgCard} ${borderColor} ${textColor} hover:bg-amber-500/10`
                          }`}
                        >
                          <ChevronLeft className="w-4 h-4 text-amber-500" />
                          Prev
                        </button>

                        <span className={`text-xs font-bold ${textMuted}`}>
                          {selectedItem.name.number} / 99
                        </span>

                        <button
                          onClick={handleNextAllahName}
                          disabled={selectedItem.name.number === 99}
                          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border font-bold text-xs transition shadow-sm cursor-pointer ${
                            selectedItem.name.number === 99
                              ? 'opacity-30 border-black/5 cursor-not-allowed'
                              : `${bgCard} ${borderColor} ${textColor} hover:bg-amber-500/10`
                          }`}
                        >
                          Next
                          <ChevronRight className="w-4 h-4 text-amber-500" />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                ) : readingLoading ? (
                  <div className={`h-full flex flex-col items-center justify-center ${textMuted}`}>
                    <Loader2 className="w-8 h-8 animate-spin mb-3 text-amber-500" />
                    <p className="text-sm font-bold">Loading verses...</p>
                  </div>
                ) : (
                  <div className="space-y-8 max-w-4xl mx-auto">
                    {readingSurahsData.map((surahData) => (
                      <div key={surahData.number}>
                        <div className={`relative overflow-hidden rounded-2xl border ${borderColor} ${textColor} p-6 sm:p-8 text-center mb-6 shadow-xl`}>
                          <img src={QURAN_REHAL} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                          <div className={`absolute inset-0 ${isDarkTheme ? 'bg-[#07130d]/85' : 'bg-[#faf8f5]/85'}`} />
                          <div className="relative z-10">
                          <p className={`font-arabic font-bold text-3xl sm:text-4xl ${textColor}`} dir="rtl">{surahData.name}</p>
                          <p className="text-xs font-bold text-amber-500 mt-2">{surahData.englishName}</p>
                          {showTranslation && (
                            <>
                            <div className="flex items-center justify-center gap-2 mt-4" dir="ltr" role="group" aria-label="Translation language">
                              {[
                                { id: 'urdu', label: 'اردو ترجمہ' },
                                { id: 'english', label: 'English' },
                                { id: 'both', label: 'Both / دونوں' },
                              ].map((opt) => (
                                <button
                                  key={opt.id}
                                  onClick={() => setTranslationMode(opt.id)}
                                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer min-h-[40px] ${translationMode === opt.id ? 'bg-amber-500 text-white border-amber-400' : `${bgCardLight} ${borderColor} ${textColor} hover:bg-amber-500/10`}`}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                            <p className={`text-[11px] font-medium ${textMuted} mt-2`} dir="ltr">
                              Urdu: Fateh Muhammad Jalandhari · English: Saheeh International · Tafsir: Al-Muyassar (Arabic) + Ibn Kathir Abridged (English)
                            </p>
                            </>
                          )}
                          </div>
                        </div>

                        {surahData.number !== 9 &&
                          surahData.number !== 1 &&
                          surahData.ayahs?.[0]?.numberInSurah === 1 && (
                          <div className="text-center mb-8">
                            <p className={`font-arabic font-bold text-3xl sm:text-4xl ${textColor} leading-relaxed`} dir="rtl">
                              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                            </p>
                            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent mx-auto mt-4" />
                          </div>
                        )}

                       {showTranslation ? (
                          <div className="space-y-4">
                            {getDisplayAyahs(surahData).map((ayah) => {
                              const cleanText = getCleanVerseText(ayah, surahData.number);
                              const isAyahActive = currentActiveAyahNumber === ayah.numberInSurah;
                              return (
                                <motion.div
                                  key={ayah.number}
                                  id={`ayah-${surahData.number}-${ayah.numberInSurah}`}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className={`rounded-2xl border p-6 sm:p-8 relative shadow-md transition-all duration-300 ${
                                    isAyahActive
                                      ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_25px_rgba(251,191,36,0.2)] scale-[1.01]'
                                      : `${bgCardLight} ${borderColor}`
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-3 mb-5">
                                    <button
                                      onClick={() => saveBookmark(surahData.number, surahData.name, ayah.numberInSurah)}
                                      className={`text-xs font-bold ${textColor} hover:text-amber-500 flex items-center gap-1.5 ${bgCard} px-3 py-1.5 rounded-xl border ${borderColor} transition cursor-pointer`}
                                    >
                                      {isBookmarked(surahData.number, ayah.numberInSurah) ? (
                                        <BookmarkCheck className="w-3.5 h-3.5 text-amber-500" />
                                      ) : (
                                        <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                                      )}
                                      {isBookmarked(surahData.number, ayah.numberInSurah) ? 'Bookmarked ✓' : 'Bookmark'}
                                    </button>
                                    <button
                                      onClick={() => handlePlayVerse(ayah)}
                                      aria-label={`Play ayah ${ayah.numberInSurah}`}
                                      className={`text-xs font-bold ${textColor} hover:text-amber-500 flex items-center gap-1.5 ${bgCard} px-3 py-1.5 rounded-xl border ${borderColor} transition cursor-pointer min-h-[36px]`}
                                    >
                                      <Play className="w-3.5 h-3.5 text-amber-500" /> Listen
                                    </button>
                                    <button
                                      onClick={() => copyVerse(surahData, ayah)}
                                      aria-label={`Copy ayah ${ayah.numberInSurah}`}
                                      className={`text-xs font-bold ${textColor} hover:text-amber-500 flex items-center gap-1.5 ${bgCard} px-3 py-1.5 rounded-xl border ${borderColor} transition cursor-pointer min-h-[36px]`}
                                    >
                                      Copy
                                    </button>
                                    <button
                                      onClick={() => shareVerse(surahData, ayah)}
                                      aria-label={`Share ayah ${ayah.numberInSurah}`}
                                      className={`text-xs font-bold ${textColor} hover:text-amber-500 flex items-center gap-1.5 ${bgCard} px-3 py-1.5 rounded-xl border ${borderColor} transition cursor-pointer min-h-[36px]`}
                                    >
                                      Share
                                    </button>
                                    <button
                                      onClick={() => loadTafsir(surahData.number, ayah.numberInSurah)}
                                      aria-label={`Tafsir of ayah ${ayah.numberInSurah}`}
                                      className={`text-xs font-bold hover:text-amber-500 flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition cursor-pointer min-h-[36px] ${tafsirState[`${surahData.number}:${ayah.numberInSurah}`]?.open ? 'bg-amber-500 text-white border-amber-400' : `${textColor} ${bgCard} ${borderColor}`}`}
                                    >
                                      Tafsir / تفسیر
                                    </button>
                                    <div className={`flex-1 h-px ${borderColor}`} />
                                    <span className={`w-8 h-8 rounded-xl border flex items-center justify-center text-xs shrink-0 font-bold shadow-inner ${
                                      isAyahActive ? 'bg-amber-500 text-white border-amber-400 animate-pulse' : 'bg-amber-500/25 border-amber-500/40 text-amber-500'
                                    }`}>
                                      {ayah.numberInSurah}
                                    </span>
                                  </div>
                                  <p className={`font-arabic font-bold leading-[2.6] text-right break-words tracking-wide ${isAyahActive ? 'text-amber-500' : textColor}`} dir="rtl" style={{ fontSize: `${Math.max(fontSize, 28)}px` }}>
                                    {cleanText}
                                  </p>
                                  <div className={`w-full h-px ${borderColor} my-5`} />
                                  {(translationMode === 'urdu' || translationMode === 'both') && ayah.urduText && (
                                    <p className={`font-arabic font-bold text-base sm:text-lg leading-[2.2] opacity-90 text-right break-words ${textMuted}`} dir="rtl">
                                      {ayah.urduText}
                                    </p>
                                  )}
                                  {(translationMode === 'english' || translationMode === 'both') && ayah.englishText && (
                                    <p className={`text-sm sm:text-base leading-relaxed text-left break-words mt-3 ${textMuted}`} dir="ltr">
                                      {ayah.englishText}
                                    </p>
                                  )}
                                  {tafsirState[`${surahData.number}:${ayah.numberInSurah}`]?.open && (() => {
                                    const t = tafsirState[`${surahData.number}:${ayah.numberInSurah}`];
                                    return (
                                      <div className={`mt-5 rounded-xl border ${borderColor} ${bgCard} p-4 sm:p-5 space-y-4 text-left`}>
                                        {t.loading && <p className={`text-sm font-bold ${textMuted}`} dir="ltr">Tafsir load ho rahi hai…</p>}
                                        {t.error && <p className="text-sm font-bold text-red-500" dir="ltr">Tafsir load nahi ho saki — internet check karke dobara try karein.</p>}
                                        {t.words?.length > 0 && (
                                          <div>
                                            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-500 mb-2" dir="ltr">Word by Word</p>
                                            <div className="flex flex-wrap gap-2" dir="rtl">
                                              {t.words.map((w) => (
                                                <span key={w.id} className={`inline-flex flex-col items-center px-2.5 py-1.5 rounded-lg border ${borderColor} ${bgCardLight}`}>
                                                  <span className={`font-arabic font-bold text-lg ${textColor}`}>{w.text_uthmani}</span>
                                                  <span className={`text-[10px] font-medium ${textMuted}`} dir="ltr">{w.translation?.text}</span>
                                                </span>
                                              ))}
                                            </div>
                                          </div>
                                        )}
                                        {t.muyassar && (
                                          <div>
                                            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-500 mb-1" dir="ltr">Tafsir Al-Muyassar (Arabic)</p>
                                            <p className={`font-arabic text-base leading-[2.1] text-right ${textColor}`} dir="rtl">{t.muyassar}</p>
                                          </div>
                                        )}
                                        {t.ibnKathir && (
                                          <div>
                                            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-500 mb-1" dir="ltr">Tafsir Ibn Kathir — Abridged (English)</p>
                                            <p className={`text-sm leading-relaxed ${textMuted}`} dir="ltr">{t.ibnKathir}</p>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })()}
                                </motion.div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className={`rounded-2xl border shadow-2xl p-6 sm:p-12 ${bgCardLight} ${borderColor}`}>
                            <div className={`font-arabic font-bold leading-[3.0] ${textColor} text-right break-words tracking-wide`} dir="rtl" style={{ fontSize: `${Math.max(fontSize, 30)}px` }}>
                              {getDisplayAyahs(surahData).map((ayah) => {
                                const cleanText = getCleanVerseText(ayah, surahData.number);
                                const isAyahActive = currentActiveAyahNumber === ayah.numberInSurah;
                                return (
                                  <span key={ayah.number} id={`ayah-${surahData.number}-${ayah.numberInSurah}`} className={`inline transition-colors ${isAyahActive ? 'text-amber-500 underline decoration-amber-500/50' : ''}`}>
                                    {cleanText}{' '}
                                    <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full border text-xs font-bold font-sans mx-1 align-middle ${
                                      isAyahActive ? 'bg-amber-500 text-white border-amber-400' : 'border-amber-500/40 text-amber-500 bg-amber-500/10'
                                    }`}>
                                      {ayah.numberInSurah}
                                    </span>{' '}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}

                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-[140] px-5 py-3 rounded-2xl bg-[#1a2e1a] text-white text-xs sm:text-sm font-bold shadow-2xl border border-amber-500/40 max-w-[92vw] text-center"
            dir="ltr"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}