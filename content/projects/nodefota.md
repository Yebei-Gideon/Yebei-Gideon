---
title: "NodeFOTA (v2) - Next-Generation Secure IoT FOTA Platform & ESP32 SDK"
description: "Second-generation upgrade of fota.nodewave.net introducing cryptographic manifest signing (ECDSA/Ed25519/RSA), X.509/JWT device identity, staged canary rollouts, and the open-source FOTA-Client-ESP32 C++ SDK with native partition rollback."
slug: "nodefota"

visibility: published
status: in-progress
featured: true
featuredOrder: 1

category: iot
type: professional

tags:
  - nodefota
  - fota-v2
  - firmware
  - over-the-air-updates
  - esp32
  - esp8266
  - cybersecurity
  - pki

publishedAt: "2026-12-02"
updatedAt: "2026-12-02"

role: "Lead Software & Embedded Systems Engineer"
domain: "IoT Infrastructure & Firmware Security"

cover:
  src: "/images/projects/nodefota/cover.png"
  alt: "NodeFOTA v2 platform and ESP32 SDK architecture preview"
  caption: "NodeFOTA v2 upgrade (nodefota.vercel.app) evolving fota.nodewave.net with signed manifests, staged rollouts, and hardware rollback."

architecture:
  summary: "Upgrades the v1 platform with cryptographic manifest signing, multi-strategy campaign orchestration, and the standalone FOTA-Client-ESP32 C++ SDK backed by native esp_https_ota partition rollback."
  layers:
    - layer: "Control Plane (v2)"
      component: "Nuxt 4 & Vue Management Interface"
      responsibilities: "Fleet lifecycle management, cryptographic release signing workflows, staged/canary/scheduled campaign controls, and granular rollout telemetry."
    - layer: "Orchestration API"
      component: "NestJS REST & OpenAPI Service"
      responsibilities: "Per-device JWT and X.509 authentication, signed manifest generation, hardware/version-range targeting, and lifecycle progress ingestion."
    - layer: "Data & Artifact Layer"
      component: "PostgreSQL, Prisma & Object Storage"
      responsibilities: "Stores signed release metadata, SHA-256 digests, rollout cohort assignments, and time-limited signed binary download URLs."
    - layer: "Embedded Client SDK"
      component: "FOTA-Client-ESP32 (C++ / Arduino & PlatformIO)"
      responsibilities: "Polls signed manifests, verifies SHA-256 and ECDSA/Ed25519/RSA signatures (with SD staging on low-RAM targets), flashes via esp_https_ota, and enforces post-boot health watchdogs."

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
  - name: ESP32 / ESP8266
    category: embedded
    primary: true
  - name: C/C++
    category: embedded
    primary: true
  - name: ESP-IDF / PlatformIO
    category: embedded
    primary: false

features:
  - title: "Cryptographically signed firmware manifests"
    description: "Automated SHA-256 digest generation paired with ECDSA, Ed25519, or RSA manifest signing verified on-device before flashing."
    status: implemented
    icon: "i-lucide-shield-check"
  - title: "FOTA-Client-ESP32 C++ SDK (v1.2.0)"
    description: "MIT-licensed Arduino and PlatformIO client library integrating native esp_https_ota, optional SD card staging, and single-call performUpdate() execution."
    status: implemented
    icon: "i-lucide-cpu"
  - title: "Post-boot health watchdog & automatic rollback"
    description: "Boots new images in PENDING_VERIFY state and triggers esp_ota_mark_app_invalid_rollback_and_reboot() if markHealthy() is not confirmed within the timeout window."
    status: implemented
    icon: "i-lucide-rotate-ccw"
  - title: "Staged, canary & scheduled rollout strategies"
    description: "Upgrades v1 campaign targeting with percentage-based gradual rollouts, canary cohorts, maintenance windows, and version-range filters."
    status: partial
    icon: "i-lucide-send"
  - title: "X.509 certificate & mutual TLS device identity"
    description: "Upgrades v1 token-only device auth with X.509 certificate provisioning and per-device asymmetric key rotation."
    status: partial
    icon: "i-lucide-key-round"
  - title: "Filesystem OTA (LittleFS / SPIFFS)"
    description: "Over-the-air updates for embedded filesystem partitions alongside application firmware images."
    status: planned
    icon: "i-lucide-hard-drive"

