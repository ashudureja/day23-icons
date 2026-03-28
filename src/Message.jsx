
import { motion } from 'motion/react';

const variants = {
  group: {
    initial: {
      rotate: 0,
    },
    hover: {
      transformOrigin: 'bottom left',
      rotate: [0, 8, -8, 2, 0],
      transition: {
        ease: 'easeInOut',
        duration: 0.8,
        times: [0, 0.4, 0.6, 0.8, 1],
      },
    },
  },
  path2: {
    initial: {
      opacity: 1,
      pathLength: 1,
      pathOffset: 0,
    },
    hover: {
      opacity: [1, 0, 1],
      pathLength: [1, 0, 1],
      pathOffset: [0, 1, 0],
      transition: {
        duration: 0.6,
        ease: 'easeInOut',
        opacity: { duration: 0.01 },
      },
    },
  },
  path3: {
    initial: {
      opacity: 1,
      pathLength: 1,
      pathOffset: 0,
    },
    hover: {
      opacity: [1, 0, 1],
      pathLength: [1, 0, 1],
      pathOffset: [0, 1, 0],
      transition: {
        duration: 0.6,
        ease: 'easeInOut',
        opacity: { duration: 0.01 },
      },
    },
  },
};

function Message({ size = 40}) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="initial"
      whileHover="hover"
    
    >
      <motion.g variants={variants.group}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <motion.path
          d="M13 8H7"
          variants={variants.path2}
        />
        <motion.path
          d="M17 12H7"
          variants={variants.path3}
        />
      </motion.g>
    </motion.svg>
  );
}

export default   Message;