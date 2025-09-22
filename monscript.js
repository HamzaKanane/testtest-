import React, { useState, useEffect } from 'react';
import { ShoppingCart, Fish, Truck, CreditCard, Search, Star, Phone, Mail, MapPin, Menu, X, CheckCircle, Clock, Package, ChefHat, Award, Shield, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const App = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [orderStatus, setOrderStatus] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState({ name: 'Casablanca', deliveryTime: '2-4 heures', deliveryFee: 30 });
  const [showNewsletter, setShowNewsletter] = useState(true);

  // Mock data for premium products
  const products = [
    {
      id: 1,
      name: 'Sardine Méditerranéenne Premium',
      category: 'poisson',
      price: 35,
      image: 'https://placehold.co/400x300/1e40af/ffffff?text=Sardine+Premium',
      description: 'Sardines méditerranéennes pêchées au petit matin, riches en oméga-3 et vitamines',
      freshness: 'Extra-frais',
      rating: 4.9,
      origin: 'Port de Casablanca',
      nutritionalValue: 'Riche en protéines, oméga-3, vitamine D',
      recipe: 'Grillées au citron et herbes provençales'
    },
    {
      id: 2,
      name: 'Dorade Royale Méditerranéenne',
      category: 'poisson',
      price: 90,
      image: 'https://placehold.co/400x300/059669/ffffff?text=Dorade+Royale',
      description: 'Dorade royale de première qualité, élevée en cage dans les eaux cristallines',
      freshness: 'Premium',
      rating: 4.9,
      origin: 'Mers du sud',
      nutritionalValue: 'Protéines maigres, vitamines B12 et D',
      recipe: 'Cuite en papillote aux légumes méditerranéens'
    },
    {
      id: 3,
      name: 'Sole du Pacifique Gourmet',
      category: 'poisson',
      price: 120,
      image: 'https://placehold.co/400x300/0891b2/ffffff?text=Sole+Gourmet',
      description: 'Sole tendre et savoureuse, parfaite pour les fins palais',
      freshness: 'Premium',
      rating: 4.8,
      origin: 'Pacifique Nord',
      nutritionalValue: 'Faible en calories, riche en phosphore',
      recipe: 'Beurre blanc aux fines herbes'
    },
    {
      id: 4,
      name: 'Crevettes Roses Méditerranéennes',
      category: 'crustaces',
      price: 180,
      image: 'https://placehold.co/400x300/dc2626/ffffff?text=Crevettes+Roses',
      description: 'Crevettes roses fraîches de taille moyenne, pêchées à l\'aube',
      freshness: 'Extra-frais',
      rating: 4.9,
      origin: 'Eaux froides méditerranéennes',
      nutritionalValue: 'Protéines, iode, vitamine B12',
      recipe: 'Sautées à l\'ail et persil'
    },
    {
      id: 5,
      name: 'Thon Rouge Méditerranéen',
      category: 'poisson',
      price: 280,
      image: 'https://placehold.co/400x300/b91c1c/ffffff?text=Thon+Rouge',
      description: 'Thon rouge premium, idéal pour les sushis et sashimis',
      freshness: 'Premium',
      rating: 4.8,
      origin: 'Méditerranée',
      nutritionalValue: 'Protéines, oméga-3, fer',
      recipe: 'Sashimi avec gingembre et wasabi'
    },
    {
      id: 6,
      name: 'Maquereau Sauvage Premium',
      category: 'poisson',
      price: 55,
      image: 'https://placehold.co/400x300/1d4ed8/ffffff?text=Maquereau',
      description: 'Maquereau gras et savoureux, riche en vitamines et minéraux',
      freshness: 'Extra-frais',
      rating: 4.7,
      origin: 'Atlantique Nord',
      nutritionalValue: 'Oméga-3, vitamine B12, sélénium',
      recipe: 'Grillé avec huile d\'olive et citron'
    }
  ];

  const categories = [
    { id: 'all', name: 'Tous les produits' },
    { id: 'poisson', name: 'Poissons' },
    { id: 'crustaces', name: 'Crustacés' }
  ];

  const cities = [
    { name: 'Casablanca', deliveryTime: '2-4 heures', deliveryFee: 30 },
    { name: 'Rabat', deliveryTime: '3-5 heures', deliveryFee: 35 },
    { name: 'Marrakech', deliveryTime: '4-6 heures', deliveryFee: 45 },
    { name: 'Fès', deliveryTime: '5-7 heures', deliveryFee: 50 },
    { name: 'Tanger', deliveryTime: '3-5 heures', deliveryFee: 40 }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    // Simulate order processing
    setOrderStatus({
      id: Math.random().toString(36).substr(2, 9),
      status: 'processing',
      items: cart,
      total: getTotalPrice(),
      deliveryFee: selectedCity.deliveryFee
    });
    setCart([]);
    setCurrentPage('tracking');
  };

  const Header = () => (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white shadow-2xl sticky top-0 z-50 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="relative">
              <Fish className="h-10 w-10 text-blue-300" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent">
                OcéanFrais.ma
              </h1>
              <p className="text-xs text-blue-200 -mt-1">De l'océan à votre assiette</p>
            </div>
          </motion.div>
          
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => setCurrentPage('home')} 
              className="hover:text-blue-300 transition-all duration-300 relative group"
            >
              Accueil
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => setCurrentPage('shop')} 
              className="hover:text-blue-300 transition-all duration-300 relative group"
            >
              Boutique
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => setCurrentPage('about')} 
              className="hover:text-blue-300 transition-all duration-300 relative group"
            >
              À Propos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => setCurrentPage('contact')} 
              className="hover:text-blue-300 transition-all duration-300 relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-300 transition-all duration-300 group-hover:w-full"></span>
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 hover:bg-blue-800 rounded-full transition-all duration-300 bg-blue-700"
            >
              <ShoppingCart className="h-6 w-6" />
              {getTotalItems() > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg"
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </motion.button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-3 hover:bg-blue-800 rounded-full transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="lg:hidden mt-4 pb-4"
          >
            <nav className="flex flex-col space-y-3">
              <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="text-left py-3 px-4 hover:bg-blue-800 rounded-lg transition-colors">Accueil</button>
              <button onClick={() => { setCurrentPage('shop'); setMobileMenuOpen(false); }} className="text-left py-3 px-4 hover:bg-blue-800 rounded-lg transition-colors">Boutique</button>
              <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="text-left py-3 px-4 hover:bg-blue-800 rounded-lg transition-colors">À Propos</button>
              <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="text-left py-3 px-4 hover:bg-blue-800 rounded-lg transition-colors">Contact</button>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );

  const Hero = () => (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-2000"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-200 rounded-full animate-pulse delay-500"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center text-white max-w-4xl mx-auto"
        >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-300 via-white to-blue-200 bg-clip-text text-transparent"
          >
            De l'Océan à Votre Assiette
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto leading-relaxed"
          >
            Découvrez l'exceptionnel : poissons et fruits de mer premium, livrés frais en moins de 24h
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={() => setCurrentPage('shop')}
              className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <Fish className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                <span>Découvrir nos produits</span>
              </span>
            </button>
            
            <button
              onClick={() => setCurrentPage('about')}
              className="group border-2 border-white hover:border-blue-300 text-white hover:text-blue-300 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-white/10"
            >
              Notre Histoire
            </button>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-900/50 to-transparent"
      />
    </section>
  );

  const PremiumFeatures = () => (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-4xl font-bold text-slate-800 mb-4">L'Excellence dans Chaque Détail</h3>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Une expérience culinaire premium qui transcende les attentes
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Shield className="h-12 w-12 text-blue-600" />,
              title: 'Fraîcheur Garantie',
              description: 'Poissons pêchés le matin même et livrés dans les meilleures conditions'
            },
            {
              icon: <Truck className="h-12 w-12 text-blue-600" />,
              title: 'Livraison Express',
              description: 'Livraison en 2-6 heures dans toutes les grandes villes du Maroc'
            },
            {
              icon: <Award className="h-12 w-12 text-blue-600" />,
              title: 'Qualité Premium',
              description: 'Sélection rigoureuse des meilleurs poissons et fruits de mer'
            },
            {
              icon: <Leaf className="h-12 w-12 text-blue-600" />,
              title: 'Emballage Écologique',
              description: 'Glacières isothermes et packaging 100% recyclable'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100"
            >
              <div className="mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold text-slate-800 mb-3 text-center">{feature.title}</h4>
              <p className="text-slate-600 text-center leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const ProductCard = ({ product }) => (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 group border border-slate-100"
    >
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {product.freshness}
        </div>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-medium text-slate-700">
          ★ {product.rating}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </div>
        
        <p className="text-slate-600 text-sm mb-4 leading-relaxed">
          {product.description}
        </p>
        
        <div className="mb-4">
          <p className="text-sm text-slate-500 mb-1">Origine: {product.origin}</p>
          <p className="text-xs text-slate-400">Nutrition: {product.nutritionalValue}</p>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">{product.price} DH/kg</span>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Ajouter au Panier
          </button>
          
          <button
            onClick={() => {
              // Show recipe modal or expand details
            }}
            className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-2 rounded-xl font-semibold transition-all duration-300"
          >
            <ChefHat className="h-4 w-4 inline mr-2" />
            Voir la recette
          </button>
        </div>
      </div>
    </motion.div>
  );

  const Shop = () => (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Notre Sélection Premium</h2>
          <p className="text-xl text-slate-600">Des poissons et fruits de mer d'exception, sélectionnés pour vous</p>
        </motion.div>
        
        <div className="mb-12 flex flex-col lg:flex-row gap-6 items-center">
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher un poisson premium..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 text-lg"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-6 py-4 border-2 border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 text-lg bg-white"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );

  const Cart = () => (
    <div className={`fixed inset-0 z-50 ${isCartOpen ? 'block' : 'hidden'}`}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800">Votre Panier Luxe</h3>
          <button 
            onClick={() => setIsCartOpen(false)} 
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-slate-600" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <Fish className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">Votre panier est vide</p>
              <p className="text-slate-400 text-sm mt-2">Ajoutez des produits exceptionnels</p>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center space-x-4 py-4 border-b border-slate-100"
                >
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-800">{item.name}</h4>
                    <p className="text-slate-600 text-sm">{item.price} DH/kg</p>
                    <div className="flex items-center space-x-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                      >
                        -
                      </button>
                      <span className="font-semibold">{item.quantity} kg</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800">{(item.price * item.quantity).toFixed(2)} DH</p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm mt-1"
                    >
                      Supprimer
                    </button>
                  </div>
                </motion.div>
              ))}
            </>
          )}
        </div>
        
        {cart.length > 0 && (
          <div className="border-t border-slate-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-slate-700">Total:</span>
              <span className="text-2xl font-bold text-blue-600">{getTotalPrice().toFixed(2)} DH</span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setCurrentPage('checkout');
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Procéder au Paiement
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );

  const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [customerInfo, setCustomerInfo] = useState({
      name: '',
      phone: '',
      address: '',
      email: ''
    });

    const totalWithDelivery = getTotalPrice() + selectedCity.deliveryFee;

    return (
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Finaliser Votre Commande Premium</h2>
            <p className="text-xl text-slate-600">Une expérience d'achat fluide et sécurisée</p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Informations de Livraison</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nom Complet</label>
                  <input
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Adresse de Livraison</label>
                  <textarea
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                    rows="3"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Ville</label>
                  <select
                    value={selectedCity.name}
                    onChange={(e) => setSelectedCity(cities.find(city => city.name === e.target.value))}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                  >
                    {cities.map(city => (
                      <option key={city.name} value={city.name}>{city.name}</option>
                    ))}
                  </select>
                  <p className="text-sm text-slate-600 mt-2">
                    Délai: {selectedCity.deliveryTime} • Frais: {selectedCity.deliveryFee} DH
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Récapitulatif de Commande</h3>
              
              <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-6 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between py-3 border-b border-slate-200">
                    <div>
                      <span className="font-semibold text-slate-800">{item.name}</span>
                      <span className="text-sm text-slate-600 ml-2">({item.quantity}kg)</span>
                    </div>
                    <span className="font-semibold text-slate-800">{(item.price * item.quantity).toFixed(2)} DH</span>
                  </div>
                ))}
                
                <div className="flex justify-between py-3 border-b border-slate-200">
                  <span className="font-semibold text-slate-700">Frais de Livraison</span>
                  <span className="font-semibold text-slate-700">{selectedCity.deliveryFee} DH</span>
                </div>
                
                <div className="flex justify-between py-4">
                  <span className="text-xl font-bold text-slate-800">Total</span>
                  <span className="text-2xl font-bold text-blue-600">{totalWithDelivery.toFixed(2)} DH</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Mode de Paiement</h3>
              
              <div className="space-y-4 mb-8">
                {[
                  { id: 'cash', label: 'Paiement à la Livraison (Cash)', icon: '💳' },
                  { id: 'card', label: 'Carte Bancaire (CMI Maroc)', icon: '💳' },
                  { id: 'paypal', label: 'PayPal', icon: '🅿️' }
                ].map((method) => (
                  <label key={method.id} className="flex items-center space-x-4 p-4 border-2 border-slate-200 rounded-xl hover:border-blue-500 transition-all duration-300 cursor-pointer">
                    <input
                      type="radio"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-5 w-5 text-blue-600"
                    />
                    <span className="text-lg font-semibold text-slate-700">{method.icon} {method.label}</span>
                  </label>
                ))}
              </div>
              
              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
              >
                Confirmer la Commande Premium
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    );
  };

  const OrderTracking = () => {
    if (!orderStatus) return null;

    const statusSteps = [
      { id: 'processing', label: 'En Préparation', icon: Package, color: 'bg-yellow-500' },
      { id: 'shipping', label: 'En Livraison', icon: Truck, color: 'bg-blue-500' },
      { id: 'delivered', label: 'Livré', icon: CheckCircle, color: 'bg-green-500' }
    ];

    const currentStep = statusSteps.findIndex(step => step.id === orderStatus.status);

    return (
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Suivi de Votre Commande Premium</h2>
            <p className="text-xl text-slate-600">Votre expérience culinaire exceptionnelle est en route</p>
          </motion.div>
          
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8 mb-8"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Commande #{orderStatus.id}</h3>
                <p className="text-slate-600">Merci pour votre confiance dans OcéanFrais.ma</p>
              </div>
              
              <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full h-1 bg-slate-200"></div>
                  <div 
                    className="absolute h-1 bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-1000"
                    style={{ width: `${(currentStep / (statusSteps.length - 1)) * 100}%` }}
                  ></div>
                </div>
                
                {statusSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index <= currentStep;
                  const isCurrent = index === currentStep;
                  
                  return (
                    <motion.div 
                      key={step.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.2 }}
                      className="relative z-10 flex flex-col items-center"
                    >
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${
                        isActive ? `${step.color} text-white shadow-lg` : 'bg-slate-200 text-slate-400'
                      } ${isCurrent ? 'animate-pulse ring-4 ring-blue-200' : ''}`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <span className={`text-sm text-center font-semibold ${
                        isCurrent ? 'text-blue-600' : isActive ? 'text-slate-700' : 'text-slate-400'
                      }`}>
                        {step.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-6">
                <h4 className="font-bold text-slate-800 mb-4">Détails de la Commande</h4>
                {orderStatus.items.map(item => (
                  <div key={item.id} className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-700">{item.name} ({item.quantity}kg)</span>
                    <span className="font-semibold text-slate-800">{(item.price * item.quantity).toFixed(2)} DH</span>
                  </div>
                ))}
                <div className="flex justify-between py-3 border-b border-slate-200">
                  <span className="font-semibold text-slate-700">Frais de Livraison</span>
                  <span className="font-semibold text-slate-700">{orderStatus.deliveryFee} DH</span>
                </div>
                <div className="flex justify-between py-4">
                  <span className="text-xl font-bold text-slate-800">Total</span>
                  <span className="text-2xl font-bold text-blue-600">{(orderStatus.total + orderStatus.deliveryFee).toFixed(2)} DH</span>
                </div>
              </div>
            </motion.div>
            
            <div className="text-center">
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Retour à l'Accueil
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const About = () => (
    <section className="py-20 bg-gradient-to-br from-white to-slate-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Notre Histoire d'Excellence</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Depuis 2020, nous redéfinissons l'expérience de la vente de poissons frais au Maroc
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <img 
                src="https://placehold.co/600x500/1e40af/ffffff?text=Poissons+Premium" 
                alt="Poissons frais premium" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">1000+</div>
                <div className="text-sm">Clients Satisfaits</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-6">L'Excellence dans chaque vague</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Fondé en 2020, OcéanFrais.ma est devenu le leader de la vente en ligne de poissons frais premium au Maroc. 
              Nous travaillons directement avec les pêcheurs locaux pour vous garantir la meilleure qualité.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Notre mission est de rendre accessible aux ménages, restaurants et hôtels marocains 
              les meilleurs poissons et fruits de mer, avec une livraison rapide et fiable.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Shield className="h-8 w-8 text-blue-600" />, title: 'Fraîcheur', subtitle: 'Pêchés le matin' },
                { icon: <Truck className="h-8 w-8 text-blue-600" />, title: 'Livraison', subtitle: '2-6 heures' },
                { icon: <Award className="h-8 w-8 text-blue-600" />, title: 'Qualité', subtitle: 'Premium' },
                { icon: <Leaf className="h-8 w-8 text-blue-600" />, title: 'Écologie', subtitle: 'Durable' }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5 }}
                  className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-lg"
                >
                  {item.icon}
                  <div>
                    <div className="font-semibold text-slate-800">{item.title}</div>
                    <div className="text-sm text-slate-600">{item.subtitle}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );

  const Contact = () => (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Contactez Notre Équipe d'Experts</h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Nous sommes à votre écoute pour répondre à toutes vos questions et besoins
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8">Informations de Contact</h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-lg">Téléphone</div>
                  <div className="text-blue-200">+212 5 22 12 34 56</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-lg">Email</div>
                  <div className="text-blue-200">contact@oceanfrais.ma</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-lg">Adresse</div>
                  <div className="text-blue-200">Quartier Industriel, Casablanca, Maroc</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 mt-8">
                <h4 className="font-bold text-lg mb-3">Horaires d'Ouverture</h4>
                <div className="space-y-2 text-blue-100">
                  <p>Lundi - Vendredi: 6h00 - 18h00</p>
                  <p>Samedi: 6h00 - 14h00</p>
                  <p>Dimanche: Fermé</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8">Envoyez-nous un Message</h3>
            
            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Votre nom complet"
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all duration-300 text-white placeholder-blue-200"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  placeholder="Votre email professionnel"
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all duration-300 text-white placeholder-blue-200"
                />
              </div>
              
              <div>
                <input
                  type="tel"
                  placeholder="Votre téléphone"
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all duration-300 text-white placeholder-blue-200"
                />
              </div>
              
              <div>
                <textarea
                  placeholder="Votre message détaillé"
                  rows="5"
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all duration-300 text-white placeholder-blue-200 resize-none"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Envoyer le Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );

  const Newsletter = () => (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed bottom-4 right-4 z-40 ${showNewsletter ? 'block' : 'hidden'}`}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm border border-slate-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="font-bold text-slate-800">Restez Informé</h4>
            <p className="text-sm text-slate-600">Les meilleures offres premium directement dans votre boîte</p>
          </div>
          <button 
            onClick={() => setShowNewsletter(false)}
            className="text-slate-400 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Votre email"
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-xl font-semibold transition-all duration-300">
            S'abonner
          </button>
        </div>
      </div>
    </motion.div>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <Fish className="h-10 w-10 text-blue-400" />
              <div>
                <h3 className="text-2xl font-bold">OcéanFrais.ma</h3>
                <p className="text-sm text-blue-300">De l'océan à votre assiette</p>
              </div>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Votre source fiable pour des poissons frais premium livrés directement chez vous au Maroc.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                <div key={social} className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">{social[0]}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Accueil', page: 'home' },
                { name: 'Boutique', page: 'shop' },
                { name: 'À Propos', page: 'about' },
                { name: 'Contact', page: 'contact' }
              ].map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={() => setCurrentPage(item.page)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Services Premium</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Livraison Express</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Paiement Sécurisé</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Garantie de Fraîcheur</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Support 24/7</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <div className="space-y-4 text-slate-400">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span>+212 5 22 12 34 56</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span>contact@oceanfrais.ma</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span>Casablanca, Maroc</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500">
          <p>&copy; 2024 OcéanFrais.ma. Tous droits réservés. Une expérience premium par excellence.</p>
        </div>
      </div>
    </footer>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            <PremiumFeatures />
            <Shop />
          </>
        );
      case 'shop':
        return <Shop />;
      case 'checkout':
        return <Checkout />;
      case 'tracking':
        return <OrderTracking />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero />
            <PremiumFeatures />
            <Shop />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {renderCurrentPage()}
      </main>
      <Footer />
      <Cart />
      <Newsletter />
    </div>
  );
};

export default App;
