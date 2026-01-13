
import React, { useState } from 'react';
import type { SlideContent } from './types';
import { CrownIcon } from './components/icons/CrownIcon';
import { HandsIcon } from './components/icons/HandsIcon';
import { HeartIcon } from './components/icons/HeartIcon';
import { BookIcon } from './components/icons/BookIcon';

// --- Reusable Modern Components ---

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 transition-all hover:shadow-md ${className}`}>
    {children}
  </div>
);

const Quiz: React.FC<{ question: string; options: string[]; correctAnswer: number; feedback: string }> = ({ question, options, correctAnswer, feedback }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <div className="bg-slate-50 rounded-2xl p-6 border-l-4 border-sky-500 my-6 shadow-sm">
      <h4 className="font-bold text-slate-800 mb-4">{question}</h4>
      <div className="space-y-2">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => { if(!showFeedback) setSelected(i) }}
            className={`w-full text-left p-3 rounded-xl border transition-all ${
              selected === i 
                ? 'border-sky-500 bg-sky-50 text-sky-700 font-medium' 
                : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300'
            } ${showFeedback && i === correctAnswer ? 'ring-2 ring-green-500 bg-green-50' : ''} 
              ${showFeedback && selected === i && i !== correctAnswer ? 'ring-2 ring-red-500 bg-red-50' : ''}`}
          >
            <span className="inline-block w-6 text-xs text-slate-400">{String.fromCharCode(65 + i)}.</span> {opt}
          </button>
        ))}
      </div>
      {!showFeedback ? (
        <button 
          onClick={() => setShowFeedback(true)}
          disabled={selected === null}
          className="mt-6 bg-slate-800 text-white px-8 py-2 rounded-full font-bold text-sm disabled:opacity-50 hover:bg-sky-600 transition-all transform active:scale-95"
        >
          Verificar Respuesta
        </button>
      ) : (
        <div className={`mt-4 p-4 rounded-xl text-sm leading-relaxed ${selected === correctAnswer ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>
          <p className="font-bold mb-1">{selected === correctAnswer ? '✓ ¡Correcto!' : '✗ Inténtalo de nuevo'}</p>
          <p className="opacity-80">{feedback}</p>
        </div>
      )}
    </div>
  );
};

