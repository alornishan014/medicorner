# 🏥 Medi Care - Medical Blog Platform

A comprehensive medical blog platform featuring disease treatments, health tips, and expert medical advice. Built with modern web technologies to provide reliable medical information to the community.

## 🌟 Features

### 👥 User Features
- **📖 Read Medical Articles** - Browse comprehensive medical content written by qualified professionals
- **🔍 Smart Search** - Find specific medical topics with intelligent search suggestions
- **💬 Interactive Comments** - Engage with content through comments and discussions
- **❤️ Like Posts** - Show appreciation for helpful medical content
- **📊 Real-time Analytics** - View counts, likes, and engagement metrics
- **📱 Responsive Design** - Optimized for all devices with mobile-first approach

### 🛡️ Admin Features
- **🔐 Secure Admin Login** - Password-protected admin panel (Password: Ra095213@#)
- **✍️ Content Management** - Create, edit, and delete medical blog posts
- **📈 Analytics Dashboard** - Monitor visitor statistics, post performance, and search trends
- **🏷️ Category Management** - Organize content by medical specialties
- **👨‍⚕️ Doctor Profiles** - Attribute content to qualified medical professionals

### 🎨 Design & UX
- **🌙 Dark/Light Mode** - Toggle between themes for comfortable reading
- **🌍 Multi-language Support** - English and Bangla language options
- **📱 Mobile-First Design** - Perfect alignment and functionality on mobile devices
- **🎯 Modern UI** - Built with shadcn/ui components for a professional look

## 🏗️ Technology Stack

### Core Framework
- **⚡ Next.js 15** - React framework with App Router
- **📘 TypeScript 5** - Type-safe development
- **🎨 Tailwind CSS 4** - Modern utility-first CSS framework

### UI Components
- **🧩 shadcn/ui** - High-quality, accessible components
- **🎯 Lucide React** - Beautiful icon library
- **🌈 Responsive Design** - Mobile-first design principles

### Database & Backend
- **🗄️ Prisma ORM** - Type-safe database operations
- **🔐 bcryptjs** - Secure password hashing
- **📊 SQLite** - Lightweight database solution

### Authentication & Security
- **🔒 HTTP-Only Cookies** - Secure session management
- **🛡️ CSRF Protection** - Cross-site request forgery prevention
- **🚫 Rate Limiting** - Protection against brute force attacks

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up database
npm run db:push

# Initialize admin user
npx tsx init-admin.ts

# Seed sample data (optional)
npx tsx seed-database.ts

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔑 Admin Access

- **URL**: `/admin/login`
- **Password**: `Ra095213@#`
- **Features**: Create posts, manage content, view analytics

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard and login
│   ├── posts/             # Post listings and detail pages
│   ├── contact/           # Contact page with Telegram link
│   └── api/               # API routes
├── components/            # Reusable React components
│   ├── layout/           # Header, Footer components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility functions and database
└── hooks/                # Custom React hooks
```

## 🏥 Medical Categories

The platform covers various medical specialties:

- **🩺 General Health** - General wellness and preventive care
- **❤️ Cardiology** - Heart and cardiovascular health
- **🧠 Neurology** - Brain and nervous system disorders
- **👶 Pediatrics** - Child health and development
- **👨 Men's Health** - Male-specific health issues
- **👩 Women's Health** - Female-specific health issues
- **🧠 Mental Health** - Psychological well-being
- **🥗 Nutrition** - Diet and nutritional advice

## 🔧 Configuration

### Database Setup
1. Ensure `DATABASE_URL` is configured in `.env`
2. Run `npm run db:push` to create tables
3. Run `npx tsx init-admin.ts` to create admin user

### Environment Variables
```env
DATABASE_URL="file:./dev.db"
NODE_ENV="development"
```

## 📊 Analytics Features

The admin dashboard provides comprehensive analytics:

- **📈 Visitor Statistics** - Daily, weekly, monthly visitor counts
- **📝 Post Performance** - Views, likes, comments per post
- **🔍 Search Trends** - Most searched medical topics
- **📂 Category Analytics** - Performance by medical category
- **📅 Daily Breakdown** - Day-by-day engagement metrics

## 🌍 Contact Information

- **📍 Location**: Kolkata, West Bengal, India
- **💬 Telegram**: [@drmaksudaruhi](https://t.me/drmaksudaruhi)
- **📧 Contact**: Through Telegram for fastest response

## 🔒 Security Features

- **🛡️ Secure Authentication** - Password-based admin login with hashing
- **🍪 HTTP-Only Cookies** - Secure session management
- **🚫 Input Validation** - Protection against XSS and injection attacks
- **📊 Analytics Tracking** - Visitor monitoring without compromising privacy

## 📱 Mobile Optimization

The application is fully optimized for mobile devices:

- **📱 Responsive Layout** - Adapts to all screen sizes
- **🎯 Touch-Friendly** - Optimized touch targets (44px minimum)
- **🌐 Middle Alignment** - Content centered on mobile views
- **⚡ Fast Loading** - Optimized for mobile performance

## 🌐 Multi-language Support

The platform supports multiple languages:

- **🇺🇸 English** - Default language
- **🇧🇩 Bangla** - Regional language support
- **🔄 Easy Switching** - Toggle between languages instantly

## 📝 Content Guidelines

All medical content follows these principles:

- **✅ Professional Authorship** - Written by qualified medical professionals
- **🔬 Evidence-Based** - Based on current medical research
- **📚 Educational Purpose** - For informational purposes only
- **⚠️ Medical Disclaimer** - Always consult healthcare providers

## 🚀 Deployment

The application is ready for production deployment:

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📄 License

This project is for educational and demonstration purposes. Medical content should not be used as a substitute for professional medical advice.

## 🤝 Contributing

Contributions are welcome! Please ensure:

- Medical content is accurate and evidence-based
- Code follows TypeScript best practices
- UI/UX maintains accessibility standards
- All content includes appropriate disclaimers

---

Built with ❤️ for better health information access. Providing reliable medical content to the community.
