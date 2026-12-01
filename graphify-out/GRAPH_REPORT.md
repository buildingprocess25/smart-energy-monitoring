# Graph Report - smart-energy-monitoring  (2026-12-01)

## Corpus Check
- 330 files · ~163,490 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 9, .ico 2, .example 1)

## Summary
- 2151 nodes · 6870 edges · 103 communities (99 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 229 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7a9d1c7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- checklist.ts
- report-builder.tsx
- report-mail-service.ts
- phase-keys.ts
- telemetry-service.ts
- store-monitoring-page.tsx
- store-analytics-widget.tsx
- mail/route.ts
- workbook.test.mjs
- Button
- perangkat/page.tsx
- workbook-builder.tsx
- sheet-surface.tsx
- store-service.ts
- energy-index.ts
- session-service.ts
- sample-count-service.ts
- run
- checklist-store.ts
- smtp.ts
- lucide-react
- schedule-panel.tsx
- package.json
- myeco-ac-section.tsx
- next
- CLAUDE.md
- react
- AI_RULES.md - AI Coding Rules
- This is NOT the Next.js you know
- dependencies
- AGENTS.md Agent Guide
- components.json
- myeco.test.mjs
- device-control.ts
- ref_node_assert
- report-service.ts
- myeco-service.ts
- compilerOptions
- myeco.ts
- dashboard-overview.tsx
- Sembunyikan toko DEMO dari Prioritas Pasang IoT di production
- AI Context - SPARTA Smart Energy Monitor
- mail-settings.ts
- Pindah Fitur Smart Energy Meter ke Portal: Tahap 1 (Fitur Baca)
- ARCHITECTURE_PLAN.md
- telemetry-date-picker.tsx
- scripts
- getStoreAnalyticsData
- app/layout.tsx
- device-service.ts
- access.ts
- DESIGN.md - UI/UX Specification
- 📐 Rencana Arsitektur Sistem Monitoring &
- health-service.ts
- usage-insights.ts
- app-sidebar.tsx
- Dashboard Shell (Tahap 1) Implementation
- types.ts
- Tahap
- getRequestScope
- getStores
- mail-settings.test.mjs
- load-profile-chart.tsx
- cn
- workbook-service.ts
- myeco/route.ts
- Sidebar Active Indicator and Modern Hover
- phase-gauge-grid.tsx
- access-rules.ts
- requireApiAccess
- check-agent-task-note.mjs
- allowBuilds
- sidebar.tsx
- app-header.tsx
- getTelemetryHistory
- Agent Docs: Skills Matrix, graphify Rule
- Rapikan File Graphify dan Isi Repo
- Ignore graphify-out
- laporan/page.tsx
- Non-IoT security hardening
- jakartaDate
- Cache per request untuk data toko dan ha
- Store MEP Simulator — Lighting Snap to G
- Tambah skill frontend-design dari sparta
- Sign-out, Ganti Peran, dan security
- SSO redirect loop guard
- Global Constraints
- dotenv
- copy-assets.js
- copy-assets.mjs
- Standardize GitHub Actions Deploy Workfl
- IoT Session Assignment & Multi-Session Architecture
- eslint.config.mjs
- Tombol "Kembali ke SPARTA" di header por
- Tombol "Kembali ke SPARTA" di header portal
- GEMINI.md
- postcss.config.mjs
- ref_node_assert
- requireApiAccess
- Portal Akses Role (Admin, Auditor, GS)
- Dashboard streaming dan cache biaya bulanan
- report-builder.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 175 edges
2. `next` - 70 edges
3. `react` - 63 edges
4. `Button()` - 61 edges
5. `ChecklistEditor()` - 48 edges
6. `requireApiAccess()` - 46 edges
7. `Input()` - 43 edges
8. `lucide-react` - 43 edges
9. `Badge()` - 40 edges
10. `WorkbookBuilder()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `Context and Sources` --references--> `resolveRole()`  [INFERRED]
  docs/agent-notes/2026-10-26-0920-portal-akses-role.md → lib/auth/access-rules.ts
- `Task 4: Proxy dan route API` --references--> `requireApiAccess()`  [INFERRED]
  docs/superpowers/plans/2026-10-26-portal-akses-role.md → lib/auth/api-guard.ts
- `Global Constraints` --references--> `requireApiAccess()`  [INFERRED]
  docs/superpowers/plans/2026-11-09-pindah-fitur-smart-energy-meter.md → lib/auth/api-guard.ts
- `Task 2: Akses per request` --references--> `getSpartaPool()`  [INFERRED]
  docs/superpowers/plans/2026-10-26-portal-akses-role.md → lib/db/pools.ts
- `Jaminan untuk Alur IoT` --references--> `getTelemetryPool()`  [INFERRED]
  docs/superpowers/plans/2026-11-09-pindah-fitur-smart-energy-meter.md → lib/db/pools.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Dashboard Shell Phase 1 Build** — docs_superpowers_plans_2026_08_13_dashboard_shell_phase1, docs_agent_notes_2026_08_13_1615_mock_data_setup, docs_agent_notes_2026_08_13_1621_admin_shell_layout, docs_agent_notes_2026_08_13_1623_overview_gallery, docs_superpowers_plans_2026_08_13_dashboard_shell_phase1_lib_types, docs_superpowers_plans_2026_08_13_dashboard_shell_phase1_lib_mock_data, docs_superpowers_plans_2026_08_13_dashboard_shell_phase1_admin_shell_components, docs_superpowers_plans_2026_08_13_dashboard_shell_phase1_store_gallery [EXTRACTED 1.00]
- **Canonical AI Governance and Architecture Documentation Set** — agents_document, claude_document, ai_context_document, architecture_plan_document [EXTRACTED 1.00]
- **SSR/CSR hydration mismatch fixes** — docs_agent_notes_2026_08_13_1638_bugfix_hydration_and_button_id_id_locale_determinism, docs_agent_notes_2026_08_13_1638_bugfix_hydration_and_button_suppress_hydration_warning, docs_agent_notes_2026_08_13_1638_bugfix_hydration_and_button_buttonvariants_link_pattern, app_layout, components_dashboard_store_card [EXTRACTED 1.00]
- **Store Detail Sensor Card UI Evolution** — concept_summary_first_dashboard_hierarchy, concept_compact_metric_chips, concept_clean_equipment_names, concept_multi_select_phase_filtering [INFERRED 0.75]
- **Store-to-device session linking** — docs_agent_notes_2026_08_14_1030_iot_session_assignment_architecture_iot_audit_session, docs_agent_notes_2026_08_18_1130_dual_db_integration_architecture_store_id_column_devices_history, docs_agent_notes_2026_08_14_1030_iot_session_assignment_architecture_gps_via_store_master, docs_agent_notes_2026_08_24_1120_dynamic_sensor_naming_and_session_scoping_session_sensor_scoping [INFERRED 0.75]
- **Date Default and Timezone Resolution** — concept_asia_jakarta_timezone_alignment, concept_latest_recorded_date_default, concept_today_jakarta_fallback [INFERRED 0.85]
- **Energy kWh Correctness Fixes** — concept_per_phase_energy_delta, concept_phase_normalization, concept_interval_delta_energy, concept_physics_bounded_energy_guard [INFERRED 0.85]
- **Real data pipeline from SPARTA and Aiven DBs** — lib_db_pools, lib_services_store_service, lib_services_telemetry_service, docs_agent_notes_2026_08_21_1013_sparta_aiven_real_data_integration_aiven_iot_db, docs_agent_notes_2026_08_21_1013_sparta_aiven_real_data_integration_sparta_energy_db, docs_agent_notes_2026_08_18_1130_dual_db_integration_architecture_dual_database_architecture [INFERRED 0.85]

## Communities (103 total, 4 thin omitted)

### Community 0 - "checklist.ts"
Cohesion: 0.09
Nodes (38): ChecklistPrintView(), fmt(), buildChecklistSheets(), CheckAnswer, CheckDefinition, ChecklistGeneralInfo, ChecklistPayload, ChecklistRecord (+30 more)

### Community 1 - "report-builder.tsx"
Cohesion: 0.16
Nodes (37): ChecklistList(), formatDateId(), StatusFilter, StatusPill(), formatRelativeTime(), StoreTable(), DeviceHealthSection(), formatTime() (+29 more)

### Community 2 - "report-mail-service.ts"
Cohesion: 0.12
Nodes (37): dynamic, load(), MailSettingsPage(), metadata, dynamic, formatTime(), loadSaved(), metadata (+29 more)

### Community 3 - "phase-keys.ts"
Cohesion: 0.11
Nodes (39): sensorList(), Remaining Work and Risks, Fakta dari Flask yang dipakai plan ini, Struktur File, Task 1: Modul fase bersama, Task 2: Parser live buffer, Task 4: Grafik real-time di detail toko, Task 7: Halaman Sesi Rekaman (+31 more)

### Community 4 - "telemetry-service.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), PZEM Energy Counter Reset / Rollover, SPARTA & Aiven Real Data Integration, Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history), Fix Energy Meter Reset Rollover False Spike, getAivenPool, isVirtualDeviceId() (+15 more)

### Community 5 - "store-monitoring-page.tsx"
Cohesion: 0.14
Nodes (25): bufferSyncText(), emptyMessage(), LIVE_METRICS, LiveState, LiveTelemetryChart(), STATE_BADGE, METRIC_CONFIG, TelemetryChart() (+17 more)

### Community 6 - "store-analytics-widget.tsx"
Cohesion: 0.11
Nodes (37): EnergyChart(), EnergyChartControls(), EnergyChartType, EnergyLimit, EnergyRow, EnergyUnit, formatAxis(), formatRupiah() (+29 more)

### Community 7 - "mail/route.ts"
Cohesion: 0.17
Nodes (27): bad(), dynamic, POST(), dynamic, POST(), bad(), dynamic, POST() (+19 more)

### Community 8 - "workbook.test.mjs"
Cohesion: 0.24
Nodes (6): mail, schedule(), sheet(), table, template(), workbook()

### Community 9 - "Button"
Cohesion: 0.20
Nodes (25): MasterListDialog(), TagListEditor(), compressPhoto(), nowJakartaStamp(), PhotosTab(), handleDeletePhoto(), handleFileSelect(), updateEntry() (+17 more)

### Community 10 - "perangkat/page.tsx"
Cohesion: 0.19
Nodes (25): DashboardError(), DashboardLoading(), DevicePage(), dynamic, metadata, DevicesPage(), dynamic, metadata (+17 more)

### Community 11 - "workbook-builder.tsx"
Cohesion: 0.17
Nodes (18): ChecklistEditor(), fileNameFor(), parseNum(), newSheet(), CONFIRM_TITLE, emptyTemplate(), readError(), toSpec() (+10 more)

### Community 12 - "sheet-surface.tsx"
Cohesion: 0.17
Nodes (18): noSubscription(), THEME_OPTIONS, ThemeToggle(), ROLE_LABELS, signOut(), UserMenuContent(), ColumnMenu(), DropdownMenu() (+10 more)

### Community 13 - "store-service.ts"
Cohesion: 0.11
Nodes (32): currentMembers(), end(), expandBucketRows(), macOf(), macsEverIn(), MAIN_PANELS, MAIN_PHASES, parseNotes() (+24 more)

### Community 14 - "energy-index.ts"
Cohesion: 0.13
Nodes (17): Bucket, bucketEnergy(), BucketRow, createEnergyIndex(), loadProfile(), merge(), phase(), summary() (+9 more)

### Community 15 - "session-service.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), AccessScope, getRecordingSessions(), getSessionRecords(), loadSessionRows(), MAX_SESSION_RECORDS, SessionListRow (+8 more)

### Community 16 - "sample-count-service.ts"
Cohesion: 0.12
Nodes (31): dynamic, GET(), CountRow, SampleCoverageDialogProps, SampleCoverageRowProps, addCounts(), countDays(), countHours() (+23 more)

### Community 17 - "run"
Cohesion: 0.27
Nodes (9): submit(), Message(), SensorRow(), save(), StoreAssignment(), send(), useCommand(), run() (+1 more)

### Community 18 - "checklist-store.ts"
Cohesion: 0.14
Nodes (32): bad(), DELETE(), dynamic, GET(), POST(), bad(), DELETE(), dynamic (+24 more)

### Community 19 - "smtp.ts"
Cohesion: 0.14
Nodes (13): RFC-2047, buildMime(), checkLogin(), Connection, Connectors, encodeWords(), Mail, oneLine() (+5 more)

### Community 20 - "lucide-react"
Cohesion: 0.20
Nodes (21): CheckBadge(), LivePoint, MeasurementsTab(), addBlankRow(), pullLiveReading(), nowJakartaLocalInput(), numVal(), parseNum() (+13 more)

### Community 21 - "schedule-panel.tsx"
Cohesion: 0.12
Nodes (26): isSubscribed(), ReportsLayout(), Check(), Choice, Field(), AddressInput(), MailSettingsForm(), send() (+18 more)

### Community 22 - "package.json"
Cohesion: 0.09
Nodes (29): clsx@^2.1.1, devDependencies, prettier@^3.8.3, prettier-plugin-tailwindcss@^0.8.0, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/leaflet@^1.9.22 (+21 more)

### Community 23 - "myeco-ac-section.tsx"
Cohesion: 0.13
Nodes (25): AXIS, chartTooltip(), clock, dayClock, dayHour, dayLabel(), Grid(), HistoryChart() (+17 more)

### Community 24 - "next"
Cohesion: 0.16
Nodes (17): dynamic, metadata, NewChecklistPage(), ChecklistDetailPage(), dynamic, metadata, ChecklistPage(), dynamic (+9 more)

### Community 25 - "CLAUDE.md"
Cohesion: 0.08
Nodes (25): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+17 more)

### Community 26 - "react"
Cohesion: 0.25
Nodes (17): AlertBell(), load(), onVisible(), AlertList(), MonthlyCostCard(), MonthlyCostKpiCardProps, Sheet(), SheetContent() (+9 more)

### Community 27 - "AI_RULES.md - AI Coding Rules"
Cohesion: 0.16
Nodes (16): Local Commit Enforcement, Required Project Context, Required Task Note, AI_RULES.md - AI Coding Rules, Task Note: Project Governance and Deployment Template, Task Note: Commit Claude Hook Configuration, Agent Task Notes README, Agent Task Note Template (+8 more)

### Community 28 - "This is NOT the Next.js you know"
Cohesion: 0.08
Nodes (24): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+16 more)

### Community 29 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @base-ui/react@^1.6.0, class-variance-authority@^0.7.1, leaflet@^1.9.4, lucide-react@^1.27.0, next@16.4.6, pg@^8.23.0, @prisma/client@^7.9.1 (+13 more)

### Community 30 - "AGENTS.md Agent Guide"
Cohesion: 0.13
Nodes (9): AGENTS.md Agent Guide, Custom Workbook & Scheduled Email Reports, AI_CONTEXT.md Domain & File Map, Store IoT Status Classification (live / historical / unassigned), device_topology Cross-Repo Table Contract, ARCHITECTURE_PLAN.md 3-Pillar Ecosystem, v_toko_sangat_boros Cross-Repo View Contract, CLAUDE.md Claude Code Guide (+1 more)

### Community 31 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 32 - "myeco.test.mjs"
Cohesion: 0.14
Nodes (13): createMyEcoClient(), body(), getToken(), requestToken(), send(), MyEcoClientOptions, MyEcoError, MyEcoErrorKind (+5 more)

### Community 33 - "device-control.ts"
Cohesion: 0.06
Nodes (66): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+58 more)

### Community 34 - "ref_node_assert"
Cohesion: 0.19
Nodes (16): DeviceTree(), formatKwh(), SensorList(), buildDeviceTree(), total(), TreeBranch, TreeDevice, TreeSensor (+8 more)

### Community 35 - "report-service.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), Loaded, shift(), formatDuration(), UNITS, buildConsumption(), buildLoadProfile() (+17 more)

### Community 36 - "myeco-service.ts"
Cohesion: 0.15
Nodes (13): register(), jakartaRange(), appendSample(), MeterReading, averageSamples(), nextDelay(), POWER_RANGES, PowerRange (+5 more)

### Community 37 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 38 - "myeco.ts"
Cohesion: 0.16
Nodes (19): dailyUsage(), DayUsage, hourlyUsage(), HourUsage, isRecord(), listIn(), Log, MeterState (+11 more)

### Community 39 - "dashboard-overview.tsx"
Cohesion: 0.10
Nodes (40): DashboardKpiSummary(), DashboardKpiSummaryProps, DashboardOverview(), DashboardOverviewProps, MonthlyCostFallback(), MonthlyCostSection(), StoreAnalyticsFallback(), StoreAnalyticsSection() (+32 more)

### Community 40 - "Sembunyikan toko DEMO dari Prioritas Pasang IoT di production"
Cohesion: 0.22
Nodes (8): Changed Files, Context and Sources, Decisions, Lanjutan di sparta-energy, Remaining Work and Risks, Scope, Sembunyikan toko DEMO dari Prioritas Pasang IoT di production, Verification

### Community 41 - "AI Context - SPARTA Smart Energy Monitor"
Cohesion: 0.11
Nodes (17): AI Context - SPARTA Smart Energy Monitoring, Alur IoT dan Flask, Alur Pengguna, Aturan Perhitungan Telemetri, Biaya PLN, Codebase Map, Energi (kWh), Format angka (+9 more)

### Community 42 - "mail-settings.ts"
Cohesion: 0.15
Nodes (18): Backlog, Laporan email untuk GS, hanya toko miliknya, Query energi tanpa membaca seluruh `history`, runAsJob(), asRecord(), fail(), isUserId(), MAIL_PROVIDERS (+10 more)

### Community 43 - "Pindah Fitur Smart Energy Meter ke Portal: Tahap 1 (Fitur Baca)"
Cohesion: 0.40
Nodes (4): Global Constraints, Jaminan untuk Alur IoT, Pindah Fitur Smart Energy Meter ke Portal: Tahap 1 (Fitur Baca), Tahap 2 (garis besar, dibuat sebagai plan terpisah)

### Community 44 - "ARCHITECTURE_PLAN.md"
Cohesion: 0.26
Nodes (15): better-auth Shared SSO, DB 1 sparta_energy (stores, users, audits), DB 2 energy_meter (devices, telemetry, history), Environment Variables Specification, ESP32 Sensor MQTT Telemetry Ingestion, Interactive Map View (Leaflet), Real-Time 3-Phase Live Gauge Mode, smart-energy-meter-vps (IoT Telemetry Ingestion Engine) (+7 more)

### Community 45 - "telemetry-date-picker.tsx"
Cohesion: 0.15
Nodes (11): formatIso(), getSevenDaysBefore(), ID_DAYS, ID_MONTHS, parseIso(), TelemetryDatePicker(), TelemetryDatePickerProps, Interactive Telemetry Date Calendar Picker (+3 more)

### Community 46 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:agent-note, copy:assets, dev, format, lint, prisma:generate (+8 more)

### Community 47 - "getStoreAnalyticsData"
Cohesion: 0.16
Nodes (17): Changed Files, Context and Sources, Decisions, Integrasi 12 Toko Sangat Boros, Remaining Work and Risks, Scope, Verification, compareWithSangatBoros() (+9 more)

### Community 48 - "app/layout.tsx"
Cohesion: 0.13
Nodes (15): ASSET_DIRS, CONTENT_TYPES, fontMono, geist, metadata, RootLayout(), isTypingTarget(), ThemeHotkey() (+7 more)

### Community 49 - "device-service.ts"
Cohesion: 0.13
Nodes (27): Aiven to Biznet VPS PostgreSQL Migration, Remove Hardcoded DB Secrets, Decisions, createPoolConfig(), getTelemetryPool(), POOL_STATEMENT_TIMEOUT_MS, readOnlyQuery(), deviceKind() (+19 more)

### Community 50 - "access.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, GET(), WorkbookPage(), dynamic, loadSessions(), metadata (+17 more)

### Community 51 - "DESIGN.md - UI/UX Specification"
Cohesion: 0.21
Nodes (10): DESIGN.md - UI/UX Specification, Multi-Utility & AI Cost Prediction Roadmap, Store Monitoring Detail Page (/monitoring/[storeId]), Overview Gallery Toko (/), Alfamart Store Card (3-column grid), Task Note: Initialize Product Context, checkAgentTaskNote checker (scripts/check-agent-task-note.mjs), SPARTA Brand CSS Tokens (oklch primary) (+2 more)

### Community 52 - "📐 Rencana Arsitektur Sistem Monitoring &"
Cohesion: 0.14
Nodes (14): 🏗️ 1. Struktur Ekosistem (3 Proyek Terpisah), 🔗 2. Strategi Dual Database (Isolasi & Sinkronisasi), ⚙️ 3. Alur Penugasan Toko & Sesi Rekaman IoT, 🔑 4. Spesifikasi Environment Variables (`.env`), 🧩 5. Lapisan Akses Data di `smart-energy-monitoring`, 🚚 6. Riwayat Keputusan Infrastruktur, 📜 7. Kontrak View Antar-Repo (DB 1), `device_topology` (DB 2) (+6 more)

### Community 53 - "health-service.ts"
Cohesion: 0.12
Nodes (25): DATE_OPTIONS, Alert, ALERT_LIMITS, AlertDevice, AlertKind, AlertSensor, computeAlerts(), CRITICAL (+17 more)

### Community 54 - "usage-insights.ts"
Cohesion: 0.24
Nodes (14): add(), ascending(), DailyThreshold, dailyThreshold(), findSpikes(), FULL_DAY_HOURS, HourPattern, PeriodSummary (+6 more)

### Community 55 - "app-sidebar.tsx"
Cohesion: 0.19
Nodes (16): AppSidebar(), dashboardItem, NavGroup, navGroups, NavItem, NavItemButton(), Logo(), LogoProps (+8 more)

### Community 56 - "Dashboard Shell (Tahap 1) Implementation"
Cohesion: 0.21
Nodes (14): app/globals.css, AdminShell Collapsible Sidebar Layout, Task Note: Install shadcn Components & Setup Mock Data, Task Note: AdminShell Layout Setup, Task Note: Overview Gallery Toko Setup, Final Polish & Metadata, Dashboard Shell (Tahap 1) Implementation Plan, AdminShell / AppSidebar / AppHeader / BreadcrumbNav / ThemeToggle (+6 more)

### Community 57 - "types.ts"
Cohesion: 0.09
Nodes (18): SessionSelectorProps, Dynamic 7-Day Energy Trend Navigation, DailyConsumption interface, Store Analytics Widget with Load Profile, getStoreAnalyticsData(), Dashboard Time-Grain Switcher and Real Monthly History, MOCK_AUDIT_SESSIONS, MOCK_STORES (+10 more)

### Community 58 - "Tahap"
Cohesion: 0.15
Nodes (12): Aturan tetap, Index, Keputusan fitur, M0. Keamanan Flask (project Flask, sebelum kontrol apa pun), M1. Baca-saja (project portal, tidak menunggu M0), M2. Kontrol rekaman dan sesi (setelah M0), M3. Pengaturan perangkat dan sensor, M4. Pensiun dashboard lama (+4 more)

### Community 59 - "getRequestScope"
Cohesion: 0.25
Nodes (12): dynamic, metadata, MonitoringPage(), DashboardPage(), dynamic, NoAssignedDevices(), Scope, getRequestScope() (+4 more)

### Community 60 - "getStores"
Cohesion: 0.36
Nodes (8): dynamic, GET(), requireInternalAccess(), getIotDeviceDataList, getStores, loadStoreById(), loadStores(), storeEnergy()

### Community 61 - "mail-settings.test.mjs"
Cohesion: 0.24
Nodes (7): derive(), isSecretKey(), openSecret(), SealedSecret, sealSecret(), KEY, subscribers

### Community 62 - "load-profile-chart.tsx"
Cohesion: 0.22
Nodes (9): kw(), SPIKE_COLOR, SPIKE_LABEL, SPIKE_TEXT, LoadProfilePoint, SPIKE_LIMITS, SpikeLevel, recharts@^3.10.1 (+1 more)

### Community 63 - "cn"
Cohesion: 0.15
Nodes (23): BreadcrumbNav(), ROUTE_LABELS, AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), Breadcrumb(), BreadcrumbEllipsis() (+15 more)

### Community 64 - "workbook-service.ts"
Cohesion: 0.09
Nodes (46): dynamic, POST(), cellText(), Preview, SheetGrid(), SheetSurface(), usePreview(), ReportType (+38 more)

### Community 65 - "myeco/route.ts"
Cohesion: 0.42
Nodes (8): dynamic, GET(), isPowerRange(), getMyEcoHistory(), getMyEcoLive(), getMyEcoPower(), getMyEcoStore(), state()

### Community 67 - "phase-gauge-grid.tsx"
Cohesion: 0.20
Nodes (9): CircularGauge(), CircularGaugeProps, getPhaseColor(), PhaseGaugeGrid(), PhaseGaugeGridProps, SVG Circular Gauge Setup, Dynamic Sensor Naming and Session Scoping, PhaseData (+1 more)

### Community 68 - "access-rules.ts"
Cohesion: 0.09
Nodes (38): AccessDeniedPage(), metadata, dynamic, POST(), dynamic, GET(), DashboardLayout(), AccessCheckFailed() (+30 more)

### Community 69 - "requireApiAccess"
Cohesion: 0.13
Nodes (17): dynamic, GET(), bad(), dynamic, GET(), PUT(), dynamic, POST() (+9 more)

### Community 70 - "check-agent-task-note.mjs"
Cohesion: 0.29
Nodes (6): Agent Task Note Pre-Commit Guard, Ignore Scratch Files and Update Gitignore, .gitignore, checkAgentTaskNote(), isExempt(), isTaskNote()

### Community 71 - "allowBuilds"
Cohesion: 0.22
Nodes (8): pnpm allowBuilds (sharp, prisma, @prisma/engines), allowBuilds, msw, prisma, @prisma/engines, sharp, unrs-resolver, packages

### Community 72 - "sidebar.tsx"
Cohesion: 0.15
Nodes (17): SidebarContext, SidebarContextProps, SidebarGroupAction(), SidebarInput(), SidebarMenuAction(), SidebarMenuBadge(), SidebarMenuButton(), sidebarMenuButtonVariants (+9 more)

### Community 73 - "app-header.tsx"
Cohesion: 0.25
Nodes (12): AdminShell(), AppHeader(), initialsOf(), ShellViewer, SpartaLinks, Avatar(), AvatarFallback(), Separator() (+4 more)

### Community 74 - "getTelemetryHistory"
Cohesion: 0.19
Nodes (15): dynamic, MonitoringDetailPage(), PageProps, StoreDetail(), StoreDetailFallback(), StoreHero(), StoreMonitoringPage(), August 28 MQTT Topic Format Migration (+7 more)

### Community 75 - "Agent Docs: Skills Matrix, graphify Rule"
Cohesion: 0.25
Nodes (7): Agent Docs: Skills Matrix, graphify Rules, and Project Context, Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Verification

### Community 76 - "Rapikan File Graphify dan Isi Repo"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Rapikan File Graphify dan Isi Repo, Remaining Work and Risks, Scope, Verification

### Community 77 - "Ignore graphify-out"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Ignore graphify-out, Remaining Work and Risks, Scope, Verification

### Community 78 - "laporan/page.tsx"
Cohesion: 0.43
Nodes (6): dynamic, firstReport(), metadata, ReportsPage(), jakartaToday(), getReportStores()

### Community 79 - "Non-IoT security hardening"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Non-IoT security hardening, Remaining Work and Risks, Scope, Verification

### Community 80 - "jakartaDate"
Cohesion: 0.21
Nodes (16): jakartaDate(), createMyEcoArchive(), MyEcoArchive, PowerSample, datesBetween(), decodeSamples(), encodeSamples(), expiredFiles() (+8 more)

### Community 81 - "Cache per request untuk data toko dan ha"
Cohesion: 0.25
Nodes (7): Cache per request untuk data toko dan halaman loading, Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Verification

### Community 82 - "Store MEP Simulator — Lighting Snap to G"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Store MEP Simulator — Lighting Snap to Gypsum Tile Main Tee Grid & Asymmetry Shift Cycle, Verification

### Community 83 - "Tambah skill frontend-design dari sparta"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Tambah skill frontend-design dari sparta-office, Verification

### Community 84 - "Sign-out, Ganti Peran, dan security"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Sign-out, Ganti Peran, dan security, Verification

### Community 85 - "SSO redirect loop guard"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, SSO redirect loop guard, Verification

### Community 86 - "Global Constraints"
Cohesion: 0.25
Nodes (7): Global Constraints, Portal Akses Role Implementation Plan, Task 2: Akses per request, Task 3: Penyaringan di service, Task 4: Proxy dan route API, Task 5: Halaman dan tampilan, Task 6: Verifikasi dan dokumen

### Community 87 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^17.4.2, prisma@^7.9.1, dotenv, prisma

### Community 88 - "copy-assets.js"
Cohesion: 0.29
Nodes (4): fs, destDir, srcDir, path

### Community 89 - "copy-assets.mjs"
Cohesion: 0.29
Nodes (5): __dirname, __filename, destDir, srcDir, possibleSrcDirs

### Community 90 - "Standardize GitHub Actions Deploy Workfl"
Cohesion: 0.40
Nodes (5): Dokploy Webhook CI/CD Deploy, Smart-Energy-Meter-Vps project, sparta-energy project, Standardize GitHub Actions Deploy Workflow, .github/workflows/deploy.yml

### Community 91 - "IoT Session Assignment & Multi-Session Architecture"
Cohesion: 0.22
Nodes (7): IotAuditSession model (store_id, device_id, start/end time), Dual-Database Integration Architecture, Dual-Database Architecture (sparta_energy + energy_meter), 3-Pillar Ecosystem (sparta-energy, smart-energy-meter-vps, smart-energy-monitoring), SPARTA Energy DB (stores, audits), smart-energy-meter-vps (sister project), sparta-energy (sister project)

### Community 92 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 94 - "Tombol "Kembali ke SPARTA" di header por"
Cohesion: 0.40
Nodes (4): Desain, Di luar cakupan, Latar belakang, Tombol "Kembali ke SPARTA" di header portal

### Community 95 - "Tombol "Kembali ke SPARTA" di header portal"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Tombol "Kembali ke SPARTA" di header portal, Verification

### Community 101 - "ref_node_assert"
Cohesion: 0.12
Nodes (8): isCaptureStalled(), parseWibTimestamp(), SESSION_QUERY_TIMEOUT_MS, createStaleCache(), Entry, StaleCacheOptions, base, now

### Community 102 - "requireApiAccess"
Cohesion: 0.11
Nodes (21): Changed Files, Context and Sources, Pindah fitur Smart Energy Meter ke portal: Tahap 1, Scope, Verification, Task 3: Route live per toko, Task 5: Data record sesi dan route-nya, isDeviceAllowed() (+13 more)

### Community 103 - "Portal Akses Role (Admin, Auditor, GS)"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Portal Akses Role (Admin, Auditor, GS), Remaining Work and Risks, Scope, Verification

### Community 104 - "Dashboard streaming dan cache biaya bulanan"
Cohesion: 0.29
Nodes (6): Changed Files, Context and Sources, Dashboard streaming dan cache biaya bulanan, Decisions, Remaining Work and Risks, Verification

### Community 108 - "report-builder.tsx"
Cohesion: 0.13
Nodes (25): handleExportExcel(), downloadExcel(), fileName(), BulkDownload(), download(), fetchSession(), downloadSession(), Open (+17 more)

## Ambiguous Edges - Review These
- `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)` → `Dual-Database Architecture (sparta_energy + energy_meter)`  [AMBIGUOUS]
  docs/agent-notes/2026-08-21-1013-sparta-aiven-real-data-integration.md · relation: conceptually_related_to

## Knowledge Gaps
- **10 isolated node(s):** `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports`, `Store IoT Status Classification (live / historical / unassigned)`, `myECO Sub-Meter API & Recorder Service` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 607 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `report-builder.tsx`, `report-mail-service.ts`, `telemetry-service.ts`, `store-analytics-widget.tsx`, `mail/route.ts`, `Button`, `perangkat/page.tsx`, `workbook-builder.tsx`, `session-service.ts`, `sample-count-service.ts`, `run`, `checklist-store.ts`, `schedule-panel.tsx`, `package.json`, `dependencies`, `device-control.ts`, `ref_node_assert`, `report-service.ts`, `dashboard-overview.tsx`, `app/layout.tsx`, `access.ts`, `health-service.ts`, `app-sidebar.tsx`, `getStores`, `cn`, `workbook-service.ts`, `myeco/route.ts`, `access-rules.ts`, `requireApiAccess`, `getTelemetryHistory`, `laporan/page.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `checklist.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09024390243902439 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `report-builder.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `Button`, `perangkat/page.tsx`, `workbook-builder.tsx`, `sheet-surface.tsx`, `lucide-react`, `schedule-panel.tsx`, `myeco-ac-section.tsx`, `react`, `dashboard-overview.tsx`, `telemetry-date-picker.tsx`, `app/layout.tsx`, `app-sidebar.tsx`, `workbook-service.ts`, `phase-gauge-grid.tsx`, `sidebar.tsx`, `app-header.tsx`, `getTelemetryHistory`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `report-mail-service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11627906976744186 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `report-builder.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `Button`, `perangkat/page.tsx`, `workbook-builder.tsx`, `sheet-surface.tsx`, `store-service.ts`, `sample-count-service.ts`, `run`, `lucide-react`, `schedule-panel.tsx`, `package.json`, `myeco-ac-section.tsx`, `dependencies`, `dashboard-overview.tsx`, `telemetry-date-picker.tsx`, `app/layout.tsx`, `device-service.ts`, `access.ts`, `health-service.ts`, `getRequestScope`, `cn`, `workbook-service.ts`, `sidebar.tsx`, `getTelemetryHistory`, `report-builder.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)` and `Dual-Database Architecture (sparta_energy + energy_meter)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._