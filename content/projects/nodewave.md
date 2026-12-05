---
title: "NodeWave - End-to-End IoT Solutions for African Enterprises"
description: "A Nairobi-based IoT engineering organization designing and deploying embedded firmware, sensor networks, edge computing, secure connectivity, and cloud telemetry dashboards."
slug: "nodewave"

visibility: published
status: in-progress
featured: true
featuredOrder: 2

category: iot
type: professional

tags:
  - iot
  - edge-computing
  - telemetry
  - embedded-firmware
  - industrial-automation
  - agritech
  - smart-cities

publishedAt: "2026-12-02"
updatedAt: "2026-12-02"

role: "Founder / Principal Systems & Full-Stack Engineer"
domain: "Enterprise IoT & Connected Infrastructure"
location: "Nairobi, Kenya"

cover:
  src: "/images/projects/nodewave/cover.png"
  alt: "NodeWave end-to-end IoT solutions platform"
  caption: "NodeWave EA web platform and IoT systems architecture."

architecture:
  summary: "Bridges edge microcontroller firmware and industrial field protocols (MQTT, CoAP, LoRaWAN, 4G/CAT-M) with low-latency cloud ingestion, time-series persistence, and operational dashboards."
  layers:
    - layer: "Hardware & Edge Firmware"
      component: "ESP32, Raspberry Pi & MicroPython / C++"
      responsibilities: "Sensor integration, MCU firmware development, edge preprocessing, and OTA fleet client integration."
    - layer: "Connectivity Layer"
      component: "MQTT, CoAP, LoRaWAN & 4G / CAT-M"
      responsibilities: "Resilient telemetry transport and device-to-cloud messaging across constrained network environments."
    - layer: "Cloud & Data Infrastructure"
      component: "AWS IoT, Docker, PostgreSQL & InfluxDB"
      responsibilities: "Device provisioning, time-series metric ingestion, APIs, and enterprise system integrations."
    - layer: "Visualization & Web"
      component: "Nuxt, Vue, TypeScript & Grafana"
      responsibilities: "Public web presence (nodewave.net), technical engineering blogs, operational dashboards, and field alerting."

technologies:
  - name: Nuxt
    category: frontend
    primary: true
  - name: Vue
    category: frontend
    primary: true
  - name: TypeScript
    category: language
    primary: true
  - name: Tailwind CSS
    category: frontend
    primary: false
  - name: MQTT / CoAP / LoRaWAN
    category: embedded
    primary: true
  - name: PostgreSQL & InfluxDB
    category: database
    primary: false
  - name: Docker & AWS IoT
    category: infrastructure
    primary: false

features:
  - title: "End-to-end IoT systems architecture"
    description: "Public platform and technical architecture spanning sensor networks, edge firmware, secure connectivity, and cloud dashboards."
    status: implemented
    icon: "i-lucide-network"
  - title: "OTA fleet management ecosystem (NodeFOTA)"
    description: "Dedicated firmware lifecycle management platform and open-source ESP32 C++ client SDK."
    status: implemented
    icon: "i-lucide-refresh-cw"
  - title: "Engineering blogs & developer documentation"
    description: "Dedicated technical publication (nodewaveblog.vercel.app) covering ESP-IDF, PlatformIO, DevOps, and systems workflows."
    status: implemented
    icon: "i-lucide-book-open"
  - title: "Real-time operational telemetry dashboards"
    description: "Interactive asset monitoring, field alerts, and visual analytics prototypes for industrial, agritech, and smart city deployments."
    status: partial
    icon: "i-lucide-activity"

outcomes:
  implemented:
    - "Launched nodewave.net, the NodeWave-EA GitHub organization, NodeFOTA, and the NodeWave technical blogs."
    - "Published open-source repositories covering ESP32 OTA clients, dashboard demos, and environmental sensor maps."
  limitations:
    - "Enterprise client deployments and custom hardware integrations are tailored per engagement rather than off-the-shelf multi-tenant SaaS."
  lessons:
    - "Bridging hardware, firmware, and cloud software under a unified architecture eliminates integration friction between field devices and web dashboards."
  nextSteps:
    - "Expand reusable LoRaWAN and 4G/CAT-M gateway templates for agritech and industrial monitoring."

links:
  - label: "NodeWave Website"
    url: "https://nodewave.net/"
    type: live
  - label: "NodeWave Engineering Blog"
    url: "https://nodewaveblog.vercel.app/"
    type: article
  - label: "NodeWave EA GitHub"
    url: "https://github.com/nodewave-ea"
    type: github

relatedProjects:
  - secure-iot-fota-platform
  - nodewave-blogs
  - sensors-africa-mapv2

seo:
  title: "NodeWave - End-to-End IoT Solutions for African Enterprises | Gideon Yebei"
  description: "NodeWave EA designs and deploys embedded firmware, sensor networks, edge computing, and cloud dashboards in Nairobi, Kenya."
  keywords:
    - NodeWave EA
    - IoT Kenya
    - embedded firmware
    - edge computing
---

## Project overview

Based in Nairobi, Kenya, **NodeWave EA** designs and deploys end-to-end IoT systems-connecting embedded firmware, sensor networks, and edge computing with low-latency cloud telemetry and dashboards. The initiative serves use cases across **industrial automation**, **agritech and smart farming**, and **smart city infrastructure**.

## Core engineering pillars

- **Hardware & Firmware Development:** Prototyping, sensor integration, and MCU firmware development across ESP32, MicroPython, and Raspberry Pi.
- **Resilient Connectivity:** Field communications leveraging MQTT, CoAP, LoRaWAN, and 4G / CAT-M cellular links.
- **IoT Dashboards & Fleet Management:** Real-time operational monitoring backed by InfluxDB, PostgreSQL, Grafana, and the NodeFOTA over-the-air update system.
