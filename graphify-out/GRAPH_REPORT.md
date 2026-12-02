# Graph Report - smart-energy-monitoring  (2026-12-02)

## Corpus Check
- 346 files · ~177,427 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 9, .ico 2, .example 1)

## Summary
- 2336 nodes · 7584 edges · 89 communities (85 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 231 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd08f903`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- checklist-equipment.ts
- myeco-ac-section.tsx
- report-mail-service.ts
- phase-keys.ts
- telemetry-service.ts
- store-monitoring-page.tsx
- store-analytics-widget.tsx
- server-only
- checklist-editor.tsx
- Button
- perangkat/page.tsx
- requireApiAccess
- sheet-surface.tsx
- store-service.ts
- store-service.ts
- react
- app-header.tsx
- app-sidebar.tsx
- checklist-store.ts
- smtp.ts
- lucide-react
- workbook-builder.tsx
- package.json
- ref_node_assert
- getRequestAccess
- CLAUDE.md
- react
- AI_RULES.md - AI Coding Rules
- This is NOT the Next.js you know
- dependencies
- AGENTS.md Agent Guide
- components.json
- access.ts
- device-control.ts
- ref_node_assert
- report-service.ts
- SSO redirect loop guard
- compilerOptions
- usage-insights.ts
- Store
- Sembunyikan toko DEMO dari Prioritas Pasang IoT di production
- AI Context - SPARTA Smart Energy Monitor
- equipment-catalog.ts
- mail-settings.ts
- ARCHITECTURE_PLAN.md
- Tombol "Kembali ke SPARTA" di header portal
- scripts
- getIotDeviceDataList
- app/layout.tsx
- device-service.ts
- myeco-service.ts
- DESIGN.md - UI/UX Specification
- 📐 Rencana Arsitektur Sistem Monitoring &
- health-service.ts
- device-status.ts
- getStoreAnalyticsData
- Dashboard Shell (Tahap 1) Implementation
- telemetry-date-picker.tsx
- Tahap
- breadcrumb.tsx
- next.config.ts
- getRequestAccess
- workbook.ts
- getRequestScope
- phase-gauge-grid.tsx
- check-agent-task-note.mjs
- allowBuilds
- cn
- types.ts
- Agent Docs: Skills Matrix, graphify Rule
- Rapikan File Graphify dan Isi Repo
- Ignore graphify-out
- Non-IoT security hardening
- Cache per request untuk data toko dan ha
- Store MEP Simulator — Lighting Snap to G
- Tambah skill frontend-design dari sparta
- Sign-out, Ganti Peran, dan security
- [filename]/route.ts
- Global Constraints
- dotenv
- copy-assets.js
- Standardize GitHub Actions Deploy Workfl
- IoT Session Assignment & Multi-Session Architecture
- eslint.config.mjs
- Tombol "Kembali ke SPARTA" di header por
- GEMINI.md
- readOnlyQuery
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 181 edges
2. `Button()` - 71 edges
3. `next` - 71 edges
4. `react` - 67 edges
5. `ChecklistEditor()` - 56 edges
6. `Input()` - 48 edges
7. `requireApiAccess()` - 48 edges
8. `lucide-react` - 48 edges
9. `Badge()` - 45 edges
10. `WorkbookBuilder()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `Task 4: Proxy dan route API` --references--> `requireApiAccess()`  [INFERRED]
  docs/superpowers/plans/2026-10-26-portal-akses-role.md → lib/auth/api-guard.ts
- `Global Constraints` --references--> `requireApiAccess()`  [INFERRED]
  docs/superpowers/plans/2026-11-09-pindah-fitur-smart-energy-meter.md → lib/auth/api-guard.ts
- `Task 2: Akses per request` --references--> `getSpartaPool()`  [INFERRED]
  docs/superpowers/plans/2026-10-26-portal-akses-role.md → lib/db/pools.ts
- `Task 9: Dokumen, catatan task, dan verifikasi akhir` --references--> `readOnlyQuery()`  [INFERRED]
  docs/superpowers/plans/2026-11-09-pindah-fitur-smart-energy-meter.md → lib/db/read-only.ts
- `Fakta dari Flask yang dipakai plan ini` --references--> `phase()`  [INFERRED]
  docs/superpowers/plans/2026-11-09-pindah-fitur-smart-energy-meter.md → lib/energy-index.ts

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

## Communities (89 total, 4 thin omitted)

### Community 0 - "checklist-equipment.ts"
Cohesion: 0.05
Nodes (90): ChecklistPrintView(), CheckTable(), fmt(), FormBlock(), STATE_LABEL, buildChecklistSheets(), CheckAnswer, CheckDefinition (+82 more)

### Community 1 - "myeco-ac-section.tsx"
Cohesion: 0.05
Nodes (101): AlertList(), ChecklistList(), equipmentLine(), formatDateId(), StatusFilter, StatusPill(), EquipmentTable(), FormCell() (+93 more)

### Community 2 - "report-mail-service.ts"
Cohesion: 0.09
Nodes (52): bad(), dynamic, POST(), dynamic, load(), MailSettingsPage(), metadata, dynamic (+44 more)

### Community 3 - "phase-keys.ts"
Cohesion: 0.08
Nodes (50): sensorList(), Changed Files, Remaining Work and Risks, Fakta dari Flask yang dipakai plan ini, Struktur File, Task 1: Modul fase bersama, Task 2: Parser live buffer, Task 3: Route live per toko (+42 more)

### Community 4 - "telemetry-service.ts"
Cohesion: 0.08
Nodes (32): dynamic, MonitoringDetailPage(), PageProps, StoreDetail(), StoreDetailFallback(), MyEcoBadge(), StoreHero(), StoreHeroProps (+24 more)

### Community 5 - "store-monitoring-page.tsx"
Cohesion: 0.12
Nodes (29): bufferSyncText(), emptyMessage(), LIVE_METRICS, LiveState, LiveTelemetryChart(), STATE_BADGE, SessionSelectorProps, StoreMonitoringPageProps (+21 more)

### Community 6 - "store-analytics-widget.tsx"
Cohesion: 0.08
Nodes (46): EnergyChart(), EnergyChartControls(), EnergyChartType, EnergyLimit, EnergyRow, EnergyUnit, formatAxis(), formatRupiah() (+38 more)

### Community 7 - "server-only"
Cohesion: 0.07
Nodes (31): createDriveClient(), send(), DRIVE_PHOTO_PATH, DriveClient, DriveConfig, DriveError, driveErrorMessage(), DriveUploadInput (+23 more)

### Community 8 - "checklist-editor.tsx"
Cohesion: 0.10
Nodes (29): PhotoContext, ChecklistEditor(), addEquipments(), ensureSaved(), handleExportExcel(), openForm(), persistChecklist(), saveEquipment() (+21 more)

### Community 9 - "Button"
Cohesion: 0.17
Nodes (27): CameraDialog(), CameraState, cameraSupported(), describeError(), ItemPhotoControl(), upload(), MasterListDialog(), compressPhoto() (+19 more)

### Community 10 - "perangkat/page.tsx"
Cohesion: 0.18
Nodes (28): DashboardError(), DashboardLoading(), DevicePage(), dynamic, metadata, DevicesPage(), dynamic, metadata (+20 more)

### Community 11 - "requireApiAccess"
Cohesion: 0.08
Nodes (39): dynamic, GET(), dynamic, GET(), dynamic, GET(), dynamic, GET() (+31 more)

### Community 12 - "sheet-surface.tsx"
Cohesion: 0.15
Nodes (20): noSubscription(), THEME_OPTIONS, ThemeToggle(), cellText(), ColumnMenu(), SheetGrid(), SheetSurface(), usePreview() (+12 more)

### Community 13 - "store-service.ts"
Cohesion: 0.20
Nodes (21): currentMembers(), end(), expandBucketRows(), isVirtualDeviceId(), macOf(), macsEverIn(), MAIN_PANELS, MAIN_PHASES (+13 more)

### Community 14 - "store-service.ts"
Cohesion: 0.11
Nodes (30): isCaptureStalled(), parseWibTimestamp(), deviceKind(), EnergyTotal, readLastRecordTimes(), DeviceRow, IDLE_CAPTURE, loadManagedDevices() (+22 more)

### Community 15 - "react"
Cohesion: 0.18
Nodes (15): submit(), Message(), SensorRow(), save(), StoreAssignment(), send(), useCommand(), run() (+7 more)

### Community 16 - "app-header.tsx"
Cohesion: 0.25
Nodes (14): AdminShell(), AppHeader(), initialsOf(), ROLE_LABELS, ShellViewer, signOut(), SpartaLinks, UserMenuContent() (+6 more)

### Community 17 - "app-sidebar.tsx"
Cohesion: 0.16
Nodes (25): AppSidebar(), dashboardItem, NavGroup, navGroups, NavItem, NavItemButton(), Logo(), LogoProps (+17 more)

### Community 18 - "checklist-store.ts"
Cohesion: 0.15
Nodes (36): detectImageType(), driveCategoryFor(), findForm(), getItemPhoto(), isAttachmentId(), isItemPhotoSlot(), parseItemPhotoSlot(), withItemPhoto() (+28 more)

### Community 19 - "smtp.ts"
Cohesion: 0.14
Nodes (13): RFC-2047, buildMime(), checkLogin(), Connection, Connectors, encodeWords(), Mail, oneLine() (+5 more)

### Community 20 - "lucide-react"
Cohesion: 0.14
Nodes (30): CheckBadge(), LivePoint, MeasurementsTab(), addBlankRow(), pullLiveReading(), nowJakartaLocalInput(), numVal(), parseNum() (+22 more)

### Community 21 - "workbook-builder.tsx"
Cohesion: 0.12
Nodes (32): Check(), Choice, Field(), AddressInput(), DAYS, FREQUENCIES, SchedulePanel(), toggled() (+24 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (27): devDependencies, prettier@^3.8.3, prettier-plugin-tailwindcss@^0.8.0, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/leaflet@^1.9.22, @types/node@^20 (+19 more)

### Community 23 - "ref_node_assert"
Cohesion: 0.16
Nodes (8): Dual-Database Architecture (sparta_energy + energy_meter), Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history), SPARTA Energy DB (stores, audits), Remove Hardcoded DB Secrets, createPoolConfig(), POOL_STATEMENT_TIMEOUT_MS, pg@^8.23.0, pg

### Community 24 - "getRequestAccess"
Cohesion: 0.12
Nodes (24): bad(), dynamic, GET(), PUT(), dynamic, metadata, NewChecklistPage(), ChecklistDetailPage() (+16 more)

### Community 25 - "CLAUDE.md"
Cohesion: 0.08
Nodes (25): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+17 more)

