---
title: Home
layout: layouts/base.njk
---

# stargirl.moe

## Posts recentes

<ul>
{% for post in collections.posts | reverse %}
  <li><a href="{{ post.url }}">{{ post.data.title }}</a></li>
{% endfor %}
</ul>