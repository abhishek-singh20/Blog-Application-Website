# Blog Application - GuruCool Frontend Assignment

A modern, full-featured blog application built with Next.js 13+ (App Router), featuring Server-Side Rendering, rich text editing, and comprehensive blog management capabilities.

## Features

### Core Functionality
- **Blog Listing Page** - Server-side rendered list of all blog posts with pagination-ready design
- **Blog Detail Page** - Individual blog post view with full content and SEO optimization
- **Create Blog** - Rich text editor with support for formatting, images, links, and more
- **Blog Management Dashboard** - Complete CRUD operations for managing all blog posts
- **SEO Optimized** - Dynamic metadata generation for optimal search engine visibility
- **Responsive Design** - Mobile-first approach using TailwindCSS

### Technical Highlights
- Server-Side Rendering (SSR) for blog listing and detail pages
- API Routes for backend operations
- Supabase PostgreSQL database for data persistence
- Rich text editor with extensive formatting options
- Dynamic slug generation for SEO-friendly URLs
- Proper error handling and loading states
- Beautiful, professional UI with smooth transitions

## Tech Stack

- **Framework**: Next.js 13+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: Supabase (PostgreSQL)
- **Rich Text Editor**: React Quill
- **Icons**: Lucide React
- **Deployment Ready**: Vercel, Netlify, or any Node.js hosting

## Project Structure

```
├── app/
│   ├── api/
│   │   └── blogs/           # API routes for CRUD operations
│   ├── blog/
│   │   └── [slug]/          # Dynamic blog detail pages (SSR)
│   ├── create/              # Blog creation page
│   ├── dashboard/           # Blog management dashboard
│   │   └── edit/[id]/       # Edit blog page
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Home page - Blog listing (SSR)
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── RichTextEditor.tsx   # Custom rich text editor component
├── lib/
│   ├── supabase.ts          # Supabase client configuration
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
```

## Database Schema

### Blogs Table
- `id` (UUID) - Primary key
- `title` (TEXT) - Blog title
- `author` (TEXT) - Author name
- `content` (TEXT) - Rich HTML content
- `preview` (TEXT) - Short excerpt (auto-generated)
- `slug` (TEXT) - SEO-friendly URL slug (unique)
- `created_at` (TIMESTAMP) - Creation date
- `updated_at` (TIMESTAMP) - Last update date

## Key Features Implementation

### 1. Server-Side Rendering
- Blog listing page fetches data server-side with `revalidate = 0` for fresh content
- Blog detail pages use dynamic routes with SSR
- Proper error handling with custom 404 pages

### 2. Rich Text Editor
- Bold, italic, underline, strike-through
- Headings (H1, H2, H3)
- Ordered and unordered lists
- Text colors and backgrounds
- Text alignment
- Links and images
- Clean formatting tools

### 3. Blog Management Dashboard
- View all blogs in a structured table
- Edit any blog post
- Delete blogs with confirmation
- Real-time updates after operations
- Responsive design for all screen sizes

### 4. SEO Implementation
- Dynamic metadata generation for each blog post
- OpenGraph tags for social media sharing
- Twitter Card support
- Structured data with author and dates
- SEO-friendly slugs
- Proper HTML semantics

### 5. User Experience
- Loading states with spinners
- Error messages with clear feedback
- Confirmation dialogs for destructive actions
- Smooth transitions and hover effects
- Mobile-responsive navigation
- Accessible design with proper ARIA labels

## API Endpoints

### GET /api/blogs
Fetch all blogs (sorted by creation date, descending)

### POST /api/blogs
Create a new blog post
```json
{
  "title": "Blog Title",
  "author": "Author Name",
  "content": "<p>Rich HTML content</p>",
  "preview": "Short excerpt...",
  "slug": "blog-title"
}
```

### GET /api/blogs/[id]
Fetch a single blog by ID

### PUT /api/blogs/[id]
Update an existing blog post

### DELETE /api/blogs/[id]
Delete a blog post

### GET /api/blogs/slug/[slug]
Fetch a blog by its slug (used for detail pages)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account (database is pre-configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## Usage Guide

### Creating a Blog Post
1. Click "Create Blog" button from home page or dashboard
2. Fill in the title and author name
3. Use the rich text editor to write your content
4. Format your text using the toolbar options
5. Click "Publish Blog" to save

### Editing a Blog Post
1. Go to the Dashboard
2. Click the edit icon next to any blog
3. Make your changes
4. Click "Update Blog" to save

### Deleting a Blog Post
1. Go to the Dashboard
2. Click the delete icon next to any blog
3. Confirm the deletion

## Design Decisions

### Why These Technologies?
- **Next.js App Router**: Latest Next.js features with improved performance
- **Supabase**: Reliable PostgreSQL database with excellent developer experience
- **React Quill**: Mature, feature-rich text editor with extensive customization
- **TailwindCSS**: Rapid UI development with consistent design system

### SEO Strategy
- Server-side rendering for content that search engines can index
- Dynamic metadata generation for each page
- Semantic HTML structure
- Fast page loads with optimized builds
- OpenGraph and Twitter Card support for social sharing

### Performance Optimizations
- Dynamic imports for the rich text editor (reduces initial bundle)
- Efficient database queries with proper indexing
- Image optimization ready (Next.js Image component compatible)
- CSS purging with TailwindCSS in production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project was created for the GuruCool Frontend Assignment.

## Assignment Completion Checklist

✅ Next.js App Router implementation
✅ Server-Side Rendering for listing and detail pages
✅ TailwindCSS styling throughout
✅ API Route Handlers for backend operations
✅ Supabase database integration (instead of in-memory storage)
✅ Rich text editor with all required formatting options
✅ Blog listing page with SSR (disabled caching)
✅ Blog detail page with dynamic routing
✅ Create blog page with form and editor
✅ Blog management dashboard
✅ Edit functionality
✅ Delete functionality
✅ SEO implementation with proper metadata
✅ Responsive design
✅ Clean, professional UI
✅ Proper error handling
✅ Working buttons and interactions
✅ Code readability and structure
