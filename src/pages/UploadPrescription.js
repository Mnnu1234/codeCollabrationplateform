import React, { useState } from 'react';

const UploadPrescription = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
    }, 2000);
  };

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">Upload Prescription</h1>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="text-yellow-400">⚠️</span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>Privacy Notice:</strong> Your prescription will be reviewed by our licensed pharmacist.
                  We ensure complete confidentiality and comply with all medical privacy regulations.
                </p>
              </div>
            </div>
          </div>

          {!uploadSuccess ? (
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Prescription Image
                </label>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileSelect}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Accepted formats: JPG, PNG, PDF. Maximum size: 5MB
                </p>
              </div>

              {selectedFile && (
                <div className="mb-6">
                  <p className="text-sm text-gray-700 mb-2">Selected file:</p>
                  <div className="bg-white p-3 rounded border">
                    <p className="text-sm font-medium">{selectedFile.name}</p>
                    <p className="text-xs text-gray-500">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={!selectedFile || isUploading}
                className={`w-full py-3 px-4 rounded-lg font-semibold ${
                  !selectedFile || isUploading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                } transition-colors`}
              >
                {isUploading ? 'Uploading...' : 'Upload Prescription'}
              </button>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
              <div className="text-green-600 text-5xl mb-4">✓</div>
              <h2 className="text-2xl font-semibold text-green-800 mb-4">
                Prescription Uploaded Successfully!
              </h2>
              <p className="text-green-700 mb-6">
                Your prescription has been received and will be reviewed by our licensed pharmacist within 2 hours.
                You will receive a confirmation call once the order is processed.
              </p>
              <div className="bg-white p-4 rounded-lg mb-4">
                <h3 className="font-semibold mb-2">Order Details</h3>
                <p className="text-sm text-gray-600">Order ID: #PH{Date.now()}</p>
                <p className="text-sm text-gray-600">Estimated delivery: 2-4 hours</p>
              </div>
              <button
                onClick={() => {
                  setUploadSuccess(false);
                  setSelectedFile(null);
                }}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Upload Another Prescription
              </button>
            </div>
          )}

          <div className="mt-8 bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">How it works:</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Upload a clear photo of your prescription</li>
              <li>Our pharmacist reviews and verifies the prescription</li>
              <li>We prepare your medicines with quality assurance</li>
              <li>Fast home delivery within city limits</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPrescription;