import React from 'react';
import { Toaster } from 'react-hot-toast';
import Hero from './components/Hero';
import QuoteTicker from './components/QuoteTicker';
import ContactForm from './components/ContactForm';
import BackgroundWrapper from './components/BackgroundWrapper';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <BackgroundWrapper>
      <Toaster position="top-center" reverseOrder={false} />
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-lg border-b border-white/20 dark:border-neutral-800/50 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-violet-600 dark:from-teal-400 dark:to-violet-400">
              HopeConnect
            </span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-neutral-600 dark:text-neutral-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors font-medium">Home</a>
              <a href="#quotes" className="text-neutral-600 dark:text-neutral-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors font-medium">Inspiration</a>
              <a href="#contact" className="text-neutral-600 dark:text-neutral-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors font-medium">Contact</a>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="pt-16">
        <section id="home">
          <Hero />
        </section>

        <section id="quotes" className="py-20 relative">
          <QuoteTicker />
        </section>

        <section id="contact" className="py-20 relative">
          <ContactForm />
        </section>
      </main>

      <footer className="bg-neutral-900/90 backdrop-blur-md text-white py-8 text-center border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-neutral-400">&copy; 2025 HopeConnect. Supporting you every step of the way.</p>
        </div>
      </footer>
    </BackgroundWrapper>
  );
}

export default App;

