import { ExternalLink, Palette, Headphones, Users, Image as ImageIcon } from 'lucide-react';

export default function ResourceHub() {
  const categories = [
    {
      title: 'Design Assets',
      icon: Palette,
      links: [
        { name: 'Canva Templates for Moms', url: 'https://canva.com', desc: 'Pre-made ethical marketing kits.' },
        { name: 'Unsplash: Calm Collection', url: 'https://unsplash.com', desc: 'Free high-res modest stock photos.' },
      ]
    },
    {
      title: 'Background Audio',
      icon: Headphones,
      links: [
        { name: 'NoCopyrightNasheeds (NCN)', url: 'https://youtube.com', desc: 'Halal background tracks for Reels.' },
        { name: 'Bensound: Calm Category', url: 'https://bensound.com', desc: 'Relaxing instrumental scores.' },
      ]
    },
    {
      title: 'Community & Growth',
      icon: Users,
      links: [
        { name: 'Mother-Preneur Network', url: 'https://facebook.com', desc: 'Connect with 20k+ creative mamas.' },
        { name: 'The Ethical Sales Wiki', url: 'https://notion.so', desc: 'Our collective guide to honest marketing.' },
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900">Resource Hub</h2>
        <p className="text-slate-500">Curated tools to support your building season.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, i) => (
          <div key={i} className="space-y-6">
            <h3 className="text-xl font-display font-semibold flex items-center">
              <cat.icon className="mr-3 text-terracotta-500" size={24} /> {cat.title}
            </h3>
            <div className="space-y-4">
              {cat.links.map((link, j) => (
                <a
                  key={j}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 bg-white border border-sage-200 rounded-3xl hover:border-terracotta-500 hover:shadow-lg hover:shadow-terracotta-100 transition-all group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-slate-900 group-hover:text-terracotta-600 font-display text-lg">{link.name}</h4>
                    <ExternalLink size={18} className="text-sage-400 group-hover:text-terracotta-500" />
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{link.desc}</p>
                </a>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-terracotta-500 rounded-bl-full opacity-20 group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 space-y-6">
            <h3 className="text-3xl font-display font-bold leading-tight">Join the 2026 <br /> Mastermind</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Weekly coffee chats, co-working sessions, and shared ethical audits of each other's businesses.
            </p>
            <button className="bg-white text-slate-900 px-6 py-3 rounded-2xl text-sm font-bold hover:bg-terracotta-50 transition-colors">
              Request Invite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
