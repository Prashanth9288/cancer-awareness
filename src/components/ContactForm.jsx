import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle, submitting
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            toast.error("Please fix the errors in the form.", {
                style: {
                    background: '#333',
                    color: '#fff',
                }
            });
            return;
        }

        setErrors({});
        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            console.log('Form Submitted:', formData);
            setStatus('idle');
            setFormData({ name: '', email: '', message: '' });
            toast.success("Message sent successfully!", {
                duration: 4000,
                iconTheme: {
                    primary: '#14b8a6',
                    secondary: '#fff',
                },
                style: {
                    background: '#1f2937',
                    color: '#fff',
                    border: '1px solid #374151'
                },
            });
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl font-bold text-neutral-800 dark:text-neutral-100 transition-colors">Reach Out</h2>
                <p className="mt-4 text-neutral-600 dark:text-neutral-400 transition-colors">We are here to listen, clear your doubts, or just have a chat.</p>
            </motion.div>

            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white/80 dark:bg-neutral-900/60 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/50 dark:border-white/10 relative overflow-hidden group transition-all duration-300 hover:shadow-teal-500/10 dark:hover:shadow-teal-900/20"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-50/30 to-violet-50/30 dark:from-teal-900/10 dark:to-violet-900/10 pointer-events-none transition-opacity duration-300" />

                <div className="space-y-6 mt-4 relative z-0">
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 transition-colors">Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            type="text"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.name
                                ? 'border-red-300 ring-2 ring-red-100 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
                                : 'border-neutral-200 dark:border-neutral-700 focus:border-teal-500 dark:focus:border-teal-500 focus:ring-2 focus:ring-teal-200 dark:focus:ring-teal-900/50'} 
                                outline-none transition-all bg-white/50 dark:bg-neutral-800/50 dark:text-white placeholder-neutral-400`}
                            placeholder="Your Name"
                        />
                        {errors.name && <p className="text-red-500 dark:text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 transition-colors">Email</label>
                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            type="email"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.email
                                ? 'border-red-300 ring-2 ring-red-100 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
                                : 'border-neutral-200 dark:border-neutral-700 focus:border-teal-500 dark:focus:border-teal-500 focus:ring-2 focus:ring-teal-200 dark:focus:ring-teal-900/50'} 
                                outline-none transition-all bg-white/50 dark:bg-neutral-800/50 dark:text-white placeholder-neutral-400`}
                            placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-red-500 dark:text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 transition-colors">Message</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="4"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.message
                                ? 'border-red-300 ring-2 ring-red-100 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
                                : 'border-neutral-200 dark:border-neutral-700 focus:border-teal-500 dark:focus:border-teal-500 focus:ring-2 focus:ring-teal-200 dark:focus:ring-teal-900/50'} 
                                outline-none transition-all bg-white/50 dark:bg-neutral-800/50 dark:text-white placeholder-neutral-400`}
                            placeholder="How can we help?"
                        ></textarea>
                        {errors.message && <p className="text-red-500 dark:text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.message}</p>}
                    </div>
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={status === 'submitting'}
                        className="w-full py-4 bg-gradient-to-r from-teal-500 to-violet-600 dark:from-teal-600 dark:to-violet-700 text-white font-bold rounded-lg hover:opacity-90 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-teal-500/30 dark:hover:shadow-teal-900/50"
                    >
                        {status === 'submitting' ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <><Send className="w-5 h-5" /> Send Message</>}
                    </motion.button>
                </div>
            </motion.form>
        </div>
    );
};

export default ContactForm;
