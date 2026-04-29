import React from 'react';
import { motion } from 'motion/react';
import { Info, Target, Shield, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-wider"
          >
            About Sunnyvale Masjid
          </motion.h1>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 dark:border-gray-800 transition-colors duration-300 mb-12"
          >
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              We, the Ummah of SUNNYVALE HOMES MUSLIM COMMUNITY collectively and severally inspired by the philosophy of Islam, believing in the oneness of Almighty Allah and the prophet-hood of Muhammad (PBUH) which was demonstrated through unity.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              We decided to establish an association to be known and addressed as "Sunnyvale Masjid", aimed at fostering unity and providing Islamic education.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary dark:text-accent mb-4">Our Objective</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                To foster unity and mutual understanding among Muslims and non-Muslims within the Sunnyvale Homes Estate through dialogue and joint community service.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary dark:text-accent mb-4">Our Service</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                To assist and render religious and social services to Muslims in dire need, especially those residing within the estate.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
