import { useState } from 'react';
import { motion } from 'motion/react';
import { Smartphone, BookOpen, Hash, Copy, Check, Loader2, Image as ImageIcon } from 'lucide-react';
import { ContentIdea, CaptionOutput } from '../types';
import { cn } from '../lib/utils';
import { generateContentIdeas, generateCaptions } from '../services/geminiService';

export default function ContentSuite() {
  const [activeTab, setActiveTab] = useState<'ideas' | 'caption'>('ideas');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  
  // States for Ideas
  const [niche, setNiche] = useState('');
  const [platform, setPlatform] = useState('Instagram Reels');
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);

  // States for Caption
  const [struggle, setStruggle] = useState('');
  const [captionResult, setCaptionResult] = useState<CaptionOutput | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleGenerateIdeas = async () => {
    setLoading(true);
    try {
      const data = await generateContentIdeas({ niche, platform });
      setIdeas(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleGenerateCaption = async () => {
    setLoading(true);
    try {
      const data = await generateCaptions({ struggle });
      setCaptionResult(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900">Content & Caption Suite</h2>
          <p className="text-slate-500">Ethical storytelling for growth.</p>
        </div>
        <div className="flex p-1 bg-white border border-sage-200 rounded-2xl w-fit">
          <button
            onClick={() => setActiveTab('ideas')}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all",
              activeTab === 'ideas' ? "bg-terracotta-500 text-white shadow-sm" : "text-slate-500 hover:bg-cream-50"
            )}
          >
            Ideas
          </button>
          <button
            onClick={() => setActiveTab('caption')}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all",
              activeTab === 'caption' ? "bg-terracotta-500 text-white shadow-sm" : "text-slate-500 hover:bg-cream-50"
            )}
          >
            Caption Tool
          </button>
        </div>
      </div>

      <div className="bg-white border border-sage-200 rounded-3xl p-8 shadow-sm">
        {activeTab === 'ideas' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Your Niche</label>
                <input
                  className="w-full bg-cream-50 border border-sage-200 rounded-2xl p-4 focus:ring-2 focus:ring-terracotta-200 outline-none"
                  placeholder="e.g., Sensory Play for Toddlers"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Platform</label>
                <select 
                  className="w-full bg-cream-50 border border-sage-200 rounded-2xl p-4 focus:ring-2 focus:ring-terracotta-200 outline-none appearance-none"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                >
                  <option>Instagram Reels</option>
                  <option>TikTok</option>
                  <option>Blog Post</option>
                  <option>Email Newsletter</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleGenerateIdeas}
              disabled={loading || !niche}
              className="w-full bg-sage-500 text-white py-4 rounded-2xl font-bold hover:bg-sage-600 transition-colors flex items-center justify-center disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : "Generate 10 Ethical Hooks"}
            </button>

            {ideas.length > 0 && (
              <div className="pt-8 space-y-4">
                <h4 className="text-lg font-display font-semibold flex items-center">
                  <Smartphone className="mr-2 text-terracotta-500" size={20} /> Content Blueprint
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {ideas.map((item, i) => (
                    <div key={i} className="group p-6 bg-sage-50 rounded-2xl border border-sage-100 flex items-start justify-between">
                      <div className="space-y-2 max-w-[85%]">
                        <span className="inline-block px-2 py-0.5 bg-terracotta-100 text-terracotta-600 rounded text-[10px] font-bold uppercase tracking-wider">Hook</span>
                        <p className="font-semibold text-slate-900">"{item.hook}"</p>
                        <p className="text-sm text-slate-600 leading-relaxed italic">{item.idea}</p>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(item.hook, `hook-${i}`)}
                        className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-terracotta-500 transition-all"
                      >
                        {copied === `hook-${i}` ? <Check size={18} className="text-sage-600" /> : <Copy size={18} />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Today's Struggle / Story</label>
              <textarea
                className="w-full bg-cream-50 border border-sage-200 rounded-2xl p-4 h-32 outline-none focus:ring-2 focus:ring-terracotta-200"
                placeholder="Share a vulnerable moment or a lesson you learned today..."
                value={struggle}
                onChange={(e) => setStruggle(e.target.value)}
              />
            </div>
            <button
              onClick={handleGenerateCaption}
              disabled={loading || !struggle}
              className="w-full bg-terracotta-500 text-white py-4 rounded-2xl font-bold hover:bg-terracotta-600 transition-colors flex items-center justify-center disabled:opacity-50 shadow-lg shadow-terracotta-200"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : "Write My Captions"}
            </button>

            {captionResult && (
              <div className="pt-8 space-y-12">
                {/* Hooks */}
                <section className="space-y-4">
                  <h4 className="text-lg font-display font-semibold flex items-center text-slate-800">
                    <Smartphone className="mr-2 text-terracotta-500" size={18} /> Ethical Hooks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {captionResult.hooks.map((h, i) => (
                      <button
                        key={i}
                        onClick={() => copyToClipboard(h, `cap-hook-${i}`)}
                        className="px-4 py-2 bg-cream-100 border border-sage-200 rounded-full text-sm text-slate-700 hover:bg-white hover:border-terracotta-500 transition-all flex items-center"
                      >
                        {h} {copied === `cap-hook-${i}` && <Check size={14} className="ml-2 text-sage-600" />}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Captions */}
                <section className="space-y-4">
                  <h4 className="text-lg font-display font-semibold flex items-center text-slate-800">
                    <BookOpen className="mr-2 text-sage-500" size={18} /> Three Lengths
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {(Object.entries(captionResult.captions) as [string, string][]).map(([key, text]) => (
                      <div key={key} className="bg-sage-50 p-6 rounded-2xl space-y-4 border border-sage-100 relative">
                        <div className="uppercase text-[10px] font-bold text-slate-400 tracking-widest">{key}</div>
                        <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed line-clamp-6">{text}</p>
                        <button 
                          onClick={() => copyToClipboard(text, `cap-body-${key}`)}
                          className="w-full flex items-center justify-center space-x-2 py-2 bg-white rounded-xl text-xs font-semibold text-terracotta-600 border border-terracotta-100 hover:bg-terracotta-50 transition-colors pb-safe"
                        >
                          {copied === `cap-body-${key}` ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copied === `cap-body-${key}` ? 'Copied' : 'Copy Caption'}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Extras */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-4">
                    <h4 className="text-base font-display font-semibold flex items-center text-slate-800">
                      <Hash className="mr-2 text-terracotta-500" size={18} /> Hashtags
                    </h4>
                    <div className="bg-cream-100 p-4 rounded-2xl border border-sage-100 text-sm text-slate-500 font-mono">
                      {captionResult.hashtags.join(' ')}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-base font-display font-semibold flex items-center text-slate-800">
                      <ImageIcon className="mr-2 text-sage-500" size={18} /> Visual Direction
                    </h4>
                    <ul className="space-y-2">
                      {captionResult.visualSuggestions.map((v, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start">
                          <span className="w-1.5 h-1.5 bg-terracotta-300 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
