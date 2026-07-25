import { Product, Category, Banner, Coupon, Order, DropshippingMetrics } from '@/types';

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Smart Gadgets',
    slug: 'smart-gadgets',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    itemCount: 42,
    featured: true
  },
  {
    id: 'cat-2',
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    itemCount: 38,
    featured: true
  },
  {
    id: 'cat-3',
    name: 'Car Accessories',
    slug: 'car-accessories',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
    itemCount: 29,
    featured: true
  },
  {
    id: 'cat-4',
    name: 'Fitness & Health',
    slug: 'fitness-health',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    itemCount: 31,
    featured: true
  },
  {
    id: 'cat-5',
    name: 'Audio & Wearables',
    slug: 'audio-wearables',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
    itemCount: 54,
    featured: true
  },
  {
    id: 'cat-6',
    name: 'Beauty & Care',
    slug: 'beauty-care',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    itemCount: 26,
    featured: false
  }
];

export const MOCK_BANNERS: Banner[] = [
  {
    id: 'b1',
    title: 'Mega Dropship Festival Sale',
    subtitle: 'Up to 70% OFF on Top Trending Smart Gadgets & Everyday Essentials',
    ctaText: 'Shop Trending Deals',
    ctaLink: '/products?category=smart-gadgets',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
    bgGradient: 'from-blue-600 via-indigo-700 to-slate-900',
    active: true
  },
  {
    id: 'b2',
    title: 'Cash on Delivery Available Across 20,000+ PIN Codes',
    subtitle: 'Fast 3-5 Days Express Shipping via Shiprocket & Delhivery Network',
    ctaText: 'Explore Collection',
    ctaLink: '/products',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    bgGradient: 'from-amber-500 via-orange-600 to-slate-900',
    active: true
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p-1',
    title: 'UltraBass Wireless Earbuds with LED Display Case',
    slug: 'ultrabass-wireless-earbuds-led-case',
    description: 'Experience deep immersive bass with Bluetooth 5.3 technology, IPX5 waterproof rating, and a digital LED power display case with up to 40 hours total playtime. Engineered for crisp calls with ENC noise cancellation.',
    shortDescription: 'Bluetooth 5.3, ENC Quad Mics, 40h Playtime, IPX5 Water Resistant',
    price: 899,
    originalPrice: 2499,
    discountPercentage: 64,
    supplierSku: 'DS-EAR-01',
    supplierCost: 280,
    brand: 'AeroPulse',
    category: 'Audio & Wearables',
    categorySlug: 'audio-wearables',
    rating: 4.8,
    reviewCount: 342,
    stock: 124,
    isFlashSale: true,
    isTrending: true,
    isBestSeller: true,
    codAvailable: true,
    gstRate: 18,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Digital LED Battery Display on Charging Case',
      'Instant Pair Auto Connect (BT 5.3)',
      'Touch Control for Music & Calls',
      'ENC Dual Microphone for Clear Voice Calls'
    ],
    specifications: {
      'Bluetooth Version': 'v5.3',
      'Playtime': 'Up to 40 Hours with Case',
      'Charging Time': '1.2 Hours (Type-C Fast Charge)',
      'Water Resistance': 'IPX5',
      'Warranty': '6 Months Replacement Warranty'
    },
    variants: [
      { id: 'v-1-1', name: 'Midnight Black', color: 'Black', colorHex: '#000000', stock: 65, price: 899, originalPrice: 2499, supplierSku: 'DS-EAR-01-BLK', supplierCost: 280 },
      { id: 'v-1-2', name: 'Pearl White', color: 'White', colorHex: '#FFFFFF', stock: 40, price: 899, originalPrice: 2499, supplierSku: 'DS-EAR-01-WHT', supplierCost: 280 },
      { id: 'v-1-3', name: 'Cyber Blue', color: 'Blue', colorHex: '#2563EB', stock: 19, price: 949, originalPrice: 2499, supplierSku: 'DS-EAR-01-BLU', supplierCost: 290 }
    ],
    reviews: [
      {
        id: 'r-1',
        userName: 'Rohan Sharma',
        rating: 5,
        date: '2026-07-15',
        title: 'Insane bass quality for the price!',
        comment: 'Received product within 3 days in Mumbai. COD payment was smooth. Battery display is super helpful.',
        verifiedPurchase: true,
        likes: 24
      },
      {
        id: 'r-2',
        userName: 'Priya Patel',
        rating: 5,
        date: '2026-07-18',
        title: 'Very comfortable & fast pairing',
        comment: 'Connects instantly when opened. Best earphone under 1000 INR!',
        verifiedPurchase: true,
        likes: 11
      }
    ],
    frequentlyBoughtTogetherIds: ['p-2', 'p-4']
  },
  {
    id: 'p-2',
    title: 'Aroma Flame LED Diffuser & Humidifier',
    slug: 'aroma-flame-led-diffuser-humidifier',
    description: 'Transform your room atmosphere with a realistic flame lighting effect. Combines intelligent LED lights with cool mist atomizer to relieve stress, improve air humidity, and diffuse your favorite essential oils.',
    shortDescription: 'Realistic Flame Effect, Ultra Silent, Auto Shut-Off, USB Powered',
    price: 799,
    originalPrice: 1999,
    discountPercentage: 60,
    supplierSku: 'DS-HUM-12',
    supplierCost: 240,
    brand: 'ZenHome',
    category: 'Home & Kitchen',
    categorySlug: 'home-kitchen',
    rating: 4.7,
    reviewCount: 215,
    stock: 88,
    isFlashSale: true,
    isTrending: true,
    isBestSeller: false,
    codAvailable: true,
    gstRate: 18,
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Realistic Flame Light Mode & Soft Night Light',
      'Auto Safety Shut-off when water runs out',
      'Aromatherapy Essential Oil Compatible',
      'Ultra Quiet 20dB Whispering Operation'
    ],
    specifications: {
      'Water Tank Capacity': '180 ml',
      'Spray Volume': '20-30 ml/h',
      'Power Source': 'Type-C USB Cable',
      'Material': 'BPA-Free ABS Plastic'
    },
    variants: [
      { id: 'v-2-1', name: 'Volcano Black', color: 'Black', colorHex: '#18181B', stock: 50, price: 799, originalPrice: 1999, supplierSku: 'DS-HUM-12-BLK', supplierCost: 240 },
      { id: 'v-2-2', name: 'Minimalist White', color: 'White', colorHex: '#FAFAFA', stock: 38, price: 799, originalPrice: 1999, supplierSku: 'DS-HUM-12-WHT', supplierCost: 240 }
    ],
    reviews: [
      {
        id: 'r-3',
        userName: 'Vikram Singh',
        rating: 5,
        date: '2026-07-20',
        title: 'Looks magical at night!',
        comment: 'My bedroom looks like a 5 star hotel lounge now. Everyone asks where I bought it from.',
        verifiedPurchase: true,
        likes: 18
      }
    ],
    frequentlyBoughtTogetherIds: ['p-1']
  },
  {
    id: 'p-3',
    title: 'High Power Portable Car Handheld Vacuum Cleaner',
    slug: 'portable-car-handheld-vacuum-cleaner',
    description: '120W High Power Super Suction Portable Car Vacuum Cleaner for quick car interior cleaning, sofa crevices, and keyboard dust. Cordless, lightweight, washable HEPA filter with 3 attachments.',
    shortDescription: '12000Pa Cyclone Suction, Washable HEPA Filter, USB Rechargeable',
    price: 1199,
    originalPrice: 2999,
    discountPercentage: 60,
    supplierSku: 'DS-VAC-09',
    supplierCost: 410,
    brand: 'DriveMax',
    category: 'Car Accessories',
    categorySlug: 'car-accessories',
    rating: 4.9,
    reviewCount: 489,
    stock: 53,
    isFlashSale: false,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    codAvailable: true,
    gstRate: 18,
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      '12000Pa High Power Cyclone Suction',
      'Rechargeable 4000mAh Battery (25 min non-stop power)',
      'Includes Crevice Tool, Brush Nozzle, and Dust Blower',
      'Multi-layer Reusable HEPA Filter'
    ],
    specifications: {
      'Motor': 'Pure Copper High-Speed Motor',
      'Suction Power': '12000 Pa',
      'Battery': '4000 mAh Dual Lithium Cell',
      'Weight': '360 grams'
    },
    reviews: [
      {
        id: 'r-4',
        userName: 'Anish Verma',
        rating: 5,
        date: '2026-07-22',
        title: 'Must have car accessory for Indian roads',
        comment: 'Cleans up dust from AC vents & seats easily. Very powerful suction!',
        verifiedPurchase: true,
        likes: 30
      }
    ]
  },
  {
    id: 'p-4',
    title: '4-in-1 Electric Vegetable Chopper & Meat Grinder',
    slug: '4-in-1-electric-vegetable-chopper',
    description: 'Say goodbye to tedious manual slicing! Handheld electric vegetable cutter set includes slicing, chopping, peeling, and cleaning brush functions. Waterproof design for instant rinse cleaning.',
    shortDescription: 'One-touch chopping, Waterproof Body, Type-C Charging, Stainless Blades',
    price: 699,
    originalPrice: 1499,
    discountPercentage: 53,
    supplierSku: 'DS-CHP-03',
    supplierCost: 195,
    brand: 'ChefMate',
    category: 'Home & Kitchen',
    categorySlug: 'home-kitchen',
    rating: 4.6,
    reviewCount: 178,
    stock: 95,
    isFlashSale: true,
    isTrending: false,
    isBestSeller: true,
    codAvailable: true,
    gstRate: 18,
    images: [
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Directly insert ingredients without pre-cutting',
      'Self-cleaning function with soapy water spin',
      'Ergonomic grip handle for zero wrist fatigue',
      'Heavy duty food-grade 304 Stainless Steel blades'
    ],
    specifications: {
      'Blade Material': 'Food Grade 304 Stainless Steel',
      'Battery Capacity': '1200 mAh',
      'Package Includes': 'Chopper Head, Feeder, Peeler, Brush, Type-C cable'
    },
    reviews: [
      {
        id: 'r-5',
        userName: 'Sunita Menon',
        rating: 5,
        date: '2026-07-19',
        title: 'Saves 20 minutes cooking time daily',
        comment: 'Chops onions and green chillies in 5 seconds. Easy to wash under tap.',
        verifiedPurchase: true,
        likes: 19
      }
    ]
  },
  {
    id: 'p-5',
    title: 'Smart Health & Fitness Tracker Watch with BT Calling',
    slug: 'smart-health-fitness-tracker-watch',
    description: '1.96" HD Curved Display Smartwatch featuring Bluetooth Calling, SpO2 Blood Oxygen Monitoring, 24/7 Heart Rate Tracking, 100+ Sports Modes, and IP68 Waterproof rugged build.',
    shortDescription: '1.96" HD Display, BT Calling, SpO2 & Heart Rate, 7 Days Battery',
    price: 1499,
    originalPrice: 4999,
    discountPercentage: 70,
    supplierSku: 'DS-WTH-04',
    supplierCost: 520,
    brand: 'AeroPulse',
    category: 'Smart Gadgets',
    categorySlug: 'smart-gadgets',
    rating: 4.8,
    reviewCount: 512,
    stock: 74,
    isFlashSale: true,
    isTrending: true,
    isBestSeller: true,
    codAvailable: true,
    gstRate: 18,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'HD Bluetooth Calling with Built-in Speaker & Mic',
      '24/7 Heart Rate, SpO2, Sleep & Stress Tracking',
      '100+ Cloud Watch Faces & Custom Wallpaper',
      'IP68 Dust & Swimming Water Proof'
    ],
    specifications: {
      'Display Size': '1.96 inch HD Curved Touchscreen',
      'Battery Life': 'Up to 7 Days (Normal Use)',
      'Compatibility': 'Android 6.0+ and iOS 11.0+'
    },
    reviews: [
      {
        id: 'r-6',
        userName: 'Karan Mehra',
        rating: 5,
        date: '2026-07-24',
        title: 'Best budget smartwatch in India!',
        comment: 'Calling speaker is surprisingly loud and clear. Battery easily lasts 5 days.',
        verifiedPurchase: true,
        likes: 42
      }
    ]
  },
  {
    id: 'p-6',
    title: 'Orthopedic Memory Foam Neck & Lumbar Car Cushion',
    slug: 'orthopedic-memory-foam-car-cushion',
    description: 'Ergonomic 3D Contour Memory Foam Headrest & Lower Back Cushion for long road trips and office chairs. Relieves spinal pressure, improves driving posture, and features breathable washable mesh cover.',
    shortDescription: 'Slow-Rebound Memory Foam, Ergonomic 3D Spine Support, Breathable Mesh',
    price: 999,
    originalPrice: 2499,
    discountPercentage: 60,
    supplierSku: 'DS-CSH-08',
    supplierCost: 310,
    brand: 'DriveMax',
    category: 'Car Accessories',
    categorySlug: 'car-accessories',
    rating: 4.7,
    reviewCount: 164,
    stock: 60,
    isFlashSale: false,
    isTrending: true,
    isBestSeller: false,
    codAvailable: true,
    gstRate: 18,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'High-Density Slow Rebound Space Memory Foam',
      'Sweat-absorbent removable machine washable cover',
      'Adjustable elastic buckle strap for any seat',
      'Prevents back stiffness on long distance driving'
    ],
    specifications: {
      'Core Material': '100% Pure Memory Foam',
      'Cover Material': '3D Honeycomb Breathable Fabric'
    },
    reviews: [
      {
        id: 'r-7',
        userName: 'Deepak Joshi',
        rating: 5,
        date: '2026-07-16',
        title: 'Cured my back ache on long highway drives!',
        comment: 'Must buy if you travel more than 50km daily in Indian city traffic.',
        verifiedPurchase: true,
        likes: 15
      }
    ]
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    id: 'c-1',
    code: 'FIRST10',
    discountType: 'PERCENTAGE',
    discountValue: 10,
    minOrderValue: 499,
    maxDiscount: 200,
    expiryDate: '2026-12-31',
    isActive: true
  },
  {
    id: 'c-2',
    code: 'FLAT200',
    discountType: 'FLAT',
    discountValue: 200,
    minOrderValue: 1499,
    expiryDate: '2026-12-31',
    isActive: true
  },
  {
    id: 'c-3',
    code: 'FREESHIP',
    discountType: 'FLAT',
    discountValue: 49,
    minOrderValue: 799,
    expiryDate: '2026-12-31',
    isActive: true
  }
];

