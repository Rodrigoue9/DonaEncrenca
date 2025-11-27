import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Button from './components/Button';
import { AppStep, CheckInData, AnalysisResult } from './types';
import { analyzeGirlfriendStatus } from './services/geminiService';
import { Heart, Activity, Utensils, Smile, Send, Sparkles, AlertCircle } from 'lucide-react';

const INITIAL_DATA: CheckInData = {
  mood: 50,
  hunger: 50,
  stress: 50,
  love: 100,
  gossip: '',
};

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.INTRO);
  const [data, setData] = useState<CheckInData>(INITIAL_DATA);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [elusiveBtnPos, setElusiveBtnPos] = useState({ x: 0, y: 0 });
  const [showElusive, setShowElusive] = useState(false);

  // Handle Input Changes
  const handleRangeChange = (key: keyof CheckInData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setData(prev => ({ ...prev, [key]: parseInt(e.target.value) }));
  };

  const moveElusiveButton = () => {
    const randomX = Math.random() * 200 - 100; // -100 to 100
    const randomY = Math.random() * 200 - 100;
    setElusiveBtnPos({ x: randomX, y: randomY });
    setShowElusive(true);
  };

  const nextStep = () => {
    const steps = [
      AppStep.INTRO,
      AppStep.MOOD,
      AppStep.HUNGER,
      AppStep.LOVE,
      AppStep.GOSSIP,
      AppStep.ANALYZING,
    ];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      const next = steps[currentIndex + 1];
      setStep(next);
      if (next === AppStep.ANALYZING) {
        performAnalysis();
      }
    }
  };

  const performAnalysis = async () => {
    const res = await analyzeGirlfriendStatus(data);
    setResult(res);
    setStep(AppStep.RESULT);
  };

  const getEmojiForValue = (val: number, type: 'mood' | 'hunger') => {
    if (type === 'mood') {
      if (val < 20) return '🤬';
      if (val < 40) return '😢';
      if (val < 60) return '😐';
      if (val < 80) return '🙂';
      return '🥰';
    }
    if (type === 'hunger') {
      if (val < 30) return '🥗'; // Not hungry
      if (val < 70) return '🍟'; // Kinda hungry
      return '🦖'; // Monster hungry
    }
    return '🤔';
  };

  // Step Renderers
  const renderIntro = () => (
    <div className="text-center animate-float">
      <div className="bg-white p-4 rounded-full w-32 h-32 mx-auto mb-6 flex items-center justify-center shadow-xl shadow-rose-200">
        <span className="text-6xl">👩‍❤️‍👨</span>
      </div>
      <h1 className="text-4xl font-display font-bold text-rose-600 mb-4">
        Namorada Check-in <br/> <span className="text-2xl text-rose-400">Versão 3.0</span>
      </h1>
      <p className="text-gray-600 mb-8 max-w-xs mx-auto text-lg leading-relaxed">
        Bem-vinda, princesa! Vamos escanear seus níveis vitais para garantir que você receba a dose correta de mimos.
      </p>
      <Button onClick={nextStep}>
        Iniciar Scan <Activity className="w-5 h-5" />
      </Button>
    </div>
  );

  const renderMood = () => (
    <div className="text-center w-full max-w-md">
      <h2 className="text-3xl font-display font-bold text-rose-600 mb-8 flex items-center justify-center gap-2">
        <Smile className="w-8 h-8" /> Como estamos hoje?
      </h2>
      
      <div className="text-9xl mb-8 transition-all duration-300 transform hover:scale-110 cursor-default">
        {getEmojiForValue(data.mood, 'mood')}
      </div>

      <div className="px-8">
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={data.mood} 
          onChange={handleRangeChange('mood')}
          className="w-full h-4 bg-rose-200 rounded-lg appearance-none cursor-pointer emoji-slider"
        />
        <div className="flex justify-between text-rose-400 font-bold mt-2 text-sm">
          <span>Vou explodir</span>
          <span>Zen</span>
        </div>
      </div>

      <div className="mt-12">
        <Button onClick={nextStep}>Próximo</Button>
      </div>
    </div>
  );

  const renderHunger = () => (
    <div className="text-center w-full max-w-md">
      <h2 className="text-3xl font-display font-bold text-rose-600 mb-8 flex items-center justify-center gap-2">
        <Utensils className="w-8 h-8" /> Nível de Fome?
      </h2>
      
      <div className="text-9xl mb-8 animate-bounce-slow">
        {getEmojiForValue(data.hunger, 'hunger')}
      </div>

      <div className="px-8">
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={data.hunger} 
          onChange={handleRangeChange('hunger')}
          className="w-full h-4 bg-rose-200 rounded-lg appearance-none cursor-pointer emoji-slider"
        />
        <div className="flex justify-between text-rose-400 font-bold mt-2 text-sm">
          <span>De boa</span>
          <span>Devoro almas</span>
        </div>
      </div>

      <div className="mt-12">
        <Button onClick={nextStep}>Próximo</Button>
      </div>
    </div>
  );

  const renderLove = () => (
    <div className="text-center w-full max-w-md relative">
      <h2 className="text-3xl font-display font-bold text-rose-600 mb-8 flex items-center justify-center gap-2">
        <Heart className="w-8 h-8 fill-rose-500" /> Ama o namorado?
      </h2>
      
      <div className="flex flex-col gap-6 items-center">
        <Button onClick={() => {
            setData(prev => ({...prev, love: 100}));
            nextStep();
        }} className="w-64 text-xl py-6 animate-pulse">
          MUITO! Infinito! ❤️
        </Button>
        
        <div className="relative h-20 w-full flex justify-center items-center">
             <button
                onMouseEnter={moveElusiveButton}
                onClick={moveElusiveButton}
                className="bg-gray-300 text-gray-600 px-6 py-2 rounded-full font-bold text-sm absolute transition-all duration-100 ease-out"
                style={{
                    transform: showElusive ? `translate(${elusiveBtnPos.x}px, ${elusiveBtnPos.y}px)` : 'none',
                    opacity: 0.7
                }}
             >
                Só um pouquinho...
             </button>
        </div>
      </div>
      
      {showElusive && (
        <p className="text-xs text-rose-400 mt-4 italic">Ops, botão quebrado... 💅</p>
      )}
    </div>
  );

  const renderGossip = () => (
    <div className="text-center w-full max-w-md">
      <h2 className="text-3xl font-display font-bold text-rose-600 mb-4 flex items-center justify-center gap-2">
        <Sparkles className="w-8 h-8" /> Espaço da Fofoca
      </h2>
      <p className="text-gray-500 mb-6 text-sm">Algum babado? Algo te irritou? Ou só quer um doce?</p>
      
      <textarea
        className="w-full h-40 p-4 rounded-3xl border-2 border-rose-200 focus:border-rose-500 focus:ring focus:ring-rose-200 transition-all outline-none resize-none text-gray-700 bg-white/80"
        placeholder="Conte tudo aqui pro Dr. Amor..."
        value={data.gossip}
        onChange={(e) => setData(prev => ({ ...prev, gossip: e.target.value }))}
      />

      <div className="mt-8">
        <Button onClick={nextStep}>
            Gerar Diagnóstico <Send className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );

  const renderAnalyzing = () => (
    <div className="text-center">
      <div className="relative w-32 h-32 mx-auto mb-8">
        <div className="absolute inset-0 border-8 border-rose-100 rounded-full"></div>
        <div className="absolute inset-0 border-8 border-rose-500 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-4xl">🤖</div>
      </div>
      <h3 className="text-2xl font-bold text-rose-600 mb-2">Processando dados fofos...</h3>
      <p className="text-gray-500">Calculando nível de carência...</p>
    </div>
  );

  const renderResult = () => {
    if (!result) return null;
    return (
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-rose-100 overflow-hidden animate-float">
        <div className="bg-rose-500 p-6 text-white text-center">
            <h2 className="text-2xl font-display font-bold flex justify-center items-center gap-2">
                <Activity className="w-6 h-6" /> Relatório Médico
            </h2>
        </div>
        
        <div className="p-8 space-y-6">
            <div>
                <label className="text-xs uppercase tracking-wider text-gray-400 font-bold">Diagnóstico</label>
                <div className="text-xl font-bold text-rose-600 mt-1">{result.diagnosis}</div>
            </div>

            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100">
                <label className="text-xs uppercase tracking-wider text-rose-400 font-bold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Prescrição Urgente
                </label>
                <p className="text-gray-700 mt-2 font-medium leading-relaxed">
                    {result.prescription}
                </p>
            </div>

            <div className="pt-4 border-t border-gray-100 text-center">
                <p className="text-gray-500 italic text-sm">"{result.cuteNote}"</p>
            </div>

            <Button onClick={() => window.location.reload()} variant="secondary" className="w-full text-sm py-3 mt-4">
                Novo Check-in
            </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 relative flex flex-col items-center justify-center p-6 selection:bg-rose-200">
      <FloatingHearts />
      
      {/* Main Container */}
      <main className="z-10 w-full max-w-2xl flex flex-col items-center justify-center min-h-[60vh]">
        {step === AppStep.INTRO && renderIntro()}
        {step === AppStep.MOOD && renderMood()}
        {step === AppStep.HUNGER && renderHunger()}
        {step === AppStep.LOVE && renderLove()}
        {step === AppStep.GOSSIP && renderGossip()}
        {step === AppStep.ANALYZING && renderAnalyzing()}
        {step === AppStep.RESULT && renderResult()}
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 text-center w-full text-rose-300 text-xs z-10 opacity-60">
        Feito com ❤️ para a menina mais linda
      </footer>
    </div>
  );
};

export default App;