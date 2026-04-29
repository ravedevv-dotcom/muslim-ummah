import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MOSQUE_EMAIL } from './constants';
import { Send, FileText, DollarSign, User as UserIcon, MessageSquare, AlertCircle, Upload, FileCheck } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError } from './firestoreUtils';

const Confirm: React.FC = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    amount: '',
    purpose: '',
    customPurpose: '',
    message: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (user && !formData.name) {
      setFormData(prev => ({ ...prev, name: user.name }));
    }
  }, [user]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth?redirect=confirm" />;

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'name' && !value.trim()) error = 'Please enter your full name as it appears on your transfer.';
    if (name === 'amount') {
      if (!value) error = 'Donation amount is required.';
      else if (Number(value) < 5000) error = 'The minimum donation amount for community support is ₦5,000.';
    }
    if (name === 'purpose' && !value) error = 'Please select the primary purpose of your donation.';
    if (name === 'customPurpose' && formData.purpose === 'Other' && !value.trim()) error = 'Please specify the "Other" purpose.';
    
    setErrors(prev => ({ ...prev, [name]: error }));
    return !error;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, formData[name as keyof typeof formData] as string);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
      toast.success(`File "${selectedFile.name}" selected`);
    }
  };

  const validateAll = () => {
    const nameValid = validateField('name', formData.name);
    const amountValid = validateField('amount', formData.amount);
    const purposeValid = validateField('purpose', formData.purpose);
    const customPurposeValid = formData.purpose === 'Other' ? validateField('customPurpose', formData.customPurpose) : true;
    
    // Mark all as touched for immediate feedback
    setTouched({
      name: true,
      amount: true,
      purpose: true,
      customPurpose: true
    });
    
    return nameValid && amountValid && purposeValid && customPurposeValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateAll()) {
      const firstError = Object.values(errors).find(err => err);
      toast.error(firstError || 'Please check the form for errors.');
      return;
    }

    if (!user.uid) {
      toast.error('Auth Error: Missing UID');
      return;
    }

    setIsSubmitting(true);
    
    // 1. Prepare Data
    const finalPurpose = formData.purpose === 'Other' ? `Other: ${formData.customPurpose}` : formData.purpose;
    const donationData = {
      userId: user.uid,
      userName: formData.name,
      userEmail: user.email,
      amount: Number(formData.amount),
      purpose: finalPurpose,
      message: formData.message,
      timestamp: serverTimestamp(),
      hasReceipt: !!file
    };

    try {
      // 2. Save to Firestore (Async but we wait for it to ensure record is kept)
      await addDoc(collection(db, 'donations'), donationData);
      
      // 3. Prepare FormSubmit AJAX submission
      const formSubmitData = new FormData();
      formSubmitData.append('Name', formData.name);
      formSubmitData.append('Email', user.email || '');
      formSubmitData.append('Amount', formData.amount);
      formSubmitData.append('Purpose', finalPurpose);
      formSubmitData.append('Message', formData.message);
      formSubmitData.append('_subject', `New Donation Confirmation - Sunnyvale Masjid`);
      if (file) {
        formSubmitData.append('Attachment', file);
      }

      // Submit via AJAX for better performance (no page reload)
      const response = await fetch(`https://formsubmit.co/ajax/${MOSQUE_EMAIL}`, {
        method: "POST",
        body: formSubmitData
      });

      if (response.ok) {
        toast.success('Donation submitted successfully!');
        navigate('/dashboard?confirmed=true');
      } else {
        // If AJAX fails, fall back to native form submit just in case
        toast.info('Completing submission...');
        const form = e.currentTarget;
        form.submit();
      }
    } catch (error) {
      console.error('Error submitting donation:', error);
      toast.error('Digital record failed, attempting fallback submission...');
      // Fallback to native form submission
      e.currentTarget.submit();
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-background transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl font-bold text-primary dark:text-accent mb-4">Confirm Your Donation</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Please fill out this form after making your manual transfer so we can track and acknowledge your contribution.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800 transition-colors duration-300"
        >
            <form 
            action={`https://formsubmit.co/${MOSQUE_EMAIL}`} 
            method="POST" 
            encType="multipart/form-data"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* FormSubmit Config */}
            <input type="hidden" name="_subject" value="New Donation Confirmation - Sunnyvale Masjid" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={window.location.origin + "/dashboard?confirmed=true"} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <UserIcon size={16} className="text-accent" /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('name')}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${errors.name && touched.name ? 'border-red-500 bg-red-50/50' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="Enter your name"
                />
                {errors.name && touched.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <DollarSign size={16} className="text-accent" /> Amount (₦)
                </label>
                <input
                  type="number"
                  name="amount"
                  min="5000"
                  value={formData.amount}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('amount')}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${errors.amount && touched.amount ? 'border-red-500 bg-red-50/50' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="Min. 5000"
                />
                {errors.amount && touched.amount && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.amount}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                <FileText size={16} className="text-accent" /> Select Purpose
              </label>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2">
                {[
                  { value: 'Monthly Contribution', label: 'Monthly' },
                  { value: 'Masjid Maintenance', label: 'Maintenance' },
                  { value: 'Alhamideen Academy', label: 'Academy' },
                  { value: 'School Construction', label: 'School Project' },
                  { value: 'Ramadan Program', label: 'Ramadan' },
                  { value: 'General Sadaqah', label: 'General Sadaqah' },
                  { value: 'Zakat Al-Mal', label: 'Zakat Al-Mal' },
                  { value: 'Zakat Al-Fitr', label: 'Zakat Al-Fitr' },
                  { value: 'Electricity (AEDC)', label: 'Electricity' },
                  { value: 'Welfare / Helping Needy', label: 'Welfare' },
                  { value: 'Iftar Program', label: 'Iftar' },
                  { value: 'Masjid Expansion', label: 'Expansion' },
                  { value: 'Other', label: 'Other...' },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, purpose: option.value }));
                      validateField('purpose', option.value);
                      if (touched.purpose) setTouched(prev => ({ ...prev, purpose: true }));
                    }}
                    className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all text-center flex items-center justify-center min-h-[44px] ${
                      formData.purpose === option.value 
                        ? 'bg-primary text-white border-primary shadow-md shadow-primary/20 scale-[0.98]' 
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-100 dark:border-gray-700 hover:border-accent hover:text-accent'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <input type="hidden" name="purpose" value={formData.purpose} />
              {errors.purpose && touched.purpose && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.purpose}</p>}
            </div>

            {formData.purpose === 'Other' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Specify Other Purpose
                </label>
                <input
                  type="text"
                  name="customPurpose"
                  value={formData.customPurpose}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('customPurpose')}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${errors.customPurpose && touched.customPurpose ? 'border-red-500 bg-red-50/50' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="e.g., Solar Panels, Borehole project..."
                />
                {errors.customPurpose && touched.customPurpose && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.customPurpose}</p>}
              </motion.div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                <Upload size={16} className="text-accent" /> Donation Receipt (Optional)
              </label>
              <div className="relative">
                <input
                  type="file"
                  name="attachment"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="receipt-upload"
                />
                <label 
                  htmlFor="receipt-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:border-primary dark:hover:border-accent transition-all group"
                >
                  {file ? (
                    <>
                      <FileCheck className="text-green-500" size={20} />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{file.name}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="text-gray-400 group-hover:text-primary dark:group-hover:text-accent" size={20} />
                      <span className="text-sm text-gray-500 dark:text-gray-400">Click to upload receipt (Image or PDF)</span>
                    </>
                  )}
                </label>
              </div>
              <p className="text-[10px] text-gray-400 mt-1 italic">Max file size: 5MB</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                <MessageSquare size={16} className="text-accent" /> Message / Notes
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                placeholder="Any additional details or prayers..."
              ></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-95 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Confirmation'} <Send size={18} />
              </button>
              <p className="text-center text-[10px] text-gray-400 mt-4">
                By submitting, an email will be sent to the mosque administration for verification.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Confirm;
