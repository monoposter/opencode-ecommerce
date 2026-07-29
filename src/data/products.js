const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    originalPrice: 99.99,
    category: "Electronics",
    image: "https://th.bing.com/th/id/OIP.pgzU33CxcqL3NvDutVnJTgHaI0?w=166&h=198&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Features comfortable memory foam ear cushions and a sleek foldable design.",
    rating: 4.5,
    reviews: 234,
    badge: "Sale"
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 129.99,
    originalPrice: 159.99,
    category: "Sports",
    image: "https://th.bing.com/th/id/OIP.tAZtpLwas9yqBLsTpL9-5QHaEK?w=277&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Lightweight running shoes with responsive cushioning and breathable mesh upper. Engineered for peak performance with energy-return technology and anti-slip traction.",
    rating: 4.7,
    reviews: 189,
    badge: "Best Seller"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 199.99,
    category: "Electronics",
    image: "https://th.bing.com/th/id/OIP.tfVzcT6cDJNJrBtIsBD12AHaHa?w=173&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Track your fitness, receive notifications, and stay connected throughout your day.",
    rating: 4.3,
    reviews: 312,
    badge: null
  },
  {
    id: 4,
    name: "Cotton T-Shirt",
    price: 24.99,
    originalPrice: 34.99,
    category: "Clothing",
    image: "https://th.bing.com/th/id/OIP.9EXgPZznql2_a7UsL8AtWQHaJ4?w=184&h=245&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Soft 100% organic cotton t-shirt with a classic fit. Pre-shrunk fabric with reinforced stitching for lasting comfort and style.",
    rating: 4.1,
    reviews: 567,
    badge: "Sale"
  },
  {
    id: 5,
    name: "Leather Backpack",
    price: 89.99,
    category: "Accessories",
    image: "https://th.bing.com/th/id/OIP.x4b17APuj5DdTBlOXVk2AQHaHa?w=212&h=212&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Handcrafted genuine leather backpack with padded laptop compartment, USB charging port, and multiple organizational pockets. Perfect for work or travel.",
    rating: 4.6,
    reviews: 145,
    badge: "Trending"
  },
  {
    id: 6,
    name: "Coffee Maker",
    price: 49.99,
    originalPrice: 69.99,
    category: "Home",
    image: "https://th.bing.com/th/id/OIP.uq4_jm6YqEAfPVSPxW-YkwHaHa?w=208&h=208&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Programmable 12-cup coffee maker with built-in grinder, thermal carafe, and auto-shutoff. Brew fresh, flavorful coffee with the touch of a button.",
    rating: 4.4,
    reviews: 423,
    badge: "Sale"
  },
  {
    id: 7,
    name: "Yoga Mat",
    price: 34.99,
    category: "Sports",
    image: "https://th.bing.com/th/id/OIP.MnwKgQz1lMU6fB7zpq8S0wHaE8?w=303&h=202&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Non-slip premium yoga mat with alignment lines. Extra thick 6mm construction for joint protection. Eco-friendly TPE material, lightweight and portable.",
    rating: 4.8,
    reviews: 678,
    badge: "Best Seller"
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 59.99,
    originalPrice: 89.99,
    category: "Accessories",
    image: "https://th.bing.com/th/id/OIP.coHkz6R-f-JAA6e0BYRX3wHaDt?w=314&h=174&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Polarized UV400 protection sunglasses with lightweight titanium frame. Scratch-resistant lenses with anti-reflective coating for crystal-clear vision.",
    rating: 4.2,
    reviews: 98,
    badge: "Sale"
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    price: 44.99,
    category: "Electronics",
    image: "https://m.media-amazon.com/images/I/81XN15CDupL.jpg",
    description: "Portable waterproof Bluetooth speaker with 360-degree surround sound, deep bass, and 12-hour battery life. IPX7 rated for poolside adventures.",
    rating: 4.5,
    reviews: 289,
    badge: "Trending"
  },
  {
    id: 10,
    name: "Denim Jacket",
    price: 74.99,
    originalPrice: 94.99,
    category: "Clothing",
    image: "https://th.bing.com/th/id/OIP.SYBnwS7AztFDDdwKwJ9-vQHaKs?w=184&h=265&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Classic denim jacket with modern tapered fit. Made from sustainable organic denim with brass hardware. A timeless wardrobe essential for any season.",
    rating: 4.3,
    reviews: 167,
    badge: "Sale"
  },
  {
    id: 11,
    name: "Desk Lamp",
    price: 39.99,
    category: "Home",
    image: "https://th.bing.com/th/id/OIP.sYZ4b6tqJOR0i7RYdIBiNAHaIt?w=160&h=188&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Adjustable LED desk lamp with wireless charging base, 5 brightness levels, 3 color temperatures, and eye-care flicker-free technology.",
    rating: 4.6,
    reviews: 345,
    badge: null
  },
  {
    id: 12,
    name: "Water Bottle",
    price: 19.99,
    originalPrice: 29.99,
    category: "Sports",
    image: "https://th.bing.com/th/id/OIP.prWmgSDA6fmgp38OujJcXAHaHa?w=206&h=206&c=7&r=0&o=7&pid=1.7&rm=3",
    description: "Double-wall vacuum insulated stainless steel water bottle. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free with leak-proof lid.",
    rating: 4.7,
    reviews: 891,
    badge: "Best Seller"
  }
];

export const categories = ["All", ...new Set(products.map(p => p.category))];

export default products;
