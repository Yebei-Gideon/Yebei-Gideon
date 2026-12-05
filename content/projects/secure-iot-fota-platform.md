---
title: "Secure IoT Firmware OTA Update Management Platform (v1)"
description: "First-generation centralized platform for managing firmware artifacts, ESP32-S3 device registration, update campaigns, and over-the-air rollout monitoring at fota.nodewave.net."
slug: "secure-iot-fota-platform"

visibility: published
status: completed
featured: false

category: iot
type: academic

tags:
  - firmware
  - over-the-air-updates
  - embedded-systems
  - device-management
  - cybersecurity
  - esp32-s3
  - fota-v1

publishedAt: "2026-10-20"
updatedAt: "2026-12-02"

role: "Software Engineer / Project Developer"
domain: "IoT Infrastructure & Security"

cover:
  src: "/images/projects/secure-iot-fota/cover.png"
  alt: "Secure IoT Firmware OTA Update Management Platform v1 dashboard interface"
  caption: "v1 administrative control plane deployed at fota.nodewave.net for firmware releases and device fleet tracking."

architecture:
  summary: "Separates administrative web operations, backend orchestration, relational persistence, binary artifact storage, and microcontroller OTA clients."
  layers:
    - layer: "Frontend"
      component: "Nuxt 4 Dashboard"
      responsibilities: "Administrative interface for uploading firmware binaries, registering devices, launching campaigns, and inspecting update status logs."
    - layer: "Backend"
      component: "NestJS API"
      responsibilities: "REST endpoints for device authentication, campaign targeting, manifest resolution, and telemetry/progress ingestion."
    - layer: "Database"
      component: "PostgreSQL & Prisma"
      responsibilities: "Relational storage for device identities, firmware metadata, campaign states, and per-device rollout records."
    - layer: "Storage & Auth"
      component: "Supabase"
      responsibilities: "Administrative user authentication and object storage for versioned firmware binary artifacts."
    - layer: "Edge Device"
      component: "ESP32-S3 Client"
      responsibilities: "Polling update manifests over HTTPS, downloading firmware binaries, applying partition updates, and reporting rollout states."

technologies:
  - name: Nuxt 4
    category: frontend
    primary: true
  - name: NestJS
    category: backend
    primary: true
  - name: TypeScript
    category: language
    primary: true
  - name: PostgreSQL
    category: database
    primary: true
  - name: Prisma
    category: database
    primary: false
  - name: Supabase
    category: infrastructure
    primary: false
  - name: ESP32-S3
    category: embedded
    primary: true
  - name: C/C++
    category: embedded
    primary: false
  - name: Bun
    category: tooling
    primary: false

features:
  - title: "Firmware artifact management"
    description: "Upload, version, and catalog compiled microcontroller firmware binaries with release notes and target hardware metadata."
    status: implemented
    icon: "i-lucide-package"
  - title: "Device registration and inventory"
    description: "Register individual ESP32-S3 devices, track reported firmware versions, and inspect connection check-in timestamps."
    status: implemented
    icon: "i-lucide-cpu"
  - title: "Administrative authentication"
    description: "Authenticated dashboard access separating operator actions from device-facing API endpoints."
    status: implemented
    icon: "i-lucide-lock"
  - title: "Update campaign orchestration"
    description: "Create targeted firmware rollout campaigns and expose pending update manifests to eligible devices."
    status: implemented
    icon: "i-lucide-send"
  - title: "Rollout progress & audit reporting"
    description: "Record device download and flash status transitions per campaign for operational visibility."
    status: implemented
    icon: "i-lucide-activity"
  - title: "Cryptographic signature & mTLS verification"
    description: "Deferred from v1 and carried forward as a core architectural requirement in NodeFOTA v2."
    status: planned
    icon: "i-lucide-shield-alert"

