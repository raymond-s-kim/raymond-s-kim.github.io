---
layout: page
title: projects
permalink: /projects/
description: From mechanisms to learned skills. Each card opens the full project page.
nav: true
nav_order: 3
display_categories: [sandia, georgia tech]
horizontal: false
---

<!-- Cards come from the _projects folder. Card layout: _includes/projects.liquid -->
<div class="projects">
{% for category in page.display_categories %}
  {% assign category_id = category | slugify %}
  <a id="{{ category_id }}" href=".#{{ category_id }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
{% endfor %}
</div>
