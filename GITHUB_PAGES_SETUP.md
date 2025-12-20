# GitHub Pages Setup Checklist

## Before Pushing to GitHub

- [x] ✅ `.gitignore` file created (excludes `_site/`, build artifacts)
- [x] ✅ `_config.yml` configured with correct `baseurl` and `url`
- [x] ✅ `Gemfile` optimized for GitHub Pages
- [x] ✅ GitHub Actions workflow created (`.github/workflows/jekyll.yml`)
- [x] ✅ Site builds successfully locally

## Step-by-Step Deployment

### 1. Initialize Git Repository (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

### 2. Create GitHub Repository
- Go to GitHub and create a new repository
- Name it (e.g., `nurgun-portfolio` or `username.github.io`)

### 3. Update `_config.yml`
**For project site** (repository: `nurgun-portfolio`):
```yaml
url: https://nurgunhajirahimova-glitch.github.io
baseurl: /nurgun-portfolio
```

**For user site** (repository: `username.github.io`):
```yaml
url: https://username.github.io
baseurl: ""
```

### 4. Push to GitHub
```bash
git remote add origin https://github.com/yourusername/your-repo-name.git
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. Save the settings

### 6. Verify Deployment
- GitHub Actions will build your site automatically
- Check the **Actions** tab to see build status
- Your site will be available at:
  - Project site: `https://username.github.io/repository-name/`
  - User site: `https://username.github.io/`

## Troubleshooting

### Build Fails
- Check GitHub Actions logs
- Ensure `Gemfile` includes all required gems
- Verify `_config.yml` syntax is correct

### 404 Errors
- Verify `baseurl` matches your repository name
- Check that paths use `relative_url` filter in templates

### Assets Not Loading
- Ensure asset paths start with `/` or use `relative_url`
- Check that files are in `assets/` directory

### Site Not Updating
- GitHub Pages can take a few minutes to update
- Clear browser cache
- Check Actions tab for latest build

## Local Development

For local development, you can temporarily change `_config.yml`:
```yaml
url: http://localhost:4000
baseurl: ""
```

Then run:
```bash
bundle exec jekyll serve
```

## Need Help?

- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- Check the `DEPLOYMENT.md` file for more details