challenges:
  - title: "Separating administrative and device authentication boundaries"
    problem: "Operators interacting via browser sessions require different credentials and permissions than unattended microcontrollers polling APIs."
    approach: "Separated operator session authentication (Supabase Auth) from device-scoped API credentials in the NestJS backend."
    tradeOffs: "Token-based device credentials simplified initial provisioning compared to X.509 client certificates, motivating full PKI/mTLS support in v2."
    outcome: "Established distinct route guards and authorization boundaries between dashboard management routes and device check-in routes."
    improvement: "Superseded by per-device asymmetric key provisioning and X.509 certificate support in NodeFOTA v2."
  - title: "Embedded TLS and cryptographic constraints"
    problem: "Resource-constrained microcontrollers impose memory and cipher-suite constraints when validating TLS certificates and binary hashes."
    approach: "Targeted ESP32-S3 hardware with hardware-accelerated cryptographic peripherals and structured manifest metadata checks."
    tradeOffs: "Older targets such as ESP8266 lacked sufficient RAM for modern cipher suites alongside v1 OTA buffers."
    outcome: "Validated end-to-end OTA workflows on ESP32-S3 and surfaced the memory and manifest-signing requirements that shaped NodeFOTA v2."
    improvement: "Addressed in NodeFOTA v2 via SD-staged verification and Ed25519/ECDSA manifest signing."
  - title: "Handling interrupted transfers on unreliable connections"
    problem: "Network drops mid-download can leave devices in ambiguous rollout states if progress transitions are not tracked atomically."
    approach: "Designed explicit state transitions (pending, downloading, applied, failed) reported by the device to the NestJS API."
    tradeOffs: "Requires additional check-in requests per update cycle, slightly increasing device wake time."
    outcome: "Enabled operators to distinguish devices that failed mid-transfer from devices that have not yet polled."
    improvement: "Expanded in NodeFOTA v2 with native esp_https_ota dual-partition health watchdogs and automatic rollback."

outcomes:
  implemented:
    - "Delivered the v1 full-stack Nuxt 4 dashboard and NestJS REST API at fota.nodewave.net and secure-iot-fota-platform-beta.vercel.app."
    - "Validated firmware artifact cataloging, device inventory tracking, and campaign rollout state reporting on ESP32-S3 hardware."
  limitations:
    - "Lacks on-device asymmetric signature verification and mutual TLS (mTLS), which are actively being built into NodeFOTA v2."
    - "Does not support dual-partition post-boot health watchdogs or SD-card staged verification for RAM-constrained boards."
  lessons:
    - "Over-the-air firmware delivery is primarily a state-machine and reliability problem rather than a simple file download."
    - "Validating v1 in the field revealed the exact cryptographic and rollback primitives needed for the v2 architecture."
  nextSteps:
    - "Migrate active fleet workflows and cryptographic signing pipelines to NodeFOTA v2 (nodefota.vercel.app)."

links:
  - label: "NodeFOTA v1 (NodeWave Domain)"
    url: "https://fota.nodewave.net/"
    type: live
  - label: "Beta Deployment"
    url: "https://secure-iot-fota-platform-beta.vercel.app/"
    type: demo
  - label: "GitHub Repository"
    url: "https://github.com/Yebei-Gideon/Secure-IoT-Firmware-Over-The-Air-Platform"
    type: github

relatedProjects:
  - nodefota
  - esp32-s3-device-integration
  - nodewave

seo:
  title: "Secure IoT Firmware OTA Update Management Platform (v1) | Gideon Yebei"
  description: "First-generation IoT firmware OTA management platform built with Nuxt 4, NestJS, PostgreSQL, Supabase, and ESP32-S3."
  keywords:
    - IoT FOTA platform
    - fota.nodewave.net
    - ESP32-S3 OTA updates
    - NestJS firmware management
---

## Project overview

The **Secure IoT Firmware OTA Update Management Platform (v1)** (`fota.nodewave.net` / `secure-iot-fota-platform-beta.vercel.app`) is the initial implementation of my centralized over-the-air firmware management system. Built as a full-stack foundation across Nuxt 4, NestJS, PostgreSQL, Supabase, and ESP32-S3, v1 established the core device registry, firmware release catalog, and campaign status workflows that directly informed the **NodeFOTA v2** upgrade.

## The problem

Updating firmware across deployed microcontrollers manually over serial USB connections does not scale once devices are installed in the field. Naive remote update mechanisms introduce operational and security risks:

- **Lack of fleet visibility:** Without centralized tracking, operators cannot tell which firmware build each device is currently running.
- **Interrupted updates:** Unstable Wi-Fi or cellular connectivity can interrupt binary transfers mid-flight.
- **Authentication boundaries:** Exposing firmware endpoints without separating operator sessions from device credentials creates unauthorized access risks.

## Frontend and backend responsibilities

### Nuxt 4 Administrative Dashboard

The frontend application serves as the operator control plane for uploading compiled binaries, inspecting registered device inventories, configuring update campaigns, and reviewing rollout status transitions.

### NestJS Backend API

The backend orchestrates business rules, validates incoming payloads, enforces route-level authentication, coordinates binary storage references in Supabase, and persists relational state in PostgreSQL through Prisma.