const FlipCard: React.FC<{ image: string; name: string; details: string[]; Icon?: React.FC; subtitle?: string }> = ({ image, name, details, Icon, subtitle }) => {
  return (
    <div className="group h-[420px] w-full [perspective:1000px]">
      <div className="relative h-full w-full rounded-2xl shadow-lg transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 [backface-visibility:hidden] bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-sky-500"></div>
          {Icon ? (
            <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mb-6 border-4 border-sky-100 shadow-inner group-hover:scale-110 transition-transform">
               <Icon />
            </div>
          ) : (
            <img src={image} alt={name} className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-sky-100 shadow-inner group-hover:scale-110 transition-transform" />
          )}
          <h4 className="text-2xl font-black text-slate-800 tracking-tight">{name}</h4>
          {subtitle && <p className="text-sky-500 font-bold text-xs uppercase mt-1">{subtitle}</p>}
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] mt-8 opacity-60">Voltear para detalles</p>
        </div>
        {/* Back */}
        <div className="absolute inset-0 h-full w-full rounded-2xl bg-slate-800 p-8 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-center">
          <h4 className="text-xl font-bold mb-6 border-b border-slate-600 pb-3 text-sky-400">{name}</h4>
          <div className="space-y-4 text-sm leading-relaxed">
            {details.map((d, i) => (
              <p key={i} className="flex gap-3 items-start">
                <span className="text-sky-400 mt-1">✦</span> 
                <span className="text-slate-200">{d}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Slides Content ---

const Slide1: React.FC = () => (
  <div className="w-full max-w-5xl animate-fade-in p-6 text-center lg:text-left flex flex-col lg:flex-row items-center gap-16">
    <div className="flex-1">
      <span className="px-4 py-1 bg-sky-100 text-sky-600 rounded-full text-xs font-black uppercase tracking-widest mb-6 inline-block">Módulo 1 · Introducción al NT</span>
      <h1 className="text-5xl md:text-7xl font-black text-slate-800 leading-tight">
        Lección 1b <br/> <span className="text-sky-500">Los Evangelios</span>
      </h1>
      <p className="text-xl text-slate-500 mt-6 max-w-xl leading-relaxed">¿Por qué tenemos cuatro versiones del evangelio y no una sola? Exploraremos las fuentes, etapas y autores que dieron forma a la historia más importante.</p>
      <div className="mt-12 flex gap-4 justify-center lg:justify-start items-center">
        <div className="h-1 w-24 bg-sky-500 rounded-full"></div>
        <span className="text-slate-300 font-medium italic">Un viaje a través de la historia y la fe</span>
      </div>
    </div>
    <div className="flex-1 flex justify-center">
      <div className="relative">
        <div className="absolute -inset-8 bg-sky-200 blur-[80px] rounded-full opacity-30 animate-pulse"></div>
        <img src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/70ae6ed5-329b-4618-9b9b-fa764f07f481_rw_1920.png" className="relative w-80 rounded-3xl shadow-[0_32px_64px_rgba(0,0,0,0.2)] transform -rotate-3 hover:rotate-0 transition-transform duration-500" alt="Evangelios" />
      </div>
    </div>
  </div>
);

const Slide2: React.FC = () => (
  <div className="w-full max-w-5xl animate-fade-in px-6 py-20 flex flex-col items-center">
    <div className="w-full text-left mb-16">
      <h2 className="text-4xl font-black text-slate-800 border-l-[12px] border-sky-500 pl-8 uppercase tracking-tighter">Introducción</h2>
      <p className="text-slate-400 mt-2 ml-8 text-lg">Investigación, Diligencia y Verdad según Lucas.</p>
    </div>
    
    <div className="flex flex-col items-center gap-20 w-full">
      {/* Video Container - Corrected Spacing */}
      <div className="w-full max-w-4xl aspect-video bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.4)] border-8 border-white group relative">
        <div className="absolute inset-0 bg-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        <iframe 
          className="w-full h-full"
          src="https://www.youtube.com/embed/xoVdvN3UYls?modestbranding=1&rel=0" 
          title="Video Evangelios" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start w-full">
        <div className="space-y-8">
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">El Prólogo de Lucas</h3>
          <p className="text-slate-600 leading-relaxed italic border-l-4 border-sky-400 pl-8 text-xl bg-slate-50 py-6 rounded-r-2xl pr-6">
            "Me ha parecido también a mí, después de haber investigado con diligencia todas las cosas desde su origen, escribírtelas por orden..." <br/> 
            <span className="text-xs font-black text-sky-500 not-italic uppercase tracking-widest mt-4 block">— Lucas 1:1-4</span>
          </p>
          <p className="text-slate-500 leading-relaxed text-lg">
            Lucas no fue un testigo ocular directo, sino un historiador diligente que compiló relatos de quienes <strong>vieron con sus ojos</strong> desde el principio. Su meta era la certeza para Teófilo.
          </p>
        </div>
        <div className="lg:sticky lg:top-8">
          <Quiz 
            question="¿Qué proceso describe Lucas en su prólogo para la obtención del material?"
            options={[
              "Revelación directa sin investigación humana",
              "Investigación diligente desde el origen y ordenamiento de hechos",
              "Traducción de documentos secretos del templo"
            ]}
            correctAnswer={1}
            feedback="Lucas 1:3 deja claro que hubo una investigación profunda ('investigado con diligencia') y un propósito de orden ('escribírtelas por orden')."
          />
        </div>
      </div>
    </div>
  </div>
);

const Slide3: React.FC = () => (
  <div className="w-full max-w-5xl animate-fade-in p-6">
    <h2 className="text-4xl font-black text-slate-800 mb-12 flex items-center gap-4">
      <span className="w-12 h-12 bg-sky-500 text-white rounded-2xl flex items-center justify-center text-lg shadow-lg shadow-sky-200">01</span>
      Etapas de Formación
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { 
          title: "Crítica Formal", 
          subtitle: "Transmisión Oral", 
          desc: "Los primeros creyentes presentaban de forma verbal los dichos e historias de Jesús. Lucas 1:2 lo confirma: 'tal como nos lo enseñaron los que desde el principio lo vieron'.",
          color: "sky"
        },
        { 
          title: "Crítica de Fuentes", 
          subtitle: "Colecciones Escritas", 
          desc: "Muchos trataron de 'poner en orden la historia' (Lucas 1:1). En este periodo aumentan las historias o colecciones escritas que se combinaron con testimonios orales.",
          color: "indigo"
        },
        { 
          title: "Crítica de Redacción", 
          subtitle: "Contribución Teológica", 
          desc: "Los evangelistas no solo recogieron información, sino que añadieron sus propias modificaciones teológicas según su audiencia y propósito pastoral.",
          color: "slate"
        }
      ].map((etapa, i) => (
        <Card key={i} className={`hover:-translate-y-4 transition-all duration-500 border-t-[6px] ${etapa.color === 'sky' ? 'border-sky-500' : etapa.color === 'indigo' ? 'border-indigo-500' : 'border-slate-800'}`}>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2">{etapa.subtitle}</span>
          <h3 className="text-2xl font-black text-slate-800 mb-6">{etapa.title}</h3>
          <p className="text-slate-500 leading-relaxed text-sm">{etapa.desc}</p>
        </Card>
      ))}
    </div>
    <div className="mt-16 bg-slate-900 rounded-[2rem] p-10 text-white relative overflow-hidden shadow-2xl">
      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-sky-500/10 rounded-full blur-[80px]"></div>
      <h4 className="text-sky-400 font-black text-xs uppercase tracking-widest mb-4">Clave del módulo</h4>
      <p className="text-xl font-medium leading-relaxed italic">
        "No es una sola versión plana, es una historia viva que pasó de la voz al papiro, y del papiro al corazón de la iglesia."
      </p>
    </div>
  </div>
);

const Slide4: React.FC = () => (
  <div className="w-full max-w-5xl animate-fade-in p-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black text-slate-800 mb-4 uppercase">Relación entre Sinópticos</h2>
      <p className="text-slate-500 text-lg">¿Por qué Mateo, Marcos y Lucas se parecen tanto?</p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <Card className="bg-slate-50 border-none space-y-6 shadow-xl">
        <h3 className="text-2xl font-black text-slate-800">El fenómeno sinóptico</h3>
        <p className="text-slate-600 leading-relaxed">
          <strong>Marcos</strong> actúa como el "término medio". Su orden de eventos nunca está en desacuerdo con Mateo y Lucas. Si Marcos omite algo, Mateo y Lucas raramente coinciden en el orden de ese evento.
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <span className="block text-2xl font-black text-slate-800">21K</span>
            <span className="text-[10px] text-slate-400 uppercase font-bold">Palabras Mateo</span>
          </div>
          <div className="bg-sky-500 p-4 rounded-xl shadow-lg border-2 border-sky-400">
            <span className="block text-2xl font-black text-white">13K</span>
            <span className="text-[10px] text-white/80 uppercase font-bold">Palabras Marcos</span>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <span className="block text-2xl font-black text-slate-800">22K</span>
            <span className="text-[10px] text-slate-400 uppercase font-bold">Palabras Lucas</span>
          </div>
        </div>
      </Card>
      <div className="relative group">
        <img src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/7c2b4bb6-c34e-4431-8a44-f71dd7b96021_rw_1920.png" className="w-full rounded-[2rem] shadow-2xl group-hover:scale-105 transition-transform duration-700" alt="Diagrama Sinóptico" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent rounded-[2rem] flex items-end p-8">
          <p className="text-white text-sm font-medium">Interdependencia literaria: Marcos es el más corto pero fundamental en estructura.</p>
        </div>
      </div>
    </div>
  </div>
);

const Slide5: React.FC = () => (
  <div className="w-full max-w-5xl animate-fade-in p-6">
    <h2 className="text-3xl font-black text-slate-800 mb-12 text-center uppercase tracking-tighter">Teorías de Relación</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="p-8 bg-white rounded-3xl border-l-[10px] border-l-slate-400 shadow-sm hover:shadow-md transition-all">
          <h4 className="font-black text-slate-800 text-lg mb-2">Hipótesis Agustiniana</h4>
          <p className="text-sm text-slate-500 leading-relaxed italic">Orden: Mateo → Marcos → Lucas.</p>
          <p className="text-sm text-slate-600 mt-4">Agustín propuso que Marcos se basó en Mateo, y Lucas en ambos. Hoy tiene pocos defensores.</p>
        </div>
        <div className="p-8 bg-sky-600 rounded-3xl border-none shadow-xl scale-105 ring-4 ring-sky-100 text-white">
          <h4 className="font-black text-lg mb-2 flex items-center justify-between">
            Las Dos Fuentes (Q)
            <span className="text-[10px] bg-white/20 px-2 py-1 rounded-full uppercase tracking-widest">Estándar Actual</span>
          </h4>
          <p className="text-sm text-sky-100 leading-relaxed italic">Orden: Marcos & Q → Mateo & Lucas.</p>
          <p className="text-sm text-sky-50 mt-4 leading-relaxed">
            Mateo y Lucas usaron a <strong>Marcos</strong> y una fuente perdida llamada <strong>"Q"</strong> (Quelle) que contenía los dichos de Jesús.
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-6">
        <Card className="bg-slate-50 border-none">
          <h5 className="font-black text-slate-800 mb-4">¿Por qué es popular Q?</h5>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex gap-3"><span className="text-sky-500">✔</span> Gramática más primitiva en Marcos.</li>
            <li className="flex gap-3"><span className="text-sky-500">✔</span> Mateo y Lucas no coinciden si Marcos no está.</li>
            <li className="flex gap-3"><span className="text-sky-500">✔</span> Semejanza verbal extrema entre textos.</li>
          </ul>
        </Card>
      </div>
    </div>
  </div>
);

const Slide6: React.FC = () => (
  <div className="w-full max-w-5xl animate-fade-in p-6">
    <h2 className="text-3xl font-black text-slate-800 mb-12 text-center uppercase tracking-tighter">Testigos Históricos (Fuentes Externas)</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { 
          name: "Clemente de Roma", 
          period: "30-100 d.C.", 
          desc: "Obispo de Roma, compañero de Pablo y Pedro. Mencionó autores bíblicos en su carta a Corinto.",
          img: "https://encontrocomcristo.com.br/wp-content/uploads/2022/11/ntc3-5.jpg"
        },
        { 
          name: "Ignacio de Antioquía", 
          period: "67-110 d.C.", 
          desc: "Discípulo de Juan. Sentenciado a las fieras, pidió a los romanos no evitar su martirio por Cristo.",
          img: "https://images.a12.com/source/files/c/343871/santo_Inacio_de_antioquia-214503_1079-695-0-0.jpg"
        },
        { 
          name: "Policarpo", 
          period: "70-155 d.C.", 
          desc: "Obispo de Esmirna y discípulo de Juan. Quemado vivo tras servir a Cristo por 86 años.",
          img: "https://desdelapalabra.wordpress.com/wp-content/uploads/2013/06/23-2_1.jpg?w=213"
        },
        { 
          name: "Papias", 
          period: "60-130 d.C.", 
          desc: "Obispo de Hierápolis. Investigó las palabras exactas de Jesús de mano de los antiguos.",
          img: "https://2minutechristianity.com/wp-content/uploads/2023/06/41-who-wrote-the-gospels.jpg"
        },
        { 
          name: "Justino Mártir", 
          period: "100-165 d.C.", 
          desc: "El apologista más grande del S. II. Abrió una escuela en Roma y escribió defensas ante el Emperador.",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR99Hbq3nsXjcsaLZDBNoldRYIFyxoq-fkeoymdR1ilwNDuAVSE8xfdwt7x3FV_6ond1Q&usqp=CAU"
        }
      ].map((testigo, i) => (
        <div key={i} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-[4/5] bg-slate-900">
           <img src={testigo.img} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700" alt={testigo.name} />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform">
             <span className="text-sky-400 font-black text-[10px] uppercase tracking-widest">{testigo.period}</span>
             <h4 className="text-white text-xl font-black mb-2">{testigo.name}</h4>
             <p className="text-slate-300 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{testigo.desc}</p>
           </div>
        </div>
      ))}
    </div>
  </div>
);

