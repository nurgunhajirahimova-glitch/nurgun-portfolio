source "https://rubygems.org"
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

gem "jekyll", "~> 4.3.0"
gem "minima", "~> 2.5"
gem "csv"
gem "base64"
gem "logger"

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.12"
  gem "jekyll-seo-tag", "~> 2.8"
end

platforms :mingw, :x64_mingw, :mswin do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

## removed wdm to avoid native build errors on Windows without MSYS2
gem "http_parser.rb", "~> 0.6.0", platforms: [:ruby]
