---
layout: default
title: Categories
---

<div class="container">
    <h1>Categories</h1>
    
    <p>
        Browse articles by topic. Each category contains related posts exploring specific areas of web development and design.
    </p>
    
    <div class="categories-grid">
        {% capture site_categories %}{% for category in site.categories %}{{ category | first }}{% unless forloop.last %},{% endunless %}{% endfor %}{% endcapture %}
        {% assign categories = site_categories | split:',' | sort %}
        
        {% for category in categories %}
            <div class="category-card">
                <h3 class="category-card__title">
                    <a href="#{{ category | slugify }}" class="category-card__link">
                        {{ category }}
                    </a>
                </h3>
                <p class="category-card__count">
                    {% assign count = site.categories[category] | size %}
                    {{ count }} article{% if count != 1 %}s{% endif %}
                </p>
            </div>
        {% endfor %}
    </div>
    
    <hr>
    
    {% for category in categories %}
        <section id="{{ category | slugify }}" class="category-section">
            <h2 class="category-section__title">{{ category }}</h2>
            
            <ul class="posts-list">
                {% for post in site.categories[category] %}
                    <li class="posts-list__item">
                        <article class="post-item">
                            <h3 class="post-item__title">
                                <a href="{{ post.url | relative_url }}" class="post-item__title-link">
                                    {{ post.title }}
                                </a>
                            </h3>
                            
                            <div class="post-item__meta">
                                <time class="post-item__date" datetime="{{ post.date | date_to_xmlschema }}">
                                    {{ post.date | date: "%B %d, %Y" }}
                                </time>
                            </div>
                            
                            {% if post.excerpt %}
                                <p class="post-item__excerpt">
                                    {{ post.excerpt | strip_html }}
                                </p>
                            {% endif %}
                        </article>
                    </li>
                {% endfor %}
            </ul>
        </section>
    {% endfor %}
</div>

<style>
    .categories-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
        margin: 2rem 0;
    }
    
    .category-card {
        padding: 1.5rem;
        border: 1px solid #e5e5e5;
        border-radius: 6px;
        transition: box-shadow 0.2s ease;
    }
    
    .category-card:hover {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }
    
    .category-card__title {
        margin: 0 0 0.5rem 0;
        font-size: 1.1rem;
    }
    
    .category-card__link {
        color: #2c2c2c;
    }
    
    .category-card__link:hover {
        color: #0969da;
    }
    
    .category-card__count {
        margin: 0;
        font-size: 0.85rem;
        color: #999;
    }
    
    .category-section {
        margin: 3rem 0;
    }
    
    .category-section__title {
        margin-top: 0;
        padding-bottom: 1rem;
        border-bottom: 2px solid #0969da;
    }
</style>