export const MOCK_METRICS: DropshippingMetrics = {
  totalRevenue: 284590,
  totalOrders: 312,
  totalSupplierCost: 96420,
  totalAdSpend: 42000,
  totalNetProfit: 146170,
  averageMargin: 51.3,
  pendingCodFulfillments: 48
};

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-98231',
    trackingNumber: 'DEL-88392019',
    courierName: 'Delhivery Express',
    userId: 'usr-1',
    userName: 'Manish Kumar',
    userEmail: 'manish.k@gmail.com',
    items: [
      {
        productId: 'p-1',
        title: 'UltraBass Wireless Earbuds with LED Display Case',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80',
        price: 899,
        quantity: 1,
        variantName: 'Midnight Black',
        supplierSku: 'DS-EAR-01-BLK',
        supplierCost: 280
      }
    ],
    shippingAddress: {
      fullName: 'Manish Kumar',
      phone: '+91 98765 43210',
      email: 'manish.k@gmail.com',
      addressLine1: 'Flat 402, Green Acres Apt, HSR Layout',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560102'
    },
    subtotal: 899,
    gstAmount: 137,
    shippingFee: 0,
    codFee: 0,
    discountAmount: 90,
    grandTotal: 809,
    paymentMethod: 'UPI',
    paymentStatus: 'PAID',
    status: 'SHIPPED',
    createdAt: '2026-07-23T10:30:00Z',
    updatedAt: '2026-07-24T14:20:00Z',
    estimatedDelivery: '2026-07-27',
    supplierCostTotal: 280,
    netProfit: 529
  },
  {
    id: 'ORD-98232',
    trackingNumber: 'SR-7731920',
    courierName: 'Shiprocket / Blue Dart',
    userId: 'usr-2',
    userName: 'Neha Gupta',
    userEmail: 'neha.g@gmail.com',
    items: [
      {
        productId: 'p-5',
        title: 'Smart Health & Fitness Tracker Watch with BT Calling',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
        price: 1499,
        quantity: 1,
        supplierSku: 'DS-WTH-04',
        supplierCost: 520
      }
    ],
    shippingAddress: {
      fullName: 'Neha Gupta',
      phone: '+91 91234 56789',
      email: 'neha.g@gmail.com',
      addressLine1: 'Plot 15, Sector 21',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122016'
    },
    subtotal: 1499,
    gstAmount: 228,
    shippingFee: 0,
    codFee: 49,
    discountAmount: 200,
    grandTotal: 1348,
    paymentMethod: 'COD',
    paymentStatus: 'PENDING',
    status: 'PROCESSING',
    createdAt: '2026-07-25T08:15:00Z',
    updatedAt: '2026-07-25T09:00:00Z',
    estimatedDelivery: '2026-07-29',
    supplierCostTotal: 520,
    netProfit: 828
  }
];
