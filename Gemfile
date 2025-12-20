source "https://rubygems.org"
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

group :jekyll_plugins do
  gem "github-pages", "~> 231"
  gem "jekyll-feed", "~> 0.12"
  gem "jekyll-seo-tag", "~> 2.8"
end
gem "minima", "~> 2.5"
gem "csv"  # Required for Jekyll on Ruby 3.4+

# Local development gems (not needed on GitHub Pages)
if ENV['JEKYLL_ENV'] != 'production'
  gem "webrick", "~> 1.7"
end

# Windows-specific gems (only for local development)
platforms :windows do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
  if ENV['JEKYLL_ENV'] != 'production'
    gem "wdm", ">= 0.1.0"
  end
end

gem "http_parser.rb", "~> 0.6.0", platforms: [:ruby]
