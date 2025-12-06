import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, RefreshCw } from 'lucide-react';

const QuoteTicker = () => {
    const [quote, setQuote] = useState({ content: "Hope is being able to see that there is light despite all of the darkness.", author: "Desmond Tutu" });
    const [loading, setLoading] = useState(false);

    const fetchQuote = async () => {
        setLoading(true);
        try {
            // Using a reliable quote API or fallback
            const response = await fetch('https://api.quotable.io/random?tags=inspirational');
            if (!response.ok) throw new Error('Failed to fetch');
            const data = await response.json();
            setQuote({ content: data.content, author: data.author });
        } catch (error) {
            // Fallback quotes if API fails
            const fallbacks = [
                { content: "The human spirit is stronger than anything that can happen to it.", author: "C.C. Scott" },
                { content: "Once you choose hope, anything’s possible.", author: "Christopher Reeve" },
                { content: "Optimism is the faith that leads to achievement.", author: "Helen Keller" }
            ];
            setQuote(fallbacks[Math.floor(Math.random() * fallbacks.length)]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
        const interval = setInterval(fetchQuote, 10000); // Auto refresh every 10s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-center space-x-2 mb-8 text-neutral-800 dark:text-neutral-100 transition-colors"
            >
                <Quote className="w-8 h-8 text-teal-600 dark:text-teal-400" />
                <h2 className="text-4xl font-bold">Daily Inspiration</h2>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="card-3d relative p-10 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 dark:border-white/10 min-h-[250px] flex flex-col justify-center items-center overflow-hidden group transition-colors duration-300"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 via-white/20 to-violet-50/50 dark:from-teal-900/20 dark:via-neutral-800/20 dark:to-violet-900/20 opacity-50 transition-colors duration-300" />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={quote.content}
                        initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
                        transition={{ duration: 0.5 }}
                        className="relative z-10"
                    >
                        <p className="text-2xl md:text-3xl italic text-neutral-800 dark:text-neutral-200 font-serif leading-relaxed drop-shadow-sm transition-colors">"{quote.content}"</p>
                        <p className="mt-8 text-lg font-semibold text-teal-700 dark:text-teal-400 tracking-wide transition-colors">— {quote.author}</p>
                    </motion.div>
                </AnimatePresence>

                <button
                    onClick={fetchQuote}
                    disabled={loading}
                    className="absolute bottom-6 right-6 p-3 bg-white/80 dark:bg-neutral-800/80 rounded-full shadow-sm text-neutral-400 dark:text-neutral-500 hover:text-teal-600 dark:hover:text-teal-400 transition-all opacity-0 group-hover:opacity-100 hover:shadow-md"
                    title="New Quote"
                >
                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </motion.div>
        </div>
    );
};

export default QuoteTicker;
