# Personal Portfolio Website

A clean, modern portfolio website built with Jekyll, inspired by the design philosophy of kilianvalkhof.com. The site is typography-focused, fully responsive, and designed for readability and performance.

## Features

- **Jekyll-based** - Static site generation for GitHub Pages compatibility
- **Fully Responsive** - Mobile-first design that works on all devices
- **Clean Design** - Minimalist aesthetic focused on typography and whitespace
- **BEM CSS** - Well-organized, maintainable CSS using BEM methodology
- **Semantic HTML** - Accessible markup following web standards
- **Blog Listing** - Homepage with chronological blog post listing
- **Categories** - Tag your posts and filter by category
- **Fast & Performant** - Lightweight CSS, no JavaScript frameworks

## Project Structure

```
.
├── _includes/          # Reusable HTML components
│   ├── header.html     # Site header and navigation
│   └── footer.html     # Site footer
├── _layouts/           # Page templates
│   ├── default.html    # Base layout
│   └── post.html       # Blog post layout
├── _posts/             # Blog posts (markdown)
├── assets/
│   └── css/
│       └── style.css   # Main stylesheet
├── _config.yml         # Jekyll configuration
├── index.html          # Homepage (blog listing)
├── about.md            # About page
├── projects.md         # Projects page
├── contact.md          # Contact page
└── Gemfile             # Ruby dependencies
```

## Setup Instructions

### Prerequisites

- Ruby 3.0 or higher
- Bundler

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd bonaqua
   ```

2. **Install dependencies:**
   ```bash
   bundle install
   ```

3. **Build and serve locally:**
   ```bash
   bundle exec jekyll serve
   ```

4. **Visit your site:**
   Open `http://localhost:4000` in your browser

## Customization

### Update Site Information

Edit `_config.yml` to update:
- `title` - Your site title
- `description` - Your tagline
- `author` - Your name
- `email` - Your email address
- `url` - Your domain name

### Update Navigation

Edit `_includes/header.html` to modify the main navigation links.

### Update Footer

Edit `_includes/footer.html` to add social links and update the copyright.

### Create Blog Posts

Create new markdown files in the `_posts` directory with the naming convention:
```
YYYY-MM-DD-slug-title.md
```

Example front matter:
```yaml
---
layout: post
title: "Your Post Title"
date: 2024-12-19
categories: [Category1, Category2]
excerpt: "A short summary of your post"
---
```

### Customize Styling

Edit `assets/css/style.css` to customize colors, typography, and spacing. The file is well-organized with:
- Reset and base styles
- Typography rules
- Layout components
- Component-specific styles (BEM)
- Responsive breakpoints

## Design Principles

This site follows the design principles of kilianvalkhof.com:

1. **Whitespace** - Generous padding and margins for breathing room
2. **Typography** - Beautiful, readable typeface at comfortable sizes
3. **Simplicity** - No unnecessary graphics or decorations
4. **Focus** - Content is the star
5. **Responsiveness** - Works seamlessly on all devices
6. **Performance** - Fast loading, minimal dependencies

## Deployment

### GitHub Pages

#### Option 1: Automatic Deployment (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

2. **Configure GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**
   - The site will build automatically on every push

3. **Update `_config.yml` for your repository:**
   - If your repository is named `nurgun-portfolio`, the `baseurl` should be `/nurgun-portfolio`
   - If your repository is `username.github.io`, set `baseurl: ""` (empty)
   - Update the `url` to match your GitHub Pages URL

4. **Your site will be available at:**
   - `https://yourusername.github.io/repository-name/` (for project sites)
   - `https://yourusername.github.io/` (for user/organization sites)

#### Option 2: Manual Deployment

1. Build the site locally:
   ```bash
   bundle exec jekyll build
   ```

2. Push the `_site` folder to the `gh-pages` branch:
   ```bash
   git subtree push --prefix _site origin gh-pages
   ```

#### Important Configuration Notes

- **For project sites** (repository name like `nurgun-portfolio`):
  ```yaml
  url: https://yourusername.github.io
  baseurl: /nurgun-portfolio
  ```

- **For user/organization sites** (repository name like `username.github.io`):
  ```yaml
  url: https://yourusername.github.io
  baseurl: ""
  ```

### Other Hosting

Since this is a static Jekyll site, you can deploy to any static hosting:
- Netlify
- Vercel
- Cloudflare Pages
- Any traditional web host

Build the site with:
```bash
bundle exec jekyll build
```

Deploy the contents of the `_site` directory.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## CSS Architecture

The stylesheet uses BEM (Block Element Modifier) methodology:

- `.site` - Main container
- `.header` - Header block
- `.header__title` - Element
- `.header__nav` - Element
- `.header__nav-link` - Element
- `.post` - Blog post block
- `.post__title` - Element
- `.post__content` - Element

This makes the CSS predictable and easy to maintain.

## Performance

The site is optimized for performance:
- **No JavaScript frameworks** - Pure HTML and CSS
- **Minimal CSS** - Only essential styles
- **No external fonts** - Uses system fonts
- **Optimized images** - PNG/JPG optimized
- **Gzip compression** - Enabled by default

## License

Feel free to use this template for your own portfolio. The design is inspired by kilianvalkhof.com but the implementation is original.

## Questions?

For Jekyll documentation, visit [jekyllrb.com](https://jekyllrb.com)

For CSS or design questions, refer to the inline comments in `assets/css/style.css`