### Community 26 - "react"
Cohesion: 0.30
Nodes (12): AlertBell(), load(), onVisible(), Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader() (+4 more)

### Community 27 - "AI_RULES.md - AI Coding Rules"
Cohesion: 0.15
Nodes (18): Local Commit Enforcement, Required Project Context, Required Task Note, AI_RULES.md - AI Coding Rules, Task Note: Project Governance and Deployment Template, Task Note: Commit Claude Hook Configuration, Monthly PLN Cost Card Refactor, Agent Task Notes README (+10 more)

### Community 28 - "This is NOT the Next.js you know"
Cohesion: 0.08
Nodes (24): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+16 more)

### Community 29 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @base-ui/react@^1.6.0, class-variance-authority@^0.7.1, clsx@^2.1.1, leaflet@^1.9.4, lucide-react@^1.27.0, next@16.4.6, @prisma/client@^7.9.1 (+13 more)

### Community 30 - "AGENTS.md Agent Guide"
Cohesion: 0.13
Nodes (9): AGENTS.md Agent Guide, Custom Workbook & Scheduled Email Reports, AI_CONTEXT.md Domain & File Map, Store IoT Status Classification (live / historical / unassigned), device_topology Cross-Repo Table Contract, ARCHITECTURE_PLAN.md 3-Pillar Ecosystem, v_toko_sangat_boros Cross-Repo View Contract, CLAUDE.md Claude Code Guide (+1 more)

