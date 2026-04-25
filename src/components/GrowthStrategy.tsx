import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Flag, Rocket, ShieldCheck, Gift, Loader2, Plus, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, where, onSnapshot, addDoc, updateDoc, doc, serverTimestamp, orderBy } from 'firebase/firestore';

interface Task {
  id: string;
  title: string;
  category: 'prep' | 'launch' | 'growth';
  completed: boolean;
}

export default function GrowthStrategy() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Task[];
      
      // If no tasks, add default ones
      if (taskList.length === 0) {
        seedDefaultTasks();
      } else {
        setTasks(taskList);
        setLoading(false);
      }
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, 'tasks');
    });

    return unsubscribe;
  }, []);

  const seedDefaultTasks = async () => {
    if (!auth.currentUser) return;
    const defaults: Omit<Task, 'id'>[] = [
      { title: 'Define your "Why" & Ethical Values', category: 'prep', completed: true },
      { title: 'Set up your Creator Email', category: 'prep', completed: false },
      { title: 'Design Lead Magnet (Printable)', category: 'prep', completed: false },
      { title: 'Announce your journey publicly', category: 'launch', completed: false },
      { title: 'First 5 High-Value Posts', category: 'launch', completed: false },
      { title: 'Collaborate with 2 other mamas', category: 'growth', completed: false },
    ];

    try {
      for (const t of defaults) {
        await addDoc(collection(db, 'tasks'), {
          ...t,
          userId: auth.currentUser.uid,
          createdAt: serverTimestamp()
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'tasks');
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      await updateDoc(doc(db, 'tasks', task.id), {
        completed: !task.completed
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `tasks/${task.id}`);
    }
  };

  const addTask = async (category: string) => {
    if (!newTaskTitle.trim() || !auth.currentUser) return;
    try {
      await addDoc(collection(db, 'tasks'), {
        title: newTaskTitle,
        category,
        completed: false,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp()
      });
      setNewTaskTitle('');
      setAddingTo(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'tasks');
    }
  };

  const columns = [
    { title: 'The Root', sub: 'Pre-Launch / Foundation', icon: ShieldCheck, color: 'bg-cream-200', id: 'prep' },
    { title: 'The Bloom', sub: 'Active Launch Phase', icon: Rocket, color: 'bg-terracotta-50', id: 'launch' },
    { title: 'The Legacy', sub: 'Scaling & Collaboration', icon: Flag, color: 'bg-sage-50', id: 'growth' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-terracotta-500 mb-4" size={32} />
        <p className="text-slate-500 italic">Unrolling your custom growth roadmap...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900">Ethical Growth Strategy</h2>
        <p className="text-slate-500">A 30-day rhythm focused on connection over competition.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => (
          <div key={col.id} className="space-y-4">
            <div className={cn("p-6 rounded-3xl border border-sage-200/50 flex flex-col items-center text-center space-y-3", col.color)}>
              <col.icon size={24} className="text-slate-800" />
              <div>
                <h3 className="font-display font-bold text-lg">{col.title}</h3>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{col.sub}</p>
              </div>
            </div>

            <div className="space-y-3">
              {tasks.filter(t => t.category === col.id).map((task) => (
                <button
                  key={task.id}
                  onClick={() => toggleTask(task)}
                  className={cn(
                    "w-full p-5 rounded-2xl border text-left flex items-start space-x-3 transition-all",
                    task.completed 
                      ? "bg-white border-sage-200 opacity-60 grayscale" 
                      : "bg-white border-sage-100 hover:border-terracotta-200 shadow-sm"
                  )}
                >
                  {task.completed ? <CheckCircle2 className="text-sage-500 mt-0.5" size={20} /> : <Circle className="text-slate-300 mt-0.5" size={20} />}
                  <span className={cn("text-sm font-medium", task.completed ? "line-through text-slate-400" : "text-slate-700")}>
                    {task.title}
                  </span>
                </button>
              ))}
              
              {addingTo === col.id ? (
                <div className="p-4 bg-white rounded-2xl border border-terracotta-200 shadow-sm space-y-3">
                  <input
                    autoFocus
                    type="text"
                    className="w-full bg-cream-50 border border-sage-100 rounded-xl px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-terracotta-300"
                    placeholder="Describe milestone..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTask(col.id)}
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => addTask(col.id)}
                      className="flex-1 bg-terracotta-500 text-white text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg"
                    >
                      Save
                    </button>
                    <button 
                      onClick={() => setAddingTo(null)}
                      className="p-2 text-slate-400 hover:text-slate-600"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setAddingTo(col.id)}
                  className="w-full p-4 rounded-2xl border border-dashed border-sage-200 text-slate-400 text-xs font-semibold hover:bg-cream-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={14} /> Add Custom Milestone
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-sage-200 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="w-16 h-16 bg-terracotta-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Gift className="text-terracotta-500" size={32} />
        </div>
        <div className="space-y-2">
          <h4 className="text-xl font-display font-semibold">Lead Magnet Spotlight</h4>
          <p className="text-slate-500 leading-relaxed max-w-2xl">
            Ethical marketing starts with giving first. Have you considered a <span className="text-terracotta-600 font-bold">Printable Chore Chart</span> or a <span className="text-terracotta-600 font-bold">5-Minute Reset Playlist</span>? 
            Moms value time-savers more than anything else.
          </p>
        </div>
        <button className="md:ml-auto px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold whitespace-nowrap hover:bg-slate-800 transition-colors">
          Get Roadmap
        </button>
      </div>
    </div>
  );
}
