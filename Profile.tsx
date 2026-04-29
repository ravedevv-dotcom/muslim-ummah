import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User as UserIcon, Mail, Phone, MapPin, Save, Edit2 } from 'lucide-react';
import { toast } from 'sonner';
import { db } from './firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError } from './firestoreUtils';

const Profile: React.FC = () => {
  const { user, updateUser, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;

  const handleSave = async () => {
    if (!user.uid) {
      toast.error('Authentication Error: Missing User ID');
      return;
    }

    const updatedData = {
      name,
      phone,
      address,
      updatedAt: serverTimestamp()
    };

    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, updatedData).catch(err => handleFirestoreError(err, 'update', `users/${user.uid}`));
      
      // Update local user data
      updateUser({
        ...user,
        name,
        phone,
        address
      });

      setIsEditing(false);
      setShowConfirmModal(false);
      
      toast.success('Profile updated successfully in our database!');
    } catch (error) {
      setShowConfirmModal(false);
      console.error('Error updating profile in Firestore:', error);
      toast.error('Failed to update profile. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800 transition-colors duration-300"
        >
          <div className="bg-primary p-8 text-center relative">
            <div className="absolute inset-0 islamic-pattern opacity-10"></div>
            <div className="relative z-10">
              <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/20 text-primary font-bold text-3xl">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-white/70 text-sm">{user.email}</p>
            </div>
          </div>

          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-primary dark:text-accent">Profile Details</h2>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 text-sm font-bold text-primary dark:text-accent hover:text-accent transition-colors"
              >
                {isEditing ? 'Cancel' : <><Edit2 size={16} /> Edit Profile</>}
              </button>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                setShowConfirmModal(true);
              }} 
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <UserIcon size={16} className="text-accent" /> Full Name
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${isEditing ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent dark:text-white' : 'bg-gray-50 dark:bg-gray-800/50 border-transparent text-gray-500 dark:text-gray-400'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Mail size={16} className="text-accent" /> Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-transparent rounded-xl text-gray-400 dark:text-gray-500 cursor-not-allowed"
                />
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">* Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Phone size={16} className="text-accent" /> Phone Number
                </label>
                <input
                  type="tel"
                  disabled={!isEditing}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${isEditing ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent dark:text-white' : 'bg-gray-50 dark:bg-gray-800/50 border-transparent text-gray-500 dark:text-gray-400'}`}
                  placeholder="Not provided"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <MapPin size={16} className="text-accent" /> Address
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${isEditing ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent dark:text-white' : 'bg-gray-50 dark:bg-gray-800/50 border-transparent text-gray-500 dark:text-gray-400'}`}
                  placeholder="Not provided"
                />
              </div>

              {isEditing && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  type="submit"
                  className="w-full bg-primary dark:bg-accent dark:text-primary py-4 rounded-xl font-bold hover:bg-opacity-95 transition-all shadow-lg flex items-center justify-center gap-2 shadow-primary/20 dark:shadow-accent/20"
                >
                  <Save size={18} /> Save Changes
                </motion.button>
              )}
            </form>
          </div>
        </motion.div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowConfirmModal(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white dark:bg-gray-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 dark:border-gray-800"
          >
            <h3 className="text-xl font-bold text-primary dark:text-accent mb-4">Confirm Changes</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
              Are you sure you want to update your profile information? This will update your details in the community records.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="flex-1 px-4 py-3 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-opacity-95 transition-all"
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Profile;
