'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        ease: [0.25, 1, 0.5, 1], // Custom cinematic easing
        duration: 0.8 
      }}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  )
}
