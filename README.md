# Mango Library

## Purpose
A seamless and modern web application designed to digitize the traditional library experience. Users can explore a vast collection of books, filter by categories, and borrow titles digitally. The platform prioritizes security and performance using BetterAuth, Next.js, and MongoDB.

## Live URL
[Mango Library on Vercel](https://your-vercel-deployment-url.vercel.app/)

## Key Features
- **Modern Tech Stack**: Built with Next.js 14/15, utilizing Server and Client Components.
- **Authentication**: Secure email/password and Google social login powered by BetterAuth.
- **Dynamic Catalog**: Real-time filtering and search for books.
- **Private Routes**: Secure book borrowing details and user profile updates.
- **Fully Responsive**: Highly optimized for mobile, tablet, and desktop viewing.
- **Beautiful UI**: Designed with Tailwind CSS, HeroUI (DaisyUI alternative), and Framer Motion for smooth micro-animations.

## NPM Packages Used
- `next` (Framework)
- `react`, `react-dom`
- `better-auth` (Authentication)
- `@better-auth/mongo-adapter`, `mongodb` (Database Adapter)
- `tailwindcss`, `@tailwindcss/postcss` (Styling)
- `@heroui/react` (Component Library)
- `framer-motion` (Micro-animations and Page Transitions)
- `swiper` (Carousels and Sliders)
- `lucide-react` (Icons)
- `react-hot-toast` (Notifications)

## Getting Started

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env` file referencing `.env.example` and fill in your keys (e.g. MongoDB connection string, Google OAuth keys, BetterAuth Secret).
4. Run the development server using `npm run dev`.
5. Open [http://localhost:3000](http://localhost:3000) in your browser.
