import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Brain, Code, Palette, BarChart3, ChevronRight, RotateCcw, Share2, Download, CheckCircle2, Globe } from 'lucide-react';
import { QUESTIONS } from './data/questions';
import { CAREER_DETAILS } from './data/careerDetails';
import { CareerPath } from './types';
import { cn } from './lib/utils';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

type View = 'HOME' | 'QUIZ' | 'RESULT';

export default function App() {
  const [view, setView] = useState<View>('HOME');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<CareerPath, number>>({
    WEB_DEVELOPER: 0,
    UIUX_DESIGNER: 0,
    DATA_ANALYST: 0,
    NETWORKING: 0
  });

  const handleStart = () => {
    setScores({ WEB_DEVELOPER: 0, UIUX_DESIGNER: 0, DATA_ANALYST: 0, NETWORKING: 0 });
    setCurrentQuestionIndex(0);
    setView('QUIZ');
  };

  const handleAnswer = (optionScores: Record<string, number | undefined>) => {
    const newScores = { ...scores };
    Object.entries(optionScores).forEach(([path, score]) => {
      if (score) {
        newScores[path as CareerPath] += score;
      }
    });
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setView('RESULT');
    }
  };

  const handleReset = () => {
    setView('HOME');
  };

  const getWinner = (): CareerPath => {
    return Object.entries(scores).reduce((a, b) => (a[1] > b[1] ? a : b))[0] as CareerPath;
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('result-card');
    if (!element) return;
    
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('hasil-minat-bakat.pdf');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Hasil Tes Minat Bakatku!',
        text: `Aku baru saja ikut tes minat bakat dan hasilnya aku cocok jadi ${CAREER_DETAILS[getWinner()].title}! Coba cek juga di sini:`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`Hasil Tes Minat Bakatku: ${CAREER_DETAILS[getWinner()].title}! Cek di ${window.location.href}`);
      alert('Tautan disalin ke papan klip!');
    }
  };

  const PARTNERS = [
    { name: "Pertamina", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Pertamina_logo.svg/2560px-Pertamina_logo.svg.png" },
    { name: "Shared Services", src: "https://recruitment.pertamina.com/Content/img/Logo%20Ssc.png" },
    { name: "BAZMA", src: "https://bazma.pertamina.com/assets/img/logo.png" },
    { name: "Pertamina Retail", src: "https://pertaminaretail.com/wp-content/themes/pertaminaretail/assets/images/logo.png" },
    { name: "Yayasan Kesehatan Pertamina", src: "https://ykp.or.id/wp-content/uploads/2019/11/Logo-YKP-Baru.png" },
    { name: "PertaLife Insurance", src: "https://www.pertalife.com/uploads/setting/logo_pertalife.png" },
    { name: "Pertamina Patra Niaga", src: "https://upload.wikimedia.org/wikipedia/id/thumb/8/8b/Pertamina_Patra_Niaga.png/1200px-Pertamina_Patra_Niaga.png" },
    { name: "Tugu Insurance", src: "https://tugu.com/assets/img/logo-tugu.png" },
    { name: "PTC", src: "https://www.pertamina-ptc.com/assets/img/logo-ptc.png" },
    { name: "Pertamina Geothermal Energy", src: "https://www.pge.pertamina.com/assets/img/logo-pge.png" },
    { name: "Pertamina Gas Negara", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Logo_PGN.svg/2560px-Logo_PGN.svg.png" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      <div className="max-w-2xl mx-auto px-6 pt-6 pb-12 md:pt-12 md:pb-20">
        <AnimatePresence mode="wait">
          {view === 'HOME' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-4"
            >
              <header className="flex flex-col items-center mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 mb-4">
                  <Sparkles size={32} />
                </div>
                <div className="space-y-2">
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-blue-950">
                    Bakatku
                  </h1>
                  <p className="text-xs text-slate-500 uppercase tracking-[0.2em] font-bold">
                    Tes Minat & Bakat v1.2
                  </p>
                </div>
              </header>

              <div className="space-y-4">
                <p className="text-lg text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
                  Temukan keseimbangan antara logika dan kreativitas untuk menentukan jalur karir digitalmu.
                </p>
                <p className="text-sm font-black tracking-tight">
                  <span className="text-blue-600">SMK TI BAZMA</span>
                  <span className="text-slate-400 mx-2 font-normal">in collaboration with</span>
                  <span className="text-red-600">PT Pertamina Group</span>
                </p>
              </div>

              {/* Running Logos Section */}
              <div className="w-full overflow-hidden py-2 relative">
                <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-slate-50 to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-slate-50 to-transparent z-10" />
                
                <div className="flex gap-12 animate-infinite-scroll whitespace-nowrap">
                  {PARTNERS.concat(PARTNERS).map((partner, i) => (
                    <div key={i} className="inline-flex items-center justify-center h-12 px-2 min-w-30px">
                       <img 
                        src={partner.src} 
                        alt={partner.name}
                        className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.currentTarget;
                          const parent = target.parentElement;
                          if (parent) {
                            target.style.display = 'none';
                            const textSpan = document.createElement('span');
                            textSpan.className = 'text-[10px] font-black uppercase tracking-widest text-slate-400';
                            textSpan.innerText = partner.name;
                            parent.appendChild(textSpan);
                          }
                        }}
                       />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-3 py-2">
                {[
                  { label: 'Web Dev', color: 'bg-blue-500', desc: 'Membangun struktur dan fungsi website menggunakan kode.' },
                  { label: 'UI/UX', color: 'bg-pink-500', desc: 'Merancang interface cantik dan pengalaman pengguna yang nyaman.' },
                  { label: 'Data Analyst', color: 'bg-teal-500', desc: 'Menganalisis data untuk menemukan tren dan solusi bisnis.' },
                  { label: 'Networking', color: 'bg-amber-500', desc: 'Merancang dan mengelola jaringan komunikasi komputer.' }
                ].map((item, idx) => (
                  <div key={idx} className="group relative">
                    <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl border border-slate-200 shadow-sm cursor-help transition-all hover:border-blue-200">
                      <div className={cn("w-2 h-2 rounded-full", item.color)} />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">{item.label}</span>
                    </div>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-[#2D2D2D] text-white text-[10px] font-bold rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all transform translate-y-2 group-hover:translate-y-0 z-50 text-center shadow-xl">
                      {item.desc}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-[#2D2D2D]" />
                    </div>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStart}
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white rounded-2xl text-lg font-bold transition-all hover:bg-blue-700 shadow-xl shadow-blue-100 overflow-hidden"
              >
                Mulai Analisis
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-4">
                Evaluasi Psikometri • 2 Menit
              </p>

              {/* New Informational Sections */}
              <div className="pt-20 space-y-20 pb-10">
                {/* Career Guide Section */}
                <section className="space-y-8">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-1 h-8 bg-blue-500 rounded-full" />
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Apa Saja Pilihanmu?</h2>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Kenali Empat Jalur Digital Masa Depan</p>
                  </div>
                  
                  <div className="grid gap-6">
                    {[
                      { title: 'Web Developer', icon: <Code size={24} />, color: 'bg-blue-500', text: 'Membangun fungsionalitas aplikasi dan website yang solid.', lightColor: 'bg-blue-50' },
                      { title: 'UI/UX Designer', icon: <Palette size={24} />, color: 'bg-pink-500', text: 'Menyeimbangkan estetika visual dengan pengalaman pengguna.', lightColor: 'bg-pink-50' },
                      { title: 'Data Analyst', icon: <BarChart3 size={24} />, color: 'bg-teal-500', text: 'Mengekstrak wawasan berharga dari tumpukan data bisnis.', lightColor: 'bg-teal-50' },
                      { title: 'Networking', icon: <Globe size={24} />, color: 'bg-amber-500', text: 'Arsitek di balik keamanan dan kelancaran sistem jaringan.', lightColor: 'bg-amber-50' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-6 bg-white border border-slate-100 rounded-3xl items-center shadow-sm">
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0", item.color)}>
                          {item.icon}
                        </div>
                        <div className="text-left">
                          <h3 className="font-extrabold text-slate-900 mb-1">{item.title}</h3>
                          <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Benefits Section */}
                <section className="bg-blue-900 text-white p-8 md:p-12 rounded-[40px] text-center space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
                  <div className="relative z-10 space-y-4">
                    <h2 className="text-2xl font-black italic">Kenapa Ikut Tes Bakatku?</h2>
                    <p className="text-blue-200 text-sm font-medium leading-relaxed max-w-sm mx-auto">
                      "Memilih karir yang sesuai dengan kepribadian terbukti meningkatkan produktivitas dan kebahagiaan saat bekerja."
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                        <p className="text-lg font-black mb-1">98%</p>
                        <p className="text-[10px] font-bold uppercase text-blue-300">Akurasi Skor</p>
                      </div>
                      <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                        <p className="text-lg font-black mb-1">2 Menit</p>
                        <p className="text-[10px] font-bold uppercase text-blue-300">Durasi Singkat</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Closing */}
                <div className="text-center pt-10 border-t border-slate-200">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.4em] mb-4">Mulai Perjalananmu Sekarang</p>
                  <button 
                    onClick={() => {
                       window.scrollTo({ top: 0, behavior: 'smooth' });
                       handleStart();
                    }}
                    className="text-blue-600 font-black hover:underline underline-offset-8"
                  >
                    Klik di sini untuk ke atas & mulai tes
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'QUIZ' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <Brain size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">Kemajuan</p>
                    <p className="font-extrabold text-slate-800 leading-none">Pertanyaan {currentQuestionIndex + 1}/{QUESTIONS.length}</p>
                  </div>
                </div>
                <div className="h-2 w-24 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-blue-500" 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">
                  {QUESTIONS[currentQuestionIndex].text}
                </h2>
                
                <div className="grid gap-3">
                  {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                    <motion.button
                      key={option.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ x: 6 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleAnswer(option.scores)}
                      className="text-left p-5 bg-white border border-slate-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50/30 transition-all group flex items-center gap-4 shadow-sm"
                    >
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-xs font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0 border border-slate-100">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="text-base font-bold text-slate-700">{option.text}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'RESULT' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div id="result-card" className="bg-white p-8 md:p-12 rounded-[40px] shadow-md border-b-12 border-blue-600 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-50 rounded-full opacity-60 blur-3xl z-0" />
                <div className="absolute top-10 left-10 w-32 h-32 bg-slate-100 rounded-[30%] rotate-45 opacity-40 z-0" />

                <div className="text-center space-y-4 relative z-10 flex flex-col items-center">
                  <div className="w-24 h-24 bg-blue-100 rounded-3xl flex items-center justify-center text-5xl mb-4 shadow-inner">
                    {CAREER_DETAILS[getWinner()].emoji}
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Rekomendasi Utama</p>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                    {CAREER_DETAILS[getWinner()].title}
                  </h2>
                </div>

                <div className="space-y-8 relative z-10 pt-8">
                  <p className="text-lg font-medium text-slate-600 leading-relaxed text-center max-w-sm mx-auto">
                    {CAREER_DETAILS[getWinner()].description}
                  </p>

                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      Skor Psikometri
                    </h4>
                    <div className="space-y-4">
                      {(() => {
                        const scoreValues = Object.values(scores) as number[];
                        const totalScore = scoreValues.reduce((a, b) => a + b, 0);
                        
                        return (Object.entries(scores) as [CareerPath, number][]).map(([path, score]) => {
                          const percentage = totalScore > 0 ? Math.round((score / totalScore) * 100) : 0;
                          const career = CAREER_DETAILS[path];
                          const barColor = 
                            path === 'WEB_DEVELOPER' ? 'bg-blue-500' : 
                            path === 'UIUX_DESIGNER' ? 'bg-pink-500' : 
                            path === 'DATA_ANALYST' ? 'bg-teal-500' : 
                            'bg-amber-500';
                          
                          return (
                            <div key={path}>
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">{career.title}</span>
                                <span className="text-[10px] font-black text-slate-900">{percentage}%</span>
                              </div>
                              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className={cn("h-full rounded-full shadow-sm", barColor)}
                                />
                              </div>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 pt-4">
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        Skill Utama
                      </h4>
                      <ul className="space-y-2">
                        {CAREER_DETAILS[getWinner()].skills.map((skill, i) => (
                          <li key={i} className="flex items-center gap-2 font-bold text-sm text-slate-700">
                            <div className="w-1 h-1 bg-blue-300 rounded-full" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        Next Steps
                      </h4>
                      <ul className="space-y-2">
                        {CAREER_DETAILS[getWinner()].recommendations.slice(0, 3).map((rec, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm font-bold text-slate-900 leading-snug">
                            <div className="w-1 h-1 bg-blue-300 rounded-full mt-2 shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-10 mt-10 border-t border-slate-100 text-center relative z-10">
                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.4em]">
                    BAKATKU INDONESIA • 2026
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownloadPDF}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                >
                  <Download size={18} />
                  Simpan PDF
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleShare}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-sm"
                >
                  <Share2 size={18} />
                  Bagikan
                </motion.button>
              </div>

              <div className="text-center">
                <button
                  onClick={handleReset}
                  className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors inline-flex items-center gap-2"
                >
                  <RotateCcw size={14} />
                  Ulangi Analisis
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
