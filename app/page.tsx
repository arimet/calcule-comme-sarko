'use client';

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [inputValue, setInputValue] = useState<string>('');
  const [unit, setUnit] = useState<'annee' | 'jour' | 'heure' | 'minute'>('annee');
  const [result, setResult] = useState<string>('');

  const SARKO_RATIO = 21 / 1825;

  const calculateSarkoTime = () => {
    if (!inputValue) return;
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult("Veuillez entrer un nombre valide");
      return;
    }

    let daysInput = 0;
    if (unit === 'annee') {
      daysInput = value * 365;
    } else if (unit === 'jour') {
      daysInput = value;
    } else if (unit === 'heure') {
      daysInput = value / 24;
    } else if (unit === 'minute') {
      daysInput = value / (24 * 60);
    }

    const sarkoEquivalent = daysInput * SARKO_RATIO;

    if (unit === 'minute') {
      const seconds = sarkoEquivalent * 24 * 60 * 60;
      setResult(`${seconds.toFixed(1)} secondes`);
    } else if (sarkoEquivalent < 1) {
      const hours = sarkoEquivalent * 24;
      if (hours < 1) {
        const minutes = hours * 60;
        setResult(`${minutes.toFixed(0)} minutes`);
      } else {
        setResult(`${hours.toFixed(1)} heures`);
      }
    } else if (sarkoEquivalent < 7) {
      setResult(`${sarkoEquivalent.toFixed(1)} jours`);
    } else if (sarkoEquivalent < 30) {
      const weeks = sarkoEquivalent / 7;
      setResult(`${weeks.toFixed(1)} semaines`);
    } else if (sarkoEquivalent < 365) {
      const months = sarkoEquivalent / 30;
      setResult(`${months.toFixed(1)} mois`);
    } else {
      const resultYears = sarkoEquivalent / 365;
      setResult(`${resultYears.toFixed(1)} années`);
    }
  };

  const eggCookingTimeSeconds = 10 * 60; // 600 secondes
  const sarkoEggSeconds = eggCookingTimeSeconds * SARKO_RATIO;

  const [sarkoIndex, setSarkoIndex] = useState(0);
  const sarkoImages = ["/sarko-1.jpg", "/sarko-2.jpg"];
  useEffect(() => {
    const timer = setTimeout(() => {
      setSarkoIndex((prev) => (prev + 1) % sarkoImages.length);
    }, 5000); // durée d'affichage plus lente
    return () => clearTimeout(timer);
  }, [sarkoIndex, sarkoImages.length]);

  return (
  <div className="min-h-screen bg-linear-to-br from-indigo-950 via-purple-900 to-pink-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <main className="container mx-auto max-w-5xl px-4 py-8 md:py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <div className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-lg rounded-full border border-white/20">
            <span className="text-white/90 text-sm font-medium">⚖️ Justice à la française</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Le Calculateur
            <span className="block bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
              Sarko
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
            Parce que <span className="font-bold text-yellow-300">5 ans</span> = <span className="font-bold text-yellow-300">3 semaines</span> selon la justice française 🇫🇷
          </p>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div className="group  rounded-3xl  transition-all duration-300 flex justify-center">
            <div className="bg-linear-to-br from-gray-50 to-gray-100 rounded-3xl p-6 md:p-8 flex justify-center">
              <div className="relative bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl overflow-hidden flex items-center justify-center" style={{ width: '400px', height: '500px' }}>
                {sarkoImages.map((img, i) => (
                  <Image
                    key={img}
                    src={img}
                    alt={`Sarko ${i + 1}`}
                    fill
                    className={`object-contain transition-opacity duration-1000 ${sarkoIndex === i ? 'opacity-100' : 'opacity-0'}`}
                    sizes="400px"
                    priority={i === 0}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-linear-to-br from-white/95 to-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-1 border border-white/20">
            <div className="bg-white rounded-3xl p-6 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl">
                  🧮
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-gray-800">
                  Calculateur de Temps
                </h2>
              </div>
              
              <p className="text-gray-600 mb-8 text-lg">
                Convertissez n&apos;importe quelle durée selon le célèbre <span className="font-bold text-purple-600">ratio Sarko</span>
              </p>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="value" className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                    Durée théorique (en {unit === 'annee' ? 'années' : unit === 'jour' ? 'jours' : unit === 'heure' ? 'heures' : 'minutes'})
                  </label>
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <input
                        id="value"
                        type="number"
                        step="0.01"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={unit === 'annee' ? 'Ex: 5' : unit === 'jour' ? 'Ex: 21' : unit === 'heure' ? 'Ex: 48' : 'Ex: 10'}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 text-gray-900 text-xl font-semibold transition-all outline-none bg-gray-50"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                        📅
                      </div>
                    </div>
                    <select
                      value={unit}
                      onChange={e => setUnit(e.target.value as 'annee' | 'jour' | 'heure' | 'minute')}
                      className="px-4 py-2 border-2 border-gray-200 rounded-2xl bg-gray-50 text-gray-900 font-semibold text-lg focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                    >
                      <option value="annee">Année(s)</option>
                      <option value="jour">Jour(s)</option>
                      <option value="heure">Heure(s)</option>
                      <option value="minute">Minute(s)</option>
                    </select>
                  </div>
                </div>
                
                <button
                  onClick={calculateSarkoTime}
                  className="w-full bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold py-5 px-8 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] text-xl active:scale-95"
                >
                  ✨ Calculer la durée réelle
                </button>
                
                {result && (
                  <div className="mt-8 p-8 bg-linear-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl animate-fade-in shadow-inner">
                    <p className="text-sm font-bold text-gray-600 mb-3 uppercase tracking-wider">
                      ⏱️ Durée réelle selon le ratio Sarko :
                    </p>
                    <p className="text-4xl md:text-5xl font-black bg-linear-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">
                      {result}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Fun Fact sur l'œuf - Design fun */}
          <div className="relative bg-linear-to-br from-yellow-400 via-orange-400 to-red-400 rounded-3xl shadow-2xl p-1 overflow-hidden group hover:shadow-orange-500/40 transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-r from-yellow-300/0 via-white/20 to-yellow-300/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            <div className="relative bg-linear-to-br from-yellow-400 to-orange-500 rounded-3xl p-6 md:p-10 text-white">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl md:text-7xl animate-bounce">🥚</div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-black mb-2">
                    Le Saviez-Vous ?
                  </h2>
                  <div className="w-24 h-1.5 bg-white/50 rounded-full"></div>
                </div>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/30">
                <p className="text-xl md:text-2xl leading-relaxed font-medium">
                  Pour cuire un œuf dur (10 minutes normalement), il faudrait le laisser{' '}
                  <span className="inline-block bg-white text-orange-600 px-4 py-2 rounded-xl font-black text-3xl md:text-4xl shadow-lg transform hover:scale-110 transition-transform">
                    {sarkoEggSeconds.toFixed(0)} secondes
                  </span>{' '}
                  sur le feu selon le ratio Sarko ! 🔥
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer amélioré */}
        <div className="mt-16 text-center space-y-4">
          <div className="inline-block bg-white/10 backdrop-blur-lg rounded-2xl px-8 py-4 border border-white/20">
            <p className="text-white/80 text-sm font-medium">
              🎭 Une création satirique • Toute ressemblance avec la réalité serait purement fortuite
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs">
              Made by <a href="https://github.com/arimet" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white underline">Anthony RIMET</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
