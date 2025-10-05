# HeatVault - Premium Sneaker Resale Marketplace

🔥 **HeatVault** is a modern, fully responsive eCommerce website for a premium sneaker resale brand. Built with vanilla HTML, CSS, and JavaScript, it features a sleek dark theme with neon orange accents, perfect for the sneakerhead community.

## 🚀 Features

### Core Pages
- **Homepage** - Hero section, featured products, brand story, and trust badges
- **Shop Page** - Product grid with filters, sorting, and search functionality
- **Product Detail** - Image gallery, size selection, and detailed product information
- **Cart Page** - Shopping cart with quantity controls and promo codes
- **Checkout** - Secure checkout form with payment simulation
- **Thank You** - Order confirmation with success animation
- **About** - Company story, team, and authentication process
- **Contact** - Contact form, FAQ, and business information

### Key Functionality
- ✅ **Shopping Cart** - Add/remove items, quantity controls, localStorage persistence
- ✅ **Product Filters** - Brand, price range, and sorting options
- ✅ **Responsive Design** - Mobile-first approach, works on all devices
- ✅ **SEO Optimized** - Meta tags, schema markup, semantic HTML
- ✅ **Animations** - Smooth transitions, hover effects, and loading states
- ✅ **Form Validation** - Real-time validation with error messages
- ✅ **Payment Simulation** - Mock checkout process with order confirmation

## 🎨 Design System

### Color Palette
- **Primary Background**: `#1a1a1a` (Dark)
- **Accent Color**: `#ff4500` (Neon Orange)
- **Text**: `#ffffff` (White)
- **Secondary Text**: `#cccccc` (Light Gray)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Modern card-based layouts
- Gradient backgrounds and neon glows
- Smooth hover animations
- Mobile-responsive navigation
- Interactive form elements

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🛠️ Technical Stack

- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Flexbox, Grid, animations, and responsive design
- **Vanilla JavaScript** - ES6+ features, localStorage, DOM manipulation
- **No Dependencies** - Pure vanilla implementation

## 📁 File Structure

```
heatvault/
├── index.html              # Homepage
├── shop.html               # Shop page
├── product.html            # Product detail page
├── cart.html               # Shopping cart
├── checkout.html           # Checkout page
├── thank-you.html          # Order confirmation
├── about.html              # About page
├── contact.html            # Contact page
├── styles.css              # Main stylesheet
├── shop.css                # Shop page styles
├── product.css              # Product page styles
├── cart.css                # Cart page styles
├── checkout.css             # Checkout page styles
├── thank-you.css            # Thank you page styles
├── about.css                # About page styles
├── contact.css              # Contact page styles
├── script.js                # Main JavaScript
├── shop.js                  # Shop functionality
├── product.js               # Product functionality
├── cart.js                  # Cart functionality
├── checkout.js              # Checkout functionality
├── thank-you.js             # Thank you functionality
├── about.js                 # About page functionality
├── contact.js               # Contact functionality
└── README.md                # This file
```

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Navigate** through the website to explore all features
4. **Test** the shopping cart and checkout process

## 🛒 Shopping Flow

1. **Browse Products** - Visit the shop page to see all products
2. **View Details** - Click on any product to see detailed information
3. **Add to Cart** - Select size and add items to cart
4. **Review Cart** - Check items, quantities, and apply promo codes
5. **Checkout** - Fill out shipping and payment information
6. **Confirmation** - Receive order confirmation with details

## 🎯 Key Features Demonstrated

### E-commerce Functionality
- Product catalog with filtering and sorting
- Shopping cart with localStorage persistence
- Checkout process with form validation
- Order confirmation and tracking

### User Experience
- Smooth animations and transitions
- Mobile-responsive design
- Intuitive navigation
- Loading states and feedback

### SEO & Performance
- Semantic HTML structure
- Meta tags and descriptions
- Schema markup for products
- Optimized images and assets

## 🔧 Customization

### Adding Products
Edit the `products` array in `script.js` to add new products:

```javascript
const products = [
    {
        id: 1,
        name: "Product Name",
        brand: "Brand",
        price: 299,
        image: "image-url",
        sizes: ["8", "8.5", "9", "9.5", "10"],
        stock: 5,
        description: "Product description",
        authenticity: "Authenticity guarantee",
        shipping: "Shipping information"
    }
];
```

### Styling
- Modify colors in CSS custom properties
- Update fonts by changing the Google Fonts import
- Adjust breakpoints for different screen sizes

### Functionality
- Add new payment methods in checkout
- Implement real payment processing
- Add user authentication
- Connect to a backend API

## 📱 Mobile Features

- Touch-friendly navigation
- Swipe gestures for product images
- Optimized forms for mobile input
- Responsive grid layouts
- Mobile-specific animations

## 🔒 Security Features

- Form validation and sanitization
- Secure payment simulation
- Input length limits
- XSS protection measures

## 🌟 Performance Optimizations

- Lazy loading for images
- Minified CSS and JavaScript
- Optimized animations
- Efficient DOM manipulation
- Local storage for cart persistence

## 📈 SEO Features

- Semantic HTML structure
- Meta descriptions and titles
- Schema markup for products
- Alt text for all images
- Clean URL structure

## 🎨 Animation Library

- CSS transitions and transforms
- JavaScript-powered animations
- Loading spinners and states
- Hover effects and micro-interactions
- Scroll-triggered animations

## 🚀 Future Enhancements

- User authentication and accounts
- Real payment processing (Stripe integration)
- Backend API integration
- Advanced search functionality
- Product reviews and ratings
- Wishlist functionality
- Social media integration
- PWA features

## 📞 Support

For questions or support regarding this project, please refer to the contact page or create an issue in the project repository.

---

**HeatVault** - Where authentic sneakers meet premium resale. 🔥

*Built with ❤️ for the sneakerhead community*
