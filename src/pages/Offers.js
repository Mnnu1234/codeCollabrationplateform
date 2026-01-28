import React from 'react';

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: 'First Time Customer Discount',
      description: 'Get 15% off on your first order',
      code: 'FIRST15',
      validUntil: '2025-02-28',
      type: 'percentage',
      value: 15,
      minOrder: 200,
      category: 'new-customer'
    },
    {
      id: 2,
      title: 'Senior Citizen Special',
      description: '20% discount for customers above 60 years',
      code: 'SENIOR20',
      validUntil: '2025-12-31',
      type: 'percentage',
      value: 20,
      minOrder: 100,
      category: 'senior'
    },
    {
      id: 3,
      title: 'Family Health Package',
      description: 'Buy 3 get 1 free on vitamin supplements',
      code: 'FAMILY4',
      validUntil: '2025-03-15',
      type: 'buy-get',
      value: '3+1',
      category: 'supplements'
    },
    {
      id: 4,
      title: 'Free Delivery',
      description: 'Free home delivery on orders above ₹300',
      code: 'FREEDEL',
      validUntil: '2025-06-30',
      type: 'delivery',
      value: 'FREE',
      minOrder: 300,
      category: 'delivery'
    },
    {
      id: 5,
      title: 'Diabetes Care Combo',
      description: '25% off on complete diabetes care package',
      code: 'DIABETES25',
      validUntil: '2025-04-30',
      type: 'percentage',
      value: 25,
      category: 'diabetes'
    },
    {
      id: 6,
      title: 'Blood Pressure Monitor',
      description: '₹200 off on digital BP monitors',
      code: 'BP200',
      validUntil: '2025-03-31',
      type: 'fixed',
      value: 200,
      category: 'equipment'
    }
  ];

  const seasonalOffers = [
    {
      title: 'Winter Wellness Package',
      description: 'Special bundle for cold and flu season',
      items: ['Vitamin C supplements', 'Cold relief medicines', 'Hand sanitizer'],
      discount: '30% off',
      validUntil: '2025-03-31'
    },
    {
      title: 'Summer Skin Care',
      description: 'Protect your skin this summer',
      items: ['Sunscreen lotions', 'Moisturizing creams', 'After-sun care'],
      discount: '20% off',
      validUntil: '2025-05-31'
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-6">Special Offers & Discounts</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take advantage of our exclusive offers and save on genuine medicines,
              healthcare products, and medical services.
            </p>
          </div>

          {/* Current Offers */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold mb-8 text-center">Current Offers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map(offer => (
                <div key={offer.id} className="bg-gradient-to-br from-green-50 to-blue-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="text-center mb-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <span className="text-2xl">
                        {offer.type === 'percentage' ? '💰' :
                         offer.type === 'delivery' ? '🚚' :
                         offer.type === 'buy-get' ? '🎁' : '🏷️'}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
                    <p className="text-gray-600 mb-4">{offer.description}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 mb-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-1">Use Code</p>
                      <p className="text-2xl font-bold text-green-600 mb-2">{offer.code}</p>
                      {offer.minOrder && (
                        <p className="text-sm text-gray-600">Min. order: ₹{offer.minOrder}</p>
                      )}
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-gray-500">Valid until: {new Date(offer.validUntil).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Seasonal Offers */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold mb-8 text-center">Seasonal Specials</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {seasonalOffers.map((offer, index) => (
                <div key={index} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8">
                  <h3 className="text-2xl font-bold mb-4">{offer.title}</h3>
                  <p className="text-blue-100 mb-6">{offer.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Package Includes:</h4>
                    <ul className="space-y-2">
                      {offer.items.map((item, idx) => (
                        <li key={idx} className="flex items-center">
                          <span className="text-green-300 mr-2">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold">{offer.discount}</p>
                      <p className="text-sm text-blue-100">Valid until {new Date(offer.validUntil).toLocaleDateString()}</p>
                    </div>
                    <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                      Get Package
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coupon Section */}
          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <h2 className="text-2xl font-semibold mb-6 text-center">Have a Coupon Code?</h2>
            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                  Apply
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-3 text-center">
                Coupon codes are case-sensitive and can only be used once per customer
              </p>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-16">
            <h3 className="text-lg font-semibold mb-4">Terms & Conditions</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Offers cannot be combined with other promotions</li>
              <li>• Valid only on selected products and categories</li>
              <li>• One coupon code per order</li>
              <li>• Offers subject to availability and minimum order value</li>
              <li>• Management reserves the right to modify or cancel offers</li>
              <li>• Prescription medicines may not qualify for certain discounts</li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated with Latest Offers</h2>
            <p className="text-xl mb-6">
              Subscribe to our newsletter and be the first to know about exclusive deals and health tips.
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-green-100 mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;