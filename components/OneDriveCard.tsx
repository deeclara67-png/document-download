
import React, { useState } from 'react';

const OneDriveCard: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate a download delay
    setTimeout(() => {
      setIsDownloading(false);
      alert("Preparing your download...");
    }, 1500);
  };

  return (
    <div className="max-w-[500px] w-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden text-center flex flex-col items-center pt-8 pb-12 px-6 sm:px-12">
      {/* OneDrive Logo Section */}
      <div className="mb-6">
        <svg
          className="w-28 h-auto"
          viewBox="0 0 100 60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#0078d4"
            d="M31.1,43.2c-5.9,0-10.7-4.8-10.7-10.7s4.8-10.7,10.7-10.7c0.4,0,0.8,0,1.2,0.1c2-5.4,7.2-9.3,13.4-9.3c5.5,0,10.3,3,12.7,7.5 c1.1-0.4,2.4-0.6,3.6-0.6c5.9,0,10.7,4.8,10.7,10.7s-4.8,10.7-10.7,10.7h-31.1v-0.1h0.1v0.1z"
          />
          <path
            fill="#5ea0ef"
            d="M51.3,39.3c-4.4,0-8-3.6-8-8c0-0.3,0-0.6,0.1-0.9c-1.5-4-5.4-6.9-10-6.9c-4.1,0-7.7,2.3-9.5,5.6 c-0.8-0.3-1.8-0.5-2.7-0.5c-4.4,0-8,3.6-8,8s3.6,8,8,8h23.2v-0.1c0.3,0,0.5,0,0.8,0l6.1-5.2z"
          />
        </svg>
        <span className="block text-[#0078d4] text-2xl font-semibold -mt-2">OneDrive</span>
      </div>

      {/* Hero Text */}
      <h1 className="text-gray-900 text-lg font-bold mb-6">
        Here's the document that I am sharing with you.
      </h1>

      {/* Document Information Box */}
      <div className="w-full border border-gray-200 rounded py-4 px-6 flex items-center justify-center mb-6">
        <div className="flex items-center space-x-3">
          {/* PDF Icon */}
          <div className="flex flex-col items-center border border-red-200 p-1 rounded bg-white shadow-sm">
             <svg 
              className="w-8 h-8 text-red-600" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M7 2a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V8l-6-6H7zM12 9V4l5 5h-5zM9 13v1h1v1H9v1h3v-1h-1v-1h1v-1H9zm5 0h1a1 1 0 011 1v1a1 1 0 01-1 1h-1v-3zm1 2v-1h-1v1h1zM18 13v1h1v1h-1v1h1v1h-1v-4h1z" opacity="0"/>
              <path d="M6 2c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z" />
              <text x="8" y="19" fontSize="6" fontWeight="bold" fill="red" style={{fontFamily: 'Arial'}}>PDF</text>
            </svg>
          </div>
          <span className="text-gray-900 font-bold text-lg tracking-tight uppercase">
            DOCUMENT (2.2MB)
          </span>
        </div>
      </div>

      {/* Warning Text */}
      <p className="text-gray-700 text-[15px] mb-2 px-2">
        This link only works for the direct recipients of this message.
      </p>
      <p className="text-red-600 font-bold text-[15px] mb-8 px-2 leading-tight">
        Note: This file can only be accessed on a laptop or desktop.
      </p>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className={`bg-[#0078d4] hover:bg-[#005a9e] text-white font-semibold py-2 px-12 rounded transition-colors duration-200 text-lg mb-8 min-w-[160px] ${
          isDownloading ? 'opacity-70 cursor-not-allowed' : ''
        }`}
      >
        {isDownloading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading...
          </span>
        ) : (
          'Download'
        )}
      </button>

      {/* Footer */}
      <div className="text-gray-500 text-xs mt-auto">
        Microsoft | <a href="#" className="text-[#0078d4] hover:underline">Privacy Statement</a>
      </div>
    </div>
  );
};

export default OneDriveCard;
