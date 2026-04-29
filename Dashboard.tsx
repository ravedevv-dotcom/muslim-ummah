import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { Navigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { BANK_DETAILS } from './constants';
import { LayoutDashboard, Heart, History, Settings, Copy, CheckCircle, Calendar as CalendarIcon, Search, ArrowUpDown, Filter } from 'lucide-react';
import { db } from './firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

interface DonationRecord {
  id: string;
  amount: number | string;
  purpose: string;
  timestamp: any;
  userEmail: string;
}

const Dashboard: React.FC = () => {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const isConfirmed = queryParams.get('confirmed') === 'true';
  const [history, setHistory] = useState<DonationRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPurpose, setFilterPurpose] = useState('All');
  const [sortConfig, setSortConfig] = useState<{ key: 'timestamp' | 'amount'; direction: 'asc' | 'desc' }>({
    key: 'timestamp',
    direction: 'desc'
  });

  useEffect(() => {
    if (user && user.uid) {
      // We remove the orderBy from the server query to avoid index requirements
      const q = query(
        collection(db, 'donations'),
        where('userId', '==', user.uid)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const records: DonationRecord[] = [];
        snapshot.forEach((doc) => {
          records.push({ id: doc.id, ...doc.data() } as DonationRecord);
        });
        
        // Sort by timestamp desc (newest first)
        const sortedRecords = records.sort((a, b) => {
          const timeA = a.timestamp?.seconds || (new Date(a.timestamp).getTime() / 1000) || 0;
          const timeB = b.timestamp?.seconds || (new Date(b.timestamp).getTime() / 1000) || 0;
          return timeB - timeA;
        });

        // Special celebratory toast for 1st donation
        if (isConfirmed && sortedRecords.length === 1) {
          toast.success("Congratulations on your first donation! Jazakumullahu Khairan.");
        }
        
        setHistory(sortedRecords);
      }, (error) => {
        console.error("Dashboard history error:", error);
        toast.error("Unable to sync donation history. Please try refreshing.");
      });

      return () => unsubscribe();
    }
  }, [user]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;

  const totalDonations = history.reduce((acc, curr) => acc + Number(curr.amount), 0);
  
  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Recent';
    if (timestamp.toDate) return timestamp.toDate().toLocaleDateString();
    return new Date(timestamp).toLocaleDateString();
  };

  const purposes = ['All', ...new Set(history.map(item => item.purpose))];

  const filteredAndSortedHistory = history
    .filter(record => {
      const matchesSearch = record.purpose.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            record.amount.toString().includes(searchTerm);
      const matchesFilter = filterPurpose === 'All' || record.purpose === filterPurpose;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortConfig.key === 'timestamp') {
        const timeA = a.timestamp?.seconds || (new Date(a.timestamp).getTime() / 1000) || 0;
        const timeB = b.timestamp?.seconds || (new Date(b.timestamp).getTime() / 1000) || 0;
        return sortConfig.direction === 'asc' ? timeA - timeB : timeB - timeA;
      } else {
        const amountA = Number(a.amount);
        const amountB = Number(b.amount);
        return sortConfig.direction === 'asc' ? amountA - amountB : amountB - amountA;
      }
    });

  const toggleSort = (key: 'timestamp' | 'amount') => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-primary dark:text-accent">Assalamu Alaikum, {user.name}</h1>
            <p className="text-gray-500 dark:text-gray-400">Welcome to your community dashboard.</p>
          </div>
          <Link 
            to="/donate" 
            className="bg-accent text-primary px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-accent/20"
          >
            <Heart size={18} /> New Donation
          </Link>
        </div>

        {isConfirmed && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/30 text-green-800 dark:text-green-400 p-4 rounded-xl mb-8 flex items-center gap-3"
          >
            <CheckCircle className="text-green-500" />
            <p className="font-medium">Your donation confirmation has been submitted successfully! Jazakumullahu Khairan.</p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
                <p className="text-gray-400 dark:text-gray-500 text-sm mb-1">Membership Status</p>
                <p className="text-xl font-bold text-primary dark:text-white">Active Member</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
                <p className="text-gray-400 dark:text-gray-500 text-sm mb-1">Total Contributions</p>
                <p className="text-xl font-bold text-primary dark:text-white">
                  ₦{totalDonations.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Bank Details Section (BOLD) */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border-2 border-accent/20 shadow-lg transition-colors duration-300">
              <h2 className="text-xl font-bold text-primary dark:text-accent mb-6 flex items-center gap-2">
                <LayoutDashboard size={20} className="text-accent" /> Donation Instructions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-sm leading-relaxed">
                To support the Masjid, please make a manual transfer to any of the accounts below. After payment, click the "Confirm Donation" button to notify the administration.
              </p>
              
              <div className="space-y-4">
                {BANK_DETAILS.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-colors duration-300">
                    <div>
                      <p className="text-accent font-bold text-xs uppercase tracking-widest mb-1">{item.bank}</p>
                      <p className="text-xl font-mono font-bold text-primary dark:text-white">{item.accountNumber}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{item.accountName}</p>
                    </div>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(item.accountNumber);
                        toast.success(`${item.bank} account number copied!`);
                      }}
                      className="flex items-center gap-2 text-sm font-bold text-primary dark:text-white hover:text-accent transition-colors bg-white dark:bg-gray-700 px-4 py-2 rounded-lg shadow-sm"
                    >
                      <Copy size={16} /> Copy
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Donation History Section */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <h2 className="text-xl font-bold text-primary dark:text-accent flex items-center gap-2">
                  <History size={20} className="text-accent" /> Past Donations
                </h2>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-grow md:flex-grow-0">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="text"
                      placeholder="Search donations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent/20 transition-all dark:text-white w-full"
                    />
                  </div>
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-accent" size={14} />
                    <select
                      value={filterPurpose}
                      onChange={(e) => setFilterPurpose(e.target.value)}
                      className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent/20 transition-all appearance-none dark:text-white"
                    >
                      {purposes.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {filteredAndSortedHistory.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100 dark:border-gray-800">
                        <th className="pb-4 font-medium">
                          <button 
                            onClick={() => toggleSort('timestamp')}
                            className="flex items-center gap-1 hover:text-accent transition-colors"
                          >
                            Date <ArrowUpDown size={12} />
                          </button>
                        </th>
                        <th className="pb-4 font-medium">Purpose</th>
                        <th className="pb-4 font-medium text-right">
                          <button 
                            onClick={() => toggleSort('amount')}
                            className="flex items-center gap-1 ml-auto hover:text-accent transition-colors"
                          >
                            Amount <ArrowUpDown size={12} />
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                      {filteredAndSortedHistory.map((record) => (
                        <tr key={record.id} className="text-sm hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                          <td className="py-4 flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <CalendarIcon size={14} className="text-accent" />
                            {formatDate(record.timestamp)}
                          </td>
                          <td className="py-4 font-medium text-primary dark:text-white">{record.purpose}</td>
                          <td className="py-4 text-right font-bold text-primary dark:text-accent">₦{Number(record.amount).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-gray-400 dark:text-gray-500 italic">
                    {history.length > 0 ? 'No results match your criteria.' : 'No donation history found yet.'}
                  </p>
                  {history.length === 0 && (
                    <Link to="/donate" className="text-accent font-bold hover:underline mt-2 inline-block">Make your first donation</Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-primary rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 islamic-pattern opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <History size={18} className="text-accent" /> Recent Activity
                </h3>
                <div className="space-y-4">
                  {history.slice(0, 3).map(record => (
                    <div key={record.id} className="border-l-2 border-accent pl-4 py-1">
                      <p className="text-sm font-bold text-white">Donated ₦{Number(record.amount).toLocaleString()}</p>
                      <p className="text-xs text-white/50">{record.purpose}</p>
                    </div>
                  ))}
                  <div className="border-l-2 border-accent pl-4 py-1">
                    <p className="text-sm font-bold text-white">Account Created</p>
                    <p className="text-xs text-white/50">Welcome!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
              <h3 className="text-lg font-bold text-primary dark:text-accent mb-4 flex items-center gap-2">
                <Settings size={18} className="text-accent" /> Account Info
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 dark:text-gray-500 text-[10px] uppercase">Email</p>
                  <p className="text-sm font-medium truncate dark:text-white">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-400 dark:text-gray-500 text-[10px] uppercase">Phone</p>
                  <p className="text-sm font-medium dark:text-white">{user.phone || 'Not provided'}</p>
                </div>
                <Link to="/profile" className="text-accent text-xs font-bold hover:underline inline-block mt-2">Edit Profile</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
