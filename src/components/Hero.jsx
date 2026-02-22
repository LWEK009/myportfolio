import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail, Smartphone, Code, Palette } from 'lucide-react';
import profilePhoto from '../assets/hazem.jpg';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-28 px-6 overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-500/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-emerald-500/20 dark:bg-emerald-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="lg:col-span-7"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <span className="px-5 py-2 text-xs font-black tracking-widest text-primary-600 dark:text-primary-400 uppercase glass rounded-full ring-1 ring-primary-500/20">
                            Innovative Creator
                        </span>
                        <div className="h-px w-12 bg-slate-300 dark:bg-white/10" />
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter">
                        Hazem <br />
                        <span className="text-gradient">Abdelouakil</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed font-medium">
                        Full-Stack Developer & UI/UX Designer specializing in <span className="text-slate-900 dark:text-white underline decoration-primary-500 decoration-4 underline-offset-4">Mobile Apps, Web Systems, 3D Modeling & VFX.</span>
                    </p>

                    <div className="flex flex-wrap gap-5 mb-14">
                        <motion.a
                            whileHover={{ y: -5, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href="#projects"
                            className="px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-lg transition-all shadow-2xl shadow-primary-500/20"
                        >
                            Explore Portfolio
                        </motion.a>
                        <motion.a
                            whileHover={{ y: -5, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href="#contact"
                            className="px-10 py-4 glass hover:bg-slate-200/50 dark:hover:bg-white/10 text-slate-900 dark:text-white rounded-2xl font-black text-lg transition-all"
                        >
                            Contact Me
                        </motion.a>
                    </div>

                    <div className="flex items-center gap-10">
                        <div className="flex gap-5 self-center">
                            {[
                                { icon: Smartphone, label: 'Mobile' },
                                { icon: Code, label: 'Web' },
                                { icon: Palette, label: 'VFX' }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 group">
                                    <div className="p-3 glass rounded-xl group-hover:bg-primary-500 group-hover:text-white transition-all text-slate-500 dark:text-slate-400">
                                        <item.icon size={20} />
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="lg:col-span-5 flex justify-center relative"
                >
                    {/* 3D-like Card for Photo */}
                    <div className="relative w-full aspect-square max-w-[450px]">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-[3rem] -rotate-6 blur-3xl opacity-30" />
                        <div className="relative h-full w-full glass rounded-[3rem] overflow-hidden p-3 shadow-2xl group border-2 border-white/40 dark:border-white/10 hover:border-primary-500/50 transition-colors duration-500">
                            <div className="h-full w-full rounded-[2.5rem] bg-slate-200 dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                                <img
                                    src={profilePhoto}
                                    alt="Hazem Abdelouakil"
                                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Overlay elements for modern look */}
                            <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl border-t border-l border-white/40 backdrop-blur-2xl translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                                <h4 className="font-black text-xl mb-1 dark:text-white">Hazem A.</h4>
                                <p className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest leading-none">Algiers, DZ</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 p-3 glass rounded-full text-slate-400"
            >
                <ChevronDown size={24} />
            </motion.div>
        </section>
    );
};

export default Hero;
