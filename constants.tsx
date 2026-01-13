
import React, { useState } from 'react';
import type { SlideContent } from './types';
import { CrownIcon } from './components/icons/CrownIcon';
import { HandsIcon } from './components/icons/HandsIcon';
import { HeartIcon } from './components/icons/HeartIcon';
import { BookIcon } from './components/icons/BookIcon';

// --- Reusable Modern Components ---

const SlideHeader: React.FC<{ title: string; subtitle?: string; step?: string }> = ({ title, subtitle, step }) => (
  <div className="w-full mb-20 animate-fade-in">
    <div className="flex items-center gap-4 mb-4">
      {step && <span className="bg-sky-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-sky-100">{step}</span>}
      <div className="h-[1px] flex-1 bg-slate-100"></div>
    </div>
    <h2 className="text-5xl font-black text-slate-800 tracking-tighter uppercase leading-none">{title}</h2>
    {subtitle && <p className="text-slate-400 font-semibold mt-3 text-lg">{subtitle}</p>}
  </div>
);

const ExpandableCard: React.FC<{ 
  title: string; 
  subtitle: string; 
  desc: string; 
  extraInfo: string[]; 
  color: string;
}> = ({ title, subtitle, desc, extraInfo, color }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const colorMap: Record<string, string> = {
    sky: 'border-sky-500 bg-sky-50/30',
    indigo: 'border-indigo-500 bg-indigo-50/30',
    slate: 'border-slate-800 bg-slate-50/30'
  };

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className={`cursor-pointer transition-all duration-700 rounded-[2.5rem] border-t-[8px] p-10 shadow-sm hover:shadow-2xl group relative overflow-hidden ${colorMap[color] || colorMap.sky} ${isExpanded ? 'scale-[1.03] shadow-2xl z-20 ring-4 ring-sky-50' : 'hover:-translate-y-3'}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-400 block mb-2">{subtitle}</span>
          <h3 className="text-3xl font-black text-slate-800 leading-tight">{title}</h3>
        </div>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isExpanded ? 'rotate-180 bg-slate-900 text-white' : 'bg-white text-slate-400 shadow-sm'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>
      
      <p className="text-slate-600 leading-relaxed text-base mb-4 font-medium">{desc}</p>
      
      <div className={`transition-all duration-700 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[800px] opacity-100 mt-8' : 'max-h-0 opacity-0'}`}>
        <div className="pt-8 border-t border-slate-200 space-y-4">
          <p className="font-black text-[10px] text-sky-500 uppercase tracking-[0.3em] mb-6">Información Ampliada:</p>
          {extraInfo.map((info, i) => (
            <div key={i} className="flex gap-4 items-start animate-fade-in translate-y-4" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="w-2 h-2 rounded-full bg-sky-500 mt-2 shrink-0 shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
              <p className="text-base text-slate-700 leading-relaxed font-medium">{info}</p>
            </div>
          ))}
        </div>
      </div>
      
      {!isExpanded && (
        <div className="flex items-center gap-2 mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] font-black text-sky-500 uppercase tracking-widest">Haz clic para leer más</span>
          <div className="h-[1px] w-8 bg-sky-200"></div>
        </div>
      )}
    </div>
  );
};

// --- Slides Content ---

const Slide1: React.FC = () => (
  <div className="w-full max-w-6xl animate-fade-in p-6 flex flex-col lg:flex-row items-center gap-16">
    <div className="flex-1 text-center lg:text-left">
      <span className="px-4 py-1.5 bg-sky-50 text-sky-600 rounded-xl text-xs font-black uppercase tracking-widest mb-6 inline-block">LTS · Módulo 1b</span>
      <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-slate-800 leading-[0.9] tracking-tighter">
        Los <br/> <span className="text-sky-500">Evangelios</span>
      </h1>
      <p className="text-xl text-slate-500 mt-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">Investigación de los testimonios oculares y la formación del canon del Nuevo Testamento.</p>
      <div className="mt-12 flex gap-4 justify-center lg:justify-start items-center">
        <div className="h-1 w-24 bg-sky-500 rounded-full"></div>
        <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Por Johnny Sangoquiza</span>
      </div>
    </div>
    <div className="flex-1 flex justify-center w-full">
      <div className="relative w-full max-w-lg">
        <div className="absolute -inset-10 bg-sky-100 blur-[80px] rounded-full opacity-30 animate-pulse"></div>
        <img 
          src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/ac80b0bd-85fd-4efa-8bd0-72d524cda9c7_rw_1920.png?h=9167e22f27073973645fafe3a82c4d48" 
          className="relative w-full h-auto rounded-[3.5rem] shadow-2xl border-[10px] border-white transform lg:rotate-3 transition-transform duration-700 hover:rotate-0" 
          alt="Evangelios Portada" 
        />
      </div>
    </div>
  </div>
);

