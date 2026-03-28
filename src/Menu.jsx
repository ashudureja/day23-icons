
import { motion } from 'motion/react';

const variants = {
  line1: {
    initial: {
      rotate: 0,
      x: 0,
      y: 0,
    },
    hover: {
      rotate: -45,
      x: -2.35,
      y: 0.35,
      transformOrigin: 'top right',
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20,
      },
    },
  },
  line2: {
    initial: {
      opacity: 1,
    },
    hover: {
      opacity: 0,
      transition: {
        ease: 'easeInOut',
        duration: 0.2,
      },
    },
  },
  line3: {
    initial: {
      rotate: 0,
      x: 0,
      y: 0,
    },
    hover: {
      rotate: 45,
      x: -2.35,
      y: -0.35,
      transformOrigin: 'bottom right',
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20,
      },
    },
  },
};

function Menu({ size = 40, ...props }) {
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
      {...props}
    >
      <motion.line
        x1={4}
        y1={6}
        x2={20}
        y2={6}
        variants={variants.line1}
      />
      <motion.line
        x1={4}
        y1={12}
        x2={20}
        y2={12}
        variants={variants.line2}
      />
      <motion.line
        x1={4}
        y1={18}
        x2={20}
        y2={18}
        variants={variants.line3}
      />
    </motion.svg>
  );
}

export default Menu ;