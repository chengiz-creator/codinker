import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import poster from "../../assets/poster.jpg";
import videoSrc from "../../assets/video/codinker-hero-video.mp4";
import BackgroundEffect from "../effects/BackgroundEffect";

const Hero: React.FC = () => {
  const videoUrl = videoSrc;
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-8 overflow-hidden">
      {/* Background Particles */}
      <BackgroundEffect />

      {/* Gradient Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(60, 239, 255, 0.15), transparent 60%),
            radial-gradient(circle at 80% 20%, rgba(106, 60, 239, 0.15), transparent 40%)
          `,
        }}
      />

      {/* Main Content Container */}
      <div className="container mx-auto px-4 py-10 md:py-14 relative z-10 flex flex-col items-center">
        {/* Text Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold mb-6 text-white leading-tight drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Ship faster with <br />
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
              Codinker
            </span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl drop-shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Supercharge your projects with Codinker’s cutting-edge hosting
            solutions. Scale effortlessly and secure your success.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:+919403113656"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-medium shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
              whileHover={{
                scale: 1.1,
                boxShadow: "0 0 15px rgba(60, 239, 255, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </motion.a>
            <motion.button
              className="px-8 py-3 rounded-full bg-transparent border-2 border-primary-500 text-white font-medium hover:bg-primary-500/20 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>

        {/* Video Section */}
        <motion.div
          className="relative rounded-2xl overflow-hidden border border-gray-800 w-full max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px]">
            <video
              className="w-full h-full object-cover"
              poster={poster}
              muted
              playsInline
              autoPlay
              loop
              // src={videoSrc}

              src={videoUrl}
            >
              <img
                src={poster}
                alt="Cloud Hosting Fallback"
                className="w-full h-full object-cover"
              />
            </video>
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-50" />
          </div>
          <div className="p-6 text-center">
            <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">
              Next-Gen Hosting
            </h2>
            <p className="text-gray-300 text-base">
              Unleash your potential with Codinker’s powerful cloud
              infrastructure.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
