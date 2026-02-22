import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
    const [status, setStatus] = useState(null); // 'sending', 'success', 'error'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('https://formspree.io/f/hazemabdelouakil@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="py-32 px-6 bg-white dark:bg-slate-950 transition-colors">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <span className="text-primary-600 dark:text-primary-400 font-black tracking-[0.3em] uppercase text-xs mb-6">Connect</span>
                        <h2 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter uppercase leading-[0.8]">Let's <br /><span className="text-gradient">Collaborate</span></h2>

                        <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-md leading-relaxed font-medium">
                            Ready to bring your next big idea to life? I'm currently available for freelance projects and full-time opportunities.
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:hazemabdelouakil@gmail.com" className="group flex items-center gap-6 p-2 rounded-3xl hover:bg-primary-500/5 transition-all w-fit">
                                <div className="p-5 bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white rounded-[2rem] group-hover:bg-primary-500 group-hover:text-white transition-all shadow-xl">
                                    <Mail size={28} />
                                </div>
                                <div>
                                    <h4 className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">Send an Email</h4>
                                    <p className="text-lg font-black dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">hazemabdelouakil@gmail.com</p>
                                </div>
                            </a>

                            <div className="group flex items-center gap-6 p-2 rounded-3xl w-fit">
                                <div className="p-5 bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white rounded-[2rem] shadow-xl">
                                    <MapPin size={28} />
                                </div>
                                <div>
                                    <h4 className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">Based In</h4>
                                    <p className="text-lg font-black dark:text-white">Algiers, Algeria</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-[3rem] blur-3xl opacity-10" />
                        <form onSubmit={handleSubmit} className="relative glass p-10 md:p-14 rounded-[3rem] border-2 border-white/40 dark:border-white/5 space-y-8 shadow-2xl">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full bg-slate-100 dark:bg-white/5 border-2 border-transparent focus:border-primary-500/30 rounded-2xl px-6 py-4 dark:text-white focus:outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="w-full bg-slate-100 dark:bg-white/5 border-2 border-transparent focus:border-primary-500/30 rounded-2xl px-6 py-4 dark:text-white focus:outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Your Message</label>
                                <textarea
                                    name="message"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Tell me about your project..."
                                    className="w-full bg-slate-100 dark:bg-white/5 border-2 border-transparent focus:border-primary-500/30 rounded-3xl px-6 py-4 dark:text-white focus:outline-none transition-all font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700 resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className={`w-full py-5 rounded-3xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-95 ${status === 'sending' ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary-600 dark:hover:bg-primary-500 dark:hover:text-white'
                                    }`}
                            >
                                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Message'}
                                <Send size={20} className={status === 'sending' ? 'animate-pulse' : ''} />
                            </button>

                            {status === 'success' && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 text-emerald-500 font-bold justify-center">
                                    <CheckCircle size={20} /> Message sent successfully!
                                </motion.div>
                            )}
                            {status === 'error' && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 text-red-500 font-bold justify-center">
                                    <AlertCircle size={20} /> Something went wrong. Try again.
                                </motion.div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
