'use client'

import { motion } from 'framer-motion'

interface InterviewProgressPanelProps {
  questionNumber: number
  totalQuestions: number
  currentTopic: string
  score: number
  confidence: number
}

const topics = [
  'Fundamentals',
  'On-Page SEO',
  'Technical SEO',
  'Link Building',
]

export default function InterviewProgressPanel({
  questionNumber,
  totalQuestions,
  currentTopic,
  score,
  confidence,
}: InterviewProgressPanelProps) {
  const progressPercentage = (questionNumber / totalQuestions) * 100

  return (
    <div className="glass rounded-2xl p-6 space-y-6">
      {/* Progress Bar */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-white">Interview Progress</h3>
          <span className="text-xs text-white/60">
            {questionNumber} / {totalQuestions}
          </span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-purple to-accent-blue"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Current Topic */}
      <div>
        <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">
          Current Topic
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {topics.map((topic, index) => (
            <motion.div
              key={topic}
              className={`px-3 py-2 rounded-lg text-xs font-medium text-center transition-all
                ${topic === currentTopic
                  ? 'bg-gradient-to-r from-accent-purple/60 to-accent-blue/60 text-white border border-accent-purple/50'
                  : 'bg-white/5 text-white/50 border border-white/10'
                }
              `}
              animate={topic === currentTopic ? { scale: 1.05 } : {}}
            >
              {topic}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Score and Confidence */}
      <div className="grid grid-cols-2 gap-4">
        {/* Score Indicator */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-white/50">Score</label>
            <span className="text-sm font-bold text-accent-purple">{score}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Confidence Indicator */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-white/50">Confidence</label>
            <span className="text-sm font-bold text-accent-blue">{confidence}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
