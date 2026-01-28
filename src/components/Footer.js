import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Sachin Medical Store</h3>
            <p className="text-gray-300">Your trusted pharmacy for genuine medicines and healthcare products.</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Products</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Store Hours</h4>
            <p className="text-gray-300">Mon - Sat: 9:00 AM - 9:00 PM</p>
            <p className="text-gray-300">Sunday: 10:00 AM - 6:00 PM</p>
            <p className="text-gray-300 mt-2">Emergency: 24/7 Available</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <p className="text-gray-300">Phone: +91 98765 43210</p>
            <p className="text-gray-300">Email: info@sachinmedical.com</p>
            <p className="text-gray-300">Address: 123 Main Street, City, State</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">&copy; 2024 Sachin Medical Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;