# 📱 Phone Accessories Shop - Sales Management System

A beautiful, modern POS (Point of Sale) system for phone accessories shops. Built with React and fully functional with local data storage.

## Features

✅ **Point of Sale (POS)** - Complete transaction system with cart management  
✅ **Barcode Scanning** - Quick product lookup via barcode  
✅ **Receipt Printing & Download** - Professional receipts  
✅ **Inventory Management** - Real-time stock tracking  
✅ **Customer Management** - Customer profiles and purchase history  
✅ **Staff Management** - Multiple user roles (Admin, Manager, Cashier)  
✅ **Sales Analytics** - View sales history and trends  
✅ **Data Persistence** - All data saved locally in browser  
✅ **Mobile Responsive** - Works on desktop and mobile devices  

## Login Credentials

- **Admin**: username: `admin` | password: `admin`
- **Cashier**: username: `john` | password: `1234`

## How to Deploy to Vercel (FREE)

### Step 1: Create a GitHub Account
1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Fill in your details and confirm your email

### Step 2: Create a GitHub Repository
1. After signing in, click the **+** icon (top right) → "New repository"
2. Name it: `phone-accessories-shop`
3. Leave it **Public**
4. Click "Create repository"

### Step 3: Upload Your Code to GitHub
1. You'll see instructions on the page. Follow the section "or push an existing repository"
2. Open your terminal/command prompt
3. Navigate to your project folder:
   ```bash
   cd /path/to/phone-accessories-shop
   ```
4. Run these commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/phone-accessories-shop.git
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your GitHub username)

### Step 4: Deploy on Vercel (The Easy Part!)
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign up" → Choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "New Project"
5. Select your `phone-accessories-shop` repository
6. Vercel will auto-detect it's a React app
7. Click "Deploy"
8. **Wait 1-2 minutes** ✨ and your app will be LIVE!

You'll get a URL like: `https://phone-accessories-shop.vercel.app`

## Local Development

Want to run it on your computer first?

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Your app opens at http://localhost:3000
```

## How to Update Your App

Once deployed on Vercel, every time you:
1. Make changes to your code
2. Push to GitHub (`git push`)
3. Vercel **automatically redeploys** your app ✨

No need to do anything else!

## Troubleshooting

**"Module not found" error?**
- Make sure all files are in the correct folders
- Run `npm install` again

**GitHub push not working?**
- Make sure you're in the right directory
- Check your GitHub username is correct

**Vercel not detecting the project?**
- Make sure `package.json` is in the root folder
- Refresh the Vercel page

## Next Steps

To add a database (so data syncs across devices):
- Upgrade to **Firebase** or **Supabase** (both have free tiers)
- This keeps data in the cloud instead of just locally

## Support

Questions? The code is ready to deploy as-is. Just follow the steps above!

---

**Your app is now live! 🚀**

Visit your deployed URL and start using it!
