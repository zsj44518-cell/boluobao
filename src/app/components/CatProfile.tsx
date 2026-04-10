import { motion } from 'motion/react';
import type { HiddenStats } from '../utils/events';

interface CatProfileProps {
  stats: HiddenStats;
  catName: string;
}

export function CatProfile({ stats, catName }: CatProfileProps) {
  const statsList = [
    { key: 'intimacy', label: '亲密度', emoji: '💕', color: 'from-pink-500 to-rose-500' },
    { key: 'intelligence', label: '智力', emoji: '🧠', color: 'from-blue-500 to-cyan-500' },
    { key: 'wildness', label: '野性', emoji: '🦁', color: 'from-orange-500 to-yellow-500' },
    { key: 'dependency', label: '依赖度', emoji: '👶', color: 'from-purple-500 to-pink-500' },
    { key: 'curiosity', label: '好奇心', emoji: '🔍', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
        {catName}的档案
      </h3>
      
      <div className="space-y-3">
        {statsList.map((stat) => {
          const value = stats[stat.key as keyof HiddenStats];
          const percentage = Math.max(0, Math.min(100, value));
          
          return (
            <div key={stat.key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                  <span>{stat.emoji}</span>
                  <span>{stat.label}</span>
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {Math.round(percentage)}/100
                </span>
              </div>
              
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
        <p className="text-xs text-blue-600 dark:text-blue-400 text-center">
          💡 不同的选择会影响隐藏属性<br/>
          试试切换场景，可能触发隐藏结局！
        </p>
      </div>
    </div>
  );
}