### Community 31 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 32 - "access.ts"
Cohesion: 0.08
Nodes (42): AccessDeniedPage(), metadata, dynamic, POST(), dynamic, GET(), DashboardLayout(), AccessCheckFailed() (+34 more)

### Community 33 - "device-control.ts"
Cohesion: 0.10
Nodes (42): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+34 more)

### Community 34 - "ref_node_assert"
Cohesion: 0.26
Nodes (10): DeviceTree(), formatKwh(), SensorList(), buildDeviceTree(), total(), TreeBranch, TreeDevice, TreeSensor (+2 more)

### Community 35 - "report-service.ts"
Cohesion: 0.09
Nodes (33): AccessScope, formatDuration(), UNITS, buildConsumption(), buildLoadProfile(), buildSummary(), CONSUMPTION, MAIN (+25 more)

### Community 36 - "SSO redirect loop guard"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, SSO redirect loop guard, Verification

### Community 37 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 38 - "usage-insights.ts"
Cohesion: 0.24
Nodes (14): add(), ascending(), DailyThreshold, dailyThreshold(), findSpikes(), FULL_DAY_HOURS, HourPattern, PeriodSummary (+6 more)

### Community 39 - "Store"
Cohesion: 0.10
Nodes (37): DashboardKpiSummary(), DashboardKpiSummaryProps, DashboardOverview(), DashboardOverviewProps, MonthlyCostFallback(), MonthlyCostSection(), StoreAnalyticsFallback(), StoreAnalyticsSection() (+29 more)

