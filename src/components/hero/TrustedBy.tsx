// import type React from "react";
// import { motion } from "framer-motion";

// const companies = [
//   "Microsoft",
//   "AWS",
//   "TechStream",
//   "CloudFusion",
//   "NextGenAI",
//   "DataPulse",
//   "CodeCraft",
//   "SecureSphere",
//   "VisionaryLabs",
//   "StackNex",
//   "CyberForge",
//   "AppVortex",
//   "NanoByte",
//   "QuantumLeap",
//   "SkyForge",
//   "InnoTect",
//   "DevOpsify",
//   "PixelPioneers",
// ];

// const TrustedBy: React.FC = () => {
//   return (
//     <div className="w-full overflow-hidden bg-black py-16 relative">
//       {/* Animated background particles */}
//       <div className="absolute inset-0 overflow-hidden">
//         {[...Array(40)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-0.5 h-0.5 bg-white/10 rounded-full"
//             initial={{
//               x: Math.random() * 100 + "%",
//               y: Math.random() * 100 + "%",
//               opacity: 0,
//             }}
//             animate={{
//               opacity: [0, 0.1, 0],
//               scale: [1, 1.5, 1],
//             }}
//             transition={{
//               duration: 2 + Math.random() * 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-4 relative z-10">
//         <motion.h3
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-12 text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
//         >
//           Trusted by the World's Fastest-Growing Companies
//         </motion.h3>

//         <div className="relative py-8">
//           {/* First animation row */}
//           <motion.div
//             className="flex gap-16 mb-8"
//             animate={{ x: ["0%", "-100%"] }}
//             transition={{
//               repeat: Number.POSITIVE_INFINITY,
//               duration: 40,
//               ease: "linear",
//             }}
//           >
//             {[...companies, ...companies].map((company, index) => (
//               <motion.div
//                 key={index}
//                 className="flex items-center"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ type: "spring", stiffness: 300 }}
//               >
//                 <span className="text-white/90 text-2xl font-medium px-6 py-3 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
//                   {company}
//                 </span>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* Second animation row (opposite direction) */}
//           {/* <motion.div
//             className="flex gap-16"
//             animate={{ x: ["-100%", "0%"] }}
//             transition={{
//               repeat: Number.POSITIVE_INFINITY,
//               duration: 45,
//               ease: "linear",
//             }}
//           >
//             {[...companies.reverse(), ...companies.reverse()].map(
//               (company, index) => (
//                 <motion.div
//                   key={index}
//                   className="flex items-center"
//                   whileHover={{ scale: 1.05 }}
//                   transition={{ type: "spring", stiffness: 300 }}
//                 >
//                   <span className="text-white/90 text-2xl font-medium px-6 py-3 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
//                     {company}
//                   </span>
//                 </motion.div>
//               )
//             )}
//           </motion.div> */}
//         </div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//           className="mt-2 mb-4 text-center"
//         >
//           <p className="text-white/70 text-lg font-light max-w-3xl mx-auto leading-relaxed">
//             Join thousands of innovative companies worldwide who leverage our
//             platform to accelerate their growth and digital transformation
//           </p>
//         </motion.div>
//       </div>

//       {/* Animated gradient border */}
//       <motion.div
//         className="absolute left-0 right-0 bottom-8 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
//         animate={{
//           backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//         }}
//       />
//     </div>
//   );
// };

// export default TrustedBy;

import type React from "react";
import { motion } from "framer-motion";

const companies = [
  "MS Fabricators",
  "MR Enterprises",
  "Digital Nation247",
  "Bytkode Labs",
];

const TrustedBy: React.FC = () => {
  return (
    <div className="w-full overflow-hidden bg-black py-16 relative">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white/10 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: 0,
            }}
            animate={{
              opacity: [0, 0.1, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          Trusted by the World's Fastest-Growing Companies
        </motion.h3>

        <div className="relative py-8">
          {/* Static company row */}
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="text-white/90 text-2xl font-medium px-6 py-3 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
                  {company}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-2 mb-4 text-center"
        >
          <p className="text-white/70 text-lg font-light max-w-3xl mx-auto leading-relaxed">
            Join thousands of innovative companies worldwide who leverage our
            platform to accelerate their growth and digital transformation
          </p>
        </motion.div>
      </div>

      {/* Animated gradient border */}
      <motion.div
        className="absolute left-0 right-0 bottom-8 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />
    </div>
  );
};

export default TrustedBy;
