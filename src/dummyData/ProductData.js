// image: 'product-1' মানে src/assets/images/products/product-1.jpg (বা .png/.webp) ফাইলটা দেখাবে
export const ProductData = [
  { id: 1,  image: 'product-1',  category: 'Phone',      title: 'JPhone 13 High Quality Value Buy Best Camera Phone', price: '999.00',  oldPrice: null,       discount: null, rating: 5, reviews: 50 },
  { id: 2,  image: 'product-2',  category: 'Audio',      title: 'WH-1000XM4 Wireless Headphones High Quality Noise Cancelling', price: '59.00', oldPrice: '118.00', discount: 50, rating: 5, reviews: 120 },
  { id: 3,  image: 'product-3',  category: 'Laptop',     title: 'S21 Laptop Ultra HD LED Screen Feature 2023 Model', price: '1,199.00', oldPrice: null, discount: null, rating: 5, reviews: 100 },
  { id: 4,  image: 'product-4',  category: 'Camera',     title: 'Mini Polaroid Camera for Girls with Flash Light', price: '79.00', oldPrice: null, discount: null, rating: 5, reviews: 70 },
  { id: 5,  image: 'product-5',  category: 'Television', title: 'AG OLED65CXPUA 4K Smart OLED TV New Model 2023', price: '2,799.00', oldPrice: null, discount: null, rating: 5, reviews: 20 },
  { id: 6,  image: 'product-6',  category: 'Watch',      title: 'Orange Watch 12 High Quality Health Sensor Series', price: '959.99', oldPrice: '1,199.99', discount: 20, rating: 5, reviews: 120 },
  { id: 7,  image: 'product-7',  category: 'Tablet',     title: 'Ultra Tablet Qwerty HD 10765 Series Low Price', price: '799.00', oldPrice: null, discount: null, rating: 5, reviews: 100 },
  { id: 8,  image: 'product-8',  category: 'Audio',      title: 'QuietComfort 45 Wireless Headphone Bluetooth', price: '329.99', oldPrice: null, discount: null, rating: 5, reviews: 120 },
  { id: 9,  image: 'product-9',  category: 'Laptop',     title: 'Surface Laptop 4 XPS 13 Plus 64GB i7 Touch Screen', price: '2,399.99', oldPrice: '2,878.00', discount: 20, rating: 5, reviews: 120 },
  { id: 10, image: 'product-10', category: 'Camera',     title: 'CamPro HERO10 Black Sleek Design 2023 4K Video', price: '1,499.99', oldPrice: null, discount: null, rating: 5, reviews: 20 },
  { id: 11, image: 'product-11', category: 'Home',       title: 'Wash Machine 11 KG Front Loading Steam Wash', price: '5,699.00', oldPrice: '6,268.00', discount: 10, rating: 5, reviews: 120 },
  { id: 12, image: 'product-12', category: 'Gaming',     title: 'Game Station 15 Disc Edition with Console Pad', price: '5,299.99', oldPrice: '6,359.00', discount: 20, rating: 5, reviews: 120 },
  { id: 13, image: 'product-13', category: 'Phone',      title: 'LT Phone RAM 16/256 GB Rose Gold Guarantee', price: '999.00', oldPrice: null, discount: null, rating: 5, reviews: 50 },
  { id: 14, image: 'product-14', category: 'Tablet',     title: 'Tablet Pro 128 GB HD RAM 8 GB i8 1080P 4K', price: '129.00', oldPrice: '167.00', discount: 30, rating: 5, reviews: 120 },
  { id: 15, image: 'product-15', category: 'Laptop',     title: 'Gaming Laptop ZDY 15.6 Inch 512 GB VGA Card', price: '1,659.00', oldPrice: null, discount: null, rating: 5, reviews: 120 },
  { id: 16, image: 'product-16', category: 'Television', title: 'Crystal 4K Smart 50" Black LED TV HD Quality', price: '8,199.00', oldPrice: '9,218.00', discount: 10, rating: 5, reviews: 120 },
]

export const DealData = [
  { id: 1, image: 'deal-product-1', category: 'Television', title: 'LP78245 Smart TV OLED 43 Inch 4K HD Dynamic Color Enhancer USB Movie Player', price: '4,599.00', oldPrice: '5,058.00', discount: 10, rating: 5, reviews: 100, stock: '50 AVAILABLE', percent: 55 },
  { id: 2, image: 'deal-product-2', category: 'Camera',     title: 'VBI Mini 2 Fly More Combo Drone Sjrc F22S 4K Pro Ptz 5 Km Version Alpha', price: '819.00', oldPrice: '1,638.00', discount: 50, rating: 0, reviews: 100, stock: 'LIMITED STOCK!', percent: 95 },
  { id: 3, image: 'deal-product-3', category: 'Audio',      title: 'Bluetooth Speaker Pro Max Waterproof Portable Bass Boost', price: '249.00', oldPrice: '299.00', discount: 15, rating: 4, reviews: 80, stock: '20 AVAILABLE', percent: 30 },
]

export const BlogData = [
  { id: 1, image: 'blog-1', title: 'Our Category Choices for Top 10 Tech Gadgets in 2023', tag: 'Gadgets', date: '9 min read' },
  { id: 2, image: 'blog-2', title: 'How to Choose the Right Laptop for Your Needs: Our Expert Says', tag: 'Tips', date: '6 min read' },
  { id: 3, image: 'blog-3', title: 'High Quality vs Price: Why You Should Upgrade to a Smart TV?', tag: 'Reviews', date: '8 min read' },
]

export const FaqData = [
  { id: 1, question: 'What payment methods do you accept?', answer: 'We accept Visa, MasterCard, Apple Pay and PayPal. All payments are encrypted and secure.' },
  { id: 2, question: 'How long does the product shipping take?', answer: 'Standard shipping takes 3-7 business days. Express shipping is available at checkout.' },
  { id: 3, question: 'Do you offer international shipping?', answer: 'Yes, we ship worldwide. Shipping fees and delivery times depend on your location.' },
  { id: 4, question: 'Can I track my order?', answer: 'Absolutely! Once your package is shipped, we will send you a tracking number and a link to our carrier\'s website where you can track your package or request status at any time. Tracking can also be seen in your account page.' },
]

export const CartData = [
  { id: 15, category: 'Laptop',     title: '2019 Smart Laptop 256 GB 13 inch Pro Chip Core 1 TB HD SSD', variant: 'Space Gray', price: 1659, qty: 1, image: 'product-15' },
  { id: 6,  category: 'Watch',      title: 'Mobile Watch A Series GPS 7/144 45 mm Red Rubber Band', variant: 'Fiery Red', price: 999, qty: 1, image: 'product-6' },
  { id: 5,  category: 'Television', title: 'LP78245 Smart TV OLED 43 Inch 4K HD Dynamic Color USB HQ', variant: 'Jet Black', price: 2299, qty: 2, image: 'product-5' },
  { id: 12, category: 'Gaming',     title: 'Console Game Stick HD Wireless Bluetooth Connect', variant: 'White', price: 109, qty: 2, image: 'product-12' },
  { id: 7,  category: 'Tablet',     title: 'Mini Tablet Pro 16 inch HD Pencil 128 GB System RAM 28', variant: 'Space Gray (with Case)', price: 259, qty: 1, image: 'product-7' },
]

export const FooterData = {
  links: ['Products List', 'Order Tracking', 'Products Guide', 'Shopping Cart', 'Tech Blog'],
  supports: ['About Us', 'Privacy Policy', 'Return Policy', 'Help Centre', 'Store Locations', 'Careers'],
  follow: ['Twitter', 'Instagram', 'Facebook'],
}
