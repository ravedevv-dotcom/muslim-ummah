import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Users, BookOpen, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2070" 
            alt="Mosque Interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary/90"></div>
          <div className="absolute inset-0 islamic-pattern"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Welcome to <span className="text-accent">Sunnyvale Masjid</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Inspired by the philosophy of Islam, believing in the oneness of Almighty Allah and the prophet-hood of Muhammad (PBUH).
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              to="/donate" 
              className="bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Donate Now <Heart size={20} />
            </Link>
            <Link 
              to="/about" 
              className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              Learn More <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-accent mb-4">Our Community Services</h2>
            <div className="w-20 h-1 bg-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <Users className="text-accent" size={32} />, 
                title: "Unity", 
                desc: "Fostering unity among Muslims and non-Muslims within the Sunnyvale Homes Estate." 
              },
              { 
                icon: <BookOpen className="text-accent" size={32} />, 
                title: "Education", 
                desc: "Providing Islamic worship and education through Alhamideen Academy." 
              },
              { 
                icon: <Heart className="text-accent" size={32} />, 
                title: "Charity", 
                desc: "Assisting and rendering religious and social services to Muslims in dire need." 
              },
              { 
                icon: <Calendar className="text-accent" size={32} />, 
                title: "Events", 
                desc: "Sponsoring lectures, Ramadan programs, and various community activities." 
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 bg-background dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center transition-colors duration-300"
              >
                <div className="mb-4 p-4 bg-primary/5 dark:bg-accent/10 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-primary dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-16 bg-background dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-white mb-6">Support Our Mission</h2>
              <p className="text-white/70 mb-8 leading-relaxed">
                Your contributions help us maintain the Masjid, support the Alhamideen Academy, and provide welfare to those in need. Every Naira counts towards building our future in the hereafter.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-white/90">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Minimum monthly donation: ₦5,000</span>
                </li>
                <li className="flex items-center gap-3 text-white/90">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Accepts electricity credits (AEDC)</span>
                </li>
                <li className="flex items-center gap-3 text-white/90">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Transparent reporting to the Ummah</span>
                </li>
              </ul>
              <Link 
                to="/donate" 
                className="inline-block bg-accent text-primary px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all text-center"
              >
                Start Donating
              </Link>
            </div>
            <div className="lg:w-1/2 relative min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=2070" 
                alt="Community" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