### Community 40 - "Sembunyikan toko DEMO dari Prioritas Pasang IoT di production"
Cohesion: 0.22
Nodes (8): Changed Files, Context and Sources, Decisions, Lanjutan di sparta-energy, Remaining Work and Risks, Scope, Sembunyikan toko DEMO dari Prioritas Pasang IoT di production, Verification

### Community 41 - "AI Context - SPARTA Smart Energy Monitor"
Cohesion: 0.11
Nodes (17): AI Context - SPARTA Smart Energy Monitoring, Alur IoT dan Flask, Alur Pengguna, Aturan Perhitungan Telemetri, Biaya PLN, Codebase Map, Energi (kWh), Format angka (+9 more)

### Community 42 - "equipment-catalog.ts"
Cohesion: 0.16
Nodes (27): AuditPicker(), AuditState, EquipmentDialog(), addPicked(), changeName(), chooseType(), patch(), formatDay() (+19 more)

### Community 43 - "mail-settings.ts"
Cohesion: 0.12
Nodes (28): bad(), dynamic, POST(), asRecord(), fail(), isUserId(), MAIL_PROVIDERS, MailProvider (+20 more)

### Community 44 - "ARCHITECTURE_PLAN.md"
Cohesion: 0.26
Nodes (15): better-auth Shared SSO, DB 1 sparta_energy (stores, users, audits), DB 2 energy_meter (devices, telemetry, history), Environment Variables Specification, ESP32 Sensor MQTT Telemetry Ingestion, Interactive Map View (Leaflet), Real-Time 3-Phase Live Gauge Mode, smart-energy-meter-vps (IoT Telemetry Ingestion Engine) (+7 more)

### Community 45 - "Tombol "Kembali ke SPARTA" di header portal"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Tombol "Kembali ke SPARTA" di header portal, Verification

### Community 46 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:agent-note, copy:assets, dev, format, lint, prisma:generate (+8 more)

### Community 47 - "getIotDeviceDataList"
Cohesion: 0.18
Nodes (11): dynamic, GET(), Changed Files, Decisions, Portal Akses Role (Admin, Auditor, GS), Remaining Work and Risks, Scope, Verification (+3 more)

### Community 48 - "app/layout.tsx"
Cohesion: 0.18
Nodes (12): fontMono, geist, metadata, RootLayout(), isTypingTarget(), ThemeHotkey(), onKeyDown(), ThemeProvider() (+4 more)

### Community 49 - "device-service.ts"
Cohesion: 0.09
Nodes (27): Aiven to Biznet VPS PostgreSQL Migration, Global Constraints, Jaminan untuk Alur IoT, Pindah Fitur Smart Energy Meter ke Portal: Tahap 1 (Fitur Baca), Tahap 2 (garis besar, dibuat sebagai plan terpisah), register(), getTelemetryPool(), TopologyMap (+19 more)

### Community 50 - "myeco-service.ts"
Cohesion: 0.06
Nodes (67): dynamic, GET(), jakartaRange(), appendSample(), createMyEcoArchive(), MyEcoArchive, createMyEcoClient(), body() (+59 more)

### Community 51 - "DESIGN.md - UI/UX Specification"
Cohesion: 0.23
Nodes (9): DESIGN.md - UI/UX Specification, Multi-Utility & AI Cost Prediction Roadmap, Store Monitoring Detail Page (/monitoring/[storeId]), Overview Gallery Toko (/), Alfamart Store Card (3-column grid), Task Note: Initialize Product Context, SPARTA Brand CSS Tokens (oklch primary), PRODUCT.md - Product Context (+1 more)

### Community 52 - "📐 Rencana Arsitektur Sistem Monitoring &"
Cohesion: 0.14
Nodes (14): 🏗️ 1. Struktur Ekosistem (3 Proyek Terpisah), 🔗 2. Strategi Dual Database (Isolasi & Sinkronisasi), ⚙️ 3. Alur Penugasan Toko & Sesi Rekaman IoT, 🔑 4. Spesifikasi Environment Variables (`.env`), 🧩 5. Lapisan Akses Data di `smart-energy-monitoring`, 🚚 6. Riwayat Keputusan Infrastruktur, 📜 7. Kontrak View Antar-Repo (DB 1), `device_topology` (DB 2) (+6 more)

