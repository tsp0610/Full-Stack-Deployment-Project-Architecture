const express = require('express');
const router = express.Router();

const products = [
  { id: 1, name: 'Quantum Laptop Pro', price: 1499.99, image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=500&q=80', description: 'Next-gen computing power with an ultra-slim design and brilliant OLED display.', category: 'Laptops' },
  { id: 2, name: 'Sonic Noise-Canceling Headphones', price: 299.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80', description: 'Experience pure audio with industry-leading noise cancellation and 40-hour battery life.', category: 'Audio' },
  { id: 3, name: 'Aero Smartwatch', price: 199.99, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80', description: 'Track your fitness, notifications, and sleep with this elegant and durable smartwatch.', category: 'Wearables' },
  { id: 4, name: 'Titanium Mechanical Keyboard', price: 149.99, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80', description: 'Premium tactile feedback with per-key RGB backlighting and aircraft-grade aluminum build.', category: 'Accessories' },
  { id: 5, name: 'Nova Smartphone 12', price: 899.99, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80', description: 'Capture the world with a 108MP camera and enjoy seamless performance with the newest chip.', category: 'Phones' },
  { id: 6, name: 'Nexus VR Headset', price: 399.99, image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=500&q=80', description: 'Dive into immersive virtual worlds with crystal-clear 4K resolution and wireless freedom.', category: 'Gaming' }
];

router.get('/products', (req, res) => {
  res.json(products);
});

router.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;
