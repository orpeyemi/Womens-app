import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, TrendingUp } from 'lucide-react';
import { AppView } from '../types';

export default function Dashboard({ setView }: { setView: (v: AppView) => void }) {
  const features = [
    { id: 'ideas', title: 'Business Ideas', desc: 'Find your niche based on your schedule.', icon: Star, color: 'bg-terracotta-100 text-terracotta-600' },
    { id: 'content', title: 'Content Suite', desc: 'Ethical captions and viral hooks.', icon: TrendingUp, color: 'bg-sage-100 text-sage-600' },
    { id: 'planner', title: '30-Day Planner', desc: 'Your strategic roadmap, balanced.', icon: Heart, color: 'bg-cream-200 text-terracotta-500' },
  ];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-display font-semibold text-slate-900"
        >
          Welcome back, <span className="text-terracotta-500">Mama.</span>
        </motion.h2>
        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">
          Your creative workspace designed for calm and profit. 
          No hustle culture, just meaningful growth at your own pace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.button
            key={f.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setView(f.id as AppView)}
            className="group p-8 bg-white border border-sage-200 rounded-3xl text-left hover:shadow-xl hover:shadow-sage-200/50 transition-all duration-500 relative overflow-hidden"
            id={`dashboard-feature-${f.id}`}
          >
            <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center ${f.color}`}>
              <f.icon size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-terracotta-600 transition-colors">{f.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">{f.desc}</p>
            <div className="flex items-center text-terracotta-500 font-medium text-sm group-hover:translate-x-2 transition-transform">
              Explore Tool <ArrowRight size={16} className="ml-2" />
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-sage-50 border border-sage-200 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-12"
      >
        <div className="flex-1 space-y-4">
          <h3 className="text-2xl font-display font-semibold">Today's Ethical Mantras</h3>
          <p className="text-slate-600 leading-relaxed italic">
            "My value is not measured by my productivity. I am building a legacy for my children by showing them what's possible with passion and integrity."
          </p>
        </div>
        <div className="h-24 w-px bg-sage-200 hidden md:block"></div>
        <div className="text-center md:text-left">
          <div className="text-3xl font-display font-bold text-terracotta-500">2026</div>
          <div className="text-slate-400 text-xs uppercase tracking-widest font-medium">The Year of You</div>
        </div>
      </motion.div>
    </div>
  );
}
