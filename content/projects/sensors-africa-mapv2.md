---
title: "sensors.AFRICA Air Quality Sensor Map (Map v2)"
description: "Interactive continental data visualization platform built with Vue to display real-time air quality sensor measurements deployed across African cities."
slug: "sensors-africa-mapv2"

visibility: published
status: completed
featured: false

category: iot
type: open-source

tags:
  - sensors-africa
  - air-quality
  - environmental-iot
  - data-visualization
  - vue
  - open-source

publishedAt: "2025-09-25"
updatedAt: "2026-12-02"

role: "Frontend & IoT Visualization Developer"
domain: "Environmental IoT & Civic Data Visualization"

cover:
  src: "/images/projects/sensors-africa-mapv2/cover.png"
  alt: "sensors.AFRICA Map v2 interactive air quality sensor map"
  caption: "Continental air quality monitoring map visualizing deployed environmental sensor nodes."

technologies:
  - name: Vue
    category: frontend
    primary: true
  - name: JavaScript / TypeScript
    category: language
    primary: true
  - name: Environmental Sensor APIs
    category: backend
    primary: false

features:
  - title: "Continental sensor node map"
    description: "Geospatial visualization displaying active air quality monitoring stations deployed across Africa."
    status: implemented
    icon: "i-lucide-map-pin"
  - title: "Environmental telemetry inspection"
    description: "Interactive station selection surfacing localized air quality sensor readings for public access."
    status: implemented
    icon: "i-lucide-wind"

outcomes:
  implemented:
    - "Built and deployed the Vue-based sensors.AFRICA Map v2 web application on Vercel and GitHub."
  limitations:
    - "Data freshness depends on upstream field sensor connectivity and public telemetry API availability."
  lessons:
    - "Geospatial clustering and lightweight map rendering keep environmental dashboards responsive on mobile connections."
  nextSteps:
    - "Integrate historical trend overlays alongside live node status indicators."

links:
  - label: "Live Map"
    url: "https://sensors-africa-mapv2.vercel.app/"
    type: live
  - label: "GitHub Repository"
    url: "https://github.com/NodeWave-EA/sensors.AFRICA.Mapv2"
    type: github

relatedProjects:
  - sensors-africa-esp32-ui
  - nodewave

seo:
  title: "sensors.AFRICA Map v2 - Air Quality Visualization | Gideon Yebei"
  description: "Vue-based geospatial air quality dashboard visualizing environmental sensor deployments across Africa."
  keywords:
    - sensors.AFRICA
    - air quality map
    - Vue IoT dashboard
---

## Project overview

**sensors.AFRICA Map v2** (`sensors-africa-mapv2.vercel.app`) is an open-source Vue visualization interface designed to make air quality telemetry from distributed environmental sensors accessible across African cities.

## Engineering focus

- **Geospatial Sensor Discovery:** Maps active sensor deployments geographically so researchers, journalists, and citizens can inspect localized particulate and environmental readings.
- **Open Civic Telemetry:** Pairs open hardware sensor networks with a clean, browser-based interface requiring zero specialized client software.
