// Ürün veritabanı (simülasyon)
const products = [
  {
    id: 1,
    name: "Erkek Kotonlu Pembe Yaka Tişört",
    category: "erkek",
    price: 299.00,
    oldPrice: 399.00,
    rating: 4.5,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    description: "Premium kaliteli pamuklu tişört, hafif pembe yakalı tasarım. Gündlük kullanım için ideal.",
    inStock: true,
    tags: ["tişört", "pamuk", "erkek", "kasual"]
  },
  {
    id: 2,
    name: "Kadın Pastel Mavi Etek",
    category: "kadin",
    price: 449.00,
    oldPrice: 599.00,
    rating: 4.7,
    reviews: 94,
    image: "https://images.unsplash.com/photo-1583497231766-36021c7a1629?w=600&q=80",
    description: "Hafif ve akıcı kumaştan pastel mavi etek. Yaz günleri için şık bir seçim.",
    inStock: true,
    tags: ["etek", "kadın", "pastel", "yaz"]
  },
  {
    id: 3,
    name: "Minimalist Siyah Sırt Çantası",
    category: "aksesuar",
    price: 899.00,
    oldPrice: 1199.00,
    rating: 4.8,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    description: "Günlük kullanıma uygun minimalist siyah sırt çantası. Suya dayanıklı kumaş.",
    inStock: true,
    tags: ["çanta", "sırt çantası", "aksesuar", "siyah"]
  },
  {
    id: 4,
    name: "Klavye ve Mouse Takımı",
    category: "teknoloji",
    price: 1299.00,
    oldPrice: 1599.00,
    rating: 4.4,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b97532b?w=600&q=80",
    description: "Kablosuz klavye ve mouse takımı. Ofis ve ev kullanımı için ergonomik tasarım.",
    inStock: true,
    tags: ["klavye", "mouse", "teknoloji", "kablosuz"]
  },
  {
    id: 5,
    name: "Bohemian El İşleme Kolye",
    category: "aksesuar",
    price: 199.00,
    oldPrice: 279.00,
    rating: 4.6,
    reviews: 153,
    image: "https://images.unsplash.com/photo-1615253757102-5285e8874094?w=600&q=80",
    description: "El işleme bohemian tarzı gümüş kolye. Her giyimi tamamlar.",
    inStock: true,
    tags: ["kolye", "aksesuar", "bohemian", "gümüş"]
  },
  {
    id: 6,
    name: "Kadın Botlu Ayakkabı",
    category: "kadin",
    price: 749.00,
    oldPrice: 999.00,
    rating: 4.3,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    description: "Kış mevsimine uygun şık kadın botlu ayakkabı. Konforlu iç taban.",
    inStock: true,
    tags: ["ayakkabı", "bot", "kadın", "kış"]
  },
  {
    id: 7,
    name: "Erkek Saat - Metal Zincir",
    category: "aksesuar",
    price: 1499.00,
    oldPrice: 1899.00,
    rating: 4.9,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    description: "Metal zincirli şık erkek saati. Ofis ve spor giyimine uygun.",
    inStock: true,
    tags: ["saat", "erkek", "aksesuar", "metal"]
  },
  {
    id: 8,
    name: "Akıllı Saat - Spah Güçlü",
    category: "teknoloji",
    price: 2199.00,
    oldPrice: 2799.00,
    rating: 4.6,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    description: "Spora uygun, suya dayanıklı akıllı saat. Kalp atışını ve adımı ölçer.",
    inStock: true,
    tags: ["akıllı saat", "teknoloji", "spor"]
  },
  {
    id: 9,
    name: "Kadın Pastel Yeşil Elbise",
    category: "kadin",
    price: 649.00,
    oldPrice: 849.00,
    rating: 4.8,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d551b8?w=600&q=80",
    description: "Pastel yeşil tonlu hafif kumaşlı kadın elbise. Özel günler için ideal.",
    inStock: true,
    tags: ["elbise", "kadın", "pastel"]
  },
  {
    id: 10,
    name: "Erkek Deri Cüzdan",
    category: "aksesuar",
    price: 349.00,
    oldPrice: 499.00,
    rating: 4.5,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1627123424574-724758604890?w=600&q=80",
    description: "Gerçek deri erkek cüzdan. Kart ve para çekme bölümü içerir.",
    inStock: true,
    tags: ["cüzdan", "deri", "erkek", "aksesuar"]
  },
  {
    id: 11,
    name: "Kablosuz Kulaklık",
    category: "teknoloji",
    price: 999.00,
    oldPrice: 1299.00,
    rating: 4.7,
    reviews: 256,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    description: "Kablosuz over-ear kulaklık. Gürültü engelleme özelliğiyle birlikte.",
    inStock: true,
    tags: ["kulaklık", "kablosuz", "teknoloji"]
  },
  {
    id: 12,
    name: "Erkek Spor Ayakkabı",
    category: "erkek",
    price: 599.00,
    oldPrice: 799.00,
    rating: 4.4,
    reviews: 143,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    description: "Hafif ve dayanıklı erkek spor ayakkabı. Koşu ve salon antrenmanları için.",
    inStock: true,
    tags: ["spor ayakkabı", "erkek", "koşu"]
  }
];

// Kategori tanımları
const categories = [
  { slug: "tum", name: "Tüm Ürünler" },
  { slug: "erkek", name: "Erkek" },
  { slug: "kadin", name: "Kadın" },
  { slug: "aksesuar", name: "Aksesuar" },
  { slug: "teknoloji", name: "Teknoloji" }
];

// Fiyat biçimlendirme yardımcı fonksiyonu
function formatPrice(price) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY"
  }).format(price);
}

// Tarayıcıda diğer dosyalardan ve inline scriptlerden erişilebilmesi için global'e bağla
window.products = products;
window.categories = categories;
window.formatPrice = formatPrice;
