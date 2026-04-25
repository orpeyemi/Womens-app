import { useState, useMemo } from 'react';
import MiniSearch from 'minisearch';
import { Search, Copy, Check, Filter } from 'lucide-react';
import { PromptItem } from '../types';
import { cn } from '../lib/utils';

export default function PromptVault() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const prompts: PromptItem[] = [
    { id: '1', title: 'Calm Nursery', category: 'Interiors', prompt: 'Minimalist nursery design, soft natural lighting, high-quality photography, muted terracotta and sage color palette, 8k.' },
    { id: '2', title: 'Mom-Preneur Desk', category: 'Lifestyle', prompt: 'A clean wooden desk with a latte, a notebook, and a small green plant. Soft morning light coming through a window. Authentic and warm feel.' },
    { id: '3', title: 'Product Flatlay', category: 'Marketing', prompt: 'Overhead view of organic baby products arranged on a cream linen surface. Soft shadows, natural aesthetic, professional studio lighting.' },
    { id: '4', title: 'Toddler Activity', category: 'Family', prompt: 'A young toddler engaged in sensory play with wooden toys. Soft focus background, warm high-key lighting, candid and joyful.' },
    { id: '5', title: 'Email Hero Image', category: 'Marketing', prompt: 'Abstract soft textures, light cream and terracotta waves, minimalist, clean space for text overlay, elegant and professional.' },
    { id: '6', title: 'Cozy Morning', category: 'Lifestyle', prompt: 'Hands holding a ceramic mug with herbal tea, chunky knit blanket in the background, soft natural sunlight, peaceful atmosphere.' },
    { id: '7', title: 'Kitchen Prep', category: 'Food', prompt: 'A clean, modern kitchen with fresh vegetables and a meal prep station. Bright, airy, and organized. Cinematic lighting.' },
    { id: '8', title: 'Yoga Garden', category: 'Wellness', prompt: 'A peaceful garden setting with a yoga mat and a water bottle. Soft evening glow, lush greenery, serene and calming.' },
  ];

  const categories = ['All', ...Array.from(new Set(prompts.map(p => p.category)))];

  const miniSearch = useMemo(() => {
    const ms = new MiniSearch({
      fields: ['title', 'category', 'prompt'],
      storeFields: ['title', 'category', 'prompt']
    });
    ms.addAll(prompts);
    return ms;
  }, []);

  const results = useMemo(() => {
    let filtered = prompts;
    if (searchQuery.trim()) {
      const searchRes = miniSearch.search(searchQuery, { prefix: true, fuzzy: 0.2 });
      filtered = searchRes.map(r => prompts.find(p => p.id === r.id)!);
    }
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    return filtered;
  }, [searchQuery, activeCategory, miniSearch]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900">AI Prompt Vault</h2>
          <p className="text-slate-500">Professional prompts for authentic, modest imagery.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              className="bg-white border border-sage-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-terracotta-200 w-full md:w-64 text-sm"
              placeholder="Search prompts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex bg-white border border-sage-200 rounded-2xl p-1 overflow-x-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all",
                  activeCategory === cat ? "bg-sage-500 text-white shadow-sm" : "text-slate-500 hover:bg-cream-50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {results.map((p) => (
          <div key={p.id} className="bg-white border border-sage-200 rounded-3xl p-6 space-y-4 hover:shadow-xl hover:shadow-sage-100 transition-all group">
            <div className="flex justify-between items-center">
              <span className="px-2 py-1 bg-cream-200 text-terracotta-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">{p.category}</span>
              <button 
                onClick={() => copyToClipboard(p.prompt, p.id)}
                className="flex items-center space-x-2 text-xs font-semibold text-slate-400 group-hover:text-terracotta-500 transition-colors"
              >
                {copied === p.id ? <Check size={14} className="text-sage-600" /> : <Copy size={14} />}
                <span>{copied === p.id ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <h4 className="font-display font-semibold text-xl text-slate-800">{p.title}</h4>
            <div className="bg-sage-50/50 p-4 rounded-2xl border border-sage-100/50">
              <p className="text-sm text-slate-500 leading-relaxed italic line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                "{p.prompt}"
              </p>
            </div>
          </div>
        ))}
      </div>

      {results.length === 0 && (
        <div className="text-center py-20 bg-cream-50 border border-dashed border-sage-200 rounded-3xl">
          <p className="text-slate-400">No prompts found matching your search. Try another keyword.</p>
        </div>
      )}
    </div>
  );
}
