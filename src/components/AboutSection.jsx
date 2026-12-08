import { motion } from 'framer-motion';
import { ShieldCheck, Users, Sparkles, HeartHandshake } from 'lucide-react';
import { TOURNAMENT_INFO } from '../data/tournamentData';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'What is KSL?',
    text: 'Konnagar Super League (KSL 2026) is an ambitious floodlit football tournament designed with professional league standards—bringing franchise energy, structured fixtures, and unforgettable matchnights to Konnagar.',
  },
  {
    icon: ShieldCheck,
    title: 'Why We Organize KSL',
    text: 'We believe Konnagar deserves a premier football platform that mirrors the excitement of major national leagues while staying rooted in local pride and passion.',
  },
  {
    icon: Users,
    title: 'Promoting Local Talent',
    text: 'Our core commitment is discovering, spotlighting, and elevating gifted players from Konnagar and neighbouring areas onto a competitive, high-visibility stage.',
  },
  {
    icon: HeartHandshake,
    title: 'Sportsmanship & Community',
    text: 'Beyond goals and trophies, KSL champions teamwork, discipline, fair play, and neighbourhood unity—turning every matchday into a celebration for families and fans.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 border-b border-red-100 bg-white white-pitch-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-4"
          >
            <span className="inline-block rounded-full bg-red-50 border border-red-200 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#DC0808]">
              About The Tournament
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900 leading-none">
              WELCOME TO <span className="text-[#DC0808]">{TOURNAMENT_INFO.name}</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Born from a shared passion for the beautiful game, Konnagar Super League 2026 brings
              franchise-style football under dazzling stadium floodlights to the heart of Hooghly.
              Built for players, supporters, and partners who believe local football deserves a
              world-class stage.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-extrabold uppercase tracking-wider">
              <span className="rounded-lg bg-[#DC0808] text-white px-4 py-2 shadow-sm">
                Floodlit Stadium Football
              </span>
              <span className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-[#DC0808]">
                Local Talent First
              </span>
              <span className="rounded-lg bg-slate-900 text-white px-4 py-2">
                Community Driven
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="ksl-white-card rounded-3xl p-2.5">
              <img
                src="/images/match-night.jpg"
                alt="Competitive floodlit football action in Konnagar"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="ksl-white-card ksl-card-hover rounded-2xl p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-red-gradient text-white flex items-center justify-center shadow-lg shadow-red-600/20">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
