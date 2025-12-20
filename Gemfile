source "https://rubygems.org"
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

group :jekyll_plugins do
  gem "github-pages", "~> 231"
  gem "jekyll-feed", "~> 0.12"
  gem "jekyll-seo-tag", "~> 2.8"
end
gem "minima", "~> 2.5"
gem "csv"
gem "base64"
gem "logger"



platforms :mingw, :x64_mingw, :mswin do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

## removed wdm to avoid native build errors on Windows without MSYS2
gem "http_parser.rb", "~> 0.6.0", platforms: [:ruby]
