import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react';

import AlarmClock from './AlarmClock'
import Volume from './Volume'
import Menu from './Menu'
import Bell from './Bell'
import Message from './Message'

const App = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)


  const icons = [
    { id: 1, label: 'Alarm', component: <AlarmClock /> },
    { id: 2, label: 'Volume', component: <Volume /> },
    { id: 3, label: 'Menu', component: <Menu /> },
    { id: 4, label: 'Notifications', component: <Bell /> },
    { id: 5, label: 'Messages', component: <Message /> },
  ]

  return (
    <div className='h-screen w-full bg-[#f5f4f3] flex items-center justify-center'>
      <div className='flex gap-5'>
        
      
        {icons.map((icon, index) => (
          <div
            key={icon.id}
            className='relative h-22 w-22 bg-white rounded-2xl flex items-center justify-center shadow-border   transition-colors'
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            
            <AnimatePresence>
              {hoveredIndex === index && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute -top-12 px-3 py-1.5 bg-black text-white text-xs font-medium rounded-lg shadow-xl  z-10"
                >
                  {icon.label}
                 
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Render the Icon */}
            {icon.component}
          </div>
        ))}

      </div>
    </div>
  )
}

export default App