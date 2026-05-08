---
layout: page
title: Research
permalink: /projects/
description: 研究内容
nav: true
nav_order: 3
display_categories: [Research, Others]
horizontal: false
---

Since my undergraduate years, I have consistently focused my research on silicon photonics—the field of integrated optics using silicon.
My work specifically centers on the "design of optical devices, circuits, and systems" and the "seamless integration of photonics and electronics." 
Through the creation of innovative light-based devices, circuits, and systems, I am dedicated to making a meaningful contribution to society.

学部生時代から現在まで一貫して、シリコンを用いた集積光学であるシリコンフォトニクスの分野の研究を行っています。
その中でも特に「光デバイス・光回路・光システムの設計」と「光と電気のシームレスな融合」に焦点を当てた研究を行っています。
光を用いた革新的なデバイス・回路・システムの創出を通じて、社会に貢献することを目指しています。

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