### Community 53 - "health-service.ts"
Cohesion: 0.06
Nodes (49): DATE_OPTIONS, shift(), Alert, ALERT_LIMITS, AlertDevice, AlertKind, AlertSensor, computeAlerts() (+41 more)

### Community 54 - "device-status.ts"
Cohesion: 0.60
Nodes (5): DeviceStatus, isRecord(), parseBufferSync(), parseDeviceStatus(), text()

### Community 55 - "getStoreAnalyticsData"
Cohesion: 0.09
Nodes (37): dynamic, metadata, MonitoringPage(), DashboardPage(), dynamic, StoreGallery(), StoreGalleryProps, NoAssignedDevices() (+29 more)

### Community 56 - "Dashboard Shell (Tahap 1) Implementation"
Cohesion: 0.21
Nodes (14): app/globals.css, AdminShell Collapsible Sidebar Layout, Task Note: Install shadcn Components & Setup Mock Data, Task Note: AdminShell Layout Setup, Task Note: Overview Gallery Toko Setup, Final Polish & Metadata, Dashboard Shell (Tahap 1) Implementation Plan, AdminShell / AppSidebar / AppHeader / BreadcrumbNav / ThemeToggle (+6 more)

### Community 57 - "telemetry-date-picker.tsx"
Cohesion: 0.22
Nodes (9): formatIso(), getSevenDaysBefore(), ID_DAYS, ID_MONTHS, parseIso(), TelemetryDatePicker(), TelemetryDatePickerProps, Interactive Telemetry Date Calendar Picker (+1 more)

### Community 58 - "Tahap"
Cohesion: 0.15
Nodes (12): Aturan tetap, Index, Keputusan fitur, M0. Keamanan Flask (project Flask, sebelum kontrol apa pun), M1. Baca-saja (project portal, tidak menunggu M0), M2. Kontrol rekaman dan sesi (setelah M0), M3. Pengaturan perangkat dan sensor, M4. Pensiun dashboard lama (+4 more)

### Community 59 - "breadcrumb.tsx"
Cohesion: 0.40
Nodes (9): BreadcrumbNav(), ROUTE_LABELS, Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage() (+1 more)

### Community 60 - "next.config.ts"
Cohesion: 0.50
Nodes (3): assetHeaders, nextConfig, securityHeaders

### Community 61 - "getRequestAccess"
Cohesion: 0.14
Nodes (19): dynamic, GET(), WorkbookPage(), dynamic, loadSessions(), metadata, SessionsPage(), getAssignedDeviceIds() (+11 more)

### Community 62 - "workbook.ts"
Cohesion: 0.06
Nodes (62): dynamic, POST(), Loaded, Preview, BulkDownload(), download(), fetchSession(), downloadSession() (+54 more)

### Community 64 - "getRequestScope"
Cohesion: 0.13
Nodes (26): dynamic, GET(), bad(), DELETE(), dynamic, GET(), POST(), bad() (+18 more)

### Community 67 - "phase-gauge-grid.tsx"
Cohesion: 0.29
Nodes (8): CircularGauge(), CircularGaugeProps, getPhaseColor(), PhaseGaugeGrid(), PhaseGaugeGridProps, SVG Circular Gauge Setup, PhaseData, Recharts

### Community 70 - "check-agent-task-note.mjs"
Cohesion: 0.15
Nodes (11): Agent Task Note Pre-Commit Guard, Ignore Scratch Files and Update Gitignore, .gitignore, checkAgentTaskNote(), isExempt(), isTaskNote(), __dirname, __filename (+3 more)

### Community 71 - "allowBuilds"
Cohesion: 0.22
Nodes (8): pnpm allowBuilds (sharp, prisma, @prisma/engines), allowBuilds, msw, prisma, @prisma/engines, sharp, unrs-resolver, packages

### Community 72 - "cn"
Cohesion: 0.14
Nodes (18): Separator(), SidebarContext, SidebarContextProps, SidebarGroupAction(), SidebarInput(), SidebarMenuAction(), SidebarMenuBadge(), SidebarMenuButton() (+10 more)

