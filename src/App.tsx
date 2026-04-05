import React, { useState, useEffect } from 'react';
import { ArrowRight, AlertTriangle, CheckCircle2, AlertCircle, Info, Clock, MapPin, Beaker, ShieldAlert, HeartPulse, Brain, Zap, BookOpen, FlaskConical } from 'lucide-react';
import { substancesList, detailedData } from './data';

const WorldMap = ({ locationCoords }: { locationCoords: { top: string, left: string }[] }) => (
  <div className="relative w-full max-w-2xl mx-auto aspect-[2/1] opacity-90 mt-8">
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" 
      alt="World Map" 
      className="w-full h-full object-contain filter invert opacity-30" 
      referrerPolicy="no-referrer"
    />
    {locationCoords.map((coord, i) => (
      <div 
        key={i} 
        className="absolute w-4 h-4 bg-rose-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(244,63,94,1)]" 
        style={{ top: coord.top, left: coord.left, transform: 'translate(-50%, -50%)' }} 
      />
    ))}
  </div>
);

const ComplexityBar = ({ level }: { level: number }) => {
  // level from 1 to 5
  return (
    <div className="flex gap-2 mt-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div 
          key={i} 
          className={`h-3 flex-1 rounded-full ${i <= level ? (level > 3 ? 'bg-rose-500' : level > 2 ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-white/10'}`}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [selectedSubstance, setSelectedSubstance] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedSubstance]);

  if (selectedSubstance) {
    const substance = substancesList.find(s => s.id === selectedSubstance);
    const data = detailedData[selectedSubstance];

    if (!substance || !data) return null;

    // Determine complexity level based on text (hacky but works without changing data.ts if we don't want to)
    let compLevel = 3;
    if (data.production.complexity.includes('גבוהה ביותר')) compLevel = 5;
    else if (data.production.complexity.includes('גבוהה')) compLevel = 4;
    else if (data.production.complexity.includes('בינונית')) compLevel = 3;
    else if (data.production.complexity.includes('נמוכה')) compLevel = 1;

    return (
      <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-rose-500/30" dir="rtl">
        {/* Sticky Nav - Liquid Glass */}
        <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-2xl border-b border-white/5 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <button 
              onClick={() => setSelectedSubstance(null)}
              className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors text-lg font-medium bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full backdrop-blur-md"
            >
              <ArrowRight className="w-5 h-5" />
              חזרה
            </button>
            <div className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
              <span>{substance.hebrewName}</span>
              <span className="text-zinc-500 font-medium">|</span>
              <span className="text-zinc-400 font-bold">{substance.name}</span>
            </div>
          </div>
        </nav>

        {/* Hero Section - Theme Color */}
        <section className={`relative pt-24 pb-32 px-4 sm:px-6 overflow-hidden ${substance.sectionBg}`}>
          <div className={`absolute inset-0 opacity-20 ${substance.bg} blur-3xl`} />
          <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-right">
              <div className="text-8xl md:text-9xl mb-6 drop-shadow-2xl animate-bounce-slow">{substance.emoji}</div>
              <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-zinc-400">
                {substance.name}
              </h1>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-300 mb-10">{substance.hebrewName}</h2>
              
              <div className="bg-black/40 rounded-3xl p-6 sm:p-8 inline-block backdrop-blur-xl shadow-2xl">
                <p className="text-zinc-400 text-sm sm:text-lg font-medium mb-4 uppercase tracking-widest">מוכר גם בשמות:</p>
                <div className="flex flex-wrap gap-2 sm:gap-3 justify-center md:justify-start">
                  {substance.nicknames.map(nick => (
                    <span key={nick} className="px-4 py-2 bg-white/10 text-white rounded-full text-lg sm:text-xl font-medium backdrop-blur-md">
                      {nick}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-md mt-8 md:mt-0 flex justify-center">
              {/* Circular image placement without borders */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden flex items-center justify-center bg-black/20 backdrop-blur-md shadow-2xl">
                <img 
                  src={data.moleculeImg} 
                  alt={`${substance.name} molecule`} 
                  className="w-[120%] h-[120%] object-cover filter invert opacity-80 mix-blend-screen"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactions Section - Theme Color */}
        <section className={`py-24 sm:py-32 px-4 sm:px-6 ${substance.sectionBg}`}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center justify-center gap-6 mb-16 sm:mb-20">
              <FlaskConical className="w-16 h-16 sm:w-20 sm:h-20 text-white opacity-80" />
              <h3 className="text-4xl sm:text-5xl md:text-7xl font-black text-center">החלטתם לערבב?</h3>
            </div>
            
            <div className="space-y-12">
              {/* Low Risk */}
              {data.interactions.lowRisk.length > 0 && (
                <div>
                  <div className="flex items-center gap-4 mb-6 sm:mb-8">
                    <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-500" />
                    <h4 className="text-2xl sm:text-3xl font-bold text-emerald-500">סיכון נמוך / סינרגיה</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {data.interactions.lowRisk.map((item: any) => (
                      <div key={item.name} className="bg-emerald-500/20 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl">
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-3xl sm:text-4xl">{item.emoji}</span>
                          <span className="text-2xl sm:text-3xl font-bold text-emerald-50">{item.name}</span>
                        </div>
                        <p className="text-lg sm:text-xl text-emerald-100/90 font-light leading-relaxed text-right">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Caution */}
              {data.interactions.caution.length > 0 && (
                <div>
                  <div className="flex items-center gap-4 mb-6 sm:mb-8">
                    <AlertCircle className="w-8 h-8 sm:w-10 sm:h-10 text-amber-500" />
                    <h4 className="text-2xl sm:text-3xl font-bold text-amber-500">זהירות נדרשת</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {data.interactions.caution.map((item: any) => (
                      <div key={item.name} className="bg-amber-500/20 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl">
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-3xl sm:text-4xl">{item.emoji}</span>
                          <span className="text-2xl sm:text-3xl font-bold text-amber-50">{item.name}</span>
                        </div>
                        <p className="text-lg sm:text-xl text-amber-100/90 font-light leading-relaxed text-right">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dangerous */}
              {data.interactions.dangerous.length > 0 && (
                <div>
                  <div className="flex items-center gap-4 mb-6 sm:mb-8">
                    <AlertTriangle className="w-8 h-8 sm:w-10 sm:h-10 text-rose-500" />
                    <h4 className="text-2xl sm:text-3xl font-bold text-rose-500">סכנת חיים</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {data.interactions.dangerous.map((item: any) => (
                      <div key={item.name} className="bg-rose-500/20 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl">
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-3xl sm:text-4xl">{item.emoji}</span>
                          <span className="text-2xl sm:text-3xl font-bold text-rose-50">{item.name}</span>
                        </div>
                        <p className="text-lg sm:text-xl text-rose-100/90 font-light leading-relaxed text-right">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Intro / History - Black */}
        <section className="py-24 sm:py-32 px-4 sm:px-6 bg-black">
          <div className="max-w-4xl mx-auto text-center md:text-right">
            <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 mx-auto md:mx-0 text-zinc-600 mb-6 sm:mb-8" />
            <p className="text-2xl sm:text-3xl md:text-5xl font-light leading-relaxed text-zinc-300 text-right">
              {data.history}
            </p>
          </div>
        </section>

        {/* Brain Chemistry - Black */}
        <section className="py-24 sm:py-32 px-4 sm:px-6 bg-black">
          <div className="max-w-6xl mx-auto">
            <div className="text-center md:text-right mb-16 sm:mb-20">
              <Brain className="w-16 h-16 sm:w-20 sm:h-20 mx-auto md:mx-0 text-zinc-500 mb-6 sm:mb-8" />
              <h3 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8">איך זה משפיע על המוח?</h3>
              <p className="text-xl sm:text-2xl md:text-3xl text-zinc-400 max-w-4xl leading-relaxed text-right">
                {data.brain.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {data.brain.chemicals.map((chem: any) => (
                <div key={chem.name} className="bg-white/5 rounded-[2.5rem] p-8 sm:p-10 backdrop-blur-xl shadow-2xl flex flex-col items-center md:items-start text-center md:text-right">
                  <div className="h-32 sm:h-40 flex items-center justify-center mb-6 sm:mb-8 w-full">
                    <img src={chem.img} alt={chem.name} className="max-h-full filter invert opacity-80 mix-blend-screen" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">{chem.name}</h4>
                  <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed text-right">{chem.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Harm Reduction - Theme Color */}
        <section className={`py-24 sm:py-32 px-4 sm:px-6 ${substance.sectionBg}`}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center md:text-right mb-16 sm:mb-24">
              <ShieldAlert className="w-16 h-16 sm:w-20 sm:h-20 mx-auto md:mx-0 text-white opacity-80 mb-6 sm:mb-8" />
              <h3 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8">מזעור נזקים</h3>
              <p className="text-xl sm:text-2xl text-zinc-300 text-right">איך לעבור את החוויה בצורה הבטוחה ביותר.</p>
            </div>

            {/* Progress Bar Style Harm Reduction */}
            <div className="relative">
              {/* Vertical Line for Desktop */}
              <div className="hidden md:block absolute top-0 bottom-0 right-[3.5rem] w-1 bg-white/10 rounded-full" />

              <div className="space-y-16 sm:space-y-24">
                {/* Prep */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12">
                  <div className="flex items-center md:items-start gap-4 md:w-48 flex-shrink-0 z-10">
                    <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(99,102,241,0.5)]">🌅</div>
                    <h4 className="text-3xl sm:text-4xl font-bold text-white md:hidden">לפני</h4>
                  </div>
                  <div className="bg-indigo-900/40 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 shadow-2xl flex-1">
                    <h4 className="hidden md:block text-3xl sm:text-4xl font-bold text-indigo-300 mb-8">לפני (הכנה)</h4>
                    <ul className="space-y-6 sm:space-y-8">
                      {data.harmReduction.prep.map((item: any, i: number) => (
                        <li key={i} className="text-xl sm:text-2xl md:text-3xl text-indigo-50 font-light leading-relaxed flex items-start gap-4 text-right">
                          <span className="text-2xl sm:text-3xl mt-1">{item.emoji}</span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* During */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12">
                  <div className="flex items-center md:items-start gap-4 md:w-48 flex-shrink-0 z-10">
                    <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(245,158,11,0.5)]">⏳</div>
                    <h4 className="text-3xl sm:text-4xl font-bold text-white md:hidden">בזמן</h4>
                  </div>
                  <div className="bg-amber-900/40 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 shadow-2xl flex-1">
                    <h4 className="hidden md:block text-3xl sm:text-4xl font-bold text-amber-300 mb-8">בזמן ההשפעה</h4>
                    <ul className="space-y-6 sm:space-y-8">
                      {data.harmReduction.during.map((item: any, i: number) => (
                        <li key={i} className="text-xl sm:text-2xl md:text-3xl text-amber-50 font-light leading-relaxed flex items-start gap-4 text-right">
                          <span className="text-2xl sm:text-3xl mt-1">{item.emoji}</span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* After */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12">
                  <div className="flex items-center md:items-start gap-4 md:w-48 flex-shrink-0 z-10">
                    <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(20,184,166,0.5)]">🛌</div>
                    <h4 className="text-3xl sm:text-4xl font-bold text-white md:hidden">אחרי</h4>
                  </div>
                  <div className="bg-teal-900/40 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 shadow-2xl flex-1">
                    <h4 className="hidden md:block text-3xl sm:text-4xl font-bold text-teal-300 mb-8">ביום שאחרי</h4>
                    <ul className="space-y-6 sm:space-y-8">
                      {data.harmReduction.after.map((item: any, i: number) => (
                        <li key={i} className="text-xl sm:text-2xl md:text-3xl text-teal-50 font-light leading-relaxed flex items-start gap-4 text-right">
                          <span className="text-2xl sm:text-3xl mt-1">{item.emoji}</span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Dangers */}
              <div className="mt-16 sm:mt-24 bg-rose-950/40 backdrop-blur-xl border-2 border-rose-500 rounded-[3rem] p-8 sm:p-12 md:p-16 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
                <div className="flex items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
                  <HeartPulse className="w-12 h-12 sm:w-16 sm:h-16 text-rose-500" />
                  <h4 className="text-3xl sm:text-4xl md:text-5xl font-black text-rose-500">סכנות מרכזיות</h4>
                </div>
                <ul className="space-y-6 sm:space-y-8">
                  {data.harmReduction.dangers.map((item: any, i: number) => (
                    <li key={i} className="text-xl sm:text-2xl md:text-3xl font-light leading-relaxed flex items-start gap-4 text-right">
                      <span className="text-2xl sm:text-3xl mt-1">{item.emoji}</span>
                      <span className="text-rose-100/90">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Production - Black */}
        <section className="py-24 sm:py-32 px-4 sm:px-6 bg-black">
          <div className="max-w-6xl mx-auto">
            <div className="text-center md:text-right mb-16 sm:mb-20">
              <Beaker className="w-16 h-16 sm:w-20 sm:h-20 mx-auto md:mx-0 text-zinc-500 mb-6 sm:mb-8" />
              <h3 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8">איך זה מיוצר?</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">
              <div className="space-y-10 sm:space-y-12">
                <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/5">
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-4 flex items-center gap-3">
                    <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500" /> רמת מורכבות
                  </h4>
                  <ComplexityBar level={compLevel} />
                  <p className="text-xl sm:text-2xl text-zinc-300 font-light leading-relaxed mt-6 text-right">{data.production.complexity}</p>
                </div>
                <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/5">
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-4 flex items-center gap-3">
                    <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500" /> זמן ייצור
                  </h4>
                  <p className="text-xl sm:text-2xl text-zinc-300 font-light leading-relaxed text-right">{data.production.time}</p>
                </div>
                <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/5">
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-6 flex items-center gap-3">
                    <Beaker className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500" /> חומרי גלם מרכזיים
                  </h4>
                  <div className="space-y-4 sm:space-y-6">
                    {data.production.ingredients.map((ing: any) => (
                      <div key={ing.name} className="bg-black/60 p-4 sm:p-6 rounded-2xl border border-white/5">
                        <h5 className="text-xl sm:text-2xl font-bold text-white mb-2 text-right">{ing.name}</h5>
                        <p className="text-lg sm:text-xl text-zinc-400 font-light text-right">{ing.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900/50 backdrop-blur-xl rounded-[3rem] p-6 sm:p-10 flex flex-col items-center justify-center shadow-2xl border border-white/5">
                <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-rose-500 mb-6" />
                <h4 className="text-3xl sm:text-4xl font-bold text-white mb-6 text-center">{data.production.location}</h4>
                <p className="text-lg sm:text-xl text-zinc-300 font-light text-center leading-relaxed mb-8 sm:mb-10 max-w-md">
                  {data.production.locationDesc}
                </p>
                
                {/* SVG World Map */}
                <WorldMap locationCoords={data.production.mapCoords} />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 text-center bg-black">
          <p className="text-zinc-500 font-medium text-sm sm:text-base">מידע זה נועד למטרות מזעור נזקים בלבד.</p>
        </footer>
      </div>
    );
  }

  // Landing Page
  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-white/30" dir="rtl">
      <header className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter mb-6 sm:mb-8 bg-clip-text text-transparent bg-gradient-to-br from-white to-zinc-500">
          דעו מה אתם לוקחים.
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-zinc-400 font-light leading-relaxed">
          מידע אובייקטיבי, מדעי וללא שיפוטיות על חומרים פסיכואקטיביים נפוצים. 
          המטרה שלנו היא מזעור נזקים ושמירה על חיים.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 sm:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {substancesList.map((substance) => (
            <button
              key={substance.id}
              onClick={() => setSelectedSubstance(substance.id)}
              className={`group relative overflow-hidden rounded-[2.5rem] p-6 sm:p-8 text-center transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-white/10 ${substance.bg}`}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 group-hover:bg-black/20" />
              
              <div className="relative z-10 flex flex-col h-full items-center">
                <div className="text-7xl sm:text-8xl md:text-9xl mb-8 sm:mb-10 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 drop-shadow-2xl">
                  {substance.emoji}
                </div>
                
                <div className="mt-auto flex flex-col items-center">
                  <h2 className={`text-4xl sm:text-5xl md:text-6xl font-black mb-2 ${substance.text} tracking-tight drop-shadow-md`}>
                    {substance.name}
                  </h2>
                  <h3 className={`text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 ${substance.text} opacity-90 drop-shadow-md`}>
                    {substance.hebrewName}
                  </h3>
                  
                  <div className="space-y-2 sm:space-y-3 text-center">
                    <p className={`text-sm sm:text-base font-medium uppercase tracking-widest ${substance.text} opacity-80`}>
                      מוכר גם בשמות:
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {substance.nicknames.map((nick, index) => (
                        <span key={nick} className={`text-base sm:text-lg font-medium ${substance.text}`}>
                          {nick}{index < substance.nicknames.length - 1 ? ' • ' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
