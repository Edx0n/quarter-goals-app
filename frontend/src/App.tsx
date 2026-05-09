import { useState } from 'react';
import { useGoalStore } from './store/useGoalStore';
import { ObjectiveCard } from './components/ObjectiveCard';

export default function App() {
  const { objectives, addObjective } = useGoalStore();
  const [title, setTitle] = useState('');
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Quarter Goals</h1>
        <div className="mt-6 flex gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="flex-1 p-3 rounded-lg border" placeholder="New objective title..." />
          <button onClick={() => { addObjective(title); setTitle(''); }} className="px-6 py-3 bg-gray-900 text-white rounded-lg">Add Objective</button>
        </div>
      </header>
      <main className="max-w-3xl mx-auto space-y-6">
        {objectives.map((o) => <ObjectiveCard key={o.id} objective={o} />)}
      </main>
    </div>
  );
}