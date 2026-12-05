---
title: "FOTA-Client-ESP32 - C++ OTA Client Library for ESP32"
description: "C++ Arduino and PlatformIO library connecting ESP32, ESP32-S2, and ESP32-S3 devices to the NodeWave FOTA platform to check, cryptographically verify, and install updates via native esp_https_ota."
slug: "fota-client-esp32"

visibility: published
status: completed
featured: false

category: embedded-systems
type: open-source

tags:
  - esp32
  - esp32-s2
  - esp32-s3
  - fota
  - cpp
  - arduino
  - platformio
  - esp-idf
  - arduinojson

publishedAt: "2026-11-19"
updatedAt: "2026-12-02"

role: "Author & Maintainer"
domain: "Embedded C++ SDKs & Secure OTA Firmware"

cover:
  src: "/images/projects/fota-client-esp32/cover.png"
  alt: "FOTA-Client-ESP32 C++ library for Arduino and PlatformIO"
  caption: "FOTA-Client-ESP32 v1.2.0 library for ESP32, ESP32-S2, and ESP32-S3 microcontrollers."

architecture:
  summary: "Configured via compile-time #define macros above #include and organized into four primary classes: FotaClient, DeviceAuth, DevicePKI, and FotaVerify."
  layers:
    - layer: "Core Orchestration"
      component: "FotaClient"
      responsibilities: "Connects to FOTA_SERVER_URL, polls for updates, manages networking/WiFi reconnects, reports progress, and executes updates via a single performUpdate() call."
    - layer: "Device Identity & PKI"
      component: "DeviceAuth & DevicePKI"
      responsibilities: "Handles per-device JWT authentication persisted in NVS alongside mTLS device PKI provisioning and TLS root CA certificate configuration."
    - layer: "Verification & Staging"
      component: "FotaVerify & SD Card Temp Storage"
      responsibilities: "Cryptographically verifies downloaded firmware against an embedded public key and supports optional SD card temporary staging."
    - layer: "Boot & Partition Safety"
      component: "esp_https_ota & Post-Boot Health Watchdog"
      responsibilities: "Writes updates via native esp_https_ota, monitors PENDING_VERIFY partitions on boot, and triggers esp_ota_mark_app_invalid_rollback_and_reboot() if markHealthy() is not called before FOTA_HEALTH_TIMEOUT_MS."

technologies:
  - name: C/C++
    category: language
    primary: true
  - name: ESP32 / ESP32-S2 / ESP32-S3
    category: embedded
    primary: true
  - name: ESP-IDF (esp_https_ota)
    category: embedded
    primary: true
  - name: Arduino & PlatformIO
    category: tooling
    primary: true
  - name: ArduinoJson (>= 7.0.0)
    category: tooling
    primary: false

features:
  - title: "Single-call update workflow (performUpdate)"
    description: "Checks for firmware updates, downloads binaries, verifies signatures, and installs via native esp_https_ota from a single performUpdate() call."
    status: implemented
    icon: "i-lucide-cpu"
  - title: "DeviceAuth (NVS JWT) & DevicePKI (mTLS)"
    description: "Supports per-device JWT storage in Non-Volatile Storage (NVS), root CA certificate validation, and mTLS client provisioning."
    status: implemented
    icon: "i-lucide-key-round"
  - title: "Cryptographic firmware verification (FotaVerify)"
    description: "Verifies firmware integrity and authenticity using embedded public keys prior to completing installation."
    status: implemented
    icon: "i-lucide-shield-check"
  - title: "SD card temporary storage & lifecycle callbacks"
    description: "Provides optional SD card staging and real-time lifecycle progress callbacks (such as LED status indicators)."
    status: implemented
    icon: "i-lucide-hard-drive"
  - title: "Post-boot health watchdog & automatic rollback"
    description: "Detects PENDING_VERIFY partitions via begin(), tracks deadlines via tick() in loop(), and reverts to the previous firmware if markHealthy() is not called within FOTA_HEALTH_TIMEOUT_MS."
    status: implemented
    icon: "i-lucide-rotate-ccw"

