'use client'

import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-solid-svg-icons';

export default function Home() {
  const [verify, setVerify] = useState(true);

  return (
    <>
      {!verify && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-50 backdrop-blur-sm z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-4 text-center">
            <div className="flex justify-center mb-4">
              <FontAwesomeIcon 
                icon={faClock} 
                className="text-3xl bg-secondary"
              />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Account Under Verification
            </h1>
            
            <p className="text-gray-600 mb-6">
              Your account is being verified. You will be able to login within the next 24 hours.
            </p>
            
          </div>
        </div>
      )}
      
      <div className='min-h-screen'>
        <div className="bg-red-500 text-white p-4">
          <h1 className="text-2xl font-bold">Home</h1>
        </div>
      </div>
    </>
  );
}