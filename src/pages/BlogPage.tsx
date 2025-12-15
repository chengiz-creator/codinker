"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Share2,
  ChevronLeft,
  Tag,
  User,
} from "lucide-react";
import { useState } from "react";
import Footer from "../components/footer/Footer";
import Header from "../components/Header/Header";
import image1 from "../assets/saas-concept-collage.jpg";
import image2 from "../assets/hand-touching-tablet.jpg";

// Blog post data with corrected image typing
const blogPosts = [
  {
    id: 1,
    title: "What is Cloud Managed Services and Why Does Your Business Need It?",
    excerpt:
      "Technology is changing fast, and businesses are moving to the cloud to store data, run applications, and work more efficiently.",
    content: `Technology is changing fast, and businesses are moving to the cloud to store data, run applications, and work more efficiently. But managing cloud systems can be complicated and time-consuming. That's where Cloud Managed Services come in!

## What Are Cloud Managed Services?

Imagine you own a car but don't have time to maintain it. So, you hire a service company to take care of oil changes, repairs, and check-ups. Cloud Managed Services work the same way—but for your business's cloud systems!

A Cloud Managed Service Provider (MSP) takes care of:
- Monitoring & Fixing Issues – Making sure your cloud runs smoothly.
- Security & Protection – Keeping hackers and cyber threats away.
- Backups & Recovery – Saving your data so nothing is lost.
- Cost Management – Helping you avoid spending too much.
- 24/7 Support – Always ready to fix problems.

This means you don't have to worry about the technical side of the cloud—experts handle it for you!

## Why Should Businesses Use Cloud Managed Services?

### 1. Saves Money
Hiring a full IT team is expensive. Managed services let you pay only for what you need, saving money in the long run.

### 2. Better Security
Cyberattacks are a big risk today. Managed services keep your business safe with firewalls, encryption, and regular security updates.

### 3. Scalability – Grow When You Need
If your business suddenly grows, you need more cloud power. Managed services help you scale up or down easily without wasting resources.

### 4. No Downtime = No Business Loss
If your cloud system goes down, you lose money. Managed services monitor everything 24/7 to make sure things keep running.

### 5. Always Updated
Technology changes all the time. Cloud providers update software and security automatically, so you don't have to worry.

### 6. Less Stress, More Focus
Instead of worrying about IT problems, you and your team can focus on running your business.

### 7. Disaster Recovery
If something goes wrong—like a cyberattack or natural disaster—your data is backed up and can be restored quickly.

## Should Your Business Use Cloud Managed Services?

If your business relies on cloud computing but you don't want the hassle of managing it, then YES! Cloud Managed Services make things easier, safer, and more cost-effective.

## Final Thoughts

Technology is meant to help your business, not stress you out. With Cloud Managed Services, experts take care of the technical work while you focus on growth and success.

Looking for the best cloud solutions? Visit codinker.com to explore top-tier Cloud Managed Services that fit your business needs!`,
    date: "March 15, 2025",
    readTime: "5 min read",
    image: image1, // Corrected to use imported image directly
    author: "Alex Johnson",
    tags: ["Cloud Computing", "IT Services", "Business"],
  },
  {
    id: 2,
    title: "How a Website and Online Marketing Help Your Business Grow",
    excerpt:
      "In today's world, if your business isn't online, you're missing out on customers! A website and online marketing can help your business grow faster.",
    content: `In today's world, if your business isn't online, you're missing out on customers! A website and online marketing can help your business grow faster. Here's how:

## 1. Your Website: Your Online Shop

A website is like your store or office on the internet. When people want to know about your business, they search online. If they can't find you, they might go to your competitor instead!

### Why Your Business Needs a Website:
- ✔ Open 24/7 – Customers can check your business anytime, even when you're asleep.
- ✔ Builds Trust – A professional website makes your business look real and reliable.
- ✔ More Customers – People from different cities (or even countries) can find you.
- ✔ Easy Contact – Customers can call, message, or place orders through your site.
- ✔ Custom Built from Scratch – Unlike other platforms that rely on WordPress, Shopify, or Wix, websites built by codinker.com are fully custom-made, giving you complete control and flexibility.

Want a professional, fully custom website? Visit codinker.com today!

## 2. Online Marketing: Getting More Customers

A website is great, but you also need to bring people to it. That's where online marketing helps.

### Ways to Attract Customers Online:
- ✔ Google Search (SEO) – Helps your website appear when people search for your products.
- ✔ Social Media (Facebook, Instagram, etc.) – Lets you connect with customers and promote your business.
- ✔ Online Ads (Google & Facebook Ads) – Brings in more people by showing your business to the right audience.
- ✔ Email Marketing – Keeps your customers updated with new offers and products.

Need expert help with online marketing? Check out codinker.com for professional solutions!

## 3. More Customers = More Sales = Business Growth!

Let's say you own a clothing store. If you have only a physical shop, customers must visit in person. But with a website and online marketing:
- ✅ People from other places can buy from you.
- ✅ You can sell products even when your shop is closed.
- ✅ More people see your brand, which increases sales.

## 4. Get Started Today!

The sooner you start, the faster your business grows. Here's what to do:
- ✔ Get a custom website built from scratch (no WordPress, Shopify, or Wix).
- ✔ List your products/services & contact details.
- ✔ Create social media pages & start posting.
- ✔ Run ads to attract more visitors.

Want a fully custom website with no third-party limitations? Visit codinker.com and get started today!

## Final Thoughts

A website is your online shop, and online marketing brings customers to you. If you want more sales and business growth, go online today!

Explore the best custom-built website and online marketing solutions at codinker.com and take your business to the next level!`,
    date: "March 20, 2025",
    readTime: "6 min read",
    image: image2, // Corrected to use imported image directly
    author: "Sarah Miller",
    tags: ["Digital Marketing", "Web Development", "Business Growth"],
  },
];

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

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

  // Function to render content with proper formatting
  const renderContent = (content: string) => {
    const sections = content.split("\n\n");

    return sections.map((section, index) => {
      // Main headings (## Heading)
      if (section.startsWith("## ")) {
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="mt-12 mb-6"
          >
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
              {section.replace("## ", "")}
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mt-2"></div>
          </motion.div>
        );
      }

      // Sub headings (### Heading)
      else if (section.startsWith("### ")) {
        return (
          <motion.h3
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="text-xl md:text-2xl font-bold mt-8 mb-4 text-white"
          >
            {section.replace("### ", "")}
          </motion.h3>
        );
      }

      // Lists
      else if (section.includes("\n- ") || section.startsWith("- ")) {
        const listTitle = section.split("\n")[0].endsWith(":")
          ? section.split("\n")[0]
          : null;

        const listItems = section
          .replace(listTitle ? listTitle + "\n" : "", "")
          .split("\n")
          .filter((item) => item.trim().length > 0);

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="my-6"
          >
            {listTitle && (
              <p className="text-gray-200 mb-3 font-medium">{listTitle}</p>
            )}
            <ul className="space-y-3 bg-[#0a0a0e] p-5 rounded-xl border border-gray-800">
              {listItems.map((item, i) => {
                // Check if item starts with a checkmark
                if (item.includes("✔") || item.includes("✅")) {
                  return (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 * i }}
                      className="flex items-start gap-3 text-gray-200"
                    >
                      <span className="text-primary-500 text-lg mt-0.5">
                        {item.includes("✔") ? "✔" : "✅"}
                      </span>
                      <span>
                        {item.replace("- ✔ ", "").replace("- ✅ ", "")}
                      </span>
                    </motion.li>
                  );
                }

                // Regular list items
                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 * i }}
                    className="flex items-start gap-3 text-gray-200"
                  >
                    <span className="text-primary-500 flex-shrink-0 mt-1">
                      •
                    </span>
                    <span>{item.replace("- ", "")}</span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        );
      }

      // Regular paragraphs
      else {
        return (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="text-gray-300 mb-6 leading-relaxed text-lg"
          >
            {section}
          </motion.p>
        );
      }
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <div className="pt-24 pb-16 relative">
        {/* Gradient Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: `
              radial-gradient(circle at 30% 30%, rgba(60, 239, 255, 0.15), transparent 60%),
              radial-gradient(circle at 70% 70%, rgba(106, 60, 239, 0.15), transparent 40%)
            `,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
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
              <BookOpen className="h-4 w-4 text-primary-500" />
              <h2 className="text-base font-semibold leading-7 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                Our Blog
              </h2>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Insights &{" "}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                Resources
              </span>
            </motion.h1>

            <motion.p
              className="text-gray-300 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Stay updated with the latest trends, tips, and insights in cloud
              technology and digital marketing.
            </motion.p>
          </motion.div>

          {selectedPost === null ? (
            <motion.div
              className="grid md:grid-cols-2 gap-8"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {blogPosts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={item}
                  whileHover={{
                    y: -10,
                    boxShadow: "0 0 20px rgba(60, 239, 255, 0.2)",
                  }}
                  className="bg-[#0f0f13] border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <div className="relative h-48 md:h-64 overflow-hidden">
                    <img
                      src={post.image} // Corrected: uses string directly
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                    <p className="text-gray-300 mb-6">{post.excerpt}</p>

                    <motion.button
                      onClick={() => setSelectedPost(post.id)}
                      className="flex items-center gap-2 text-primary-500 font-medium"
                      whileHover={{ x: 5 }}
                    >
                      Read More <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="max-w-5xl mx-auto">
              {/* Back button */}
              <motion.button
                onClick={() => setSelectedPost(null)}
                className="flex items-center gap-2 text-primary-500 font-medium mb-8 group"
                whileHover={{ x: -5 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronLeft className="h-5 w-5 group-hover:transform group-hover:-translate-x-1 transition-transform" />
                Back to all posts
              </motion.button>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-[#0f0f13] border border-gray-800 rounded-2xl overflow-hidden"
              >
                {/* Hero image section */}
                <div className="relative h-64 md:h-96 overflow-hidden">
                  <img
                    src={
                      blogPosts.find((post) => post.id === selectedPost)
                        ?.image || image1 // Corrected: fallback to image1
                    }
                    alt={
                      blogPosts.find((post) => post.id === selectedPost)?.title
                    }
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                  {/* Title overlay on image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                    <motion.h1
                      className="text-3xl md:text-5xl font-bold mb-4 text-white leading-tight"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      {
                        blogPosts.find((post) => post.id === selectedPost)
                          ?.title
                      }
                    </motion.h1>
                  </div>
                </div>

                {/* Content section */}
                <div className="p-6 md:p-10">
                  {/* Meta information */}
                  <motion.div
                    className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-800"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="bg-primary-500/20 p-2 rounded-full">
                        <User className="h-4 w-4 text-primary-500" />
                      </div>
                      <span className="text-gray-300">
                        {
                          blogPosts.find((post) => post.id === selectedPost)
                            ?.author
                        }
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="bg-primary-500/20 p-2 rounded-full">
                        <Calendar className="h-4 w-4 text-primary-500" />
                      </div>
                      <span className="text-gray-300">
                        {
                          blogPosts.find((post) => post.id === selectedPost)
                            ?.date
                        }
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="bg-primary-500/20 p-2 rounded-full">
                        <Clock className="h-4 w-4 text-primary-500" />
                      </div>
                      <span className="text-gray-300">
                        {
                          blogPosts.find((post) => post.id === selectedPost)
                            ?.readTime
                        }
                      </span>
                    </div>

                    <div className="ml-auto">
                      <motion.button
                        className="flex items-center gap-2 text-gray-300 hover:text-primary-500 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Share2 className="h-4 w-4" /> Share
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Tags */}
                  <motion.div
                    className="flex flex-wrap gap-2 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    {blogPosts
                      .find((post) => post.id === selectedPost)
                      ?.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-primary-500/10 to-secondary-500/10 text-primary-500 border border-primary-500/20"
                        >
                          <Tag className="h-3 w-3" /> {tag}
                        </span>
                      ))}
                  </motion.div>

                  {/* Article content with enhanced formatting */}
                  <motion.div
                    className="article-content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    {renderContent(
                      blogPosts.find((post) => post.id === selectedPost)
                        ?.content || ""
                    )}
                  </motion.div>

                  {/* Call to action */}
                  <motion.div
                    className="mt-12 p-8 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-xl border border-gray-800"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <h3 className="text-xl font-bold mb-3">
                      Ready to get started?
                    </h3>
                    <p className="text-gray-300 mb-4">
                      Contact our team today to learn more about our cloud
                      solutions and how they can benefit your business.
                    </p>
                    <motion.a
                      href="tel:+919403113656"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-black font-medium"
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 15px rgba(60, 239, 255, 0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Contact Us <ArrowRight className="h-4 w-4" />
                    </motion.a>
                  </motion.div>
                </div>
              </motion.div>

              {/* Related posts */}
              <motion.div
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {blogPosts
                    .filter((post) => post.id !== selectedPost)
                    .map((post) => (
                      <motion.div
                        key={post.id}
                        whileHover={{
                          y: -10,
                          boxShadow: "0 0 20px rgba(60, 239, 255, 0.2)",
                        }}
                        className="bg-[#0f0f13] border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col"
                      >
                        <div className="relative h-40 overflow-hidden">
                          <img
                            src={post.image || "/placeholder.svg"} // Corrected: uses string directly
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                          <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{post.date}</span>
                            </div>
                          </div>

                          <h3 className="text-lg font-bold mb-3">
                            {post.title}
                          </h3>
                          <p className="text-gray-300 mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>

                          <motion.button
                            onClick={() => setSelectedPost(post.id)}
                            className="flex items-center gap-2 text-primary-500 font-medium mt-auto"
                            whileHover={{ x: 5 }}
                          >
                            Read Article <ArrowRight className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
