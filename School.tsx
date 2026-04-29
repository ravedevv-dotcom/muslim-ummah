import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GraduationCap, Building2, Heart, ArrowRight, BookOpen, Users } from 'lucide-react';

const School: React.FC = () => {
  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Hero Section */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-accent/20 rounded-3xl flex items-center justify-center text-accent mx-auto mb-6"
          >
            <GraduationCap size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Expansion of School
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Building the future of our community through the Alhamideen Academy and the new Islamic Learning Center.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 dark:border-gray-800 transition-colors duration-300"
          >
            <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-400 leading-relaxed">
              <h2 className="text-2xl font-bold text-primary dark:text-accent mb-6 flex items-center gap-3">
                <Building2 className="text-accent" /> A Message from the EXCO
              </h2>
              
              <p className="mb-6 font-medium text-primary dark:text-accent italic">
                "Asalamuallaykum muslim brothers and sisters, we the EXCO members of Sunnyvale Masjid announce the construction of the school as seen when entering the masjid."
              </p>

              <p className="mb-6">
                Note for the fact that this is not only for students but we will be having an <strong>adult learning center</strong>. So as we know, there is only so much we at the EXCO can do, so we ask for the help of the Sunnyvale Muslim Ummah for help on the construction of the new Islamic Learning Center!
              </p>

              <div className="bg-primary/5 dark:bg-accent/5 border-l-4 border-accent p-6 my-8 rounded-r-2xl">
                <p className="text-primary dark:text-accent font-bold mb-2 flex items-center gap-2">
                  <Heart className="text-accent" size={18} /> Sadaqah Jariyah
                </p>
                <p className="text-sm">
                  Muslims who donate will be building their future in the hereafter. As the Prophet (PBUH) said: 
                  <span className="block mt-2 font-serif italic">"Whoever builds a Mosque in the Duniya (EARTH), Allah will also build and keep a house for him in the Here After."</span>
                </p>
              </div>

              <p className="mb-8">
                So don't miss out on this opportunity and help in the construction. Even if it's money for one block or cement, it will be more than enough. Every contribution brings us closer to completing this vital project for our children and our adults.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                <Link 
                  to="/donate" 
                  className="bg-accent text-primary px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                >
                  Donate to Construction <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default School;
