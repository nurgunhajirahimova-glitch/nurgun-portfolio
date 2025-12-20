# GitHub Pages Deployment Guide

## Quick Start

1. **Update `_config.yml`:**
   - Set `baseurl` to match your repository name (e.g., `/nurgun-portfolio`)
   - Set `url` to your GitHub Pages URL

2. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

3. **Enable GitHub Pages:**
   - Go to Settings → Pages
   - Select "GitHub Actions" as source
   - Your site will build automatically

## Configuration Examples

### Project Site (repository: `nurgun-portfolio`)
```yaml
url: https://nurgunhajirahimova-glitch.github.io
baseurl: /nurgun-portfolio
```

### User Site (repository: `username.github.io`)
```yaml
url: https://username.github.io
baseurl: ""
```

## Troubleshooting

- **404 errors:** Check that `baseurl` matches your repository name
- **Assets not loading:** Ensure paths use `relative_url` filter
- **Build failures:** Check GitHub Actions logs in the repository

