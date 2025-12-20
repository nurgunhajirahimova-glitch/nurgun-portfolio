---
layout: default
title: Projects
permalink: /projects/
---

<h2>Projects</h2>
<p>I enjoy building and creating things. Some are large and some small. Project I work on tend to fulfill needs I have or allow me to experiment with new technologies. You can find my projects on this page.</p>

<section class="projects toppadding">
  {% if site.data.projects %}
    <div class="items">
      {% for project in site.data.projects %}
      <div class="project">
        <h4><a href="{{ project.url | default: '#' }}">{{ project.title }}</a></h4>
        <p><strong>Description:</strong> {{ project.description }}</p>
        {% if project.group %}
        <p><strong>Group Number:</strong> {{ project.group }}</p>
        {% endif %}
        <p><a href="{{ project.url | default: '#' }}">Read more</a></p>
      </div>
      {% endfor %}
    </div>
  {% else %}
    <p>No projects available at the moment.</p>
  {% endif %}
</section>