const Slide2: React.FC = () => {
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const correctIndex = 0; // "Diligencia"

  return (
    <div className="w-full max-w-5xl animate-fade-in px-6 flex flex-col items-center">
      <SlideHeader title="Introducción" subtitle="La diligencia histórica de Lucas" step="PASO 01" />
      
      <div className="flex flex-col items-center gap-24 w-full">
        <div className="w-full max-w-5xl mt-8 aspect-video bg-slate-900 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.3)] border-[12px] border-white group relative mb-16">
          <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/xoVdvN3UYls?modestbranding=1&rel=0&showinfo=0" 
            title="Video Evangelios" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start w-full mb-12">
          <div className="space-y-10">
            <h3 className="text-4xl font-black text-slate-800 tracking-tighter">Investigación Diligente</h3>
            <div className="relative">
               <div className="absolute -left-6 top-0 bottom-0 w-1.5 bg-sky-500 rounded-full"></div>
               <p className="text-slate-600 leading-relaxed italic text-2xl font-semibold pl-6">
                  "Habiendo investigado con diligencia todas las cosas desde su origen, escribírtelas por orden..."
               </p>
            </div>
            <p className="text-slate-500 leading-relaxed text-xl font-medium">
              Lucas no solo escribió, él analizó. Su trabajo es el puente entre el evento y la historia documentada, buscando la verdad absoluta para Teófilo.
            </p>
          </div>
          
          <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-100 flex flex-col">
            <h4 className="font-black text-slate-800 text-xl mb-6">Actividad de Clase:</h4>
            <p className="text-slate-500 mb-8 font-medium">¿Qué término utiliza Lucas para describir su rigor al obtener información?</p>
            <div className="space-y-4 mb-8">
              {["Diligencia", "Intuición", "Revelación Directa"].map((opt, i) => (
                <button 
                  key={i} 
                  disabled={showFeedback}
                  onClick={() => setSelectedOpt(i)}
                  className={`w-full p-6 rounded-2xl text-left text-base font-black border-2 transition-all shadow-sm active:scale-95 flex justify-between items-center ${
                    selectedOpt === i 
                    ? 'border-sky-500 bg-sky-50 text-sky-600' 
                    : 'bg-white border-slate-100 hover:border-slate-300 text-slate-700'
                  } ${showFeedback && i === correctIndex ? 'ring-2 ring-green-500 border-green-500' : ''} 
                    ${showFeedback && selectedOpt === i && i !== correctIndex ? 'ring-2 ring-red-500 border-red-500' : ''}`}
                >
                  {opt}
                  {showFeedback && i === correctIndex && <span className="text-green-600">✓</span>}
                  {showFeedback && selectedOpt === i && i !== correctIndex && <span className="text-red-600">✗</span>}
                </button>
              ))}
            </div>

            {!showFeedback ? (
              <button 
                onClick={() => setShowFeedback(true)}
                disabled={selectedOpt === null}
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-sky-500 disabled:opacity-50 transition-all shadow-lg"
              >
                Verificar Respuesta
              </button>
            ) : (
              <div className={`p-6 rounded-2xl animate-fade-in ${selectedOpt === correctIndex ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'}`}>
                <p className={`font-black text-sm uppercase tracking-widest mb-2 ${selectedOpt === correctIndex ? 'text-green-700' : 'text-red-700'}`}>
                  {selectedOpt === correctIndex ? '¡Correcto!' : 'Respuesta Incorrecta'}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedOpt === correctIndex 
                    ? 'Lucas 1:3 especifica que investigó con "diligencia" desde el origen para dar certeza histórica.' 
                    : 'La respuesta correcta es "Diligencia". Lucas enfatiza el proceso de investigación y análisis riguroso.'}
                </p>
                <button onClick={() => {setShowFeedback(false); setSelectedOpt(null);}} className="mt-4 text-xs font-black text-sky-500 uppercase tracking-widest hover:underline">Reintentar</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide3: React.FC = () => (
  <div className="w-full max-w-6xl animate-fade-in p-6">
    <SlideHeader title="Etapas de Formación" subtitle="Del evento histórico al papiro sagrado" step="PASO 02" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      <ExpandableCard 
        color="sky"
        subtitle="Etapa 01 · 30-60 d.C."
        title="Crítica Formal"
        desc="El periodo de la comunicación oral, donde las historias se mantenían vivas en la voz de los testigos presenciales."
        extraInfo={[
          "Preservación de las 'logia' o dichos directos de Jesús.",
          "Las historias se adaptaban a las necesidades litúrgicas y pastorales de las iglesias locales.",
          "Existía un fuerte control comunitario sobre la veracidad de los relatos por parte de los apóstoles.",
          "Lucas 1:2: 'Tal como nos lo enseñaron los que desde el principio lo vieron'."
        ]}
      />
      <ExpandableCard 
        color="indigo"
        subtitle="Etapa 02 · 60-80 d.C."
        title="Crítica de Fuentes"
        desc="El momento en que se comienzan a organizar colecciones escritas de dichos, milagros y relatos de la pasión."
        extraInfo={[
          "Surgimiento de documentos tempranos compartidos entre iglesias, como la hipótesis de la 'Fuente Q'.",
          "Marcos se establece como la primera estructura narrativa completa y base literaria.",
          "Integración de 'Proto-evangelios' o notas de testigos oculares recopiladas por Lucas.",
          "Muchos intentaron 'poner en orden la historia' antes que los sinópticos finales."
        ]}
      />
      <ExpandableCard 
        color="slate"
        subtitle="Etapa 03 · 80-100 d.C."
        title="Crítica de Redacción"
        desc="Los evangelistas actúan como editores inspirados, organizando el material para sus audiencias."
        extraInfo={[
          "Mateo destaca la Realeza de Cristo para el lector judío, citando profecías cumplidas.",
          "Marcos enfatiza la acción inmediata y el servicio para el lector romano perseguido.",
          "Lucas resalta la compasión y la universalidad del mensaje para el mundo griego.",
          "Juan profundiza en la deidad eterna del Verbo encarnado para una audiencia universal."
        ]}
      />
    </div>
  </div>
);

const Slide4: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'info' | 'stats' | 'order'>('info');

  return (
    <div className="w-full max-w-6xl animate-fade-in p-6">
      <SlideHeader title="Relación Sinóptica" subtitle="Viendo los textos en paralelo" step="PASO 03" />
      
      <div className="bg-white rounded-[3.5rem] shadow-2xl border border-slate-100 overflow-hidden min-h-[600px] flex flex-col">
        <div className="flex bg-slate-50 p-2 gap-2">
          {(['info', 'stats', 'order'] as const).map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-5 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] transition-all ${activeTab === tab ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-white hover:text-slate-800'}`}
            >
              {tab === 'info' ? 'Fenómeno Sinóptico' : tab === 'stats' ? 'Datos Cuantitativos' : 'Consistencia Literaria'}
            </button>
          ))}
        </div>
        
        <div className="p-16 flex-1 flex flex-col justify-center">
          {activeTab === 'info' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center animate-fade-in">
               <div className="space-y-8">
                 <h3 className="text-4xl font-black text-slate-800 tracking-tighter italic">"Syn-Opsis" (Ver Juntos)</h3>
                 <p className="text-slate-500 text-xl leading-relaxed font-medium">Mateo, Marcos y Lucas comparten tal nivel de coincidencia que pueden ser puestos en columnas paralelas para su estudio.</p>
                 <div className="bg-sky-500 p-8 rounded-[2rem] shadow-lg shadow-sky-100 transform -rotate-1">
                   <p className="text-lg font-bold text-white italic">"Marcos es la base estructural. Si Mateo y Lucas difieren en el orden, Marcos suele ser el que mantiene la coherencia histórica."</p>
                 </div>
               </div>
               <div className="relative group">
                 <div className="absolute inset-0 bg-sky-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <img src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/7c2b4bb6-c34e-4431-8a44-f71dd7b96021_rw_1920.png?h=c172ad2c2fd3ccd3e1b2dd886fa4d44d" className="relative rounded-[2.5rem] shadow-2xl transition-transform group-hover:scale-105 duration-700" alt="Diagrama Sinóptico" />
               </div>
            </div>
          )}
          {activeTab === 'stats' && (
            <div className="space-y-12 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-10 bg-slate-50 rounded-[2.5rem] text-center border border-slate-100 hover:bg-white transition-colors">
                  <span className="block text-5xl font-black text-slate-800 mb-2">21,162</span>
                  <span className="text-[11px] text-slate-400 uppercase font-black tracking-widest">Palabras Mateo</span>
                </div>
                <div className="p-10 bg-sky-50 rounded-[2.5rem] text-center border-2 border-sky-500 shadow-xl shadow-sky-50 scale-105">
                  <span className="block text-5xl font-black text-sky-600 mb-2">13,307</span>
                  <span className="text-[11px] text-sky-400 uppercase font-black tracking-widest">Palabras Marcos</span>
                </div>
                <div className="p-10 bg-slate-50 rounded-[2.5rem] text-center border border-slate-100 hover:bg-white transition-colors">
                  <span className="block text-5xl font-black text-slate-800 mb-2">22,833</span>
                  <span className="text-[11px] text-slate-400 uppercase font-black tracking-widest">Palabras Lucas</span>
                </div>
              </div>
              <div className="bg-slate-900 p-10 rounded-[2rem] text-white flex items-center justify-between shadow-2xl">
                <p className="text-lg font-bold">Lucas es el autor más extenso del NT (sumando Hechos), superando incluso al Apóstol Pablo.</p>
                <div className="h-14 w-14 bg-sky-500 rounded-full flex items-center justify-center animate-pulse">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'order' && (
            <div className="space-y-8 animate-fade-in text-center max-w-4xl mx-auto">
              <h4 className="text-3xl font-black text-slate-800">Prioridad Marcana y el Esqueleto Histórico</h4>
              <p className="text-slate-500 text-xl leading-relaxed">
                Marcos establece el esqueleto de la historia. Mateo y Lucas lo expandieron dramáticamente pero respetaron la estructura fundamental de su narrativa, confirmando una fuente común.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="p-10 bg-indigo-50 rounded-[2.5rem] border-l-8 border-indigo-400 text-left">
                  <h5 className="font-black text-indigo-800 text-xl mb-3">Semejanza Verbal</h5>
                  <p className="text-base text-indigo-600 font-medium">Incluso en palabras griegas raras y giros gramaticales, la coincidencia es absoluta entre los tres textos.</p>
                </div>
                <div className="p-10 bg-sky-50 rounded-[2.5rem] border-l-8 border-sky-400 text-left">
                  <h5 className="font-black text-sky-800 text-xl mb-3">Consistencia de Orden</h5>
                  <p className="text-base text-sky-600 font-medium">Si un autor cambia el orden de Marcos, el otro casi siempre lo mantiene igual que Marcos, demostrando que Marcos es el centro.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Slide5: React.FC = () => (
  <div className="w-full max-w-6xl animate-fade-in p-6">
    <SlideHeader title="Teorías de Origen" subtitle="¿Cómo se relacionan literariamente?" step="PASO 04" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <ExpandableCard 
        color="slate"
        subtitle="Propuesta Clásica · San Agustín"
        title="Hipótesis Agustiniana"
        desc="El orden del Canon Bíblico refleja el orden cronológico real de escritura."
        extraInfo={[
          "Mateo escribió primero para la comunidad judía palestina.",
          "Marcos actuó como un resumen (epítome) de Mateo.",
          "Lucas utilizó ambos textos como base para su investigación posterior.",
          "Teoría defendida por la tradición eclesiástica antigua durante siglos."
        ]}
      />
      <ExpandableCard 
        color="sky"
        subtitle="Consenso Académico Moderno"
        title="Teoría de las Dos Fuentes"
        desc="Propone que Marcos y una fuente perdida llamada 'Q' son los cimientos."
        extraInfo={[
          "Marcos es el primer evangelio completo (Prioridad Marcana).",
          "La Fuente 'Q' (Quelle) contenía los dichos exclusivos de Jesús compartidos por Mateo y Lucas.",
          "Explica las 250 coincidencias entre Mateo y Lucas que están ausentes en Marcos.",
          "Es la teoría más robusta científicamente para resolver el 'Problema Sinóptico'."
        ]}
      />
    </div>
    <div className="mt-16 bg-slate-50 rounded-[3rem] p-12 border border-slate-200 flex flex-col items-center">
       <span className="text-[10px] font-black text-sky-500 uppercase tracking-[0.4em] mb-4">Nota Crítica</span>
       <p className="text-2xl font-black text-slate-800 text-center leading-tight">Actualmente, el 90% de los eruditos aceptan que Marcos sirvió como base estructural para los demás.</p>
    </div>
  </div>
);

const Slide6: React.FC = () => {
  const [selectedTestigo, setSelectedTestigo] = useState<number | null>(null);

  const testigos = [
    { name: "Clemente", period: "30-100 d.C.", img: "https://encontrocomcristo.com.br/wp-content/uploads/2022/11/ntc3-5.jpg", desc: "Obispo de Roma y compañero de los apóstoles Pedro y Pablo. Sus escritos tempranos ya citan la enseñanza de los evangelios." },
    { name: "Ignacio", period: "67-110 d.C.", img: "https://images.a12.com/source/files/c/343871/santo_Inacio_de_antioquia-214503_1079-695-0-0.jpg", desc: "Discípulo de Juan en Antioquía. Sus cartas a las iglesias locales demuestran un conocimiento directo y profundo de los sinópticos." },
    { name: "Policarpo", period: "70-155 d.C.", img: "https://desdelapalabra.wordpress.com/wp-content/uploads/2013/06/23-2_1.jpg?w=213", desc: "Discípulo directo de Juan el Apóstol. Fue un puente viviente que validó la veracidad de los escritos apostólicos antes de su martirio." },
    { name: "Justino", period: "100-165 d.C.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR99Hbq3nsXjcsaLZDBNoldRYIFyxoq-fkeoymdR1ilwNDuAVSE8xfdwt7x3FV_6ond1Q&usqp=CAU", desc: "Gran apologista del siglo II. Defendió las 'Memorias de los Apóstoles' ante el Emperador Romano como documentos históricos veraces." }
  ];

  return (
    <div className="w-full max-w-6xl animate-fade-in p-6">
      <SlideHeader title="Testigos Históricos" subtitle="Fuentes externas que validan el texto sagrado" step="PASO 05" />
      
      {/* 4-column Grid - Symmetric and Clean for PC */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {testigos.map((t, i) => (
          <div 
            key={i} 
            onClick={() => setSelectedTestigo(i)}
            className={`cursor-pointer group relative rounded-[2.5rem] overflow-hidden aspect-square border-8 transition-all duration-500 ${selectedTestigo === i ? 'border-sky-500 scale-105 shadow-2xl z-10' : 'border-white hover:border-slate-100 shadow-xl'}`}
          >
            <img src={t.img} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" alt={t.name} />
            <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent flex flex-col justify-end p-8 transition-opacity ${selectedTestigo === i ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'}`}>
              <span className="text-[10px] text-sky-400 font-black uppercase tracking-widest mb-1">{t.period}</span>
              <h4 className="text-white font-black text-2xl tracking-tighter">{t.name}</h4>
              <p className="text-sky-200 text-[10px] font-black uppercase tracking-widest mt-3 opacity-0 group-hover:opacity-100 transition-opacity">Expandir Historia</p>
            </div>
          </div>
        ))}
      </div>

      {/* Detail View - Image Left | Text Right - Larger and more interactive */}
      <div className={`transition-all duration-700 bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 ${selectedTestigo !== null ? 'max-h-[1000px] opacity-100 mb-20' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        {selectedTestigo !== null && (
          <div className="flex flex-col lg:flex-row items-stretch animate-fade-in">
            {/* Image Section */}
            <div className="lg:w-[45%] w-full h-[500px] lg:h-auto overflow-hidden relative">
              <img src={testigos[selectedTestigo].img} className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" alt="Retrato del Testigo" />
              <div className="absolute top-8 left-8">
                 <span className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/30">Documentación Histórica</span>
              </div>
            </div>
            {/* Content Section */}
            <div className="lg:w-[55%] w-full p-20 flex flex-col justify-center space-y-10 bg-slate-50/50 relative">
              <button 
                onClick={() => setSelectedTestigo(null)} 
                className="absolute top-8 right-8 text-slate-300 hover:text-slate-800 transition-colors"
              >
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              
              <div className="space-y-4">
                <span className="text-sky-500 font-black text-[10px] uppercase tracking-[0.4em] block">Legado de la Fe</span>
                <h3 className="text-6xl font-black text-slate-800 tracking-tighter leading-none">{testigos[selectedTestigo].name}</h3>
                <span className="inline-block px-5 py-2 bg-sky-100 text-sky-600 rounded-full text-[11px] font-black uppercase tracking-widest mt-2 shadow-sm shadow-sky-100">Testimonio del {testigos[selectedTestigo].period}</span>
              </div>
              
              <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-sky-500 rounded-full"></div>
                <p className="text-3xl text-slate-600 leading-relaxed font-semibold italic pl-10 pr-4">
                  "{testigos[selectedTestigo].desc}"
                </p>
              </div>
              
              <div className="pt-8 border-t border-slate-200">
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mb-4">Relevancia:</p>
                <p className="text-base text-slate-500 font-medium leading-relaxed">Su existencia prueba que los evangelios no surgieron siglos después, sino que estaban en uso activo por la primera generación de líderes cristianos.</p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {selectedTestigo === null && (
        <div className="text-center mt-8 space-y-6">
           <p className="text-slate-300 font-black uppercase text-sm tracking-[0.5em] animate-pulse">Selecciona un testigo arriba para ver su biografía interactiva</p>
           <div className="flex justify-center gap-3">
              <div className="w-3 h-3 rounded-full bg-slate-100"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <div className="w-3 h-3 rounded-full bg-sky-500 shadow-lg shadow-sky-100"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <div className="w-3 h-3 rounded-full bg-slate-100"></div>
           </div>
        </div>
      )}
    </div>
  );
};

const Slide7: React.FC = () => (
  <div className="w-full max-w-6xl animate-fade-in p-6">
    <SlideHeader title="Los 4 Autores" subtitle="Arquitectos de la Verdad Revelada" step="PASO 06" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      {[
        { name: "Mateo", icon: CrownIcon, sub: "El Recaudador", details: ["Apóstol directo de Jesús.", "Enfoque para lectores judíos.", "Jesús como el Mesías Rey prometido."] },
        { name: "Marcos", icon: HandsIcon, sub: "El Misionero", details: ["Discípulo de Pedro.", "Para el mundo romano.", "Jesús como el Siervo Sufriente."] },
        { name: "Lucas", icon: HeartIcon, sub: "El Médico", details: ["Compañero de Pablo.", "Historiador para los griegos.", "Jesús como Salvador Universal."] },
        { name: "Juan", icon: BookIcon, sub: "El Pescador", details: ["El discípulo amado.", "Mensaje teológico universal.", "Jesús como el Verbo Eterno."] },
      ].map((aut, i) => (
        <div key={i} className="bg-white rounded-[3.5rem] p-12 shadow-lg border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-4 transition-all duration-700 hover:shadow-2xl">
          <div className="w-28 h-28 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mb-10 shadow-inner group-hover:bg-sky-500 transition-all duration-500 transform group-hover:rotate-12">
            <aut.icon />
          </div>
          <h4 className="text-4xl font-black text-slate-800 mb-2 tracking-tighter">{aut.name}</h4>
          <span className="text-sky-500 font-black text-xs uppercase tracking-[0.3em] mb-10 block">{aut.sub}</span>
          <div className="space-y-4">
            {aut.details.map((d, j) => (
              <p key={j} className="text-sm text-slate-400 font-bold leading-relaxed border-b border-slate-50 pb-2">✦ {d}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Slide8: React.FC = () => (
  <div className="w-full max-w-4xl animate-fade-in p-6">
    <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl border-[12px] border-slate-800">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-sky-500/10 via-transparent to-indigo-500/10"></div>
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-sky-500/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
      
      <span className="text-sky-400 font-black text-[10px] uppercase tracking-[0.5em] mb-8 block relative z-10">Conclusión del Módulo 1b</span>
      <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10 uppercase tracking-tighter leading-tight">Verdad <br/> Histórica</h2>
      <p className="text-slate-400 text-xl md:text-2xl leading-relaxed mb-12 relative z-10 italic font-semibold max-w-2xl mx-auto">
        "En los cuatro relatos encontramos toda la información esencial, confiable y disponible para conocer la persona y obra de Jesucristo."
      </p>
      
      <div className="flex justify-center relative z-10">
        <button className="px-12 py-5 bg-sky-500 hover:bg-sky-400 text-white rounded-2xl font-black uppercase tracking-[0.3em] transition-all transform active:scale-95 shadow-2xl shadow-sky-500/40 text-xs">
          Finalizar Lección
        </button>
      </div>
    </div>
  </div>
);

export const SLIDES: SlideContent[] = [
  { id: 1, title: 'Portada', component: Slide1 },
  { id: 2, title: 'Introducción & Video', component: Slide2 },
  { id: 3, title: 'Etapas de Formación', component: Slide3 },
  { id: 4, title: 'Relación Sinóptica', component: Slide4 },
  { id: 5, title: 'Teorías de Origen', component: Slide5 },
  { id: 6, title: 'Testigos Históricos', component: Slide6 },
  { id: 7, title: 'Los 4 Evangelistas', component: Slide7 },
  { id: 8, title: 'Reflexión Final', component: Slide8 },
];
