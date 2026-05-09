import React from 'react';
import { Objective } from '../types/goals';
import { useGoalStore } from '../store/useGoalStore';

export const ObjectiveCard: React.FC<{ objective: Objective }> = ({ objective }) => {
  const updateKR = useGoalStore((s) => s.updateKeyResult);
  const progress = objective.keyResults.length > 0 ? Math.round(objective.keyResults.reduce((acc, kr) => acc + (kr.current / kr.target), 0) / objective.keyResults.length * 100) : 0;
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-900">{objective.title}</h3>
        <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-semibold">{progress}%</span>
      </div>
      {objective.keyResults.map((kr) => (
        <div key={kr.id} className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span>{kr.title}</span>
            <input type="number" value={kr.current} onChange={(e) => updateKR(objective.id, kr.id, Number(e.target.value))} className="w-16 border rounded text-right px-1" />
          </div>
          <div className="h-2 bg-gray-100 rounded-full"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(100, (kr.current / kr.target) * 100)}%` }} /></div>
        </div>
      ))}
    </div>
  );
};