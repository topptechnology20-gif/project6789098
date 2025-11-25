'use client'

import { motion } from 'framer-motion'
import { Utensils, Axe as Taxi, Clock, Mail } from 'lucide-react'

const icons = [
  {
    icon: Utensils,
    label: 'Order food',
    color: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  {
    icon: Taxi,
    label: 'Order a ride',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: Clock,
    label: 'Set a reminder',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    icon: Mail,
    label: 'Send an email',
    color: 'bg-pink-100',
    iconColor: 'text-pink-600',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const iconVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
  hover: {
    scale: 1.1,
    y: -5,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10,
    },
  },
}

export function AnimatedIcons() {
  return (
    <motion.div
      className="w-full py-8 md:py-12"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto px-4">
        {icons.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={index}
              className="flex flex-col items-center gap-3 md:gap-4"
              variants={iconVariants}
              whileHover="hover"
            >
              <div className={`${item.color} rounded-lg p-4 md:p-6 flex items-center justify-center transition-colors duration-300`}>
                <Icon size={56} className={`${item.iconColor} md:w-20 md:h-20`} />
              </div>
              <p className="text-sm md:text-base text-foreground font-medium text-center">
                {item.label}
              </p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
