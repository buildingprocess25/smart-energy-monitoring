# Graph Report - smart-energy-monitoring  (2026-12-01)

## Corpus Check
- 313 files · ~149,651 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 9, .ico 2, .example 1)

## Summary
- 2008 nodes · 6146 edges · 89 communities (84 shown, 5 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 228 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `150d66c1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session-table.tsx
- dashboard-overview.tsx
- report-mail-service.ts
- phase-keys.ts
- telemetry-service.ts
- store-monitoring-page.tsx
- store-analytics-widget.tsx
- cn()
- workbook.ts
- workbook-builder.tsx
- perangkat/page.tsx
- store-gallery.tsx
- sheet-surface.tsx
- store-service.ts
- device-service.ts
- session-service.ts
- sample-count-service.ts
- jakartaDate()
- energy-index.ts
- smtp.ts
- monthly-cost-kpi-card.tsx
- live-buffer-service.ts
- package.json
- myeco-ac-section.tsx
- myeco-service.ts
- CLAUDE.md
- monthly-cost-kpi-card.tsx
- AI_RULES.md - AI Coding Rules
- This is NOT the Next.js you know
- dependencies
- AGENTS.md Agent Guide
- components.json
- pools.ts
- device-control.ts
- Portal Akses Role (Admin, Auditor, GS)
- report-service.ts
- next
- compilerOptions
- Store Analytics Widget with Load Profile
- myeco.test.mjs
- Sembunyikan toko DEMO dari Prioritas Pasang IoT di production
- AI Context - SPARTA Smart Energy Monitor
- mail-settings.ts
- jakarta-range.ts
- ARCHITECTURE_PLAN.md
- Integrasi 12 Toko Sangat Boros
- scripts
- app/globals.css
- app/layout.tsx
- energy-service.ts
- myeco.ts
- DESIGN.md - UI/UX Specification
- 📐 Rencana Arsitektur Sistem Monitoring &
- health-service.ts
- ref_node_assert
- device-tree-service.ts
- Dashboard Shell (Tahap 1) Implementation
- [storeId]/page.tsx
- Tahap
- store-service.ts
- session-records.ts
- breadcrumb.tsx
- excel/page.tsx
- phase-gauge-grid.tsx
- check-agent-task-note.mjs
- allowBuilds
- (dashboard)/layout.tsx
- Pindah fitur Smart Energy Meter ke portal: Tahap 1
- Agent Docs: Skills Matrix, graphify Rule
- Rapikan File Graphify dan Isi Repo
- Ignore graphify-out
- Non-IoT security hardening
- Cache per request untuk data toko dan ha
- Store MEP Simulator — Lighting Snap to G
- Tambah skill frontend-design dari sparta
- Sign-out, Ganti Peran, dan security
- Global Constraints
- getStoreAnalyticsData
- copy-assets.js
- copy-assets.mjs
- Standardize GitHub Actions Deploy Workfl
- IoT Session Assignment & Multi-Session Architecture
- eslint.config.mjs
- Fakta dari Flask yang dipakai plan ini
- Tombol "Kembali ke SPARTA" di header por
- GEMINI.md
- next.config.ts
- postcss.config.mjs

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

## Communities (89 total, 5 thin omitted)

### Community 0 - "session-table.tsx"
Cohesion: 0.27
Nodes (17): DeviceHealthSection(), formatTime(), CountTable(), formatDate(), formatKwh(), SangatBorosPriority(), DATE_OPTIONS, formatEpoch() (+9 more)

### Community 1 - "dashboard-overview.tsx"
Cohesion: 0.09
Nodes (46): AccessDeniedPage(), metadata, DashboardKpiSummary(), DashboardKpiSummaryProps, DashboardOverview(), DashboardOverviewProps, MonthlyCostFallback(), MonthlyCostSection() (+38 more)

### Community 2 - "report-mail-service.ts"
Cohesion: 0.13
Nodes (46): bad(), dynamic, POST(), bad(), dynamic, POST(), dynamic, load() (+38 more)

### Community 3 - "phase-keys.ts"
Cohesion: 0.20
Nodes (23): sensorList(), Remaining Work and Risks, Task 2: Parser live buffer, combineLiveBuffers(), FIELD_MAP, isRecord(), MAIN_PHASES, parseLiveBuffer() (+15 more)

### Community 4 - "telemetry-service.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, GET(), PZEM Energy Counter Reset / Rollover, SPARTA & Aiven Real Data Integration, Fix Energy Meter Reset Rollover False Spike, getAivenPool (+18 more)

### Community 5 - "store-monitoring-page.tsx"
Cohesion: 0.12
Nodes (30): bufferSyncText(), emptyMessage(), LIVE_METRICS, LiveState, LiveTelemetryChart(), STATE_BADGE, SessionSelectorProps, StoreMonitoringPageProps (+22 more)

### Community 6 - "store-analytics-widget.tsx"
Cohesion: 0.06
Nodes (69): EnergyChart(), EnergyChartControls(), EnergyChartType, EnergyLimit, EnergyRow, EnergyUnit, formatAxis(), formatRupiah() (+61 more)

### Community 7 - "cn()"
Cohesion: 0.10
Nodes (41): AppSidebar(), NavItemButton(), Logo(), LogoProps, AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage() (+33 more)

### Community 8 - "workbook.ts"
Cohesion: 0.08
Nodes (49): dynamic, POST(), dynamic, POST(), Loaded, Preview, TemplateView, Backlog (+41 more)

### Community 9 - "workbook-builder.tsx"
Cohesion: 0.05
Nodes (103): CaptureControls(), submit(), CommandError(), IntervalField(), Open, Message(), SensorRow(), save() (+95 more)

### Community 10 - "perangkat/page.tsx"
Cohesion: 0.21
Nodes (23): DashboardError(), DashboardLoading(), DevicePage(), dynamic, metadata, DevicesPage(), dynamic, metadata (+15 more)

### Community 11 - "store-gallery.tsx"
Cohesion: 0.15
Nodes (23): dynamic, metadata, MonitoringPage(), DashboardPage(), dynamic, StoreGallery(), StoreGalleryProps, NoAssignedDevices() (+15 more)

### Community 12 - "sheet-surface.tsx"
Cohesion: 0.12
Nodes (33): AppHeader(), dashboardItem, NavGroup, navGroups, NavItem, noSubscription(), THEME_OPTIONS, ThemeToggle() (+25 more)

### Community 13 - "store-service.ts"
Cohesion: 0.21
Nodes (19): currentMembers(), end(), expandBucketRows(), macOf(), macsEverIn(), MAIN_PANELS, MAIN_PHASES, parseNotes() (+11 more)

### Community 14 - "device-service.ts"
Cohesion: 0.14
Nodes (15): Decisions, Task 5: Data record sesi dan route-nya, isCaptureStalled(), parseWibTimestamp(), QueryClient, QueryPool, readOnlyQuery(), SESSION_QUERY_TIMEOUT_MS (+7 more)

### Community 15 - "session-service.ts"
Cohesion: 0.16
Nodes (18): dynamic, GET(), getRecordingSessions(), getSessionRecords(), loadSessionRows(), MAX_SESSION_RECORDS, SessionListRow, SessionMetaRow (+10 more)

### Community 16 - "sample-count-service.ts"
Cohesion: 0.07
Nodes (56): dynamic, GET(), dynamic, GET(), dynamic, GET(), CountRow, formatCount() (+48 more)

### Community 17 - "jakartaDate()"
Cohesion: 0.22
Nodes (17): jakartaDate(), createMyEcoArchive(), MyEcoArchive, PowerSample, averageSamples(), datesBetween(), decodeSamples(), encodeSamples() (+9 more)

### Community 18 - "energy-index.ts"
Cohesion: 0.12
Nodes (16): Bucket, BUCKET_MS, bucketEnergy(), BucketRow, createEnergyIndex(), loadProfile(), merge(), summary() (+8 more)

### Community 19 - "smtp.ts"
Cohesion: 0.09
Nodes (19): RFC-2047, buildMime(), checkLogin(), Connection, Connectors, encodeWords(), Mail, oneLine() (+11 more)

### Community 20 - "monthly-cost-kpi-card.tsx"
Cohesion: 0.21
Nodes (18): AlertBell(), load(), onVisible(), AlertList(), DATE_OPTIONS, MonthlyCostCard(), Sheet(), SheetContent() (+10 more)

### Community 21 - "live-buffer-service.ts"
Cohesion: 0.17
Nodes (17): dynamic, GET(), dynamic, GET(), scopeKey(), DeviceStatus, isRecord(), parseBufferSync() (+9 more)

### Community 22 - "package.json"
Cohesion: 0.08
Nodes (33): react-leaflet@^5.0.0, devDependencies, dotenv@^17.4.2, prettier@^3.8.3, prettier-plugin-tailwindcss@^0.8.0, prisma@^7.9.1, shadcn@^4.23.0, tailwindcss@^4 (+25 more)

### Community 23 - "myeco-ac-section.tsx"
Cohesion: 0.16
Nodes (22): AXIS, chartTooltip(), clock, dayClock, dayHour, dayLabel(), Grid(), HistoryChart() (+14 more)

### Community 24 - "myeco-service.ts"
Cohesion: 0.19
Nodes (18): dynamic, GET(), register(), findMyEcoStore(), MeterReading, isPowerRange(), nextDelay(), POWER_RANGES (+10 more)

### Community 25 - "CLAUDE.md"
Cohesion: 0.08
Nodes (25): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+17 more)

### Community 26 - "monthly-cost-kpi-card.tsx"
Cohesion: 0.27
Nodes (14): GalleryToolbar(), STATUS_LABELS, SessionSelector(), SelectContent(), SelectGroup(), SelectItem(), SelectLabel(), SelectScrollDownButton() (+6 more)

### Community 27 - "AI_RULES.md - AI Coding Rules"
Cohesion: 0.16
Nodes (16): Local Commit Enforcement, Required Project Context, Required Task Note, AI_RULES.md - AI Coding Rules, Task Note: Project Governance and Deployment Template, Task Note: Commit Claude Hook Configuration, Agent Task Notes README, Agent Task Note Template (+8 more)

### Community 28 - "This is NOT the Next.js you know"
Cohesion: 0.08
Nodes (24): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+16 more)

### Community 29 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @base-ui/react@^1.6.0, class-variance-authority@^0.7.1, clsx@^2.1.1, leaflet@^1.9.4, lucide-react@^1.27.0, next@16.4.6, pg@^8.23.0 (+14 more)

### Community 30 - "AGENTS.md Agent Guide"
Cohesion: 0.13
Nodes (9): AGENTS.md Agent Guide, Custom Workbook & Scheduled Email Reports, AI_CONTEXT.md Domain & File Map, Store IoT Status Classification (live / historical / unassigned), device_topology Cross-Repo Table Contract, ARCHITECTURE_PLAN.md 3-Pillar Ecosystem, v_toko_sangat_boros Cross-Repo View Contract, CLAUDE.md Claude Code Guide (+1 more)

### Community 31 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 32 - "pools.ts"
Cohesion: 0.33
Nodes (6): Dual-Database Architecture (sparta_energy + energy_meter), Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history), SPARTA Energy DB (stores, audits), Remove Hardcoded DB Secrets, createPoolConfig(), POOL_STATEMENT_TIMEOUT_MS

### Community 33 - "device-control.ts"
Cohesion: 0.07
Nodes (55): dynamic, POST(), dynamic, POST(), dynamic, POST(), Alamat API Flask dan cache status capture, Changed Files (+47 more)

### Community 34 - "Portal Akses Role (Admin, Auditor, GS)"
Cohesion: 0.29
Nodes (6): Context and Sources, Decisions, Portal Akses Role (Admin, Auditor, GS), Remaining Work and Risks, Scope, Verification

### Community 35 - "report-service.ts"
Cohesion: 0.11
Nodes (28): dynamic, GET(), dynamic, firstReport(), metadata, ReportsPage(), shift(), getRequestScope() (+20 more)

### Community 36 - "next"
Cohesion: 0.08
Nodes (47): dynamic, GET(), dynamic, GET(), dynamic, POST(), dynamic, GET() (+39 more)

### Community 37 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 38 - "Store Analytics Widget with Load Profile"
Cohesion: 0.32
Nodes (4): Dynamic 7-Day Energy Trend Navigation, DailyConsumption interface, Store Analytics Widget with Load Profile, getStoreAnalyticsData()

### Community 39 - "myeco.test.mjs"
Cohesion: 0.15
Nodes (12): createMyEcoClient(), body(), getToken(), requestToken(), send(), MyEcoClientOptions, MyEcoError, MyEcoErrorKind (+4 more)

### Community 40 - "Sembunyikan toko DEMO dari Prioritas Pasang IoT di production"
Cohesion: 0.22
Nodes (8): Changed Files, Context and Sources, Decisions, Lanjutan di sparta-energy, Remaining Work and Risks, Scope, Sembunyikan toko DEMO dari Prioritas Pasang IoT di production, Verification

### Community 41 - "AI Context - SPARTA Smart Energy Monitor"
Cohesion: 0.11
Nodes (17): AI Context - SPARTA Smart Energy Monitoring, Alur IoT dan Flask, Alur Pengguna, Aturan Perhitungan Telemetri, Biaya PLN, Codebase Map, Energi (kWh), Format angka (+9 more)

### Community 42 - "mail-settings.ts"
Cohesion: 0.15
Nodes (18): asRecord(), fail(), isUserId(), MAIL_PROVIDERS, MailProvider, MailSettings, parseGroup(), parseMailSettings() (+10 more)

### Community 43 - "jakarta-range.ts"
Cohesion: 0.25
Nodes (5): JAKARTA_OFFSET_MS, jakartaToday(), appendSample(), createMyEcoState(), createSharedFetch()

### Community 44 - "ARCHITECTURE_PLAN.md"
Cohesion: 0.26
Nodes (15): better-auth Shared SSO, DB 1 sparta_energy (stores, users, audits), DB 2 energy_meter (devices, telemetry, history), Environment Variables Specification, ESP32 Sensor MQTT Telemetry Ingestion, Interactive Map View (Leaflet), Real-Time 3-Phase Live Gauge Mode, smart-energy-meter-vps (IoT Telemetry Ingestion Engine) (+7 more)

### Community 45 - "Integrasi 12 Toko Sangat Boros"
Cohesion: 0.29
Nodes (6): Context and Sources, Decisions, Integrasi 12 Toko Sangat Boros, Remaining Work and Risks, Scope, Verification

### Community 46 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:agent-note, copy:assets, dev, format, lint, prisma:generate (+8 more)

### Community 48 - "app/layout.tsx"
Cohesion: 0.18
Nodes (12): fontMono, geist, metadata, RootLayout(), isTypingTarget(), ThemeHotkey(), onKeyDown(), ThemeProvider() (+4 more)

### Community 49 - "energy-service.ts"
Cohesion: 0.14
Nodes (21): Aiven to Biznet VPS PostgreSQL Migration, getTelemetryPool(), TopologyMap, EnergyIndex, EnergyState, lastId(), lastReplay(), PHASE_SQL (+13 more)

### Community 50 - "myeco.ts"
Cohesion: 0.16
Nodes (19): dailyUsage(), DayUsage, hourlyUsage(), HourUsage, isRecord(), listIn(), Log, MeterState (+11 more)

### Community 51 - "DESIGN.md - UI/UX Specification"
Cohesion: 0.21
Nodes (10): DESIGN.md - UI/UX Specification, Multi-Utility & AI Cost Prediction Roadmap, Store Monitoring Detail Page (/monitoring/[storeId]), Overview Gallery Toko (/), Alfamart Store Card (3-column grid), Task Note: Initialize Product Context, checkAgentTaskNote checker (scripts/check-agent-task-note.mjs), SPARTA Brand CSS Tokens (oklch primary) (+2 more)

### Community 52 - "📐 Rencana Arsitektur Sistem Monitoring &"
Cohesion: 0.14
Nodes (14): 🏗️ 1. Struktur Ekosistem (3 Proyek Terpisah), 🔗 2. Strategi Dual Database (Isolasi & Sinkronisasi), ⚙️ 3. Alur Penugasan Toko & Sesi Rekaman IoT, 🔑 4. Spesifikasi Environment Variables (`.env`), 🧩 5. Lapisan Akses Data di `smart-energy-monitoring`, 🚚 6. Riwayat Keputusan Infrastruktur, 📜 7. Kontrak View Antar-Repo (DB 1), `device_topology` (DB 2) (+6 more)

### Community 53 - "health-service.ts"
Cohesion: 0.10
Nodes (27): dynamic, GET(), ALERT_LIMITS, AlertDevice, AlertKind, AlertSensor, computeAlerts(), CRITICAL (+19 more)

### Community 55 - "device-tree-service.ts"
Cohesion: 0.27
Nodes (9): DeviceTree(), formatKwh(), SensorList(), buildDeviceTree(), total(), TreeBranch, TreeDevice, TreeSensor (+1 more)

### Community 56 - "Dashboard Shell (Tahap 1) Implementation"
Cohesion: 0.27
Nodes (12): AdminShell Collapsible Sidebar Layout, Task Note: Install shadcn Components & Setup Mock Data, Task Note: AdminShell Layout Setup, Task Note: Overview Gallery Toko Setup, Dashboard Shell (Tahap 1) Implementation Plan, AdminShell / AppSidebar / AppHeader / BreadcrumbNav / ThemeToggle, CircularGauge SVG Arc Component, lib/mock-data.ts (MOCK_STORES, getMockStore, getMockTelemetry) (+4 more)

### Community 57 - "[storeId]/page.tsx"
Cohesion: 0.17
Nodes (10): dynamic, MonitoringDetailPage(), PageProps, StoreDetail(), StoreDetailFallback(), StoreHero(), StoreMonitoringPage(), Monitoring Detail Page Setup (+2 more)

### Community 58 - "Tahap"
Cohesion: 0.15
Nodes (12): Aturan tetap, Index, Keputusan fitur, M0. Keamanan Flask (project Flask, sebelum kontrol apa pun), M1. Baca-saja (project portal, tidak menunggu M0), M2. Kontrol rekaman dan sesi (setelah M0), M3. Pengaturan perangkat dan sensor, M4. Pensiun dashboard lama (+4 more)

### Community 60 - "store-service.ts"
Cohesion: 0.19
Nodes (15): EnergyTotal, getEnergyIndexWithin(), CaptureReport, getIotDeviceDataList, IotDeviceData, LatestRow, loadCaptureStatus, loadEnergyIndex() (+7 more)

### Community 61 - "session-records.ts"
Cohesion: 0.24
Nodes (9): formatJakartaTime(), energyDeltaKwh(), groupSessionRows(), HistoryRow, num(), summarizeSession(), toChartData(), SessionSummaryStats (+1 more)

### Community 63 - "breadcrumb.tsx"
Cohesion: 0.40
Nodes (9): BreadcrumbNav(), ROUTE_LABELS, Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage() (+1 more)

### Community 66 - "excel/page.tsx"
Cohesion: 0.29
Nodes (9): dynamic, formatTime(), loadSaved(), metadata, NOTHING, runText(), Saved, WorkbookPage() (+1 more)

### Community 67 - "phase-gauge-grid.tsx"
Cohesion: 0.26
Nodes (8): CircularGauge(), CircularGaugeProps, getPhaseColor(), PhaseGaugeGrid(), PhaseGaugeGridProps, SVG Circular Gauge Setup, PhaseData, Recharts

### Community 70 - "check-agent-task-note.mjs"
Cohesion: 0.29
Nodes (6): Agent Task Note Pre-Commit Guard, Ignore Scratch Files and Update Gitignore, .gitignore, checkAgentTaskNote(), isExempt(), isTaskNote()

### Community 71 - "allowBuilds"
Cohesion: 0.22
Nodes (8): pnpm allowBuilds (sharp, prisma, @prisma/engines), allowBuilds, msw, prisma, @prisma/engines, sharp, unrs-resolver, packages

### Community 73 - "(dashboard)/layout.tsx"
Cohesion: 0.06
Nodes (41): dynamic, POST(), dynamic, GET(), DashboardLayout(), AccessCheckFailed(), AdminShell(), SidebarInset() (+33 more)

### Community 74 - "Pindah fitur Smart Energy Meter ke portal: Tahap 1"
Cohesion: 0.33
Nodes (5): Changed Files, Context and Sources, Pindah fitur Smart Energy Meter ke portal: Tahap 1, Scope, Verification

### Community 75 - "Agent Docs: Skills Matrix, graphify Rule"
Cohesion: 0.25
Nodes (7): Agent Docs: Skills Matrix, graphify Rules, and Project Context, Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Verification

### Community 76 - "Rapikan File Graphify dan Isi Repo"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Rapikan File Graphify dan Isi Repo, Remaining Work and Risks, Scope, Verification

### Community 77 - "Ignore graphify-out"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Ignore graphify-out, Remaining Work and Risks, Scope, Verification

### Community 79 - "Non-IoT security hardening"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Non-IoT security hardening, Remaining Work and Risks, Scope, Verification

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

### Community 86 - "Global Constraints"
Cohesion: 0.25
Nodes (7): Global Constraints, Portal Akses Role Implementation Plan, Task 2: Akses per request, Task 3: Penyaringan di service, Task 4: Proxy dan route API, Task 5: Halaman dan tampilan, Task 6: Verifikasi dan dokumen

### Community 87 - "getStoreAnalyticsData"
Cohesion: 0.11
Nodes (16): August 28 MQTT Topic Format Migration, history table (session captures), raw_combined CTE for Phase Grouping, telemetry table (15-min background monitoring), Fix Weekly Energy kWh Calculation and Telemetry Integration, Normalize Phase Mapping to Eliminate Weekly Chart Disparity, Fix GROUP BY Aggregate Function Error in Sensor Query, Context and Sources (+8 more)

### Community 88 - "copy-assets.js"
Cohesion: 0.29
Nodes (4): fs, destDir, srcDir, path

### Community 89 - "copy-assets.mjs"
Cohesion: 0.17
Nodes (7): ASSET_DIRS, CONTENT_TYPES, __dirname, __filename, destDir, srcDir, possibleSrcDirs

### Community 90 - "Standardize GitHub Actions Deploy Workfl"
Cohesion: 0.40
Nodes (5): Dokploy Webhook CI/CD Deploy, Smart-Energy-Meter-Vps project, sparta-energy project, Standardize GitHub Actions Deploy Workflow, .github/workflows/deploy.yml

### Community 91 - "IoT Session Assignment & Multi-Session Architecture"
Cohesion: 0.10
Nodes (9): IoT Session Assignment & Multi-Session Architecture, IotAuditSession model (store_id, device_id, start/end time), Dual-Database Integration Architecture, 3-Pillar Ecosystem (sparta-energy, smart-energy-meter-vps, smart-energy-monitoring), Integrate Real Leaflet Mapping, MOCK_AUDIT_SESSIONS, MOCK_STORES, smart-energy-meter-vps (sister project) (+1 more)

### Community 92 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 93 - "Fakta dari Flask yang dipakai plan ini"
Cohesion: 0.13
Nodes (18): Fakta dari Flask yang dipakai plan ini, Global Constraints, Jaminan untuk Alur IoT, Pindah Fitur Smart Energy Meter ke Portal: Tahap 1 (Fitur Baca), Struktur File, Tahap 2 (garis besar, dibuat sebagai plan terpisah), Task 1: Modul fase bersama, Task 3: Route live per toko (+10 more)

### Community 94 - "Tombol "Kembali ke SPARTA" di header por"
Cohesion: 0.40
Nodes (4): Desain, Di luar cakupan, Latar belakang, Tombol "Kembali ke SPARTA" di header portal

### Community 97 - "next.config.ts"
Cohesion: 0.50
Nodes (3): assetHeaders, nextConfig, securityHeaders

## Ambiguous Edges - Review These
- `Dual-Database Architecture (sparta_energy + energy_meter)` → `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)`  [AMBIGUOUS]
  docs/agent-notes/2026-08-21-1013-sparta-aiven-real-data-integration.md · relation: conceptually_related_to

## Knowledge Gaps
- **10 isolated node(s):** `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports`, `Store IoT Status Classification (live / historical / unassigned)`, `myECO Sub-Meter API & Recorder Service` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 575 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `session-table.tsx`, `dashboard-overview.tsx`, `report-mail-service.ts`, `telemetry-service.ts`, `store-analytics-widget.tsx`, `cn()`, `workbook.ts`, `workbook-builder.tsx`, `perangkat/page.tsx`, `sheet-surface.tsx`, `session-service.ts`, `sample-count-service.ts`, `monthly-cost-kpi-card.tsx`, `live-buffer-service.ts`, `package.json`, `myeco-service.ts`, `dependencies`, `device-control.ts`, `report-service.ts`, `app/layout.tsx`, `health-service.ts`, `device-tree-service.ts`, `[storeId]/page.tsx`, `breadcrumb.tsx`, `excel/page.tsx`, `(dashboard)/layout.tsx`, `copy-assets.mjs`, `next.config.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **What connects `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dashboard-overview.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0925589836660617 - nodes in this community are weakly interconnected._
- **Why does `react` connect `workbook-builder.tsx` to `session-table.tsx`, `dashboard-overview.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `cn()`, `perangkat/page.tsx`, `store-gallery.tsx`, `sheet-surface.tsx`, `device-service.ts`, `sample-count-service.ts`, `monthly-cost-kpi-card.tsx`, `package.json`, `myeco-ac-section.tsx`, `monthly-cost-kpi-card.tsx`, `dependencies`, `next`, `app/layout.tsx`, `health-service.ts`, `[storeId]/page.tsx`, `store-service.ts`, `breadcrumb.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `report-mail-service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12784313725490196 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn()` to `session-table.tsx`, `dashboard-overview.tsx`, `phase-gauge-grid.tsx`, `next`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `workbook-builder.tsx`, `perangkat/page.tsx`, `(dashboard)/layout.tsx`, `sheet-surface.tsx`, `app/layout.tsx`, `sample-count-service.ts`, `monthly-cost-kpi-card.tsx`, `myeco-ac-section.tsx`, `[storeId]/page.tsx`, `monthly-cost-kpi-card.tsx`, `breadcrumb.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Dual-Database Architecture (sparta_energy + energy_meter)` and `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._