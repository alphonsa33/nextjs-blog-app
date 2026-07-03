# 🚀 Oronium Blog — Next.js Blog Application

A full-fledged blog application built with **Next.js**, showcasing Server-Side 
Rendering (SSR), dynamic routing, and a clean, responsive UI built with Tailwind CSS.

🔗 **Live Demo:** [Add your Vercel link here]

## ✨ Features

- **Server-Side Rendering (SSR)** — Blog posts are rendered on the server for fast 
  initial loads and better SEO
- **Dynamic Routing** — Each blog post has its own dynamically generated page 
  (`/posts/[id]`)
- **Search Functionality** — Real-time search bar to filter blog posts by title
- **Responsive Design** — Clean, accessible UI built with Tailwind CSS, optimized 
  for mobile and desktop
- **SEO Optimized** — Metadata generated dynamically per post using Next.js 
  `generateMetadata`

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Data Fetching:** JSONPlaceholder API (mock blog data)
- **Language:** TypeScript

## 📁 Project Structure
next-blog-app/
├── app/                  # App Router pages & layouts
├── components/           # Reusable UI components
│   ├── Navbar.tsx
│   ├── BlogCard.tsx
│   ├── PostList.tsx
│   └── SearchBar.tsx
└── public/               # Static assets
## 🚦 Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/alphonsa33/nextjs-blog-app.git
cd nextjs-blog-app
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.


## 📝 Notes

Built as part of the Oronium **Next.js Blog App Development** project task, 
demonstrating SSR, modern React features, and pixel-perfect UI implementation.
