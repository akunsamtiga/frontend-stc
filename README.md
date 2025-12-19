# Binary Option Trading System - Frontend 🚀

Modern, responsive frontend for the Binary Option Trading System built with React, TypeScript, and Tailwind CSS.

## ✨ Features

### User Features
- 📊 **Dashboard** - Real-time balance, statistics, and performance charts
- 💹 **Trading Interface** - Easy-to-use CALL/PUT trading with live prices
- 📋 **Order Management** - View and track all orders with filters
- 💰 **Balance Management** - Deposit and withdrawal functionality
- 📈 **Statistics** - Win rate, profit/loss tracking, order history

### Admin Features
- 👥 **User Management** - Create and manage users
- 📦 **Asset Management** - Add, edit, and configure trading assets
- ⚙️ **System Configuration** - Configure profit rates and data sources

### Technical Features
- ⚡ **React 18** - Latest React with TypeScript
- 🎨 **Tailwind CSS** - Modern, responsive design
- 🔄 **Real-time Updates** - Auto-refresh prices every 5 seconds
- 📱 **Responsive** - Works on desktop, tablet, and mobile
- 🔒 **Secure** - JWT authentication with role-based access
- 🎯 **Type-safe** - Full TypeScript coverage

## 🚀 Quick Start

### 1. Run Setup Script
```bash
bash setupFE.sh
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Update `.env` if needed (default points to `http://localhost:3000/api/v1`):
```env
VITE_API_URL=http://localhost:3000/api/v1
```

### 4. Start Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:3001`

### 5. Build for Production
```bash
npm run build
npm run preview
```

## 📱 Pages Overview

### Public Pages

#### Login (`/login`)
- User authentication
- Email and password validation
- Redirect to dashboard after login

#### Register (`/register`)
- New user registration
- Password strength validation
- Auto-login after registration

### User Pages (Require Authentication)

#### Dashboard (`/dashboard`)
- Current balance display
- Win/loss statistics
- Balance history chart
- Recent orders
- Quick deposit/withdraw actions

#### Trading (`/trading`)
- Asset selection
- Real-time price display
- CALL/PUT direction selection
- Amount input
- Duration selection (1-60 minutes)
- Profit calculator
- Place order functionality

#### Orders (`/orders`)
- All orders list
- Filter by status (Active, Won, Lost)
- Order details (entry/exit price, profit/loss)
- Real-time status updates

### Admin Pages (Require Admin Role)

#### Admin Panel (`/admin`)
- **Users Tab**
  - View all users
  - Create new users (admin or regular)
  - User roles and status
- **Assets Tab**
  - View all assets
  - Create new assets
  - Configure profit rates
  - Set data sources
  - Delete assets

## 🎨 UI Components

### Common Components
- **Button** - Customizable button with variants
- **Card** - Container component with shadow
- **Input** - Form input with validation
- **Select** - Dropdown select component
- **Modal** - Popup modal dialog
- **Loading** - Loading spinner

### Layout Components
- **Navbar** - Top navigation with user info
- **Layout** - Page layout wrapper

## 🔐 Authentication

The app uses JWT tokens for authentication:

1. User logs in with email/password
2. Backend returns JWT token and user data
3. Token stored in localStorage
4. Token sent with every API request
5. Auto-logout on 401 responses

### Roles
- **User** - Can trade, manage balance, view orders
- **Admin** - User permissions + manage assets and users
- **Super Admin** - Admin permissions + delete assets/users

## 📊 State Management

- **AuthContext** - Global authentication state
- **Local State** - Component-level state with React hooks
- **API Services** - Centralized API calls with axios

## 🌐 API Integration

All API calls are made through service files:

- `authService` - Login, register, logout
- `userService` - Get profile
- `balanceService` - Deposits, withdrawals, history
- `assetsService` - Get assets, prices
- `ordersService` - Create orders, get orders
- `adminService` - Manage users and assets

### API Configuration
Base URL configured in `.env`:
```
VITE_API_URL=http://localhost:3000/api/v1
```

## 🎯 Usage Examples

### Login as User
1. Go to `http://localhost:3001/login`
2. Enter credentials
3. Redirected to dashboard

### Place a Trade
1. Navigate to Trading page
2. Select asset (e.g., IDX STC)
3. Choose CALL or PUT
4. Enter amount
5. Select duration
6. Review potential profit
7. Click "Place Order"

### Manage Balance
1. Go to Dashboard
2. Click "Deposit" or "Withdraw"
3. Enter amount and description
4. Confirm transaction

### Admin: Create Asset
1. Login as admin/super_admin
2. Navigate to Admin page
3. Go to Assets tab
4. Click "Add Asset"
5. Fill in asset details
6. Select data source
7. Click "Create Asset"

## 🔧 Development

### Project Structure
```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── common/
│   │   ├── layout/
│   │   └── trading/
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── auth/
│   │   ├── user/
│   │   └── admin/
│   ├── services/
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── userService.ts
│   │   ├── balanceService.ts
│   │   ├── assetsService.ts
│   │   ├── ordersService.ts
│   │   └── adminService.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── format.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

### Scripts
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Adding New Features

1. **Create Component**
   ```tsx
   // src/components/common/NewComponent.tsx
   export const NewComponent: React.FC = () => {
     return <div>New Component</div>;
   };
   ```

2. **Add Service Method**
   ```tsx
   // src/services/newService.ts
   export const newService = {
     async getData() {
       const response = await api.get('/endpoint');
       return response.data;
     }
   };
   ```

3. **Create Page**
   ```tsx
   // src/pages/NewPage.tsx
   export const NewPage: React.FC = () => {
     return <Layout><div>New Page</div></Layout>;
   };
   ```

4. **Add Route**
   ```tsx
   // src/App.tsx
   <Route path="/new" element={<PrivateRoute><NewPage /></PrivateRoute>} />
   ```

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9',
        600: '#0284c7',
        // ...
      }
    }
  }
}
```

### API Base URL
Edit `.env`:
```
VITE_API_URL=https://your-api-domain.com/api/v1
```

## 📱 Responsive Design

The app is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🐛 Troubleshooting

### API Connection Error
- Check backend is running on `http://localhost:3000`
- Verify `VITE_API_URL` in `.env`
- Check CORS settings in backend

### Login Fails
- Verify credentials
- Check backend logs
- Ensure JWT_SECRET is configured in backend

### Price Not Loading
- Verify asset data source is configured
- Check Firebase Realtime DB connection
- Ensure IDX_STC simulator is running

### Build Errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 🚀 Deployment

### Deploy to Vercel/Netlify
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variable: `VITE_API_URL`
4. Deploy

### Deploy to Custom Server
```bash
npm run build
# Upload dist/ folder to your server
# Configure nginx/apache to serve static files
```

## 📄 License

MIT

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

Version: 3.0.0 | Binary Option Trading System
