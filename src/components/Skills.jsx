import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Database, PenTool, Brain, Gamepad2, Layout, Server } from 'lucide-react';

const skillCategories = [
    {
        title: 'Frameworks & Backend',
        icon: Layout,
        skills: ['Laravel', 'Node.js', 'React', 'Vite', 'NestJS', 'Flutter']
    },
    {
        title: 'AI & Machine Learning',
        icon: Brain,
        skills: ['Deep Learning (DL)', 'Machine Learning (ML)', 'Python', 'PyTorch', 'TensorFlow']
    },
    {
        title: 'Game Development',
        icon: Gamepad2,
        skills: ['Unity', 'Unreal Engine', 'Vulkan', 'OpenGL', 'C# / C++']
    },
    {
        title: 'Design & VFX',
        icon: PenTool,
        skills: ['UI/UX Design', '3D Modeling', 'VFX', 'Creative Design']
    },
    {
        title: 'Infrastructure & Systems',
        icon: Server,
        skills: ['Networking', 'Firewall Protection', 'Proxmox', 'Ubuntu Server', 'Linux', 'Git']
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 px-6 bg-slate-100/50 dark:bg-slate-900/30 transition-colors">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <span className="text-primary-600 dark:text-primary-400 font-black tracking-widest uppercase text-xs mb-4">Technical Stack</span>
                    <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">My Expertise</h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary-600 to-emerald-600 dark:from-primary-400 dark:to-emerald-400 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass p-8 rounded-[2rem] border-2 border-transparent hover:border-primary-500/20 transition-all group"
                        >
                            <div className="p-4 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                                <category.icon size={28} />
                            </div>
                            <h3 className="text-2xl font-black mb-6 dark:text-white tracking-tight">{category.title}</h3>
                            <div className="space-y-3">
                                {category.skills.map((skill) => (
                                    <div key={skill} className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full" />
                                        <span className="font-bold text-slate-700 dark:text-slate-300 text-sm tracking-wide">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Soft Skills Section */}
                <div className="mt-20 glass p-10 rounded-[2.5rem] flex flex-wrap justify-center gap-10 border-2 border-white/40 dark:border-white/5">
                    {['Problem Solving', 'Teamwork', 'Fast Learner', 'Creative Thinking'].map((soft, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <span className="text-primary-600 dark:text-primary-400 font-black text-xl italic">#</span>
                            <span className="font-black text-slate-600 dark:text-slate-400 uppercase tracking-widest text-xs">{soft}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
