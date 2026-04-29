import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Bell, Info } from 'lucide-react';

const Events: React.FC = () => {
  // We'll keep this empty for now as requested, but structured for future data
  const events: any[] = [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-28 pb-20 transition-colors">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-4">
              Mosque Events
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Stay connected with our community through upcoming programs and gatherings.
            </p>
          </div>

          {events.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-12 text-center border border-gray-100 dark:border-gray-700 shadow-sm"
            >
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="text-primary dark:text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                No Scheduled Events
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                There are currently no events scheduled. Please check back later or subscribe to our notifications for updates.
              </p>
              <button 
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all dark:bg-accent dark:text-primary"
                onClick={() => alert("Notification feature coming soon!")}
              >
                <Bell size={18} />
                Notify Me of New Events
              </button>
            </motion.div>
          ) : (
            <div className="grid gap-6">
              {/* Event cards would go here */}
            </div>
          )}

          {/* Regular Programs Section */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <Info className="text-accent" />
              Regular Weekly Programs
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <ProgramCard 
                title="Weekly Halaqa" 
                time="Every Friday after Isha" 
                description="Community gathering for religious reflection and shared knowledge."
              />
              <ProgramCard 
                title="Qur'an Classes" 
                time="Sat & Sun: 10:00 AM - 1:00 PM" 
                description="Ongoing Qur'an recitation and Tajweed classes for all ages."
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ProgramCard = ({ title, time, description }: { title: string, time: string, description: string }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
    <h4 className="text-lg font-bold text-primary dark:text-accent mb-2">{title}</h4>
    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
      <Clock size={16} />
      <span>{time}</span>
    </div>
    <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
  </div>
);

export default Events;
