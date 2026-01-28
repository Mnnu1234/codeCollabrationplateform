import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🚚',
      title: 'Home Delivery',
      description: 'Fast and reliable medicine delivery to your doorstep within city limits. Free delivery on orders above ₹500.',
      features: ['Same-day delivery', 'Real-time tracking', 'Contactless delivery', 'Cash on delivery']
    },
    {
      icon: '🩺',
      title: 'Blood Pressure Check',
      description: 'Free blood pressure monitoring service available at our store. Regular check-ups help maintain good health.',
      features: ['Digital BP monitor', 'Health record maintenance', 'Doctor consultation if needed', 'Free service']
    },
    {
      icon: '🩸',
      title: 'Sugar Test',
      description: 'Blood glucose testing service to monitor diabetes. Get instant results and health advice.',
      features: ['Glucometer testing', 'HbA1c available', 'Diet consultation', 'Affordable rates']
    },
    {
      icon: '👨‍⚕️',
      title: 'Doctor Consultation',
      description: 'Connect with qualified doctors for medical advice, prescription review, and health guidance.',
      features: ['Teleconsultation available', 'Prescription review', 'Health advice', 'Follow-up care']
    },
    {
      icon: '🚨',
      title: 'Emergency Medicines',
      description: '24/7 availability of emergency medicines and first-aid supplies for urgent medical needs.',
      features: ['Round-the-clock service', 'Emergency kit', 'Ambulance coordination', 'Quick response']
    },
    {
      icon: '💊',
      title: 'Medicine Information',
      description: 'Detailed information about medicines, their uses, side effects, and proper dosage guidance.',
      features: ['Drug information', 'Interaction checker', 'Dosage guidance', 'Generic alternatives']
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive healthcare services beyond just dispensing medicines.
              Our goal is to support your complete health and wellness journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="text-green-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Need Medical Assistance?</h2>
            <p className="text-xl mb-6">
              Our healthcare professionals are here to help you with any medical queries or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Call Now: +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Service Hours */}
          <div className="mt-16 bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-center mb-8">Service Availability</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Store Hours</h3>
                <div className="space-y-2 text-gray-600">
                  <p><span className="font-medium">Monday - Saturday:</span> 9:00 AM - 9:00 PM</p>
                  <p><span className="font-medium">Sunday:</span> 10:00 AM - 6:00 PM</p>
                  <p><span className="font-medium">Public Holidays:</span> 10:00 AM - 2:00 PM</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Emergency Services</h3>
                <div className="space-y-2 text-gray-600">
                  <p><span className="font-medium">24/7 Emergency:</span> Available</p>
                  <p><span className="font-medium">Ambulance:</span> On call</p>
                  <p><span className="font-medium">Critical Care:</span> Immediate response</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;