challenges:
  - title: "Eliminating unsigned firmware flashing from v1"
    problem: "In v1 (fota.nodewave.net), transport security relied on HTTPS without end-to-end asymmetric signature verification of the binary manifest on the microcontroller."
    approach: "Designed detached cryptographic manifest signing (ECDSA/Ed25519/RSA) verified by FOTA-Client-ESP32 prior to committing the OTA partition."
    tradeOffs: "Adds key-management lifecycle complexity on the backend and cryptographic verification overhead on boot."
    outcome: "Implemented manifest digest and signature verification in the v2 pipeline and ESP32 client SDK."
    improvement: "Add hardware secure-element / eFuse key-pinning examples for production boards."
  - title: "Verifying integrity on RAM-constrained boards without PSRAM"
    problem: "Boards without PSRAM (such as ESP32-C2) cannot buffer multi-megabyte firmware binaries in heap memory to verify signatures prior to flash writes."
    approach: "Added SD card temporary staging mode in FOTA-Client-ESP32 using a 4 KB read buffer to verify SHA-256 and signatures before calling esp_ota_begin()."
    tradeOffs: "Requires an external SD card on low-RAM boards, but prevents writing unverified images to SPI flash."
    outcome: "Enabled pre-flash cryptographic verification while minimizing unnecessary SPI flash erase/write cycles."
  - title: "Recovering from runtime boot failures after valid flashes"
    problem: "A cryptographically valid binary can still hang at runtime due to broken network credentials or peripheral initialization faults-a failure mode v1 could not automatically revert."
    approach: "Integrated ESP32 dual-partition rollback with FOTA_HEALTH_TIMEOUT_MS and an explicit markHealthy() application confirmation hook."
    tradeOffs: "Requires dual OTA app partitions in flash layout, halving maximum single-image flash capacity."
    outcome: "Devices automatically roll back to the previous working firmware partition if post-boot health checks fail."

outcomes:
  implemented:
    - "Launched the NodeFOTA v2 preview deployment at nodefota.vercel.app and published FOTA-Client-ESP32 v1.2.0 with 9 Arduino/PlatformIO reference examples."
    - "Implemented SHA-256 + asymmetric manifest verification, staged lifecycle telemetry (DOWNLOADING, VERIFYING, INSTALLING, COMPLETED, FAILED), and dual-partition health rollback."
  limitations:
    - "Active v2 upgrade: automated canary failure-rate circuit breakers, X.509 mTLS rotation, and LittleFS/SPIFFS filesystem OTA are still under active development."
  lessons:
    - "Designing the embedded C++ SDK alongside the cloud control plane ensures protocol states, error codes, and rollback timeouts stay aligned."
  nextSteps:
    - "Complete automated canary rollback thresholds, finalize mTLS certificate rotation, and promote nodefota.vercel.app to replace v1 at fota.nodewave.net."

links:
  - label: "NodeFOTA v2 Preview"
    url: "https://nodefota.vercel.app/"
    type: live
  - label: "NodeFOTA v1 (Legacy)"
    url: "https://fota.nodewave.net/"
    type: demo
  - label: "ESP32 C++ Client SDK"
    url: "https://github.com/NodeWave-EA/FOTA-Client-ESP32"
    type: github
  - label: "Platform Repository"
    url: "https://github.com/Yebei-Gideon/Secure-IoT-Firmware-Over-The-Air-Platform"
    type: github

relatedProjects:
  - secure-iot-fota-platform
  - nodewave
  - esp32-s3-device-integration

seo:
  title: "NodeFOTA (v2) - Secure IoT Firmware OTA Platform & ESP32 SDK | Gideon Yebei"
  description: "Next-generation v2 upgrade of fota.nodewave.net featuring signed firmware manifests, staged canary rollouts, and the FOTA-Client-ESP32 C++ SDK."
  keywords:
    - NodeFOTA
    - nodefota.vercel.app
    - FOTA-Client-ESP32
    - ESP32 OTA rollback
---

## Project overview

**NodeFOTA (v2)** (`nodefota.vercel.app`) is the next-generation upgrade to the v1 Secure IoT Firmware OTA Update Management Platform (`fota.nodewave.net`). Informed by lessons from v1, this iteration re-architects firmware security, rollout orchestration, and embedded client reliability into a cohesive platform paired with the MIT-licensed **FOTA-Client-ESP32** C++ SDK.

## What v2 upgrades over v1 (`fota.nodewave.net`)

- **End-to-End Cryptographic Manifest Verification:** Moves beyond transport-only HTTPS in v1 by signing firmware manifests with ECDSA, Ed25519, or RSA keys and verifying SHA-256 digests on the device before committing flash updates.
- **Native Partition Health Watchdog & Rollback:** Integrates ESP32 `PENDING_VERIFY` boot validation so devices automatically revert to the previous known-good partition if post-boot connectivity or sensor checks fail to call `markHealthy()`.
- **Staged & Canary Rollout Cohorts:** Expands v1 campaign targeting with gradual percentage rollouts, canary cohorts, and scheduled maintenance windows.
- **Dedicated Embedded C++ SDK (`FOTA-Client-ESP32`):** Packages OTA polling, signature checks, SD-card staging for low-RAM boards, and lifecycle progress reporting into a reusable Arduino and PlatformIO library.
