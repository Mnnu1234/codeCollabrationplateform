import React from 'react';

const Privacy = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-12">Privacy Policy & Terms of Service</h1>

          <div className="space-y-8">
            {/* Privacy Policy */}
            <section>
              <h2 className="text-3xl font-semibold mb-6 text-green-600">Privacy Policy</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Information We Collect</h3>
                  <p className="text-gray-600 mb-3">
                    We collect information you provide directly to us, such as when you create an account,
                    make a purchase, upload a prescription, or contact us for support.
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Personal information (name, email, phone number, address)</li>
                    <li>Prescription images and medical information</li>
                    <li>Payment information (processed securely by third-party providers)</li>
                    <li>Usage data and website analytics</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">How We Use Your Information</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>To process and fulfill your medicine orders</li>
                    <li>To provide customer support and respond to inquiries</li>
                    <li>To send important updates about your orders</li>
                    <li>To improve our services and website functionality</li>
                    <li>To comply with legal and regulatory requirements</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Information Sharing</h3>
                  <p className="text-gray-600">
                    We do not sell, trade, or rent your personal information to third parties.
                    We may share information only in the following circumstances:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 mt-3">
                    <li>With service providers who assist our operations (under strict confidentiality)</li>
                    <li>When required by law or to protect our rights</li>
                    <li>With your explicit consent</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Data Security</h3>
                  <p className="text-gray-600">
                    We implement appropriate security measures to protect your personal information
                    against unauthorized access, alteration, disclosure, or destruction. Prescription
                    images are encrypted and stored securely.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Your Rights</h3>
                  <p className="text-gray-600 mb-3">You have the right to:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Access and update your personal information</li>
                    <li>Request deletion of your data</li>
                    <li>Opt-out of marketing communications</li>
                    <li>File a complaint with relevant authorities</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Terms of Service */}
            <section>
              <h2 className="text-3xl font-semibold mb-6 text-blue-600">Terms of Service</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Acceptance of Terms</h3>
                  <p className="text-gray-600">
                    By accessing and using Sachin Medical Store's services, you accept and agree to be
                    bound by the terms and provision of this agreement.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Medical Disclaimer</h3>
                  <p className="text-gray-600">
                    The information provided on this website is for informational purposes only and
                    should not be considered as medical advice. Always consult with qualified healthcare
                    professionals for medical concerns. We are not responsible for any health outcomes
                    resulting from the use of our products or services.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Prescription Requirements</h3>
                  <p className="text-gray-600">
                    Certain medicines require a valid prescription from a licensed medical practitioner.
                    By uploading a prescription, you confirm that it is genuine and issued to you.
                    We reserve the right to verify prescriptions and refuse service if authenticity
                    cannot be confirmed.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Product Information</h3>
                  <p className="text-gray-600">
                    While we strive to provide accurate product information, we do not guarantee
                    that all information is complete or up-to-date. Product images are for
                    illustrative purposes only.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Pricing and Payment</h3>
                  <p className="text-gray-600">
                    All prices are subject to change without notice. Payment must be made in full
                    at the time of order. We accept various payment methods and ensure secure
                    transactions.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Delivery and Returns</h3>
                  <p className="text-gray-600">
                    We strive to deliver orders promptly. Delivery times may vary based on location
                    and product availability. Returns are accepted only for damaged or incorrect
                    products within 24 hours of delivery.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Limitation of Liability</h3>
                  <p className="text-gray-600">
                    Sachin Medical Store shall not be liable for any indirect, incidental, special,
                    or consequential damages arising from the use of our services or products.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-gray-50 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about this Privacy Policy or Terms of Service,
                please contact us:
              </p>
              <div className="space-y-2 text-gray-600">
                <p><strong>Email:</strong> privacy@sachinmedical.com</p>
                <p><strong>Phone:</strong> +91 98765 43210</p>
                <p><strong>Address:</strong> 123 Main Street, Medical District, City, State 123456</p>
              </div>
            </section>

            <div className="text-center text-gray-500 text-sm">
              <p>Last updated: January 28, 2025</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;