### Community 73 - "types.ts"
Cohesion: 0.13
Nodes (14): Dynamic 7-Day Energy Trend Navigation, DailyConsumption interface, Store Analytics Widget with Load Profile, getStoreAnalyticsData(), Dashboard Time-Grain Switcher and Real Monthly History, LoadProfilePoint, ManagedSensor, MonthlyTrendSummary (+6 more)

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

### Community 87 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^17.4.2, prisma@^7.9.1, dotenv, prisma

### Community 88 - "copy-assets.js"
Cohesion: 0.29
Nodes (4): fs, destDir, srcDir, path

### Community 90 - "Standardize GitHub Actions Deploy Workfl"
Cohesion: 0.40
Nodes (5): Dokploy Webhook CI/CD Deploy, Smart-Energy-Meter-Vps project, sparta-energy project, Standardize GitHub Actions Deploy Workflow, .github/workflows/deploy.yml

### Community 91 - "IoT Session Assignment & Multi-Session Architecture"
Cohesion: 0.08
Nodes (10): Bugfix: Hydration & Base UI Button, Sidebar Active Indicator and Modern Hover, IoT Session Assignment & Multi-Session Architecture, IotAuditSession model (store_id, device_id, start/end time), Dual-Database Integration Architecture, 3-Pillar Ecosystem (sparta-energy, smart-energy-meter-vps, smart-energy-monitoring), MOCK_AUDIT_SESSIONS, MOCK_STORES (+2 more)

### Community 92 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 94 - "Tombol "Kembali ke SPARTA" di header por"
Cohesion: 0.40
Nodes (4): Desain, Di luar cakupan, Latar belakang, Tombol "Kembali ke SPARTA" di header portal

### Community 98 - "readOnlyQuery"
Cohesion: 0.09
Nodes (18): Context and Sources, Decisions, Pindah fitur Smart Energy Meter ke portal: Tahap 1, Scope, Verification, Alamat API Flask dan cache status capture, Changed Files, Context and Sources (+10 more)

## Ambiguous Edges - Review These
- `Dual-Database Architecture (sparta_energy + energy_meter)` → `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)`  [AMBIGUOUS]
  docs/agent-notes/2026-08-21-1013-sparta-aiven-real-data-integration.md · relation: conceptually_related_to

## Knowledge Gaps
- **10 isolated node(s):** `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports`, `Store IoT Status Classification (live / historical / unassigned)`, `myECO Sub-Meter API & Recorder Service` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 650 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `device-control.ts` to `myeco-ac-section.tsx`, `report-mail-service.ts`, `telemetry-service.ts`, `store-analytics-widget.tsx`, `checklist-editor.tsx`, `Button`, `perangkat/page.tsx`, `requireApiAccess`, `react`, `app-sidebar.tsx`, `workbook-builder.tsx`, `package.json`, `getRequestAccess`, `dependencies`, `access.ts`, `ref_node_assert`, `Store`, `mail-settings.ts`, `getIotDeviceDataList`, `app/layout.tsx`, `myeco-service.ts`, `health-service.ts`, `breadcrumb.tsx`, `next.config.ts`, `getRequestAccess`, `workbook.ts`, `getRequestScope`, `[filename]/route.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `checklist-equipment.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.048824188129899214 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `app-sidebar.tsx` to `myeco-ac-section.tsx`, `report-mail-service.ts`, `telemetry-service.ts`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `checklist-editor.tsx`, `Button`, `perangkat/page.tsx`, `sheet-surface.tsx`, `react`, `app-header.tsx`, `lucide-react`, `workbook-builder.tsx`, `react`, `Store`, `equipment-catalog.ts`, `app/layout.tsx`, `telemetry-date-picker.tsx`, `breadcrumb.tsx`, `phase-gauge-grid.tsx`, `cn`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `myeco-ac-section.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05243191979406584 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `myeco-ac-section.tsx`, `telemetry-service.ts`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `checklist-editor.tsx`, `Button`, `perangkat/page.tsx`, `sheet-surface.tsx`, `store-service.ts`, `app-sidebar.tsx`, `lucide-react`, `workbook-builder.tsx`, `package.json`, `react`, `dependencies`, `access.ts`, `Store`, `equipment-catalog.ts`, `app/layout.tsx`, `health-service.ts`, `getStoreAnalyticsData`, `telemetry-date-picker.tsx`, `breadcrumb.tsx`, `workbook.ts`, `cn`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Dual-Database Architecture (sparta_energy + energy_meter)` and `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._