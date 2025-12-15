import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import Footer from "../components/footer/Footer";
import Header from "../components/Header/Header";

const tiers = [
  {
    name: "Basic",
    price: 59,
    description:
      "Ideal for small businesses and personal projects looking to get started with cloud hosting.",
    features: [
      "Up to 10 websites hosted",
      "Basic CDN integration",
      "SSL certificates included",
      "24/7 email support",
    ],
    cta: "Contact Us",
    mostPopular: false,
  },
  {
    name: "Pro",
    price: 199,
    description:
      "Perfect for growing businesses requiring advanced hosting and cloud features.",
    features: [
      "Unlimited websites hosted",
      "Advanced CDN & caching",
      "Priority support",
      "Custom domain setup",
      "Analytics dashboard",
    ],
    cta: "Contact Us",
    mostPopular: true,
  },
  {
    name: "Enterprise",
    price: 299,
    description:
      "Robust, enterprise-grade solution for high-demand projects and large teams.",
    features: [
      "Dedicated hosting environment",
      "Custom infrastructure scaling",
      "Advanced security features",
      "Dedicated account manager",
      "24/7 enterprise support",
    ],
    cta: "Contact Us",
    mostPopular: false,
  },
];

export default function PricingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <Header />
      <div
        id="pricing"
        className="relative py-24 sm:py-32 scroll-mt-20 bg-black min-h-screen flex items-center"
      >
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

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 px-4 py-1.5 rounded-full mb-4"
            >
              <Sparkles className="h-4 w-4 text-primary-500" />
              <h2 className="text-base font-semibold leading-7 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                Pricing
              </h2>
            </motion.div>

            <motion.p
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Choose the right plan for your{" "}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                cloud solution
              </span>
            </motion.p>

            <motion.p
              className="mt-6 text-lg leading-8 text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Whether you're launching a personal project or scaling a
              high-traffic business, we have a plan that suits your needs.
            </motion.p>
          </motion.div>

          <motion.div
            className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                variants={item}
                whileHover={{
                  y: -10,
                  boxShadow: tier.mostPopular
                    ? "0 0 25px rgba(60, 239, 255, 0.3)"
                    : "0 0 20px rgba(30, 30, 30, 0.5)",
                }}
                className={`
                relative flex flex-col rounded-3xl p-8 transition-all duration-300
                ${
                  tier.mostPopular
                    ? "bg-gradient-to-b from-[#0f0f13] to-[#050505] border border-primary-500"
                    : "bg-[#0f0f13] border border-gray-800"
                }
              `}
              >
                {tier.mostPopular && (
                  <div className="absolute -top-5 inset-x-0 flex justify-center">
                    <motion.p
                      className="rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 px-4 py-1 text-sm font-semibold text-black"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    >
                      Most popular
                    </motion.p>
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-semibold leading-8 text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-gray-300">
                    {tier.description}
                  </p>
                  <div className="mt-6 flex items-baseline gap-x-1">
                    <span
                      className={`text-5xl font-bold tracking-tight ${
                        tier.mostPopular
                          ? "bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text"
                          : "text-white"
                      }`}
                    >
                      ${tier.price}
                    </span>
                    <span className="text-sm font-semibold leading-6 text-gray-400">
                      /month
                    </span>
                  </div>
                </div>

                <ul
                  role="list"
                  className="mb-8 space-y-4 text-sm leading-6 text-gray-300"
                >
                  {tier.features.map((feature) => (
                    <motion.li
                      key={feature}
                      className="flex gap-x-3 items-center"
                      whileHover={{ x: 5 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      }}
                    >
                      <div
                        className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center ${
                          tier.mostPopular
                            ? "bg-gradient-to-r from-primary-500 to-secondary-500"
                            : "bg-gray-700"
                        }`}
                      >
                        <Check
                          className="h-4 w-4 text-black"
                          aria-hidden="true"
                        />
                      </div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  href="tel:+919403113656"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: tier.mostPopular
                      ? "0 0 15px rgba(60, 239, 255, 0.5)"
                      : "0 0 10px rgba(106, 60, 239, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                  mt-auto rounded-full px-8 py-3.5 text-sm font-semibold shadow-sm transition-all duration-300 flex items-center justify-center gap-2
                  ${
                    tier.mostPopular
                      ? "bg-gradient-to-r from-primary-500 to-secondary-500 text-black hover:shadow-lg"
                      : "bg-gray-800 text-white hover:bg-gray-700"
                  }
                `}
                >
                  {tier.cta}
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="text-gray-400 max-w-2xl mx-auto">
              No credit card required.
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text font-medium">
                {" "}
                Cancel anytime.
              </span>
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
