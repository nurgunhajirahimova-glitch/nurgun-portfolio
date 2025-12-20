---
layout: default
title: Projects
permalink: /projects/
---

<h2>Projects</h2>
<p>I enjoy building and creating things. Some are large and some small. Project I work on tend to fulfill needs I have or allow me to experiment with new technologies. You can find my projects on this page.</p>

<section class="projects toppadding">
  {% assign first = site.data.projects | first %}
  <div class="items">
    <div class="project">
      <p><strong>Project Title:</strong> {{ first.title }}</p>
      <p><strong>Description:</strong> {{ first.description }}</p>
      {% if first.group %}
      <p><strong>Group Number:</strong> {{ first.group }}</p>
      {% endif %}
      <p><a href="{{ first.url | default: '#' }}">Read more</a></p>
    </div>
  </div>
</section>
