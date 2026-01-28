import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample product data
  const sampleProducts = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      category: 'Pain Relief',
      price: 25,
      description: 'Effective pain relief and fever reducer',
      prescriptionRequired: false,
      dosage: '500mg',
      brand: 'Generic'
    },
    {
      id: 2,
      name: 'Amoxicillin 500mg',
      category: 'Antibiotics',
      price: 85,
      description: 'Broad-spectrum antibiotic for bacterial infections',
      prescriptionRequired: true,
      dosage: '500mg',
      brand: 'Generic'
    },
    {
      id: 3,
      name: 'Vitamin D3 60K',
      category: 'Supplements',
      price: 120,
      description: 'High-strength vitamin D supplement',
      prescriptionRequired: false,
      dosage: '60,000 IU',
      brand: 'Sun Pharma'
    },
    {
      id: 4,
      name: 'Blood Pressure Monitor',
      category: 'Medical Equipment',
      price: 1250,
      description: 'Digital automatic blood pressure monitor',
      prescriptionRequired: false,
      dosage: 'N/A',
      brand: 'Omron'
    },
    {
      id: 5,
      name: 'Cetirizine 10mg',
      category: 'Allergy Relief',
      price: 18,
      description: 'Antihistamine for allergy relief',
      prescriptionRequired: false,
      dosage: '10mg',
      brand: 'Generic'
    },
    {
      id: 6,
      name: 'Insulin Injection',
      category: 'Diabetes Care',
      price: 450,
      description: 'Human insulin for diabetes management',
      prescriptionRequired: true,
      dosage: '100 IU/ml',
      brand: 'Novo Nordisk'
    },
    {
      id: 7,
      name: 'Baby Diapers (Pack of 50)',
      category: 'Baby Care',
      price: 380,
      description: 'Premium quality baby diapers with wetness indicator',
      prescriptionRequired: false,
      dosage: 'N/A',
      brand: 'Pampers'
    },
    {
      id: 8,
      name: 'Face Mask (Pack of 50)',
      category: 'Personal Care',
      price: 150,
      description: 'Surgical face masks for protection',
      prescriptionRequired: false,
      dosage: 'N/A',
      brand: 'Generic'
    }
  ];

  const categories = [
    'all',
    'Pain Relief',
    'Antibiotics',
    'Supplements',
    'Medical Equipment',
    'Allergy Relief',
    'Diabetes Care',
    'Baby Care',
    'Personal Care'
  ];

  useEffect(() => {
    setProducts(sampleProducts);
    setFilteredProducts(sampleProducts);
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm, products]);

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6">Our Products</h1>
            <p className="text-xl text-gray-600">
              Browse our wide range of genuine medicines, healthcare products, and medical supplies.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {/* Search */}
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search medicines, brands, or conditions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="md:w-64">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results count */}
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}

          {/* Categories Overview */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.slice(1).map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`p-6 rounded-lg border-2 transition-colors ${
                    selectedCategory === category
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <h3 className="font-semibold text-center">{category}</h3>
                </button>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
            <p className="text-xl mb-6">
              Upload your prescription or contact us for assistance with specific medicines.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/upload-prescription"
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Upload Prescription
              </a>
              <a
                href="/contact"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;