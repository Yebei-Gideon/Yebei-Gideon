---
title: "Broadcast Hub - Global Live Radios & Podcasts Platform"
description: "A full-stack audio streaming web platform for discovering and listening to live global radio stations and podcast episodes, powered by React and a NestJS backend."
slug: "broadcast-hub"

visibility: published
status: completed
featured: false

category: web-development
type: personal

tags:
  - streaming
  - radio
  - podcasts
  - react
  - nestjs
  - typescript

publishedAt: "2026-06-15"
updatedAt: "2026-12-02"

role: "Full-Stack Developer"
domain: "Media Streaming & Full-Stack Web Applications"

cover:
  src: "/images/projects/broadcast-hub/cover.png"
  alt: "Broadcast Hub live radio and podcast streaming interface"
  caption: "Broadcast Hub streaming interface for live global radio stations and podcasts."

technologies:
  - name: React
    category: frontend
    primary: true
  - name: NestJS
    category: backend
    primary: true
  - name: TypeScript
    category: language
    primary: true

features:
  - title: "Live global radio station streaming"
    description: "Browse and stream live international radio broadcasts directly in the browser."
    status: implemented
    icon: "i-lucide-radio"
  - title: "Podcast discovery & episode playback"
    description: "Search podcast feeds and play episodes through a persistent web audio player."
    status: implemented
    icon: "i-lucide-headphones"
  - title: "NestJS API aggregation layer"
    description: "Backend service aggregating station directories, podcast metadata, and stream endpoints."
    status: implemented
    icon: "i-lucide-server"

outcomes:
  implemented:
    - "Built and deployed the React frontend on Vercel (broadcast-hub.vercel.app) backed by a NestJS API."
  limitations:
    - "Stream availability depends on third-party broadcaster stream URLs."
  lessons:
    - "Decoupling audio player state from route transitions preserves uninterrupted playback while users browse stations and episodes."
  nextSteps:
    - "Add offline episode caching and user-curated station favorites."

links:
  - label: "Live Application"
    url: "https://broadcast-hub.vercel.app/"
    type: live
  - label: "GitHub Repository"
    url: "https://github.com/Yebei-Gideon/global-radios-podcasts-platform"
    type: github

relatedProjects:
  - nodewave-blogs
  - recreation-yard

seo:
  title: "Broadcast Hub - Global Radios & Podcasts Platform | Gideon Yebei"
  description: "Full-stack React and NestJS platform for streaming live global radio stations and podcast episodes."
  keywords:
    - Broadcast Hub
    - NestJS React streaming
    - global radio platform
---

## Project overview

**Broadcast Hub** (`broadcast-hub.vercel.app`) is a full-stack web application built for discovering and streaming live radio stations and podcast episodes from around the world. The system pairs a responsive **React** and **TypeScript** client with a modular **NestJS** backend service to aggregate station metadata and episode feeds.
