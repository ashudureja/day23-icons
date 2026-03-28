
import { motion } from 'motion/react';

const variants = {
  group: {
    initial: {
      x: 0,
      y: 0,
    },
    hover: {
      x: [
        0,
        '2%',
        '-2%',
        '2%',
        '-2%',
        '2%',
        '-2%',
        '2%',
        '-2%',
        '2%',
        '-2%',
        0,
      ],
      y: [
        0,
        '-5%',
        '-5%',
        '-5%',
        '-5%',
        '-5%',
        '-5%',
        '-5%',
        '-5%',
        '-5%',
        0,
      ],
      transition: {
        ease: 'easeInOut',
        duration: 0.6,
      },
    },
  },
 
  line1: {
    initial: {
      rotate: 0,
    },
    hover: {
      transformOrigin: 'bottom left',
      rotate: [0, 5, -5, 5, -5, 5, -5, 5, -5, 5, -5, 0],
      transition: { ease: 'easeInOut', duration: 0.6 },
    },
  },
  line2: {
    initial: {
      rotate: 0,
    },
    hover: {
      transformOrigin: 'top left',
      rotate: [0, 5, -5, 5, -5, 5, -5, 5, -5, 5, -5, 0],
      transition: { ease: 'easeInOut', duration: 0.6 },
    },
  },
  path1: {
    initial: {
      x: 0,
    },
    hover: {
      x: [0, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 0],
      transition: { ease: 'easeInOut', duration: 0.6 },
    },
  },
  path2: {
    initial: {
      x: 0,
    },
    hover: {
      x: [0, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 0],
      transition: { ease: 'easeInOut', duration: 0.6 },
    },
  },
  
};

function AlarmClock({ size = 40, ...props }) {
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
      variants={variants.group}
      initial="initial"
      whileHover="hover"
      {...props}
    >
      <motion.circle
        cx={12}
        cy={13}
        r={8}
        
      />
      <motion.line
        x1={12}
        y1={9}
        x2={12}
        y2={13}
        variants={variants.line1}
      />
      <motion.line
        x1={14}
        y1={15}
        x2={12}
        y2={13}
        variants={variants.line2}
      />
      <motion.path
        d="M5 3 2 6"
        variants={variants.path1}
      />
      <motion.path
        d="m22 6-3-3"
        variants={variants.path2}
      />
      <motion.path
        d="M6.38 18.7 4 21"
        
      />
      <motion.path
        d="M17.64 18.67 20 21"
       
      />
    </motion.svg>
  );
}

export default AlarmClock;