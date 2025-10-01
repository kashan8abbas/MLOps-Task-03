import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8001';
const READ_API_BASE_URL = process.env.REACT_APP_READ_API_BASE_URL || 'http://localhost:8002';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [submittedEntries, setSubmittedEntries] = useState([]);
  const [loadingEntries, setLoadingEntries] = useState(true);

  const fetchSubmittedEntries = async () => {
    try {
      setLoadingEntries(true);
      const response = await axios.get(`${READ_API_BASE_URL}/api/entries`);
      setSubmittedEntries(response.data);
    } catch (error) {
      console.error('Error fetching entries:', error);
    } finally {
      setLoadingEntries(false);
    }
  };

  useEffect(() => {
    fetchSubmittedEntries();
    
    // Auto-refresh every 5 seconds
    const interval = setInterval(fetchSubmittedEntries, 5000);
    return () => clearInterval(interval);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('');
    
    try {
      await axios.post(`${API_BASE_URL}/api/entries`, formData);
      setFormData({ name: '', email: '', message: '' });
      setSubmitStatus('success');
      // Refresh the entries list after successful submission
      fetchSubmittedEntries();
    } catch (error) {
      setSubmitStatus('error');
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg mb-6">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Data Entryyy Portal
          </h1>
          <p className="mt-3 text-base text-gray-600 max-w-2xl mx-auto">
            Submit your information and view community entries in a clean, organized interface
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div className="order-2 lg:order-1">
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <div className="mb-8">
                <h2 className="text-xl font-medium text-gray-900 mb-2">Submit Entry</h2>
                <p className="text-sm text-gray-500">Complete the form below to add your entry</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 ${
                      errors.name ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-600" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 ${
                      errors.email ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email address"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 resize-none ${
                      errors.message ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your message"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Entry'}
                </button>
              </form>

              {submitStatus === 'success' && (
                <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-sm text-green-800">Entry submitted successfully!</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mt-6 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-800">Error submitting entry. Please try again.</p>
                </div>
              )}
            </div>
          </div>

          {/* Submitted Entries Section */}
          <div className="order-1 lg:order-2">
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-medium text-gray-900 mb-2">Recent Entries</h2>
                  <p className="text-sm text-gray-500">Latest submissions from the community</p>
                </div>
                <button
                  onClick={fetchSubmittedEntries}
                  disabled={loadingEntries}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-md"
                  title="Refresh entries"
                >
                  <svg className={`w-4 h-4 ${loadingEntries ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto space-y-3">
                {loadingEntries ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400"></div>
                    <span className="ml-2 text-sm text-gray-500">Loading entries...</span>
                  </div>
                ) : submittedEntries.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-gray-300 mb-3">
                      <svg className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 mb-1">No entries yet</h3>
                    <p className="text-xs text-gray-500">Be the first to submit an entry</p>
                  </div>
                ) : (
                  submittedEntries.slice(0, 5).map((entry) => (
                    <div key={entry.id} className="bg-gray-50 rounded-md p-4 border border-gray-100">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center">
                          <div className="w-7 h-7 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
                            {entry.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="ml-3">
                            <h4 className="text-sm font-medium text-gray-900">{entry.name}</h4>
                            <p className="text-xs text-gray-500">{entry.email}</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400 bg-white px-2 py-1 rounded border">
                          {formatDate(entry.created_at)}
                        </span>
                      </div>
                      <div className="border-t border-gray-200 pt-3">
                        <p className="text-sm text-gray-700 leading-relaxed">{entry.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {submittedEntries.length > 5 && (
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400">
                    Showing 5 of {submittedEntries.length} entries
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
