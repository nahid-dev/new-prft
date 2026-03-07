"use client";
import React, { useEffect, useState } from "react";
import { motion, useSpring, useTransform, animate } from "framer-motion";

import Container from "@/components/shared/Container";
import { BackgroundBeams } from "@/components/ui/background-beams";

const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      onUpdate: (latest) => setCount(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
};

const VisitorPage = () => {
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await fetch('/api/visitor');
        const data = await response.json();
        setVisitorCount(data.count);
      } catch (error) {
        console.error("Failed to fetch visitor count", error);
      }
    };
    fetchCount();
  }, []);


  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center relative overflow-hidden py-20">
      <BackgroundBeams className="absolute inset-0 z-0 opacity-50" />
      
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-highlight uppercase bg-highlight/10 rounded-full border border-highlight/20">
              Platform Analytics
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
              Our Growing <span className="text-highlight">Community</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed">
              Tracking every interaction and engagement across our platform. 
              We`&apos;`re proud to see how many people are joining our journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* Main Stat Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-10 flex flex-col items-center justify-center group hover:border-highlight/30 transition-all duration-500"
            >
              <div className="size-16 rounded-2xl bg-highlight/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg className="size-8 text-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-6xl md:text-8xl font-black text-white mb-2 tabular-nums tracking-tighter">
                <AnimatedCounter value={visitorCount} />
              </h2>
              <p className="text-lg font-semibold text-gray-500 uppercase tracking-widest">Total Visitors</p>
            </motion.div>

            {/* Side Stats */}
            <div className="flex flex-col gap-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 flex items-center gap-6 group hover:border-blue-500/30 transition-all duration-500 flex-1"
              >
                <div className="size-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <div className="size-3 bg-blue-500 rounded-full animate-pulse" />
                </div>
                <div className="text-left">
                  <h3 className="text-3xl font-bold text-white leading-none mb-1">Live Now</h3>
                  <p className="text-gray-500 font-medium">12 active sessions</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 flex items-center gap-6 group hover:border-emerald-500/30 transition-all duration-500 flex-1"
              >
                <div className="size-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:-rotate-12 transition-transform duration-500">
                  <svg className="size-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="text-left">
                  <h3 className="text-3xl font-bold text-white leading-none mb-1">+15%</h3>
                  <p className="text-gray-500 font-medium">Growth this week</p>
                </div>
              </motion.div>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 flex justify-center gap-10 grayscale opacity-40"
          >
            {/* Placeholder for small logos or icons */}
            <div className="text-xs font-mono uppercase tracking-[0.3em] text-white/50 border-t border-white/5 pt-8 w-full max-w-lg mx-auto">
              Data synchronized with Cloud Services
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="mt-12"
            >
              <a 
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full border border-white/10 transition-all duration-300 group"
              >
                <svg className="size-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
              </a>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default VisitorPage;