outcomes:
  implemented:
    - "Released FOTA-Client-ESP32 v1.2.0 for ESP32, ESP32-S2, and ESP32-S3 architectures on Arduino Library Manager and PlatformIO (nodewave/FOTA-Client-ESP32)."
    - "Documented 12 compile-time configuration domains and 9 complete reference examples ranging from minimal CI setups to mTLS DevicePKI and multi-version PlatformIO upgrade chains (v1 to v5)."
  limitations:
    - "Requires ArduinoJson (>= 7.0.0) and an ESP32 partition table configured with dual OTA application partitions for rollback."
  lessons:
    - "Using compile-time #define macros ahead of header inclusion keeps sketch integration concise while allowing granular overrides across server, TLS, watchdog, and networking parameters."
  nextSteps:
    - "Maintain alignment with NodeFOTA v2 server endpoints and expand hardware board test coverage."

links:
  - label: "GitHub Repository"
    url: "https://github.com/NodeWave-EA/FOTA-Client-ESP32"
    type: github
  - label: "Arduino Library Registry"
    url: "https://www.arduinolibraries.info/libraries/fota-client-esp32"
    type: documentation
  - label: "NodeFOTA v2 Platform"
    url: "https://nodefota.vercel.app/"
    type: live

relatedProjects:
  - nodefota
  - secure-iot-fota-platform
  - esp32-s3-device-integration

seo:
  title: "FOTA-Client-ESP32 - C++ OTA Client Library for ESP32 | Gideon Yebei"
  description: "Arduino and PlatformIO C++ library (v1.2.0) connecting ESP32, ESP32-S2, and ESP32-S3 devices to NodeWave FOTA with cryptographic verification and native esp_https_ota rollback."
  keywords:
    - FOTA-Client-ESP32
    - nodewave/FOTA-Client-ESP32
    - esp_https_ota
    - PlatformIO OTA library
---

## Project overview

**`FOTA-Client-ESP32`** (`v1.2.0`) is an embedded C++ library built for **ESP32**, **ESP32-S2**, and **ESP32-S3** microcontrollers across both **Arduino IDE** and **PlatformIO** (`nodewave/FOTA-Client-ESP32`). It connects devices to the NodeWave FOTA platform, checks for updates, downloads and cryptographically verifies firmware images, and flashes them through the native `esp_https_ota` subsystem via a single `performUpdate()` call.

## Architecture & API surface

- **`FotaClient`:** Manages server polling (`FOTA_SERVER_URL`), hardware model/version matching (`FOTA_HARDWARE_MODEL`, `FOTA_CURRENT_VERSION`), progress reporting, Wi-Fi reconnects, and `performUpdate()` execution.
- **`DeviceAuth` & `DevicePKI`:** Handles per-device JWT credentials stored in NVS alongside mTLS device provisioning and custom root CA PEM certificates (`setCACert()`).
- **`FotaVerify`:** Performs cryptographic signature verification against an embedded public key.
- **Post-Boot Health Watchdog:** When `FOTA_HEALTH_TIMEOUT_MS > 0`, `begin()` detects a `PENDING_VERIFY` partition and arms a deadline; if the application does not confirm connectivity/sensor health with `markHealthy()` before timeout, `tick()` invokes `esp_ota_mark_app_invalid_rollback_and_reboot()` to restore the previous known-good firmware.

## Included reference examples

1. Minimal setup (development / CI)
2. Production setup (root CA certificate + embedded public key)
3. `DeviceAuth` (per-device JWT from NVS)
4. `DevicePKI` (mTLS provisioning)
5. Lifecycle callback (LED progress indicator)
6. Periodic OTA with server-supplied check interval
7. SD card temporary storage
8. Post-boot health watchdog
9. PlatformIO OTA upgrade chain (`v1` to `v5`)
