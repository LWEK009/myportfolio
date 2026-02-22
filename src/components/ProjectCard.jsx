import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="group relative glass rounded-[2.5rem] overflow-hidden border-2 border-transparent hover:border-primary-500/20 transition-all duration-500 card-shadow hover:shadow-2xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5"
        >
            <div className="relative h-80 w-full overflow-hidden">
                {/* Modern Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Floating Tags */}
                <div className="absolute top-6 left-6 flex flex-wrap gap-2 z-20">
                    {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 glass rounded-full text-white backdrop-blur-3xl border border-white/20">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Dynamic Button */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <a
                        href={project.link}
                        className="p-5 bg-white dark:bg-primary-500 text-slate-900 dark:text-white rounded-full scale-50 group-hover:scale-100 transition-transform duration-500 shadow-2xl"
                    >
                        <ArrowUpRight size={32} />
                    </a>
                </div>
            </div>

            <div className="p-10 relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-3xl font-black tracking-tighter dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors uppercase leading-none">
                        {project.title}
                    </h3>
                    <div className="flex gap-4">
                        <a href={project.github} className="text-slate-400 hover:text-primary-500 transition-colors">
                            <Github size={22} />
                        </a>
                    </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium leading-relaxed mb-0">
                    {project.description}
                </p>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
