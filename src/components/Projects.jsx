import React from 'react';
import ProjectCard from './ProjectCard';

const projects = [
    {
        title: 'NavigiFood',
        description: 'A revolutionary food donation ecosystem connecting surplus with need. Built with pixel-perfect precision and high-performance logic.',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1470&auto=format&fit=crop',
        tags: ['Web Dev', 'HTML/JS', 'Firebase'],
        github: 'https://github.com/LWEK009',
        link: '#'
    },
    {
        title: 'Mechano',
        description: 'Next-gen automotive market analytics for Algeria. Processing complex data into beautiful, actionable insights across platforms.',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1470&auto=format&fit=crop',
        tags: ['Flutter', 'Dart', 'Data Viz'],
        github: 'https://github.com/LWEK009',
        link: '#'
    },
    {
        title: 'Photolink',
        description: 'The premier destination for Algerian photographers. A sophisticated booking engine paired with a stunning gallery experience.',
        image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1470&auto=format&fit=crop',
        tags: ['Flutter', 'Dart', 'Cloud'],
        github: 'https://github.com/LWEK009',
        link: '#'
    },
    {
        title: 'Sign Detect',
        description: 'Pushing boundaries in Accessibility with PyTorch and Computer Vision. Real-time sign language interpretation at the speed of thought.',
        image: 'https://preply.com/wp-content/uploads/2022/11/unnamed-7-1-300x300.png',
        tags: ['PyTorch', 'ML', 'Python'],
        github: 'https://github.com/LWEK009',
        link: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center md:items-start mb-20 text-center md:text-left">
                    <span className="text-primary-600 dark:text-primary-400 font-black tracking-[0.3em] uppercase text-xs mb-6">Selected Works</span>
                    <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase leading-[0.8]">Featured <br /><span className="text-gradient">Projects</span></h2>
                    <div className="w-32 h-2 bg-slate-900 dark:bg-white rounded-full mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <a href="https://github.com/LWEK009" target="_blank" rel="noopener noreferrer" className="px-12 py-5 glass border-slate-900/10 dark:border-white/10 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all duration-500">
                        See All on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
