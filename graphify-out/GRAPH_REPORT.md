# Graph Report - smart-energy-monitoring  (2026-12-01)

## Corpus Check
- 314 files · ~149,697 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 9, .ico 2, .example 1)

## Summary
- 2009 nodes · 6156 edges · 94 communities (90 shown, 4 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 228 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `69afa59c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- button.tsx
- report-builder.tsx
- report-template-store.ts
- phase-keys.ts
- telemetry-service.ts
- store-monitoring-page.tsx
- store-analytics-widget.tsx
- report-mail-service.ts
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
- proxy.ts
- smtp.ts
- readOnlyQuery
- schedule-panel.tsx
- package.json
- myeco-ac-section.tsx
- app/globals.css
- CLAUDE.md
- monthly-cost-kpi-card.tsx
- AI_RULES.md - AI Coding Rules
- This is NOT the Next.js you know
- dependencies
- AGENTS.md Agent Guide
- components.json
- device-control.ts
- ref_node_assert
- report-service.ts
- compilerOptions
- dashboard-overview.tsx
- Sembunyikan toko DEMO dari Prioritas Pasang IoT di production
- AI Context - SPARTA Smart Energy Monitor
- mail-settings.ts
- Fakta dari Flask yang dipakai plan ini
- ARCHITECTURE_PLAN.md
- access-rules.ts
- scripts
- getStoreAnalyticsData
- app/layout.tsx
- energy-service.ts
- access.ts
- DESIGN.md - UI/UX Specification
- 📐 Rencana Arsitektur Sistem Monitoring &
- health-service.ts
- Dashboard Shell (Tahap 1) Implementation
- types.ts
- Tahap
- store-service.ts
- breadcrumb.tsx
- workbook-service.ts
- laporan/layout.tsx
- phase-gauge-grid.tsx
- logout/route.ts
- request-params.ts
- check-agent-task-note.mjs
- allowBuilds
- cn
- (dashboard)/layout.tsx
- getTelemetryHistory
- Agent Docs: Skills Matrix, graphify Rule
- Rapikan File Graphify dan Isi Repo
- Ignore graphify-out
- excel/page.tsx
- Non-IoT security hardening
- myeco-service.ts
- Cache per request untuk data toko dan ha
- Store MEP Simulator — Lighting Snap to G
- Tambah skill frontend-design dari sparta
- Sign-out, Ganti Peran, dan security
- SSO redirect loop guard
- Global Constraints
- copy-assets.js
- copy-assets.mjs
- Standardize GitHub Actions Deploy Workfl
- IoT Session Assignment & Multi-Session Architecture
- eslint.config.mjs
- Tombol "Kembali ke SPARTA" di header por
- Tombol "Kembali ke SPARTA" di header portal
- GEMINI.md
- postcss.config.mjs
- device-service.ts
- requireApiAccess
- Portal Akses Role (Admin, Auditor, GS)
- Dashboard streaming dan cache biaya bulanan
- session-invalid/route.ts
- report-builder.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 167 edges
2. `next` - 60 edges
3. `react` - 58 edges
4. `Button()` - 51 edges
5. `WorkbookBuilder()` - 38 edges
6. `requireApiAccess()` - 38 edges
7. `lucide-react` - 38 edges
8. `getTelemetryPool()` - 33 edges
9. `Store` - 33 edges
10. `Input()` - 31 edges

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

## Communities (94 total, 4 thin omitted)

### Community 0 - "button.tsx"
Cohesion: 0.31
Nodes (7): Badge(), badgeVariants, ToggleGroupContext, Toggle(), toggleVariants, @base-ui/react, class-variance-authority

### Community 1 - "report-builder.tsx"
Cohesion: 0.22
Nodes (22): AlertList(), StoreCard(), StoreGallery(), formatRelativeTime(), StoreTable(), DeviceHealthSection(), formatTime(), CountTable() (+14 more)

### Community 2 - "report-template-store.ts"
Cohesion: 0.19
Nodes (23): bad(), dynamic, POST(), file(), queued(), readJson(), writeJson(), sendTemplate() (+15 more)

### Community 3 - "phase-keys.ts"
Cohesion: 0.13
Nodes (31): sensorList(), Task 2: Parser live buffer, Task 8: Buka File Rekaman, combineLiveBuffers(), FIELD_MAP, formatJakartaTime(), isRecord(), MAIN_PHASES (+23 more)

### Community 4 - "telemetry-service.ts"
Cohesion: 0.11
Nodes (22): dynamic, GET(), dynamic, GET(), PZEM Energy Counter Reset / Rollover, SPARTA & Aiven Real Data Integration, Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history), Fix Energy Meter Reset Rollover False Spike (+14 more)

### Community 5 - "store-monitoring-page.tsx"
Cohesion: 0.13
Nodes (27): bufferSyncText(), emptyMessage(), LIVE_METRICS, LiveState, LiveTelemetryChart(), STATE_BADGE, METRIC_CONFIG, TelemetryChart() (+19 more)

### Community 6 - "store-analytics-widget.tsx"
Cohesion: 0.05
Nodes (66): EnergyChart(), EnergyChartType, EnergyLimit, EnergyRow, EnergyUnit, formatAxis(), formatRupiah(), formatUnit() (+58 more)

### Community 7 - "report-mail-service.ts"
Cohesion: 0.16
Nodes (28): bad(), dynamic, POST(), dynamic, load(), MailSettingsPage(), metadata, requireControlAccess() (+20 more)

### Community 8 - "workbook.test.mjs"
Cohesion: 0.24
Nodes (6): mail, schedule(), sheet(), table, template(), workbook()

### Community 9 - "Button"
Cohesion: 0.23
Nodes (19): CaptureControls(), CommandError(), IntervalField(), Open, useCommand(), RecipientGroups(), SettingsSection(), Open (+11 more)

### Community 10 - "perangkat/page.tsx"
Cohesion: 0.20
Nodes (25): DashboardError(), DashboardLoading(), DevicePage(), dynamic, metadata, DevicesPage(), dynamic, metadata (+17 more)

### Community 11 - "workbook-builder.tsx"
Cohesion: 0.17
Nodes (19): newSheet(), CONFIRM_TITLE, emptyTemplate(), readError(), toSpec(), WorkbookBuilder(), open(), post() (+11 more)

### Community 12 - "sheet-surface.tsx"
Cohesion: 0.14
Nodes (29): AppHeader(), noSubscription(), THEME_OPTIONS, ThemeToggle(), initialsOf(), ROLE_LABELS, ShellViewer, signOut() (+21 more)

### Community 13 - "store-service.ts"
Cohesion: 0.20
Nodes (21): currentMembers(), end(), expandBucketRows(), isVirtualDeviceId(), macOf(), macsEverIn(), MAIN_PANELS, MAIN_PHASES (+13 more)

### Community 14 - "energy-index.ts"
Cohesion: 0.12
Nodes (16): Bucket, BUCKET_MS, bucketEnergy(), BucketRow, createEnergyIndex(), loadProfile(), merge(), summary() (+8 more)

### Community 15 - "session-service.ts"
Cohesion: 0.11
Nodes (24): dynamic, GET(), Decisions, Struktur File, Task 7: Halaman Sesi Rekaman, AccessScope, parseSessionId(), getRecordingSessions() (+16 more)

### Community 16 - "sample-count-service.ts"
Cohesion: 0.11
Nodes (40): CountRow, formatCount(), formatCountDate(), formatCountPercent(), HourTable(), SampleCoverageDialog(), SampleCoverageDialogProps, SampleDetail() (+32 more)

### Community 17 - "run"
Cohesion: 0.24
Nodes (9): submit(), Message(), SensorRow(), save(), StoreAssignment(), send(), run(), send() (+1 more)

### Community 18 - "proxy.ts"
Cohesion: 0.31
Nodes (8): anonymousPageTarget(), BOUNCE_COOKIE, BOUNCE_MAX_AGE_SECONDS, contentSecurityPolicy(), httpOrigin(), config, proxy(), route()

### Community 19 - "smtp.ts"
Cohesion: 0.14
Nodes (13): RFC-2047, buildMime(), checkLogin(), Connection, Connectors, encodeWords(), Mail, oneLine() (+5 more)

### Community 20 - "readOnlyQuery"
Cohesion: 0.31
Nodes (4): ROLES, QueryPool, readOnlyQuery(), SESSION_QUERY_TIMEOUT_MS

### Community 21 - "schedule-panel.tsx"
Cohesion: 0.18
Nodes (23): EnergyChartControls(), Check(), Choice, Field(), SelectField(), AddressInput(), MailSettingsForm(), PasswordHelp() (+15 more)

### Community 22 - "package.json"
Cohesion: 0.09
Nodes (31): devDependencies, dotenv@^17.4.2, prettier@^3.8.3, prettier-plugin-tailwindcss@^0.8.0, prisma@^7.9.1, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4 (+23 more)

### Community 23 - "myeco-ac-section.tsx"
Cohesion: 0.13
Nodes (27): dynamic, MonitoringDetailPage(), PageProps, StoreDetail(), StoreDetailFallback(), AXIS, chartTooltip(), clock (+19 more)

### Community 25 - "CLAUDE.md"
Cohesion: 0.08
Nodes (25): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+17 more)

### Community 26 - "monthly-cost-kpi-card.tsx"
Cohesion: 0.14
Nodes (32): AlertBell(), load(), onVisible(), DATE_OPTIONS, GalleryToolbar(), GalleryToolbarProps, STATUS_LABELS, MonthlyCostCard() (+24 more)

### Community 27 - "AI_RULES.md - AI Coding Rules"
Cohesion: 0.16
Nodes (16): Local Commit Enforcement, Required Project Context, Required Task Note, AI_RULES.md - AI Coding Rules, Task Note: Project Governance and Deployment Template, Task Note: Commit Claude Hook Configuration, Agent Task Notes README, Agent Task Note Template (+8 more)

### Community 28 - "This is NOT the Next.js you know"
Cohesion: 0.08
Nodes (24): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+16 more)

### Community 29 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @base-ui/react@^1.6.0, class-variance-authority@^0.7.1, clsx@^2.1.1, leaflet@^1.9.4, lucide-react@^1.27.0, next@16.4.6, pg@^8.23.0 (+15 more)

### Community 30 - "AGENTS.md Agent Guide"
Cohesion: 0.13
Nodes (9): AGENTS.md Agent Guide, Custom Workbook & Scheduled Email Reports, AI_CONTEXT.md Domain & File Map, Store IoT Status Classification (live / historical / unassigned), device_topology Cross-Repo Table Contract, ARCHITECTURE_PLAN.md 3-Pillar Ecosystem, v_toko_sangat_boros Cross-Repo View Contract, CLAUDE.md Claude Code Guide (+1 more)

### Community 31 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 33 - "device-control.ts"
Cohesion: 0.08
Nodes (50): ASSET_DIRS, CONTENT_TYPES, dynamic, POST(), dynamic, POST(), dynamic, POST() (+42 more)

### Community 34 - "ref_node_assert"
Cohesion: 0.14
Nodes (15): DeviceTree(), formatKwh(), SensorList(), buildDeviceTree(), total(), TreeBranch, TreeDevice, TreeSensor (+7 more)

### Community 35 - "report-service.ts"
Cohesion: 0.10
Nodes (29): dynamic, GET(), dynamic, firstReport(), metadata, ReportsPage(), Loaded, shift() (+21 more)

### Community 37 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 39 - "dashboard-overview.tsx"
Cohesion: 0.10
Nodes (37): DashboardKpiSummary(), DashboardKpiSummaryProps, DashboardOverview(), DashboardOverviewProps, MonthlyCostFallback(), MonthlyCostSection(), StoreAnalyticsFallback(), StoreAnalyticsSection() (+29 more)

### Community 40 - "Sembunyikan toko DEMO dari Prioritas Pasang IoT di production"
Cohesion: 0.22
Nodes (8): Changed Files, Context and Sources, Decisions, Lanjutan di sparta-energy, Remaining Work and Risks, Scope, Sembunyikan toko DEMO dari Prioritas Pasang IoT di production, Verification

### Community 41 - "AI Context - SPARTA Smart Energy Monitor"
Cohesion: 0.11
Nodes (17): AI Context - SPARTA Smart Energy Monitoring, Alur IoT dan Flask, Alur Pengguna, Aturan Perhitungan Telemetri, Biaya PLN, Codebase Map, Energi (kWh), Format angka (+9 more)

### Community 42 - "mail-settings.ts"
Cohesion: 0.19
Nodes (13): asRecord(), fail(), isUserId(), MAIL_PROVIDERS, MailProvider, MailSettings, parseGroup(), parseMailSettings() (+5 more)

### Community 43 - "Fakta dari Flask yang dipakai plan ini"
Cohesion: 0.08
Nodes (23): Changed Files, Context and Sources, Pindah fitur Smart Energy Meter ke portal: Tahap 1, Remaining Work and Risks, Scope, Verification, Alamat API Flask dan cache status capture, Changed Files (+15 more)

### Community 44 - "ARCHITECTURE_PLAN.md"
Cohesion: 0.26
Nodes (15): better-auth Shared SSO, DB 1 sparta_energy (stores, users, audits), DB 2 energy_meter (devices, telemetry, history), Environment Variables Specification, ESP32 Sensor MQTT Telemetry Ingestion, Interactive Map View (Leaflet), Real-Time 3-Phase Live Gauge Mode, smart-energy-meter-vps (IoT Telemetry Ingestion Engine) (+7 more)

### Community 45 - "access-rules.ts"
Cohesion: 0.44
Nodes (8): Task 1: Aturan role dan lingkup (modul murni, TDD), isRole(), isValidInternalToken(), parseDeviceIds(), PortalDecision, portalDecision(), resolveRole(), scopeFor()

### Community 46 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:agent-note, copy:assets, dev, format, lint, prisma:generate (+8 more)

### Community 47 - "getStoreAnalyticsData"
Cohesion: 0.08
Nodes (36): dynamic, GET(), dynamic, metadata, MonitoringPage(), DashboardPage(), dynamic, StoreGalleryProps (+28 more)

### Community 48 - "app/layout.tsx"
Cohesion: 0.22
Nodes (11): fontMono, geist, metadata, RootLayout(), isTypingTarget(), ThemeHotkey(), onKeyDown(), ThemeProvider() (+3 more)

### Community 49 - "energy-service.ts"
Cohesion: 0.12
Nodes (20): TopologyMap, EnergyIndex, EnergyState, getEnergyIndex(), getEnergyIndexWithin(), lastId(), lastReplay(), PHASE_SQL (+12 more)

### Community 50 - "access.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), dynamic, loadSessions(), metadata, SessionsPage(), getAssignedDeviceIds(), getRequestAccess (+9 more)

### Community 51 - "DESIGN.md - UI/UX Specification"
Cohesion: 0.21
Nodes (10): DESIGN.md - UI/UX Specification, Multi-Utility & AI Cost Prediction Roadmap, Store Monitoring Detail Page (/monitoring/[storeId]), Overview Gallery Toko (/), Alfamart Store Card (3-column grid), Task Note: Initialize Product Context, checkAgentTaskNote checker (scripts/check-agent-task-note.mjs), SPARTA Brand CSS Tokens (oklch primary) (+2 more)

### Community 52 - "📐 Rencana Arsitektur Sistem Monitoring &"
Cohesion: 0.14
Nodes (14): 🏗️ 1. Struktur Ekosistem (3 Proyek Terpisah), 🔗 2. Strategi Dual Database (Isolasi & Sinkronisasi), ⚙️ 3. Alur Penugasan Toko & Sesi Rekaman IoT, 🔑 4. Spesifikasi Environment Variables (`.env`), 🧩 5. Lapisan Akses Data di `smart-energy-monitoring`, 🚚 6. Riwayat Keputusan Infrastruktur, 📜 7. Kontrak View Antar-Repo (DB 1), `device_topology` (DB 2) (+6 more)

### Community 53 - "health-service.ts"
Cohesion: 0.11
Nodes (25): ALERT_LIMITS, AlertDevice, AlertKind, AlertSensor, computeAlerts(), CRITICAL, deviceAlerts(), fmt() (+17 more)

### Community 56 - "Dashboard Shell (Tahap 1) Implementation"
Cohesion: 0.27
Nodes (12): AdminShell Collapsible Sidebar Layout, Task Note: Install shadcn Components & Setup Mock Data, Task Note: AdminShell Layout Setup, Task Note: Overview Gallery Toko Setup, Dashboard Shell (Tahap 1) Implementation Plan, AdminShell / AppSidebar / AppHeader / BreadcrumbNav / ThemeToggle, CircularGauge SVG Arc Component, lib/mock-data.ts (MOCK_STORES, getMockStore, getMockTelemetry) (+4 more)

### Community 57 - "types.ts"
Cohesion: 0.08
Nodes (18): SessionSelectorProps, StoreMonitoringPageProps, Bugfix: Hydration & Base UI Button, Sidebar Active Indicator and Modern Hover, Dynamic 7-Day Energy Trend Navigation, DailyConsumption interface, Store Analytics Widget with Load Profile, getStoreAnalyticsData() (+10 more)

### Community 58 - "Tahap"
Cohesion: 0.15
Nodes (12): Aturan tetap, Index, Keputusan fitur, M0. Keamanan Flask (project Flask, sebelum kontrol apa pun), M1. Baca-saja (project portal, tidak menunggu M0), M2. Kontrol rekaman dan sesi (setelah M0), M3. Pengaturan perangkat dan sensor, M4. Pensiun dashboard lama (+4 more)

### Community 60 - "store-service.ts"
Cohesion: 0.13
Nodes (19): dynamic, GET(), Dual-Database Architecture (sparta_energy + energy_meter), SPARTA Energy DB (stores, audits), Remove Hardcoded DB Secrets, requireInternalAccess(), createPoolConfig(), getSpartaPool() (+11 more)

### Community 63 - "breadcrumb.tsx"
Cohesion: 0.40
Nodes (9): BreadcrumbNav(), ROUTE_LABELS, Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage() (+1 more)

### Community 64 - "workbook-service.ts"
Cohesion: 0.10
Nodes (40): dynamic, POST(), dynamic, POST(), Preview, readJsonBody(), MAX_REPORT_DAYS, buildPreview() (+32 more)

### Community 66 - "laporan/layout.tsx"
Cohesion: 0.17
Nodes (13): dynamic, POST(), isSubscribed(), ReportsLayout(), ReportNav(), Backlog, Laporan email untuk GS, hanya toko miliknya, Query energi tanpa membaca seluruh `history` (+5 more)

### Community 67 - "phase-gauge-grid.tsx"
Cohesion: 0.29
Nodes (8): CircularGauge(), CircularGaugeProps, getPhaseColor(), PhaseGaugeGrid(), PhaseGaugeGridProps, SVG Circular Gauge Setup, PhaseData, Recharts

### Community 68 - "logout/route.ts"
Cohesion: 0.26
Nodes (9): AccessDeniedPage(), metadata, dynamic, POST(), DEV_ROLE_COOKIE, SESSION_COOKIE, spartaUrl(), clearSessionCookie() (+1 more)

### Community 69 - "request-params.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), dynamic, GET(), dynamic, GET(), HistoryParams, isIsoDate() (+8 more)

### Community 70 - "check-agent-task-note.mjs"
Cohesion: 0.29
Nodes (6): Agent Task Note Pre-Commit Guard, Ignore Scratch Files and Update Gitignore, .gitignore, checkAgentTaskNote(), isExempt(), isTaskNote()

### Community 71 - "allowBuilds"
Cohesion: 0.22
Nodes (8): pnpm allowBuilds (sharp, prisma, @prisma/engines), allowBuilds, msw, prisma, @prisma/engines, sharp, unrs-resolver, packages

### Community 72 - "cn"
Cohesion: 0.09
Nodes (46): AppSidebar(), dashboardItem, NavGroup, navGroups, NavItem, NavItemButton(), Logo(), LogoProps (+38 more)

### Community 73 - "(dashboard)/layout.tsx"
Cohesion: 0.29
Nodes (9): DashboardLayout(), AccessCheckFailed(), AdminShell(), SidebarInset(), Fetch, revokeSpartaSession(), ROLE_SWITCH_ROLES, roleSwitchUrl() (+1 more)

### Community 74 - "getTelemetryHistory"
Cohesion: 0.31
Nodes (8): August 28 MQTT Topic Format Migration, history table (session captures), raw_combined CTE for Phase Grouping, telemetry table (15-min background monitoring), Fix Weekly Energy kWh Calculation and Telemetry Integration, Normalize Phase Mapping to Eliminate Weekly Chart Disparity, Fix GROUP BY Aggregate Function Error in Sensor Query, getTelemetryHistory()

### Community 75 - "Agent Docs: Skills Matrix, graphify Rule"
Cohesion: 0.25
Nodes (7): Agent Docs: Skills Matrix, graphify Rules, and Project Context, Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Verification

### Community 76 - "Rapikan File Graphify dan Isi Repo"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Rapikan File Graphify dan Isi Repo, Remaining Work and Risks, Scope, Verification

### Community 77 - "Ignore graphify-out"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Ignore graphify-out, Remaining Work and Risks, Scope, Verification

### Community 78 - "excel/page.tsx"
Cohesion: 0.19
Nodes (13): dynamic, formatTime(), loadSaved(), metadata, NOTHING, runText(), Saved, WorkbookPage() (+5 more)

### Community 79 - "Non-IoT security hardening"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Non-IoT security hardening, Remaining Work and Risks, Scope, Verification

### Community 80 - "myeco-service.ts"
Cohesion: 0.06
Nodes (71): dynamic, GET(), register(), jakartaDate(), jakartaRange(), jakartaToday(), appendSample(), createMyEcoArchive() (+63 more)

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

### Community 88 - "copy-assets.js"
Cohesion: 0.29
Nodes (4): fs, destDir, srcDir, path

### Community 89 - "copy-assets.mjs"
Cohesion: 0.22
Nodes (6): Clean copy-assets Scripts, __dirname, __filename, destDir, srcDir, possibleSrcDirs

### Community 90 - "Standardize GitHub Actions Deploy Workfl"
Cohesion: 0.40
Nodes (5): Dokploy Webhook CI/CD Deploy, Smart-Energy-Meter-Vps project, sparta-energy project, Standardize GitHub Actions Deploy Workflow, .github/workflows/deploy.yml

### Community 91 - "IoT Session Assignment & Multi-Session Architecture"
Cohesion: 0.18
Nodes (6): IoT Session Assignment & Multi-Session Architecture, IotAuditSession model (store_id, device_id, start/end time), Dual-Database Integration Architecture, 3-Pillar Ecosystem (sparta-energy, smart-energy-meter-vps, smart-energy-monitoring), smart-energy-meter-vps (sister project), sparta-energy (sister project)

### Community 92 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 94 - "Tombol "Kembali ke SPARTA" di header por"
Cohesion: 0.40
Nodes (4): Desain, Di luar cakupan, Latar belakang, Tombol "Kembali ke SPARTA" di header portal

### Community 95 - "Tombol "Kembali ke SPARTA" di header portal"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Tombol "Kembali ke SPARTA" di header portal, Verification

### Community 101 - "device-service.ts"
Cohesion: 0.19
Nodes (18): Aiven to Biznet VPS PostgreSQL Migration, isCaptureStalled(), parseWibTimestamp(), getTelemetryPool(), deviceKind(), readLastRecordTimes(), DeviceRow, IDLE_CAPTURE (+10 more)

### Community 102 - "requireApiAccess"
Cohesion: 0.13
Nodes (22): dynamic, GET(), dynamic, GET(), dynamic, GET(), Changed Files, Task 5: Data record sesi dan route-nya (+14 more)

### Community 103 - "Portal Akses Role (Admin, Auditor, GS)"
Cohesion: 0.29
Nodes (6): Context and Sources, Decisions, Portal Akses Role (Admin, Auditor, GS), Remaining Work and Risks, Scope, Verification

### Community 104 - "Dashboard streaming dan cache biaya bulanan"
Cohesion: 0.29
Nodes (6): Context and Sources, Dashboard streaming dan cache biaya bulanan, Decisions, Remaining Work and Risks, Scope, Verification

### Community 105 - "session-invalid/route.ts"
Cohesion: 0.47
Nodes (4): dynamic, GET(), SESSION_DENIED_PATH, relativeRedirect()

### Community 108 - "report-builder.tsx"
Cohesion: 0.12
Nodes (28): isNumeric(), ReportBuilder(), downloadExcel(), fileName(), load(), StoreChoice, BulkDownload(), download() (+20 more)

## Ambiguous Edges - Review These
- `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)` → `Dual-Database Architecture (sparta_energy + energy_meter)`  [AMBIGUOUS]
  docs/agent-notes/2026-08-21-1013-sparta-aiven-real-data-integration.md · relation: conceptually_related_to

## Knowledge Gaps
- **10 isolated node(s):** `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `getTelemetryChartData`, `Custom Workbook & Scheduled Email Reports`, `Store IoT Status Classification (live / historical / unassigned)` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 575 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `device-control.ts` to `report-builder.tsx`, `report-template-store.ts`, `telemetry-service.ts`, `store-analytics-widget.tsx`, `report-mail-service.ts`, `Button`, `perangkat/page.tsx`, `workbook-builder.tsx`, `session-service.ts`, `proxy.ts`, `schedule-panel.tsx`, `package.json`, `myeco-ac-section.tsx`, `monthly-cost-kpi-card.tsx`, `dependencies`, `ref_node_assert`, `report-service.ts`, `dashboard-overview.tsx`, `getStoreAnalyticsData`, `app/layout.tsx`, `access.ts`, `store-service.ts`, `breadcrumb.tsx`, `workbook-service.ts`, `laporan/layout.tsx`, `logout/route.ts`, `request-params.ts`, `cn`, `(dashboard)/layout.tsx`, `excel/page.tsx`, `myeco-service.ts`, `requireApiAccess`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **What connects `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `getTelemetryChartData` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `phase-keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13076923076923078 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Button` to `button.tsx`, `report-builder.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `perangkat/page.tsx`, `workbook-builder.tsx`, `sheet-surface.tsx`, `sample-count-service.ts`, `schedule-panel.tsx`, `package.json`, `myeco-ac-section.tsx`, `monthly-cost-kpi-card.tsx`, `dependencies`, `dashboard-overview.tsx`, `getStoreAnalyticsData`, `app/layout.tsx`, `access.ts`, `health-service.ts`, `store-service.ts`, `breadcrumb.tsx`, `cn`, `device-service.ts`, `report-builder.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `telemetry-service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11290322580645161 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `button.tsx`, `report-builder.tsx`, `laporan/layout.tsx`, `phase-gauge-grid.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `dashboard-overview.tsx`, `Button`, `perangkat/page.tsx`, `(dashboard)/layout.tsx`, `sheet-surface.tsx`, `workbook-builder.tsx`, `app/layout.tsx`, `sample-count-service.ts`, `schedule-panel.tsx`, `myeco-ac-section.tsx`, `monthly-cost-kpi-card.tsx`, `breadcrumb.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)` and `Dual-Database Architecture (sparta_energy + energy_meter)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._