# Native iOS HealthKit Phase 5 Decision

Date: 2026-05-21

Status: Accepted

## Context

LifePixelLog remains Web/PWA first. The current PWA runs from `apps/pwa` and cannot read HealthKit from iPhone Safari. The native iOS path exists as placeholder directories under `apps/ios/LifePixelLog`, but no Xcode project or Swift source has been added yet.

Phase 5 needs to establish the HealthKit boundary without breaking the PWA or committing native signing/build artifacts.

## Decision

Phase 5 is a documentation and architecture boundary phase only.

- Do not modify `apps/pwa/src` for HealthKit.
- Do not add Swift source or an Xcode project in this phase.
- Do not add HealthKit entitlement files, Apple certificates, provisioning profiles, signing configuration, local Xcode caches, or real HealthKit data.
- Keep PWA behavior unchanged and verify it with `npm run build`.
- Define `HealthKitService` as the only future place for HealthKit authorization and queries.

## Future Native Boundary

When native iOS implementation starts, the first version should keep a narrow interface:

- `HealthKitService` requests HealthKit authorization.
- `HealthKitService` reads today's step count after authorization.
- `HealthKitService` exposes unauthorized and unavailable states without requiring SwiftUI views to know HealthKit details.
- SwiftUI views consume view models or plain display state and must not call HealthKit APIs directly.
- Heart rate, sleep, and energy remain placeholders until a later phase.

## Data and Privacy Rules

- Do not store raw HealthKit samples in LifePixelLog.
- Only store or display user-approved summary snapshots.
- Tests and SwiftUI Preview must use mock health snapshots only.
- No real health data should be committed as fixtures, screenshots, logs, exports, or documentation examples.

## Next Step

The next native phase may add the smallest verifiable SwiftUI skeleton under `apps/ios/LifePixelLog`, including `LifePixelLogApp.swift`, a basic home view, `HealthKitService.swift`, and mock-only Preview data. That work should run only when Xcode build verification is available or explicitly scoped by the user.
