// ---- Edit this file to change menu, prices and rules ----
// Prices are in RUPEES, matched to the printed Yanoi menu board.
module.exports = {
  brand: 'Yanoi',
  promiseSeconds: 300,          // the "ready in 5 minutes" promise
  gstPercent: 5,                // added on top of item prices at checkout, not shown on the menu itself
  maxActiveOrders: 8,           // orders being made at once; above this the page says "busy"
  pendingExpiryMinutes: 15,     // unpaid checkouts are dropped after this long
  menu: [
    // ---- Hot Bites ----
    { id: 'long-fries', category: 'Hot Bites', name: 'Long Fries', desc: '10-12 inch crispy fries', price: 149, emoji: '🍟' },

    // ---- Combo Deals ----
    { id: 'noi-combo', category: 'Combo Deals', name: 'Noi Combo (Long Fries + Noi Cold Coffee)', desc: 'Long fries with a Noi Cold Coffee — was ₹228', price: 199, emoji: '🍟☕', badge: 'Combo' },

    // ---- Chai ----
    { id: 'shoga-ginger',  category: 'Chai', name: 'Shoga Ginger',  desc: 'Spiced sips for winter days', price: 57, emoji: '🍵🫚' },
    { id: 'hana-elaichi',  category: 'Chai', name: 'Hana Elaichi',  desc: 'Spiced sips for winter days', price: 57, emoji: '🍵🌿' },
    { id: 'tea-break-tea', category: 'Chai', name: 'Tea Break Tea', desc: 'Spiced sips for winter days', price: 48, emoji: '🍵' },

    // ---- Hot Corner ----
    { id: 'hot-chocolate',  category: 'Hot Corner', name: 'Hot Chocolate',  desc: 'Warm sips, happier moments', price: 89, emoji: '🍫☕' },
    { id: 'noi-hot-coffee', category: 'Hot Corner', name: 'Noi Hot Coffee', desc: 'Warm sips, happier moments', price: 57, emoji: '☕' },

    // ---- Boba Drinks (Medium / Large) ----
    { id: 'firekissed-guava-m', category: 'Boba Drinks', name: 'Firekissed Guava (Medium)', desc: 'Boba tea', price: 79,  emoji: '🧋🔥' },
    { id: 'firekissed-guava-l', category: 'Boba Drinks', name: 'Firekissed Guava (Large)',  desc: 'Boba tea', price: 109, emoji: '🧋🔥' },
    { id: 'passion-pop-m',      category: 'Boba Drinks', name: 'Passion Pop (Medium)',      desc: 'Boba tea', price: 79,  emoji: '🧋🍈' },
    { id: 'passion-pop-l',      category: 'Boba Drinks', name: 'Passion Pop (Large)',       desc: 'Boba tea', price: 109, emoji: '🧋🍈' },
    { id: 'mango-matsuri-m',    category: 'Boba Drinks', name: 'Mango Matsuri (Medium)',    desc: 'Boba tea', price: 69,  emoji: '🧋🥭' },
    { id: 'mango-matsuri-l',    category: 'Boba Drinks', name: 'Mango Matsuri (Large)',     desc: 'Boba tea', price: 99,  emoji: '🧋🥭' },
    { id: 'naughty-mango-m',    category: 'Boba Drinks', name: 'Naughty Mango (Medium)',    desc: 'Boba tea', price: 69,  emoji: '🧋🥭' },
    { id: 'naughty-mango-l',    category: 'Boba Drinks', name: 'Naughty Mango (Large)',     desc: 'Boba tea', price: 99,  emoji: '🧋🥭' },
    { id: 'yuzu-bloom-m',       category: 'Boba Drinks', name: 'Yuzu Bloom (Medium)',       desc: 'Boba tea', price: 69,  emoji: '🧋🍋' },
    { id: 'yuzu-bloom-l',       category: 'Boba Drinks', name: 'Yuzu Bloom (Large)',        desc: 'Boba tea', price: 99,  emoji: '🧋🍋' },
    { id: 'crimson-bloom-m',    category: 'Boba Drinks', name: 'Crimson Bloom (Medium)',    desc: 'Boba tea', price: 59,  emoji: '🧋🌺' },
    { id: 'crimson-bloom-l',    category: 'Boba Drinks', name: 'Crimson Bloom (Large)',     desc: 'Boba tea', price: 89,  emoji: '🧋🌺' },

    // ---- Fizz Corner ----
    { id: 'spiced-coke-twist',     category: 'Fizz Corner', name: 'Spiced Coke Twist',     desc: 'Fizzy favourite', price: 69, emoji: '🥤🌶️' },
    { id: 'soft-cloud-coke-float', category: 'Fizz Corner', name: 'Soft Cloud Coke Float', desc: 'Fizzy favourite', price: 69, emoji: '🥤☁️' },

    // ---- Iced Tea (Medium / Large) ----
    { id: 'peach-blossom-m', category: 'Iced Tea', name: 'Peach Blossom (Medium)', desc: 'Iced tea', price: 49, emoji: '🍑🍵' },
    { id: 'peach-blossom-l', category: 'Iced Tea', name: 'Peach Blossom (Large)',  desc: 'Iced tea', price: 69, emoji: '🍑🍵' },
    { id: 'kyoto-lemon-m',   category: 'Iced Tea', name: 'Kyoto Lemon (Medium)',   desc: 'Iced tea', price: 49, emoji: '🍋🧊' },
    { id: 'kyoto-lemon-l',   category: 'Iced Tea', name: 'Kyoto Lemon (Large)',    desc: 'Iced tea', price: 69, emoji: '🍋🧊' },

    // ---- Refreshers (Medium / Large) ----
    { id: 'tokyo-natsu-lemon-m',  category: 'Refreshers', name: 'Tokyo Natsu Lemon (Medium)',  desc: 'Refresher', price: 29, emoji: '🍋🥤' },
    { id: 'tokyo-natsu-lemon-l',  category: 'Refreshers', name: 'Tokyo Natsu Lemon (Large)',   desc: 'Refresher', price: 49, emoji: '🍋🥤' },
    { id: 'india-masala-lemon-m', category: 'Refreshers', name: 'India Masala Lemon (Medium)', desc: 'Refresher', price: 29, emoji: '🌶️🥤' },
    { id: 'india-masala-lemon-l', category: 'Refreshers', name: 'India Masala Lemon (Large)',  desc: 'Refresher', price: 49, emoji: '🌶️🥤' },

    // ---- Cold Coffees ----
    { id: 'american-bourbon-coffee', category: 'Cold Coffees', name: 'American Bourbon Coffee', desc: 'Bold, smooth, ice cold',      price: 149, emoji: '☕🥃' },
    { id: 'biscoff-coffee',          category: 'Cold Coffees', name: 'Biscoff Coffee',           desc: 'Bold, smooth, ice cold',      price: 149, emoji: '☕🍪' },
    { id: 'hazelnut-drift',          category: 'Cold Coffees', name: 'Hazelnut Drift Coffee',    desc: 'Hazelnut flavoured coffee',   price: 109, emoji: '☕🌰' },
    { id: 'coffee-cloud',            category: 'Cold Coffees', name: 'Coffee Cloud',             desc: 'Coffee with a cloud of foam', price: 99,  emoji: '☕☁️', badge: 'Best Seller' },
    { id: 'noi-cold-coffee',         category: 'Cold Coffees', name: 'Noi Cold Coffee',          desc: 'Bold, smooth, ice cold',      price: 79,  emoji: '🧊☕' },

    // ---- Thick Shakes ----
    { id: 'mango-kiro-shake',  category: 'Thick Shakes', name: 'Mango Kiro Shake',  desc: 'Rich, creamy, irresistibly thick', price: 129, emoji: '🥤🥭' },
    { id: 'blue-yuki-shake',   category: 'Thick Shakes', name: 'Blue Yuki Shake',   desc: 'Rich, creamy, irresistibly thick', price: 99,  emoji: '🥤💙' },
    { id: 'cookie-kuma-shake', category: 'Thick Shakes', name: 'Cookie Kuma Shake', desc: 'Rich, creamy, irresistibly thick', price: 99,  emoji: '🥤🍪' },
    { id: 'sakura-berry-shake',category: 'Thick Shakes', name: 'Sakura Berry Shake',desc: 'Rich, creamy, irresistibly thick', price: 89,  emoji: '🥤🌸' },

    // ---- Soft Serve ----
    { id: 'yanoi-soft-cloud',       category: 'Soft Serve', name: 'Yanoi Soft Cloud',       desc: 'Classic soft serve',             price: 29, emoji: '🍦' },
    { id: 'chocolate-cone-upgrade', category: 'Soft Serve', name: 'Chocolate Cone Upgrade', desc: 'Add-on for your soft serve cone', price: 10, emoji: '🍫🍦' },

    // ---- Sundaes ----
    { id: 'berry-blast',        category: 'Sundaes', name: 'Berry Blast',     desc: 'Cool, sweet, delightful', price: 149, emoji: '🍨🍓' },
    { id: 'galaxy-berry',       category: 'Sundaes', name: 'Galaxy Berry',    desc: 'Cool, sweet, delightful', price: 79,  emoji: '🍨🌌' },
    { id: 'mango-sunkissed',    category: 'Sundaes', name: 'Mango Sunkissed', desc: 'Cool, sweet, delightful', price: 79,  emoji: '🍨🥭' },
    { id: 'sakura-berry-sundae',category: 'Sundaes', name: 'Sakura Berry',    desc: 'Cool, sweet, delightful', price: 69,  emoji: '🍨🌸' },
    { id: 'cookie-crunch',      category: 'Sundaes', name: 'Cookie Crunch',   desc: 'Cool, sweet, delightful', price: 69,  emoji: '🍨🍪' },
    { id: 'midnight-choco',     category: 'Sundaes', name: 'Midnight Choco',  desc: 'Cool, sweet, delightful', price: 49,  emoji: '🍨🍫' },

    // ---- Pad Thai Soups ----
    { id: 'momo-ramen-bowl', category: 'Pad Thai Soups', name: 'Momo Ramen Bowl', desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 149, emoji: '🍜🥟' },
    { id: 'kaze-manchow',    category: 'Pad Thai Soups', name: 'Kaze Manchow',    desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 139, emoji: '🍜' },
    { id: 'kinoko-mushroom', category: 'Pad Thai Soups', name: 'Kinoko Mushroom', desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 139, emoji: '🍜🍄' },
    { id: 'akari-tomatina',  category: 'Pad Thai Soups', name: 'Akari Tomatina',  desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 129, emoji: '🍜🍅' },
    { id: 'mizu-clear',      category: 'Pad Thai Soups', name: 'Mizu Clear',      desc: 'Flat noodles, bold flavours, heartwarming bowls', price: 129, emoji: '🍜' },

    // ---- Desserts ----
    { id: 'brownie-affogato',     category: 'Desserts', name: 'Brownie Affogato',          desc: 'Sweet endings, made special', price: 129, emoji: '🍫☕' },
    { id: 'brownie-ice-cream',    category: 'Desserts', name: 'Brownie with Ice Cream',    desc: 'Sweet endings, made special', price: 109, emoji: '🍫🍨' },
    { id: 'gulabjamun-ice-cream', category: 'Desserts', name: 'Gulabjamun with Ice Cream', desc: 'Sweet endings, made special', price: 89,  emoji: '🍡🍨' }
  ],
  // ---- Sector 66 outlet: coin & teddy tracking for the claw machines ----
  // This is a separate screen (/sector66) with its own PIN, independent of the main staff screen.
  sector66: {
    pin: process.env.SECTOR66_PIN || '6600',
    machines: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'],
    // Coin packages sold at the counter — shown as buttons on the Sector 66 billing screen.
    packages: [
      { id: '1-100',  coins: 1,  amount: 100 },
      { id: '4-300',  coins: 4,  amount: 300 },
      { id: '7-500',  coins: 7,  amount: 500 },
      { id: '15-1000', coins: 15, amount: 1000 }
    ]
  },

  // Secrets come from environment variables, never hard-code them here.
  staffPin: process.env.STAFF_PIN || '1234',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || '',
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  port: process.env.PORT || 3000
};
