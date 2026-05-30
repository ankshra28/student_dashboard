"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, Cpu } from "lucide-react";

interface Props {
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: Props) {
  const icons: any = {
    Brain,
    Rocket,
    Cpu,
  };

  const Icon = icons[icon_name] || Brain;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <Icon className="text-purple-400" />
        <span>{progress}%</span>
      </div>

      <h3 className="text-xl font-semibold mb-4">
        {title}
      </h3>

      <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1 }}
          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
        />
      </div>
    </motion.article>
  );
}