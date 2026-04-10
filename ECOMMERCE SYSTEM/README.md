# 🎁 Karvi Gifts - Personalized Online Gift Store

A modern, premium, and fully responsive e-commerce website for personalized gift shopping built with vanilla HTML, CSS, and JavaScript.

## 🎨 Features

### ✨ Design & Theme
- **Premium Pastel Color Palette**: Soft, elegant colors (#F5AFAF, #F9DFDF, #FBEFEF, #FCF8F8)
- **Modern UI**: Clean, minimal design with rounded corners and subtle shadows
- **Smooth Animations**: Professional hover effects and transitions
- **Fully Responsive**: Perfect experience on mobile, tablet, and desktop
- **Gift Box Logo**: Stylish branding with 🎁 icon

### 🛍️ Product Categories
1. **Mugs** - 5 different shapes
   - Classic Round, Square, Tall Latte, Travel, Heart-Shaped
2. **T-Shirts** - 6 sizes × 5 colors (30 variants)
   - Sizes: S, M, L, XL, XXL, XXXL
   - Colors: Red, Black, White, Blue, Green, Yellow
3. **Keychains** - Multiple shapes
   - Round, Square, Heart, Star, Tag, Hexagon
4. **Pillows** - 5 different shapes
   - Square, Rectangular, Round, Heart, Oval
5. **Mobile Covers** - 5 brands
   - Oppo, Vivo, Redmi, iPhone, OnePlus

### 📦 Product Features
- **High-Quality Images**: Emoji-based visual representation
- **Rating System**: 5-star rating with review counts
- **Customization Options**:
  - Upload custom images
  - Add personalized messages
  - Select quantity
  - Preview before purchase

### ❤️ Wishlist Management
- Add/remove products to wishlist
- Visual heart indicator for wishlisted items
- Persistent storage using localStorage
- Quick preview from wishlist

### 🛒 Shopping Cart
- Add products with customization
- Adjust quantities
- Real-time price calculation
- Automatic total with tax (18% GST) and shipping (₹50)
- Remove items easily

### 🔐 User Authentication
- **Login**: Access existing account
- **Signup**: Create new account
- **Order History**: View all past orders with details
- **Session Management**: Persistent user state

### 🎯 Additional Features
- **Real-time Badges**: Cart and wishlist item counts in navbar
- **Search Functionality**: Filter products by name, category, color, brand
- **Category Filtering**: Quick filter by product type
- **Notifications**: Toast notifications for actions
- **Local Storage**: Persistent cart, wishlist, and user data

## 📂 Project Structure

```
ECOMMERCE SYSTEM/
├── index.html              # Home page
├── products.html            # Products catalog with filters
├── cart.html               # Shopping cart
├── wishlist.html           # Wishlist page
├── login.html              # Login/Signup/Profile page
│
├── css/
│   └── style.css           # Main stylesheet (800+ lines)
│                            # - Color variables and theming
│                            # - Responsive design
│                            # - Component styling
│                            # - Animations
│
├── js/
│   ├── app.js              # Main application logic (650+ lines)
│   │                        # - Cart management
│   │                        # - Wishlist functionality
│   │                        # - Product preview/customization
│   │                        # - Authentication
│   │                        # - Order processing
│   │
│   └── products-data.js    # Product database (67 products)
│                            # - Mugs, T-shirts, Keychains
│                            # - Pillows, Mobile covers
│
├── images/                 # Product images folder
├── assets/                 # Additional assets folder
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation needed
- Pure client-side application

### Installation & Running

1. **Download/Clone the project** to your computer
2. **Open in Browser**:
   - Right-click `index.html` → Open with Browser
   - OR drag `index.html` into your browser
   - OR use VS Code Live Server extension

3. **Start Exploring**!
   - Visit Home page to learn about Karvi Gifts
   - Browse Products with filters and search
   - Add products to Cart or Wishlist
   - Customize products in Preview modal
   - Login/Signup to place orders
   - View order history in profile

## 💻 Usage Guide

### Shopping Flow

#### 1. **Browse Products**
- Navigate to "Products" from navbar
- Use category filters (Mugs, T-Shirts, etc.)
- Search by name, color, brand, or category
- Click "Preview" to customize

#### 2. **Customize Product**
- Upload your image
- Add optional message
- Select quantity
- Click "Add to Cart"

#### 3. **Manage Wishlist**
- Click heart (♡) on any product to wishlist
- View wishlisted items in "Wishlist" page
- Remove items by clicking heart again

#### 4. **Review Cart**
- View all items with customizations
- Adjust quantities using +/- buttons
- See real-time price calculation
- Cart includes: Subtotal, Shipping (₹50), Tax (18%)

#### 5. **Checkout**
- Click "Proceed to Checkout"
- Login to place order
- Order is created with unique ID and timestamp
- View in Order History after login

### User Account

#### Login
- Use any email and password combination
- Demo: Use `user@example.com` / `password123`

#### Signup
- Create new account with name, email, password
- Verify password matches
- Redirects to home page after signup

#### Order History
- Available after login
- Shows all orders with dates and status
- Displays order ID and total amount

## 🎨 Customization

### Changing Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #F5AFAF;        /* Main pink */
    --secondary-color: #F9DFDF;      /* Light pink */
    --light-color: #FBEFEF;          /* Lighter pink */
    --bg-color: #FCF8F8;             /* Background */
}
```

### Adding Products
Add to `js/products-data.js`:
```javascript
{
    id: 68,
    name: "New Product",
    category: "Mug",
    price: 299,
    rating: 4.8,
    reviews: 45,
    emoji: "☕",
    description: "Description here"
}
```

### Modifying Prices/Taxes
Edit in `js/app.js` in `updateCartSummary()` and `proceedToCheckout()`:
```javascript
const shipping = subtotal > 0 ? 50 : 0;  // Change shipping price
const tax = subtotal * 0.18;              // Change tax percentage
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full layout)
- **Tablet**: 769px - 1199px (3 columns grid)
- **Mobile**: 480px - 768px (2 columns grid)
- **Small Mobile**: Below 480px (1 column grid)

## 🔄 Local Storage Management

Data automatically saved in browser:
- **karviCart**: Shopping cart items
- **karviWishlist**: Wishlist items
- **karviUser**: Current user session
- **karviOrders**: Order history

To clear data:
```javascript
localStorage.clear(); // In browser console
```

## 🎯 Key Functions in app.js

| Function | Purpose |
|----------|---------|
| `saveCart()` | Save cart to localStorage |
| `toggleWishlist()` | Add/remove from wishlist |
| `openPreviewModal()` | Open product customization |
| `addPreviewToCart()` | Add customized product to cart |
| `displayCart()` | Render cart items |
| `proceedToCheckout()` | Create order from cart |
| `handleLogin()` | Process login form |
| `handleSignup()` | Process signup form |
| `displayOrderHistory()` | Show user orders |
| `filterProductsByCategory()` | Filter by category |
| `searchProducts()` | Search functionality |

## 🔒 Security Notes

⚠️ **This is a demo application. For production:**
- Add backend authentication
- Implement secure password hashing
- Use HTTPS for data transmission
- Add payment gateway integration
- Implement order verification
- Add admin dashboard

## 🐛 Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📊 Performance Features

- Lightweight (no frameworks/dependencies)
- Smooth CSS animations
- Lazy-loaded product images
- Optimized responsive design
- Fast local data access

## 🚀 Future Enhancement Ideas

- [ ] Backend API integration
- [ ] Real payment gateway
- [ ] Product image upload and storage
- [ ] Email notifications
- [ ] Review system with comments
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] Discount codes
- [ ] Bulk order feature
- [ ] Recommendation engine
- [ ] Social media sharing
- [ ] Customer support chat

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify as needed.

## 👨‍💻 Author

Created with ❤️ for gift lovers everywhere.

---

## 📞 Support

For any questions or issues:
1. Check the code comments in HTML/CSS/JS files
2. Review the local storage data in browser DevTools
3. Test in different browsers
4. Check console for any error messages

## 🎉 Enjoy Your Personalized Gift Store!

Start creating beautiful, personalized gifts with **Karvi Gifts** today! 🎁✨
