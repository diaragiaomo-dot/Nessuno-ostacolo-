
import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Users, 
  Calendar, 
  Mail, 
  Menu, 
  X, 
  Brain, 
  Palette, 
  Activity, 
  Briefcase,
  ArrowRight,
  Shield,
  Instagram,
  Facebook,
  Twitter,
  Accessibility,
  ArrowUpRight,
  FileCode,
  ChevronLeft,
  Info,
  BookOpen,
  Scale
} from 'lucide-react';
import { AccessibilitySettings, ChatMessage } from './types';
import ChatBot from './components/ChatBot';
import AccessibilityMenu from './components/AccessibilityMenu';

type View = 'home' | 'about' | 'projects' | 'transparency' | 'privacy';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showA11yMenu, setShowA11yMenu] = useState(false);
  const [a11ySettings, setA11ySettings] = useState<AccessibilitySettings>({
    highContrast: false,
    fontSize: 'normal'
  });
  
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Ciao! Sono Orizzo. Come posso aiutarti oggi a navigare tra le nostre pagine?' }
  ]);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [currentView]);

  const handleFullBackup = () => {
    const timestamp = new Date().toLocaleString('it-IT');
    const htmlBackup = `
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <title>Backup Nessun Ostacolo - ${timestamp}</title>
    <style>
        body { font-family: sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 40px auto; padding: 20px; }
        .header { border-bottom: 2px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px; }
        h1 { color: #4f46e5; }
        .section { background: #f9fafb; padding: 20px; border-radius: 12px; border: 1px solid #e5e7eb; margin-bottom: 20px; }
    </style>
</head>
<body>
    <div class="header"><h1>Nessun Ostacolo - Esportazione Sessione</h1><p>Data: ${timestamp}</p></div>
    <div class="section"><h2>Stato Navigazione</h2><p>Pagina attiva al momento del backup: ${currentView}</p></div>
    <div class="section"><h2>Chat History</h2>${chatMessages.map(m => `<p><strong>${m.role}:</strong> ${m.text}</p>`).join('')}</div>
</body>
</html>`;
    const blob = new Blob([htmlBackup], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nessun-ostacolo-backup.html`;
    link.click();
  };

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-300 rounded-full blur-[100px] animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full blur-[120px] animate-float" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100/50 text-indigo-700 text-sm font-black border border-indigo-200 backdrop-blur-sm">
                <Heart size={16} fill="currentColor" />
                Sempre al tuo fianco
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight">
                Oltre ogni <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">limite fisico.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-medium">
                Siamo un'associazione dedicata all'abbattimento delle barriere architettoniche e mentali. Insieme, creiamo opportunità.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button onClick={() => setCurrentView('projects')} className="bg-indigo-600 text-white px-10 py-5 rounded-2xl text-lg font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 group shadow-2xl shadow-indigo-300 transform hover:-translate-y-1">
                  Vedi i Progetti
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button onClick={() => setCurrentView('about')} className="bg-white/80 backdrop-blur-md text-slate-800 border-2 border-slate-200 px-10 py-5 rounded-2xl text-lg font-black hover:bg-slate-50 transition-all text-center transform hover:-translate-y-1">
                  Chi Siamo
                </button>
              </div>
            </div>
            <div className="relative animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800&h=1000" alt="Inclusione" className="rounded-[2.5rem] shadow-3xl border-8 border-white object-cover h-[600px] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servizi" className="py-32 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <span className="text-indigo-400 font-black uppercase tracking-widest text-sm bg-indigo-400/10 px-4 py-2 rounded-full">Il Nostro Supporto</span>
            <h3 className="text-4xl md:text-5xl font-black">Servizi per l'autonomia</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Brain />, title: 'Supporto Psicologico', desc: 'Percorsi individuali con professionisti specializzati.' },
              { icon: <Palette />, title: 'Laboratori Creativi', desc: 'Arte e musica per l\'espressione personale.' },
              { icon: <Activity />, title: 'Sport Adattato', desc: 'Attività motorie inclusive per ogni abilità.' },
              { icon: <Briefcase />, title: 'Inclusione Lavorativa', desc: 'Orientamento e formazione per il futuro.' }
            ].map((s, i) => (
              <div key={i} className="group bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 hover:-translate-y-3">
                <div className="bg-indigo-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-indigo-400">{s.icon}</div>
                <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
                <p className="text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section id="eventi" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-black mb-16 text-slate-900 text-center">Iniziative in arrivo</h3>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all">
              <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400" className="h-64 w-full object-cover" alt="Event" />
              <div className="p-8 space-y-4">
                <p className="text-indigo-600 font-bold">15 Ottobre 2024</p>
                <h4 className="text-2xl font-bold">Maratona Solidale</h4>
                <p className="text-slate-600">Corriamo insieme per abbattere le barriere.</p>
                <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">Iscriviti</button>
              </div>
            </div>
            <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400" className="h-64 w-full object-cover" alt="Workshop" />
              <div className="p-8 space-y-4">
                <p className="text-indigo-600 font-bold">22 Ottobre 2024</p>
                <h4 className="text-2xl font-bold">Workshop Ausili Tech</h4>
                <p className="text-slate-600">Innovazione al servizio della mobilità.</p>
                <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">Iscriviti</button>
              </div>
            </div>
            <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all">
              <img src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=400" className="h-64 w-full object-cover" alt="Cena" />
              <div className="p-8 space-y-4">
                <p className="text-indigo-600 font-bold">05 Novembre 2024</p>
                <h4 className="text-2xl font-bold">Cena Sensoriale</h4>
                <p className="text-slate-600">Un viaggio oltre la vista.</p>
                <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">Iscriviti</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const renderAbout = () => (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 text-indigo-600 font-bold mb-8 hover:-translate-x-1 transition-transform">
        <ChevronLeft /> Torna alla Home
      </button>
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
        <div>
          <span className="text-indigo-600 font-black uppercase tracking-widest text-sm">La Nostra Storia</span>
          <h2 className="text-5xl font-black text-slate-900 mt-4 mb-8">Nati per includere, cresciuti per unire.</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            Nessun Ostacolo nasce nel 2015 da un gruppo di amici che volevano rendere la propria città accessibile a tutti. Quello che era un piccolo sogno di quartiere è diventato oggi un punto di riferimento regionale per migliaia di famiglie.
          </p>
          <div className="flex items-center gap-4 bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
            <Info className="text-indigo-600 shrink-0" size={32} />
            <p className="text-indigo-900 font-medium italic">"La nostra missione non è solo aiutare, ma permettere a ognuno di aiutarsi da solo."</p>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] shadow-2xl h-[500px] object-cover" alt="Team" />
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-8 bg-white border border-slate-200 rounded-[2rem]">
          <h3 className="text-2xl font-black text-indigo-600 mb-2">10+ Anni</h3>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Di Esperienza</p>
        </div>
        <div className="p-8 bg-white border border-slate-200 rounded-[2rem]">
          <h3 className="text-2xl font-black text-indigo-600 mb-2">1.200+</h3>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Famiglie Supportate</p>
        </div>
        <div className="p-8 bg-white border border-slate-200 rounded-[2rem]">
          <h3 className="text-2xl font-black text-indigo-600 mb-2">45</h3>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Progetti Attivi</p>
        </div>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 text-indigo-600 font-bold mb-8 hover:-translate-x-1 transition-transform">
        <ChevronLeft /> Torna alla Home
      </button>
      <div className="text-center mb-20">
        <h2 className="text-5xl font-black text-slate-900 mb-6">I Nostri Progetti Attivi</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">Ogni iniziativa è un mattone verso la costruzione di una società veramente accessibile.</p>
      </div>
      <div className="space-y-12">
        {[
          { title: "Spiaggia Senza Confini", tag: "Estate 2024", desc: "Rendiamo accessibile il litorale milanese con passerelle speciali e assistenza dedicata.", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800" },
          { title: "Digital Inclusion Hub", tag: "Tech", desc: "Laboratori di informatica per l'utilizzo di software di sintesi vocale e ausili digitali.", img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800" },
          { title: "Sport per Tutti", tag: "Attività", desc: "Corsi di basket in carrozzina e nuoto paralimpico con istruttori certificati.", img: "https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?auto=format&fit=crop&q=80&w=800" }
        ].map((p, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-10 bg-white p-8 rounded-[2.5rem] border border-slate-200 hover:shadow-xl transition-all">
            <img src={p.img} className="w-full md:w-80 h-64 object-cover rounded-3xl" alt={p.title} />
            <div className="flex-1 flex flex-col justify-center space-y-4">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-black uppercase self-start">{p.tag}</span>
              <h3 className="text-3xl font-black text-slate-900">{p.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">{p.desc}</p>
              <button className="text-indigo-600 font-black flex items-center gap-2 hover:gap-3 transition-all">
                Dettagli Progetto <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTransparency = () => (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 text-indigo-600 font-bold mb-8 hover:-translate-x-1 transition-transform">
        <ChevronLeft /> Torna alla Home
      </button>
      <h2 className="text-5xl font-black text-slate-900 mb-12">Trasparenza e Bilanci</h2>
      <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 space-y-10">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold flex items-center gap-3">
            <BookOpen className="text-indigo-600" /> Relazione di Attività 2023
          </h3>
          <p className="text-slate-600">Consulta il resoconto completo di tutte le attività svolte e dell'impatto sociale generato sul territorio.</p>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">Scarica PDF <FileCode size={18} /></button>
        </div>
        <div className="h-px bg-slate-200"></div>
        <div className="space-y-4">
          <h3 className="text-2xl font-bold flex items-center gap-3">
            <Scale className="text-indigo-600" /> Bilancio Sociale
          </h3>
          <p className="text-slate-600">Ogni centesimo donato è un investimento per il futuro. Scopri come utilizziamo i nostri fondi.</p>
          <button className="bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl font-bold">Documentazione Fiscale</button>
        </div>
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 text-indigo-600 font-bold mb-8 hover:-translate-x-1 transition-transform">
        <ChevronLeft /> Torna alla Home
      </button>
      <h2 className="text-5xl font-black text-slate-900 mb-12">Privacy Policy</h2>
      <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
        <p className="font-bold text-lg text-slate-900">Informativa resa ai sensi del Regolamento UE 2016/679 (GDPR).</p>
        <p>L'Associazione "Nessun Ostacolo" si impegna a proteggere la tua privacy. I dati raccolti tramite questo sito sono utilizzati esclusivamente per fini statutari e per rispondere alle tue richieste.</p>
        <h4 className="text-xl font-black text-slate-900">1. Tipologia di dati raccolti</h4>
        <p>Raccogliamo solo i dati necessari (Nome, Email, Messaggio) forniti volontariamente dall'utente tramite i moduli di contatto o la chat con l'IA.</p>
        <h4 className="text-xl font-black text-slate-900">2. Finalità del trattamento</h4>
        <p>I dati sono trattati per finalità di supporto, invio di newsletter (previa autorizzazione) e analisi statistica anonima dell'accessibilità del sito.</p>
        <h4 className="text-xl font-black text-slate-900">3. I tuoi diritti</h4>
        <p>Hai il diritto di richiedere l'accesso, la modifica o la cancellazione dei tuoi dati in qualsiasi momento scrivendo a <a href="mailto:privacy@nessunostacolo.it" className="text-indigo-600 font-bold">privacy@nessunostacolo.it</a>.</p>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-all duration-500 ${a11ySettings.highContrast ? 'high-contrast' : ''} ${a11ySettings.fontSize === 'large' ? 'text-huge' : ''}`}>
      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-white/70 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('home')} className="flex-shrink-0 flex items-center gap-2 group">
                <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-200">
                  <Shield className="text-white" size={24} />
                </div>
                <span className="text-xl font-black tracking-tight text-slate-900">Nessun Ostacolo</span>
              </button>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              <button onClick={() => setCurrentView('home')} className={`px-4 py-2 font-semibold transition-all rounded-lg ${currentView === 'home' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}>Home</button>
              <button onClick={() => setCurrentView('about')} className={`px-4 py-2 font-semibold transition-all rounded-lg ${currentView === 'about' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}>Chi Siamo</button>
              <button onClick={() => setCurrentView('projects')} className={`px-4 py-2 font-semibold transition-all rounded-lg ${currentView === 'projects' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}>Progetti</button>
              <button onClick={() => setCurrentView('transparency')} className={`px-4 py-2 font-semibold transition-all rounded-lg ${currentView === 'transparency' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:bg-slate-50'}`}>Trasparenza</button>
              <div className="w-px h-6 bg-slate-200 mx-2"></div>
              <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-xl shadow-indigo-200 ml-4">
                Dona Ora
              </button>
            </div>

            <div className="md:hidden flex items-center gap-2">
               <button onClick={() => setShowA11yMenu(!showA11yMenu)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                <Accessibility size={24} />
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-900">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden glass-card border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-300">
            <button onClick={() => setCurrentView('home')} className="w-full text-left px-4 py-3 text-lg font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">Home</button>
            <button onClick={() => setCurrentView('about')} className="w-full text-left px-4 py-3 text-lg font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">Chi Siamo</button>
            <button onClick={() => setCurrentView('projects')} className="w-full text-left px-4 py-3 text-lg font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">Progetti</button>
            <button onClick={() => setCurrentView('transparency')} className="w-full text-left px-4 py-3 text-lg font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">Trasparenza</button>
            <button className="w-full mt-4 bg-indigo-600 text-white px-6 py-4 rounded-2xl font-black shadow-lg">Dona Ora</button>
          </div>
        )}
      </nav>

      <main>
        {currentView === 'home' && renderHome()}
        {currentView === 'about' && renderAbout()}
        {currentView === 'projects' && renderProjects()}
        {currentView === 'transparency' && renderTransparency()}
        {currentView === 'privacy' && renderPrivacy()}

        {/* Universal Contact Section for Home & Subpages */}
        <section id="contatti" className="py-24 bg-gradient-to-br from-indigo-900 to-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <h3 className="text-4xl md:text-5xl font-black">Sempre a tua <br/> disposizione</h3>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4"><Mail /></div>
                    <p className="font-black text-lg">Email</p>
                    <p className="text-indigo-200">info@nessunostacolo.it</p>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4"><Users /></div>
                    <p className="font-black text-lg">Indirizzo</p>
                    <p className="text-indigo-200">Via dell'Inclusione 42, Milano</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[2.5rem] p-10 text-slate-900">
                <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                  <input type="text" placeholder="Nome" className="w-full bg-slate-100 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium" />
                  <input type="email" placeholder="Email" className="w-full bg-slate-100 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium" />
                  <textarea placeholder="Come possiamo aiutarti?" rows={4} className="w-full bg-slate-100 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"></textarea>
                  <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black shadow-lg hover:bg-indigo-700 transition-all">Invia Messaggio</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Reorganized Footer with functional links */}
      <footer className="bg-white py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <Shield className="text-indigo-600" size={32} />
                <span className="text-2xl font-black tracking-tight">Nessun Ostacolo</span>
              </div>
              <p className="text-slate-500 font-medium max-w-sm">Associazione non profit dedicata al benessere fisico e mentale, alla socializzazione e all'abbattimento di ogni tipo di barriera.</p>
              <div className="flex gap-4">
                <Instagram className="text-slate-400 hover:text-indigo-600 cursor-pointer" />
                <Facebook className="text-slate-400 hover:text-indigo-600 cursor-pointer" />
                <Twitter className="text-slate-400 hover:text-indigo-600 cursor-pointer" />
              </div>
            </div>
            <div>
              <h4 className="font-black uppercase text-sm mb-6 text-slate-900">Navigazione</h4>
              <ul className="space-y-4 font-bold text-slate-500">
                <li><button onClick={() => setCurrentView('home')} className="hover:text-indigo-600">Home</button></li>
                <li><button onClick={() => setCurrentView('about')} className="hover:text-indigo-600">Chi Siamo</button></li>
                <li><button onClick={() => setCurrentView('projects')} className="hover:text-indigo-600">Progetti</button></li>
                <li><button onClick={() => setCurrentView('transparency')} className="hover:text-indigo-600">Trasparenza</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black uppercase text-sm mb-6 text-slate-900">Legale</h4>
              <ul className="space-y-4 font-bold text-slate-500">
                <li><button onClick={() => setCurrentView('privacy')} className="hover:text-indigo-600">Privacy Policy</button></li>
                <li><button onClick={handleFullBackup} className="hover:text-indigo-600 flex items-center gap-2">Backup Sessione <FileCode size={16} /></button></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-100 text-center md:text-left text-slate-400 font-bold text-sm">
            © 2024 Nessun Ostacolo Associazione. Tutti i diritti riservati.
          </div>
        </div>
      </footer>

      <ChatBot messages={chatMessages} setMessages={setChatMessages} />
      <button 
        onClick={() => setShowA11yMenu(!showA11yMenu)}
        className="fixed bottom-8 left-8 z-50 bg-white/80 backdrop-blur-md border border-slate-200 p-5 rounded-3xl shadow-2xl hover:scale-110 transition-all text-indigo-600"
      >
        <Accessibility size={28} />
      </button>

      {showA11yMenu && (
        <AccessibilityMenu settings={a11ySettings} setSettings={setA11ySettings} onBackup={handleFullBackup} />
      )}
    </div>
  );
};

export default App;
