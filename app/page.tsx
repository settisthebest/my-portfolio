"use client";
import { motion } from "framer-motion";

export default function Home() {
  const springConfig = { type: "spring" as const, stiffness: 100, damping: 20, mass: 2 };// spring Animation setting
console.log("Projects rendered");
  return (
    <main className="fixed inset-0 bg-background flex items-center justify-center overflow-hidden">  
    {/* inset-0 : top:0  right:0 bottom:0 left:0  */}

      <motion.div
        initial={{ x: "100vw" }}
        animate={{ x: "-30vw" }}
        transition={{ ...springConfig }}
        className="absolute top-10 left-1/3 text-9xl font-bold"
      >
        Xiao
      </motion.div>   {/* "Xiao" div  */}

      <motion.div
        className="absolute top-48 left-1/3 text-9xl font-bold flex"
      >
        <motion.span
          initial={{ x: "100vw" }}
          animate={{ x: "-30vw" }}
          transition={{ ...springConfig, delay: 2}}
        >
          Y
        </motion.span>

        <motion.span
          initial={{ x: "100vw" }}
          animate={{ x: "-30vw"}}
          transition={{ type: "spring" , stiffness: 260, damping: 20, mass: 5, delay: 4}}  
        >
          an
        </motion.span>
      </motion.div>   {/* "Y" div and "an" span */}

    </main>
  );
}
