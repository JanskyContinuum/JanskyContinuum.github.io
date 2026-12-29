---
layout: default
title: Projekty
---

# My Projects

Below you'll find a selection of my engineering projects, including both personal work and collaborative efforts. They also happen to be the ones I'm not too embarrassed to put on the internet. Any resemblance to planned career development is almost certainly intentional.

<ul>
  {% for project in site.projects %}
    <li>
      <strong><a href="{{ project.url }}">{{ project.title }}</a></strong>
      {% if project.thumbnail and project.description %}
        <div class="project-summary">
          <a href="{{ project.url }}" aria-label="{{ project.title | escape }}">
            <img src="{{ project.thumbnail | relative_url }}" alt="" width="128" height="96">
          </a>
          <span>{{ project.description | escape }}</span>
        </div>
      {% endif %}
    </li>
  {% endfor %}
</ul>
