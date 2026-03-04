import SubjectCard from "@/components/SubjectCard";

export default function Home() {
  const subjects = [
    {
      title: "Epilepsi Nöbeti",
      description: "Bir arkadaşın nöbet geçiriyorsa ne yapmalısın? Sakin ol ve adımları izle!",
      href: "/epilepsi",
      color: "bg-primary/20 border-primary/40 hover:bg-primary/30",
      iconName: "Brain",
    },
    {
      title: "Burun Kanaması",
      description: "Burnun mu kanıyor? Burnu doğru şekilde tutmayı ve başını eğmeyi öğrenelim.",
      href: "/burun-kanamasi",
      color: "bg-secondary/20 border-secondary/40 hover:bg-secondary/30",
      iconName: "Droplet",
    },
    {
      title: "Düşme ve Çarpma",
      description: "Oyun oynarken düştün mü? Ufak tefek sıyrıklar ve şişlikler için ipuçları.",
      href: "/dusme-carpma",
      color: "bg-tertiary/20 border-tertiary/40 hover:bg-tertiary/30",
      iconName: "Activity",
    },
    {
      title: "Heimlich Manevrası",
      description: "Biri nefes almakta zorlanıyorsa ona nasıl yardımcı olabileceğini gör!",
      href: "/heimlich",
      color: "bg-quaternary/20 border-quaternary/40 hover:bg-quaternary/30",
      iconName: "HeartPulse",
    },
  ];

  return (
    <main className="min-h-screen p-6 md:p-12 lg:p-20 flex flex-col items-center max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center mb-16 mt-8 md:mt-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
        <div className="inline-flex items-center gap-2 bg-white/60 px-6 py-2 rounded-full mb-6 border-2 border-slate-100/50 shadow-sm">
          <span className="text-xl">🚑</span>
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-quaternary">
            Hayat Kurtaran Bilgiler
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight mb-8">
          İlk Yardım <span className="text-primary relative inline-block">
            Kahramanları
            <svg className="absolute w-full h-4 -bottom-2 left-0 text-secondary" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0 10 Q 50 20 100 10" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 font-semibold max-w-3xl mx-auto leading-relaxed mt-10">
          Ufak kazalarda ne yapacağını biliyor musun? Gel beraber öğrenelim ve sen de çevrendekiler için bir kahraman ol! 🦸‍♂️🦸‍♀️
        </p>
      </section>

      {/* Cards Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 w-full mt-4">
        {subjects.map((subject, index) => (
          <SubjectCard
            key={subject.title}
            title={subject.title}
            description={subject.description}
            href={subject.href}
            color={subject.color}
            iconName={subject.iconName}
            delay={index * 0.15}
          />
        ))}
      </section>
    </main>
  );
}
