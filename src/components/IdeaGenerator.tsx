import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Loader2, Sparkles, ChevronRight, ChevronLeft, Bookmark, Check } from 'lucide-react';
import { BusinessIdea } from '../types';
import { cn } from '../lib/utils';
import { generateBusinessIdeas } from '../services/geminiService';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function IdeaGenerator() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savedIndices, setSavedIndices] = useState<Set<number>>(new Set());
  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [formData, setFormData] = useState({
    kidsAges: '',
    quietHours: '2-3 hrs',
    budget: '$500',
    passions: ''
  });

  useEffect(() => {
    async function loadProfile() {
      if (!auth.currentUser) return;
      try {
        const profileDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (profileDoc.exists()) {
          const data = profileDoc.data();
          setFormData(prev => ({
            ...prev,
            kidsAges: data.kidsAges || '',
            quietHours: data.quietHours || '2-3 hrs',
            budget: data.budget || '$500',
            passions: data.passions || ''
          }));
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${auth.currentUser?.uid}`);
      }
    }
    loadProfile();
  }, []);

  const handleSaveIdea = async (idea: BusinessIdea, index: number) => {
    if (!auth.currentUser) return;
    setSavingId(index);
    try {
      const path = 'ideas';
      await addDoc(collection(db, path), {
        ...idea,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp()
      });
      setSavedIndices(prev => new Set(prev).add(index));
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'ideas');
    } finally {
      setSavingId(null);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const data = await generateBusinessIdeas(formData);
      setIdeas(data);
      setStep(5); // Results step
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { title: 'The Crew', desc: "How old are your little ones? (This helps us calculate your rhythm)", field: 'kidsAges', placeholder: 'e.g., 2 and 4 years old' },
    { title: 'Quiet Hours', desc: "How much focused time do you realistically have daily?", field: 'quietHours', options: ['0-1 hrs', '2-3 hrs', '4+ hrs'] },
    { title: 'Investment', desc: "What's your initial comfort-level budget?", field: 'budget', placeholder: 'e.g., $500 - $1000' },
    { title: 'Passions', desc: "What lights you up? (Digital org, crafting, coaching...)", field: 'passions', placeholder: 'Describe your interests...' }
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-12 space-y-4 text-center">
        <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Idea Generator</h2>
        <p className="text-slate-500">Let's find the sweet spot between your life and your livelihood.</p>
        
        <div className="flex items-center justify-center space-x-2 pt-4">
          {[1, 2, 3, 4, 5].map((s) => (
            <div 
              key={s} 
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                step >= s ? "w-8 bg-terracotta-500" : "w-4 bg-sage-200"
              )}
            />
          ))}
        </div>
      </div>

      <div className="bg-white border border-sage-200 rounded-3xl p-8 md:p-12 shadow-sm">
        {step < 5 ? (
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-medium text-terracotta-600">{steps[step-1].title}</h3>
              <p className="text-slate-500">{steps[step-1].desc}</p>
            </div>

            <div className="space-y-4">
              {steps[step-1].options ? (
                <div className="grid grid-cols-1 gap-3">
                  {steps[step-1].options?.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFormData({ ...formData, [steps[step-1].field]: opt })}
                      className={cn(
                        "p-4 rounded-2xl border text-left transition-all",
                        formData[steps[step-1].field as keyof typeof formData] === opt
                          ? "bg-terracotta-50 border-terracotta-500 text-terracotta-600 shadow-inner"
                          : "bg-cream-50 border-sage-200 hover:border-sage-400"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <textarea
                  autoFocus
                  className="w-full bg-cream-50 border border-sage-200 rounded-2xl p-4 focus:ring-2 focus:ring-terracotta-200 focus:border-terracotta-500 outline-none transition-all h-32 md:h-40"
                  placeholder={steps[step-1].placeholder}
                  value={formData[steps[step-1].field as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [steps[step-1].field]: e.target.value })}
                />
              )}
            </div>

            <div className="flex justify-between items-center pt-8">
              <button
                disabled={step === 1}
                onClick={() => setStep(step - 1)}
                className="flex items-center text-slate-400 hover:text-slate-600 disabled:opacity-0 transition-opacity"
              >
                <ChevronLeft className="mr-2" /> Back
              </button>
              
              <button
                onClick={step === 4 ? handleSubmit : () => setStep(step + 1)}
                disabled={loading}
                className="bg-terracotta-500 text-white px-8 py-4 rounded-2xl font-medium flex items-center hover:bg-terracotta-600 transition-colors shadow-lg shadow-terracotta-200"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" /> Brewing Ideas...
                  </>
                ) : (
                  <>
                    {step === 4 ? 'Generate My Future' : 'Next Step'} <ChevronRight className="ml-2" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-display font-medium text-slate-900 flex items-center">
                <Sparkles className="text-terracotta-500 mr-2" /> Personalized Niches
              </h3>
              <button 
                onClick={() => setStep(1)}
                className="text-sm text-sage-600 hover:underline"
              >
                Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {ideas.map((idea, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-sage-50 rounded-2xl border border-sage-100 space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-lg text-slate-900">{idea.title}</h4>
                      <p className="text-terracotta-600 font-medium text-sm">{idea.niche}</p>
                    </div>
                    <button 
                      onClick={() => handleSaveIdea(idea, index)}
                      disabled={savingId === index || savedIndices.has(index)}
                      className={cn(
                        "p-2 rounded-xl transition-all",
                        savedIndices.has(index) 
                          ? "bg-sage-100 text-sage-600" 
                          : "hover:bg-terracotta-50 text-slate-400 hover:text-terracotta-600"
                      )}
                    >
                      {savingId === index ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : savedIndices.has(index) ? (
                        <Check size={20} />
                      ) : (
                        <Bookmark size={20} />
                      )}
                    </button>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{idea.description}</p>
                  <div className="flex gap-4 pt-2">
                    <div className="flex-1 bg-white p-3 rounded-xl border border-sage-100 text-center">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Time Focus</div>
                      <div className="text-xs font-semibold text-slate-700">{idea.timeCommitment}</div>
                    </div>
                    <div className="flex-1 bg-white p-3 rounded-xl border border-sage-100 text-center">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">ROI Potential</div>
                      <div className="text-xs font-semibold text-terracotta-500">{idea.potentialROI}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
