import React from 'react';

const About = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-12">About Sachin Medical Store</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Sachin Medical Store has been serving the community for over 15 years, providing
                genuine medicines and healthcare products with unwavering commitment to quality
                and customer satisfaction.
              </p>
              <p className="text-gray-600">
                We started as a small pharmacy and have grown into a trusted healthcare partner,
                always prioritizing patient safety and well-being.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Licensed Pharmacist</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Mr. Sachin Kumar</h3>
                <p className="text-gray-600 mb-2">Registered Pharmacist (License No: UP12345)</p>
                <p className="text-gray-600">15+ years of experience in pharmaceutical care</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <p className="text-gray-600">To provide accessible, affordable, and genuine healthcare solutions to our community.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👁️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
              <p className="text-gray-600">To be the most trusted pharmacy in the region, known for quality and service excellence.</p>
            </div>

            <div className="text-center">
              <div class="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Values</h3>
              <p className="text-gray-600">Integrity, quality, customer care, and community health are at the heart of everything we do.</p>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Genuine medicines from authorized distributors
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Licensed pharmacist consultation available
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                24/7 emergency medicine availability
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Fast and reliable home delivery service
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Competitive pricing and seasonal discounts
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;