const Slide7: React.FC = () => (
  <div className="w-full max-w-6xl animate-fade-in p-6 py-20">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black text-slate-800 mb-4">Los 4 Autores</h2>
      <p className="text-slate-500 text-lg">Testigos oculares y discípulos cercanos que registraron la historia.</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <FlipCard 
        image="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/56bc094a-8eeb-41e0-b05d-cc2964ce09fa_rw_1200.png"
        name="Mateo"
        subtitle="El Recaudador"
        Icon={CrownIcon}
        details={["Ex-recolector de impuestos en Capernaum.", "Apóstol de Jesús (Testigo ocular).", "Enfoque: Jesús como el Mesías Rey.", "Destinatario: Comunidad judía."]}
      />
      <FlipCard 
        image="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/e973e531-db5b-4723-bfd6-d81307a959d5_rw_1200.png"
        name="Marcos"
        subtitle="El Misionero"
        Icon={HandsIcon}
        details={["De Jerusalén, discípulo de Pedro.", "Vivió en contacto con apóstoles.", "Enfoque: Jesús como Siervo sufriente.", "El evangelio más corto y dinámico."]}
      />
      <FlipCard 
        image="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/6e60163c-49a3-4854-b62d-16a7790903bc_rw_1200.png"
        name="Lucas"
        subtitle="El Médico"
        Icon={HeartIcon}
        details={["De Antioquía, médico y científico.", "Discípulo de Pablo e historiador.", "Enfoque: Jesús como Salvador universal.", "Autor de Lucas y Hechos (2 libros)."]}
      />
      <FlipCard 
        image="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/26b0520e-46dc-4a7a-a5ff-d85f2ad09fa2_rw_1200.png"
        name="Juan"
        subtitle="El Pescador"
        Icon={BookIcon}
        details={["Pescador de Galilea, el 'amado'.", "Apóstol de Jesús (Testigo ocular).", "Enfoque: Jesús como el Verbo de Dios.", "Autor de 5 libros del NT."]}
      />
    </div>
  </div>
);

