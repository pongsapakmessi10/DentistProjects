import React, { useState } from 'react';

const Medical = () => {
  // State management for form fields
  const [formData, setFormData] = useState({
    name: '',
    medicalHistory: '',
    date: new Date().toISOString().split('T')[0], // Set default to today's date
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);


  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Clear previous errors
    setIsSubmitted(false);

    try {
      const response = await fetch("http://localhost:5000/api/patients", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
            });

      if (!response.ok) {
        throw new Error('Failed to submit data. Please try again.');
      }

      const result = await response.json();
      console.log('Data submitted successfully:', result);
      
      setIsSubmitted(true);
      // Reset form fields after successful submission
      setFormData({
        name: '',
        medicalHistory: '',
        date: new Date().toISOString().split('T')[0],
      });

      // Hide success message after 3 seconds
      setTimeout(() => setIsSubmitted(false), 3000);

    } catch (err) {
      console.error("Submission error:", err.message);
      setError(err.message);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center font-sans p-4">
      <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        <div className="p-8 sm:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight">
              Patient Information
            </h1>
            <p className="text-gray-500 mt-2">
              Please fill out the form with the required details.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., John Doe"
                className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg p-3 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition duration-300 ease-in-out outline-none"
                required
              />
            </div>
            
            {/* Medical History Textarea */}
            <div>
              <label htmlFor="medicalHistory" className="block text-sm font-medium text-gray-700 mb-2">
                Medical History
              </label>
              <textarea
                id="medicalHistory"
                value={formData.medicalHistory}
                onChange={handleChange}
                placeholder="Please describe any relevant medical history..."
                className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg p-3 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition duration-300 ease-in-out outline-none"
                rows={5}
                required
              />
            </div>

            {/* Date Input */}
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Date of Entry
              </label>
              <input
                id="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg p-3 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition duration-300 ease-in-out outline-none"
                required
              />
            </div>
            
            <div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 ease-in-out transform hover:scale-105"
              >
                Submit Information
              </button>
            </div>
          </form>
          
          {isSubmitted && (
             <div className="mt-6 p-4 text-center text-sm text-green-800 bg-green-100 border border-green-300 rounded-lg">
                  Form submitted successfully!
             </div>
          )}
          {error && (
            <div className="mt-6 p-4 text-center text-sm text-red-800 bg-red-100 border border-red-300 rounded-lg">
                {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Medical;

