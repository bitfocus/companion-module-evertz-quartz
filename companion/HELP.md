## Evertz Quartz Protocol

Control Evertz routers with the Quartz protocol, either directly or through a MAGNUM control system.

### Setup

Enter the IP address and TCP port in the module config: the router's, or the MAGNUM server's when routing through MAGNUM. The default port is 23, but other ports may be configured on your device—check your device manual and configuration settings.

Source and destination numbers are defined within the Quartz interface, so they may differ from EQX crosspoint numbers.

### Levels

Quartz levels are named by letter. The legal levels are V,A,B,C,D,E,F,G in 8 level systems and V,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O in 16 level systems. When controlled through MAGNUM, up to 26 levels are available: V,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,W,X,Y,Z.

Multiple levels can be set at once. For example, `VABC` routes video and the first 3 audio levels together.

### Actions

| Action                                   | Description                                                                  |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| **Fire Salvo**                           | Fire a salvo by ID                                                           |
| **Lock/Unlock Destination**              | Lock, unlock, or toggle a destination                                        |
| **Route Source to Destination**          | Route using dropdown selection                                               |
| **Route Source to Destination (by ID)**  | Route using numeric IDs with variable support                                |
| **Route Source to Selected Destination** | Route a source to the destination selected via "Select Destination for Take" |
| **Select Destination for Take**          | Select destination for the Take workflow                                     |
| **Select Source for Take**               | Select source for the Take workflow                                          |
| **Take**                                 | Execute the route using selected source and destination                      |

**Traditional router panel workflow:** Use "Select Destination for Take", then either "Route Source to Selected Destination" (routes immediately) or "Select Source for Take" + "Take" (arms both, then routes), to build a panel where you press destination first, then source.

> **Note:** The **Set Destination** action was removed in favor of **Select Destination for Take**, which drives the same selection state. Existing buttons using **Set Destination** are converted automatically on upgrade.

**Variable-driven routing:** Use "Route Source to Destination (by ID)" with Companion variables for scripted or dynamic routing.

### Variables

The module exposes variables for use in button text and triggers:

| Variable                      | Description                                              |
| ----------------------------- | -------------------------------------------------------- |
| `destination`                 | Currently selected destination ID                        |
| `destination_name`            | Currently selected destination name                      |
| `dst`                         | Selected destination for Take workflow                   |
| `src`                         | Selected source for Take workflow                        |
| `src_1_name`, `src_2_name`, … | Source port labels from the router                       |
| `dst_1_name`, `dst_2_name`, … | Destination port labels from the router                  |
| `dst_1_lock_state`, …         | Destination lock state (`Unlocked` / `Locked` / `Owned`) |
| `xpt_v_1`                     | Source ID routed to destination 1 (video level)          |
| `xpt_v_1_name`                | Source name routed to destination 1 (video level)        |
| `xpt_a_1`, `xpt_b_1`, …       | Active source IDs for other configured levels            |
| `xpt_v_2`, etc.               | Crosspoint state for each destination × level            |

### Feedbacks

| Feedback                                  | Description                                                                   |
| ----------------------------------------- | ----------------------------------------------------------------------------- |
| **Destination Locked**                    | True when the selected destination is locked                                  |
| **Selected Destination**                  | True when the destination is the currently selected destination for Take      |
| **Selected Source**                       | True when the source is the currently selected source for Take                |
| **Source Routed to Destination**          | True when the source is routed to the destination on any tracked level        |
| **Source Routed to Selected Destination** | True when the source is routed to the currently selected destination for Take |

Crosspoint variables update in real-time when routes change from any source (Companion, panels, other controllers). Which levels get variables is set by the Level System config (Video Only / 8 / 16 / MAGNUM, or level letters typed in); the video level is always included. Turning **Expose Crosspoint Variables** off removes all `xpt_*` variables, including `xpt_v_*`, to reduce variable count on large routers. Source/destination name and lock-state variables are always available.

### Config Options

| Option                          | Description                                                                                                                                                          |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **IP Address**                  | Router or MAGNUM server IP address                                                                                                                                   |
| **Port**                        | TCP port (default 23)                                                                                                                                                |
| **Max Destinations**            | Set to match your router configuration                                                                                                                               |
| **Max Sources**                 | Set to match your router configuration                                                                                                                               |
| **Polling Interval**            | How often to refresh names and crosspoints (seconds, `0` disables polling)                                                                                           |
| **Expose Crosspoint Variables** | Enable/disable all `xpt_*` variables (video level included)                                                                                                          |
| **Level System**                | Video Only (default), 8 Level, 16 Level, MAGNUM (26 levels), or type the level letters to track (e.g. `VAB`, `VD`) — controls which levels get variables and polling |
| **Verbose Logging**             | Log routes, selections, and all sent and received data for troubleshooting                                                                                           |

Source and destination names refresh automatically on connection and at the polling interval. Crosspoint and lock state also update in real-time via router notifications.

Set **Polling Interval** to `0` to disable polling, e.g. when a MAGNUM system should only push updates. Names, crosspoints and locks are still read once on connect and after a router reset, and crosspoint and lock changes still arrive in real time, but renamed sources and destinations only show after a reconnect.

### Troubleshooting

**"Router rejected N commands (.E)"** — the router answered some queries with an error. This usually means **Max Destinations** or **Max Sources** is set higher than the router's size. Turn on **Verbose Logging** to see which commands get rejected.

Levels in the selected **Level System** that the router doesn't have are detected on connect and aren't polled. Choose a smaller Level System to remove their `xpt_*` variables; **Video Only** tracks just the V level, for routers or ports that only carry one layer.

### Salvo IDs

To view salvo IDs on a MAGNUM control system without downloading the config file, visit:

```
http://[MAGNUM_IP]/magnum/controls/listPreset
```

You must be logged in to access listPreset.
