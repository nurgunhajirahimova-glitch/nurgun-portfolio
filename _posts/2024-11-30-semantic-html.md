---
layout: post
title: "Semantic HTML: Writing Better Markup"
date: 2024-12-05
categories: [HTML, Accessibility]
excerpt: "Learn why semantic HTML matters and how to write meaningful, accessible markup."
---

Semantic HTML is about using the right elements for the right job. It's not just about making your code look good—it's about making the web more accessible and meaningful.

## The Difference

Instead of:
```html
<div class="header">
  <div class="nav">
    <div class="nav-item">Link</div>
  </div>
</div>
```

Write:
```html
<header>
  <nav>
    <a href="#">Link</a>
  </nav>
</header>
```

## Why It Matters

- **Accessibility**: Screen readers and assistive technologies understand semantic elements
- **SEO**: Search engines better understand your content structure
- **Maintainability**: Your code is clearer and easier to understand
- **Standards**: You're building for the web the way it was intended

## Common Semantic Elements

- `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`
- `<h1>` through `<h6>` for proper heading hierarchy
- `<button>` instead of `<div>` for interactive elements
- `<form>`, `<label>`, `<input>` for forms

Writing semantic HTML isn't harder—it's often simpler. And the benefits compound over time as your site grows.