const Slide8: React.FC = () => (
  <div className="w-full max-w-4xl animate-fade-in p-6 bg-slate-50 rounded-[3rem] border border-slate-200 shadow-2xl overflow-hidden relative">
    <div className="absolute top-0 left-0 w-full h-3 bg-sky-500"></div>
    <div className="relative z-10 py-10 px-8">
      <h2 className="text-4xl font-black text-slate-800 mb-8 text-center uppercase tracking-tighter">Reflexión Final</h2>
      <div className="space-y-8">
        <div className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
           <p className="text-slate-600 text-lg leading-relaxed text-center italic">
             "Aunque Marcos no fue apóstol, vivió en contacto con ellos cuando aún estaban vivos. En los cuatro relatos encontramos toda la información esencial, confiable y disponible para conocer la persona y obra de Jesucristo."
           </p>
        </div>
        
        <div className="space-y-6">
          {[
            "¿Cómo te ayuda entender las etapas de formación a valorar la Biblia?",
            "¿Qué testigo histórico te impactó más y por qué?",
            "¿Cómo aplicas hoy la 'diligencia' de Lucas en tu estudio?"
          ].map((q, i) => (
            <div key={i} className="group">
              <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3 transition-colors group-focus-within:text-sky-500">{q}</h4>
              <textarea className="w-full p-6 bg-white rounded-2xl text-slate-700 shadow-inner focus:ring-4 focus:ring-sky-100 outline-none border border-slate-200 transition-all h-32 resize-none" placeholder="Escribe tu reflexión profunda aquí..."></textarea>
            </div>
          ))}
        </div>
        <div className="text-center pt-8">
          <button className="bg-slate-900 text-white px-16 py-4 rounded-full font-black text-sm uppercase tracking-[0.2em] hover:bg-sky-500 hover:shadow-[0_10px_30px_rgba(14,165,233,0.3)] transition-all transform active:scale-95">
            Finalizar Módulo
          </button>
        </div>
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
