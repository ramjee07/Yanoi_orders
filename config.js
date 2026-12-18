// ---- Edit this file to change menu, prices and rules ----
// Prices are in RUPEES, matched to the printed Yanoi menu board.
module.exports = {
  brand: 'Yanoi',
  promiseSeconds: 300,          // the "ready in 5 minutes" promise
  gstPercent: 5,                // added on top of item prices at checkout, not shown on the menu itself
  maxActiveOrders: 8,           // orders being made at once; above this the page says "busy"
  pendingExpiryMinutes: 15,     // unpaid checkouts are dropped after this long
  menu: [
    // ---- Cold Coffees ----
    { id: 'noi-cold-coffee',       category: 'Cold Coffees', name: 'Noi Cold Coffee (Classic)',        desc: 'Bold, smooth, ice cold',   price: 79,  emoji: '🧊☕' },
    { id: 'coffee-cloud',          category: 'Cold Coffees', name: 'Coffee Cloud (Coffee + Cloud)',    desc: 'Coffee with a cloud of foam', price: 99, emoji: '☕☁️', badge: 'Best Seller' },
    { id: 'hazelnut-drift',        category: 'Cold Coffees', name: 'Hazelnut Drift (Hazelnut Coffee)', desc: 'Hazelnut flavoured coffee', price: 109, emoji: '☕🌰' },
    { id: 'american-bourbon-coffee', category: 'Cold Coffees', name: 'American Bourbon Coffee',        desc: 'Bold, smooth, ice cold',   price: 149, emoji: '☕🥃' },
    { id: 'biscoff-coffee',        category: 'Cold Coffees', name: 'Biscoff Coffee',                   desc: 'Bold, smooth, ice cold',   price: 149, emoji: '☕🍪' },

    // ---- Boba Drinks ----
    { id: 'yuzu-bloom',       category: 'Boba Drinks', name: 'Yuzu Bloom',       desc: 'Boba tea', price: 69,  emoji: '🧋🍋' },
    { id: 'crimson-bloom',    category: 'Boba Drinks', name: 'Crimson Bloom',    desc: 'Boba tea', price: 59,  emoji: '🧋🌺' },
    { id: 'firekissed-guava', category: 'Boba Drinks', name: 'Firekissed Guava', desc: 'Boba tea', price: 109, emoji: '🧋🔥' },
    { id: 'mango-matsuri',    category: 'Boba Drinks', name: 'Mango Matsuri',    desc: 'Boba tea', price: 69,  emoji: '🧋🥭' },
    { id: 'passion-pop',      category: 'Boba Drinks', name: 'Passion Pop',      desc: 'Boba tea', price: 109, emoji: '🧋🍈' },
    { id: 'naughty-mango',    category: 'Boba Drinks', name: 'Naughty Mango',    desc: 'Boba tea', price: 69,  emoji: '🧋🥭' },

    // ---- Iced Tea ----
    { id: 'kyoto-natsu-lemon', category: 'Iced Tea', name: 'Kyoto Natsu Lemon', desc: 'Iced tea', price: 49, emoji: '🍋🧊' },
    { id: 'peach-blossom',     category: 'Iced Tea', name: 'Peach Blossom',     desc: 'Iced tea', price: 49, emoji: '🍑🍵' },

    // ---- Refreshers ----
    { id: 'tokyo-natsu-lemon',  category: 'Refreshers', name: 'Tokyo Natsu Lemon',  desc: 'Refresher', price: 29, emoji: '🍋🥤' },
    { id: 'indie-masala-lemon', category: 'Refreshers', name: 'Indie Masala Lemon', desc: 'Refresher', price: 29, emoji: '🌶️🥤' },

    // ---- Sundaes ----
    { id: 'mango-sunkissed',    category: 'Sundaes', name: 'Mango Sunkissed', desc: 'Cool, sweet, delightful', price: 79,  emoji: '🍨🥭' },
    { id: 'sakura-berry-sundae',category: 'Sundaes', name: 'Sakura Berry',    desc: 'Cool, sweet, delightful', price: 49,  emoji: '🍨🌸' },
    { id: 'cookie-crunch',      category: 'Sundaes', name: 'Cookie Crunch',   desc: 'Cool, sweet, delightful', price: 69,  emoji: '🍨🍪' },
    { id: 'midnight-choco',     category: 'Sundaes', name: 'Midnight Choco',  desc: 'Cool, sweet, delightful', price: 49,  emoji: '🍨🍫' },
    { id: 'berry-blast',        category: 'Sundaes', name: 'Berry Blast',     desc: 'Cool, sweet, delightful', price: 79,  emoji: '🍨🍓' },
    { id: 'galaxy-berry',       category: 'Sundaes', name: 'Galaxy Berry',    desc: 'Cool, sweet, delightful', price: 149, emoji: '🍨🌌' },

    // ---- Thick Shakes ----
    { id: 'blue-yuki-shake',    category: 'Thick Shakes', name: 'Blue Yuki Shake',    desc: 'Rich, creamy, irresistibly thick', price: 99,  emoji: '🥤💙' },
    { id: 'sakura-berry-shake', category: 'Thick Shakes', name: 'Sakura Berry Shake', desc: 'Rich, creamy, irresistibly thick', price: 89,  emoji: '🥤🌸' },
    { id: 'cookie-konjo-shake', category: 'Thick Shakes', name: 'Cookie Konjo Shake', desc: 'Rich, creamy, irresistibly thick', price: 99,  emoji: '🥤🍪' },
    { id: 'mango-shake',        category: 'Thick Shakes', name: 'Mango Shake',        desc: 'Rich, creamy, irresistibly thick', price: 129, emoji: '🥤🥭' },

    // ---- Fizz Corner ----
    { id: 'spiced-coke-twist',     category: 'Fizz Corner', name: 'Spiced Coke Twist',     desc: 'Fizzy favourite', price: 69, emoji: '🥤🌶️' },
    { id: 'soft-cloud-coke-float', category: 'Fizz Corner', name: 'Soft Cloud Coke Float', desc: 'Fizzy favourite', price: 69, emoji: '🥤☁️' },

    // ---- Soft Serve ----
    { id: 'yanoi-soft-cloud', category: 'Soft Serve', name: 'Yanoi Soft Cloud', desc: 'Upgrade to choco cone +₹10', price: 29, emoji: '🍦' },

    // ---- Fries ----
    { id: 'long-fries', category: 'Fries', name: 'Long Fries',  desc: '10-12 inch crispy fries', price: 149, emoji: '🍟' },
    { id: 'noii-combo', category: 'Fries', name: 'Noii Combo (Long Fries + Noi Cold Coffee)', desc: 'Long fries with a Noi Cold Coffee', price: 199, emoji: '🍟☕', badge: 'Combo' },

    // ---- Hot Corner ----
    { id: 'noi-hot-coffee', category: 'Hot Corner', name: 'Noi Hot Coffee', desc: 'Warm sips, happier moments', price: 57, emoji: '☕' },
    { id: 'hot-chocolate',  category: 'Hot Corner', name: 'Hot Chocolate',  desc: 'Warm sips, happier moments', price: 89, emoji: '🍫☕' },

    // ---- Chai ----
    { id: 'tea-break-tea', category: 'Chai', name: 'Tea Break Tea', desc: 'Spiced sips for winter days', price: 48, emoji: '🍵' },
    { id: 'sioga-ginger',  category: 'Chai', name: 'Sioga Ginger',  desc: 'Spiced sips for winter days', price: 57, emoji: '🍵🫚' },
    { id: 'kaori-kadak',   category: 'Chai', name: 'Kaori Kadak',   desc: 'Spiced sips for winter days', price: 57, emoji: '🍵💪' },
    { id: 'hana-elaichi',  category: 'Chai', name: 'Hana Elaichi',  desc: 'Spiced sips for winter days', price: 57, emoji: '🍵🌿' },

    // ---- Desserts ----
    { id: 'brownie-affogato',     category: 'Desserts', name: 'Brownie Affogato',          desc: 'Sweet endings, made special', price: 129, emoji: '🍫☕' },
    { id: 'brownie-ice-cream',    category: 'Desserts', name: 'Brownie with Ice Cream',    desc: 'Sweet endings, made special', price: 109, emoji: '🍫🍨' },
    { id: 'gulabjamun-ice-cream', category: 'Desserts', name: 'Gulabjamun with Ice Cream', desc: 'Sweet endings, made special', price: 89,  emoji: '🍡🍨' },

    // ---- Pad Thai Soups ----
    { id: 'kinoko-mushroom', category: 'Pad Thai Soups', name: 'Kinoko Mushroom', desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 139, emoji: '🍜🍄' },
    { id: 'akari-tomatina',  category: 'Pad Thai Soups', name: 'Akari Tomatina',  desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 129, emoji: '🍜🍅' },
    { id: 'midori-broccoli', category: 'Pad Thai Soups', name: 'Midori Broccoli', desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 139, emoji: '🍜🥦' },
    { id: 'mizu-clear',      category: 'Pad Thai Soups', name: 'Mizu Clear',      desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 129, emoji: '🍜' },
    { id: 'momo-ramen-bowl', category: 'Pad Thai Soups', name: 'Momo Ramen Bowl', desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 149, emoji: '🍜🥟' },
    { id: 'kaze-manchow',    category: 'Pad Thai Soups', name: 'Kaze Manchow',    desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 139, emoji: '🍜', badge: 'New' }
  ],
  // Secrets come from environment variables, never hard-code them here.
  staffPin: process.env.STAFF_PIN || '1234',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || '',
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  port: process.env.PORT || 3000
};
