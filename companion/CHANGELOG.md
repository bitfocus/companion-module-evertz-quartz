# Changelog

All notable changes to this module are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.3] - 2026-12-08

### Changed

- **Polling Interval** of `0` disables polling, keeping only real-time router notifications (plus the read on connect), for MAGNUM systems that shouldn't be polled.
- TCP probes start after 10 seconds idle, so a dead connection is noticed even with polling disabled.

## [3.1.2] - 2026-12-01

### Added

- **Video Only** option for the Level System config, for routers or ports that only carry one layer.
- Level System accepts custom level letters typed in (e.g. `VAB`).

### Changed

- New connections default to **Video Only**; existing connections keep 8 levels.
- The Level System config stores level letters instead of `8` / `16` / `magnum`. Existing configs are converted automatically.
- **Take** with a blank Levels field uses the configured Level System, and the Take preset now leaves it blank, so Take follows Level System changes. Existing Take buttons keep their stored levels.
- Help documents connecting through an Evertz MAGNUM control system.
- Routine activity (route changes, routes and locks sent, Take selections, connection setup) is only logged with **Verbose Logging** on. Connection changes, warnings, errors and fired salvos are still logged.

### Fixed

- **Fire Salvo** now logs each salvo fired and reports an invalid salvo ID or a failed send
- Destination and source dropdowns list every ID up to Max Destinations / Max Sources from startup, so saved actions and feedbacks are no longer rejected as invalid before the router's names arrive

## [3.1.1] - 2026-11-21

### Fixed

- Levels the router doesn't have are detected on connect and no longer polled, so they don't fill the log with errors
- Router error replies (`.E`) are grouped into a single "Router rejected N commands" warning instead of one log line each

## [3.1.0] - 2026-10-02

### Added

- Level System config (8 Level, 16 Level, MAGNUM 26 Level) controlling which levels get crosspoint variables and polling.
- Crosspoint variables for every tracked level (`xpt_a_1`, `xpt_b_1`, …).
- Source and destination name variables (`src_N_name`, `dst_N_name`).
- Destination lock state variables (`dst_N_lock_state`) and a toggle option on **Lock/Unlock Destination**.
- Feedbacks: Destination Locked, Selected Destination, Selected Source, Source Routed to Destination, Source Routed to Selected Destination.
- Presets for routing, Take, and locking.

### Changed

- **Set Destination** is replaced by **Select Destination for Take**; existing buttons are converted automatically.
- **Expose Crosspoint Variables** now controls all `xpt_*` variables, including the video level.
- Commands are batched, and crosspoints are read with `.L` (list routes) when the router supports it.

### Fixed

- Lock and unlock commands are sent as `.BL{dest}` / `.BU{dest}` without a stray comma

## [3.0.0] - 2026-02-12

### Added

- Real-time crosspoint tracking from router notifications, with `xpt_v_N` and `xpt_v_N_name` variables.
- **Route Source to Destination (by ID)** action with variable support.
- EQT Router to the supported products.

### Changed

- **BREAKING:** the polling interval is now set in seconds instead of milliseconds.
- Quartz protocol handling rewritten, with proper message framing.

## [2.1.0] - 2026-01-04

### Added

- **Select Destination for Take**, **Select Source for Take** and **Take** actions, with `src` / `dst` variables.

## [2.0.1] - 2024-09-29

### Fixed

- Incorrect action variable names.

## [2.0.0] - 2024-09-26

### Added

- **Fire Salvo**, **Lock/Unlock Destination**, **Set Destination** and **Route Source to Selected Destination** actions.
- Destination name variable.
- Variable support in all text inputs.
- Verbose logging and polling options in the config.

### Changed

- Updated for the new Companion module API.

## [1.0.2] - 2022-09-03

### Fixed

- Invalid keywords in package.json.

## [1.0.0] - 2022-06-18

### Added

- Initial release: route by number and read name tables.

[3.1.3]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v3.1.1...v3.1.3
[3.1.2]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v3.1.1...v3.1.2
[3.1.1]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v3.1.0...v3.1.1
[3.1.0]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v2.1.0...v3.0.0
[2.1.0]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v1.0.2...v2.0.0
[1.0.2]: https://github.com/bitfocus/companion-module-evertz-quartz/compare/v1.0.0...v1.0.2
[1.0.0]: https://github.com/bitfocus/companion-module-evertz-quartz/releases/tag/v1.0.0
