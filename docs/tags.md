---
layout: page
title: tags
permalink: /tags/
---

{% for tag in site.tags %}
  <a href="#{{ tag[0] | slugify }}" style="font-size: {{ tag | last | size | times: 40 | plus: 60 }}%">{{ tag[0] | escape }}</a>
{% endfor %}

<br/>

---

{% for tag in site.tags %}
  <h3 style="font-size: {{ tag | last | size | times: 15 | plus: 80 }}%" id="{{ tag[0] | slugify }}">{{ tag[0] | escape }} ({{ tag[1] | size }} posts)</h3>
  <ul>
    {% for post in tag[1] %}
      <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></li>
    {% endfor %}
  </ul>
{% endfor %}

---
