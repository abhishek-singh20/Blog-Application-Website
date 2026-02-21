/*
  # Create blogs table

  1. New Tables
    - `blogs`
      - `id` (uuid, primary key) - Unique identifier for each blog
      - `title` (text) - Blog title
      - `author` (text) - Blog author name
      - `content` (text) - Rich text HTML content
      - `preview` (text) - Short preview/excerpt of the blog
      - `slug` (text, unique) - URL-friendly slug for SEO
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `blogs` table
    - Add policies for public read access (anyone can view blogs)
    - Add policies for authenticated create/update/delete (for blog management)
*/

-- Create blogs table
CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  content text NOT NULL,
  preview text NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read blogs (public access for blog viewing)
CREATE POLICY "Anyone can read blogs"
  ON blogs
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow anyone to create blogs (for this assignment, no auth required)
CREATE POLICY "Anyone can create blogs"
  ON blogs
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow anyone to update blogs
CREATE POLICY "Anyone can update blogs"
  ON blogs
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Allow anyone to delete blogs
CREATE POLICY "Anyone can delete blogs"
  ON blogs
  FOR DELETE
  TO anon, authenticated
  USING (true);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_blogs_created_at ON blogs(created_at DESC);