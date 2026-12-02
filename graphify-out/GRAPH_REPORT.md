# Graph Report - smart-energy-monitoring  (2026-12-02)

## Corpus Check
- 350 files · ~180,872 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 9, .ico 2, .example 1)

## Summary
- 2372 nodes · 7726 edges · 112 communities (108 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 232 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a64ed498`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- checklist-equipment.ts
- checklist-list.tsx
- report-mail-service.ts
- phase-keys.ts
- telemetry-service.ts
- store-monitoring-page.tsx
- store-analytics-widget.tsx
- server-only
- checklist-editor.tsx
- Button
- perangkat/page.tsx
- request-params.ts
- sheet-surface.tsx
- checklist.ts
- store-service.ts
- sample-coverage-dialog.tsx
- dashboard-overview.tsx
- app-sidebar.tsx
- checklist-store.ts
- smtp.ts
- lucide-react
- workbook-builder.tsx
- package.json
- device-table.tsx
- getRequestAccess
- CLAUDE.md
- react
- AI_RULES.md - AI Coding Rules
- This is NOT the Next.js you know
- dependencies
- AGENTS.md Agent Guide
- components.json
- access.ts
- control-commands.ts
- ref_node_assert
- report-service.ts
- proxy.ts
- compilerOptions
- usage-insights.ts
- Store
- Sembunyikan toko DEMO dari Prioritas Pasang IoT di production
- AI Context - SPARTA Smart Energy Monitor
- equipment-catalog.ts
- mail-settings.test.mjs
- ARCHITECTURE_PLAN.md
- Tombol "Kembali ke SPARTA" di header portal
- scripts
- getIotDeviceDataList
- app/layout.tsx
- energy-service.ts
- jakartaDate
- DESIGN.md - UI/UX Specification
- 📐 Rencana Arsitektur Sistem Monitoring &
- health-service.ts
- myeco-service.ts
- types.ts
- Dashboard Shell (Tahap 1) Implementation
- telemetry-date-picker.tsx
- Tahap
- breadcrumb.tsx
- next
- getRequestScope
- xlsx.ts
- myeco-ac-section.tsx
- getRequestScope
- workbook.ts
- workbook-service.ts
- phase-gauge-grid.tsx
- excel/page.tsx
- myeco.test.mjs
- check-agent-task-note.mjs
- allowBuilds
- cn
- device-control.ts
- reports.ts
- Agent Docs: Skills Matrix, graphify Rule
- Rapikan File Graphify dan Isi Repo
- Ignore graphify-out
- cleanString
- Non-IoT security hardening
- sample-count-service.ts
- Cache per request untuk data toko dan ha
- Store MEP Simulator — Lighting Snap to G
- Tambah skill frontend-design dari sparta
- Sign-out, Ganti Peran, dan security
- [filename]/route.ts
- Global Constraints
- dotenv
- copy-assets.js
- laporan/layout.tsx
- Standardize GitHub Actions Deploy Workfl
- IoT Session Assignment & Multi-Session Architecture
- eslint.config.mjs
- myeco.ts
- Tombol "Kembali ke SPARTA" di header por
- control-route.ts
- GEMINI.md
- workbook.test.mjs
- Alamat API Flask dan cache status capture
- postcss.config.mjs
- PhotosTab
- utils.ts
- [storeId]/live/route.ts
- [storeId]/page.tsx
- Dual-Database Integration Architecture
- Integrasi 12 Toko Sangat Boros
- Dashboard streaming dan cache biaya bulanan
- telemetry-api.ts
- copy-assets.mjs
- Remove Hardcoded Date Fallbacks
- MyEcoAcSection

## God Nodes (most connected - your core abstractions)
1. `cn()` - 181 edges
2. `Button()` - 77 edges
3. `next` - 73 edges
4. `react` - 69 edges
5. `ChecklistEditor()` - 56 edges
6. `Badge()` - 50 edges
7. `Input()` - 50 edges
8. `lucide-react` - 49 edges
9. `requireApiAccess()` - 48 edges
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

## Communities (112 total, 4 thin omitted)

### Community 0 - "checklist-equipment.ts"
Cohesion: 0.07
Nodes (53): ChecklistPrintView(), CheckTable(), fmt(), FormBlock(), STATE_LABEL, CheckAnswer, createEmptyChecklist(), Attachment (+45 more)

### Community 1 - "checklist-list.tsx"
Cohesion: 0.14
Nodes (39): AlertList(), ChecklistList(), equipmentLine(), formatDateId(), StatusFilter, StatusPill(), EquipmentTable(), FormCell() (+31 more)

### Community 2 - "report-mail-service.ts"
Cohesion: 0.10
Nodes (51): bad(), dynamic, POST(), bad(), dynamic, POST(), TemplateView, runAsJob() (+43 more)

### Community 3 - "phase-keys.ts"
Cohesion: 0.09
Nodes (46): sensorList(), Remaining Work and Risks, Fakta dari Flask yang dipakai plan ini, Global Constraints, Jaminan untuk Alur IoT, Pindah Fitur Smart Energy Meter ke Portal: Tahap 1 (Fitur Baca), Struktur File, Tahap 2 (garis besar, dibuat sebagai plan terpisah) (+38 more)

### Community 4 - "telemetry-service.ts"
Cohesion: 0.09
Nodes (33): dynamic, GET(), dynamic, GET(), August 28 MQTT Topic Format Migration, history table (session captures), PZEM Energy Counter Reset / Rollover, raw_combined CTE for Phase Grouping (+25 more)

### Community 5 - "store-monitoring-page.tsx"
Cohesion: 0.11
Nodes (30): bufferSyncText(), emptyMessage(), LIVE_METRICS, LiveState, LiveTelemetryChart(), STATE_BADGE, SessionSelectorProps, StoreMonitoringPageProps (+22 more)

### Community 6 - "store-analytics-widget.tsx"
Cohesion: 0.11
Nodes (33): EnergyChart(), EnergyChartControls(), EnergyChartType, EnergyLimit, EnergyRow, EnergyUnit, formatAxis(), formatRupiah() (+25 more)

### Community 7 - "server-only"
Cohesion: 0.08
Nodes (31): driveCategoryFor(), createDriveClient(), send(), DRIVE_PHOTO_PATH, DriveClient, DriveConfig, DriveError, driveErrorMessage() (+23 more)

### Community 8 - "checklist-editor.tsx"
Cohesion: 0.08
Nodes (44): PhotoContext, ChecklistEditor(), addEquipments(), ensureSaved(), handleExportExcel(), openForm(), persistChecklist(), saveEquipment() (+36 more)

### Community 9 - "Button"
Cohesion: 0.14
Nodes (37): CameraDialog(), CameraState, cameraSupported(), describeError(), ItemPhotoControl(), MasterListDialog(), BulkCaptureDialog(), BulkForm() (+29 more)

### Community 10 - "perangkat/page.tsx"
Cohesion: 0.24
Nodes (19): DashboardError(), DashboardLoading(), CheckSectionCard(), EquipmentFormPanel(), SignatureFields(), MetricCard(), DeviceSettings(), Message() (+11 more)

### Community 11 - "request-params.ts"
Cohesion: 0.15
Nodes (16): dynamic, GET(), dynamic, GET(), dynamic, GET(), HistoryParams, MAX_PAGE_SIZE (+8 more)

### Community 12 - "sheet-surface.tsx"
Cohesion: 0.17
Nodes (24): RowActions(), AppHeader(), noSubscription(), THEME_OPTIONS, ThemeToggle(), initialsOf(), ROLE_LABELS, signOut() (+16 more)

### Community 13 - "checklist.ts"
Cohesion: 0.09
Nodes (32): bad(), dynamic, GET(), PUT(), buildChecklistSheets(), CheckDefinition, ChecklistGeneralInfo, ChecklistPayload (+24 more)

### Community 14 - "store-service.ts"
Cohesion: 0.07
Nodes (55): dynamic, GET(), isDeviceAllowed(), requireInternalAccess(), isCaptureStalled(), parseWibTimestamp(), deviceKind(), currentMembers() (+47 more)

### Community 15 - "sample-coverage-dialog.tsx"
Cohesion: 0.13
Nodes (29): CountRow, formatCount(), formatCountDate(), formatCountPercent(), HourTable(), SampleCoverageDialog(), SampleCoverageDialogProps, SampleDetail() (+21 more)

### Community 16 - "dashboard-overview.tsx"
Cohesion: 0.17
Nodes (24): dynamic, metadata, MonitoringPage(), DashboardPage(), dynamic, DashboardKpiSummary(), DashboardKpiSummaryProps, DashboardOverview() (+16 more)

### Community 17 - "app-sidebar.tsx"
Cohesion: 0.14
Nodes (22): AdminShell(), AppSidebar(), dashboardItem, NavGroup, navGroups, NavItem, NavItemButton(), ShellViewer (+14 more)

### Community 18 - "checklist-store.ts"
Cohesion: 0.21
Nodes (27): detectImageType(), isAttachmentId(), isItemPhotoSlot(), ItemPhoto, isChecklistId(), allDriveRefs(), applyPhoto(), ChecklistPhoto (+19 more)

### Community 19 - "smtp.ts"
Cohesion: 0.13
Nodes (15): RFC-2047, ReadyMail, buildMime(), checkLogin(), Connection, Connectors, encodeWords(), Mail (+7 more)

### Community 20 - "lucide-react"
Cohesion: 0.14
Nodes (31): CheckBadge(), LivePoint, MeasurementsTab(), addBlankRow(), pullLiveReading(), nowJakartaLocalInput(), numVal(), parseNum() (+23 more)

### Community 21 - "workbook-builder.tsx"
Cohesion: 0.16
Nodes (22): Check(), Choice, Field(), AddressInput(), MailSettingsForm(), PasswordHelp(), DAYS, FREQUENCIES (+14 more)

### Community 22 - "package.json"
Cohesion: 0.09
Nodes (29): clsx@^2.1.1, devDependencies, prettier@^3.8.3, prettier-plugin-tailwindcss@^0.8.0, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/leaflet@^1.9.22 (+21 more)

### Community 23 - "device-table.tsx"
Cohesion: 0.12
Nodes (26): CaptureMode, CaptureCell(), DeviceTable(), formatWib(), Summary(), Checkbox(), Task 6: Export Excel dan backup JSON, BulkAction (+18 more)

### Community 24 - "getRequestAccess"
Cohesion: 0.23
Nodes (15): dynamic, metadata, NewChecklistPage(), ChecklistDetailPage(), dynamic, metadata, ChecklistPage(), dynamic (+7 more)

### Community 25 - "CLAUDE.md"
Cohesion: 0.08
Nodes (25): Access Control, Adding a Feature, antislop, Code Organization Patterns, Common Commands, Component Patterns, Data Layer, Databases (+17 more)

### Community 26 - "react"
Cohesion: 0.30
Nodes (12): AlertBell(), load(), onVisible(), Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader() (+4 more)

### Community 27 - "AI_RULES.md - AI Coding Rules"
Cohesion: 0.14
Nodes (19): Local Commit Enforcement, Required Project Context, Required Task Note, AI_RULES.md - AI Coding Rules, Task Note: Project Governance and Deployment Template, Task Note: Commit Claude Hook Configuration, Task Note: Initialize Product Context, Agent Task Notes README (+11 more)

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

### Community 32 - "access.ts"
Cohesion: 0.10
Nodes (38): AccessDeniedPage(), metadata, dynamic, POST(), dynamic, GET(), DashboardLayout(), AccessCheckFailed() (+30 more)

### Community 33 - "control-commands.ts"
Cohesion: 0.23
Nodes (14): asRecord(), CaptureCommand, DeviceCommand, deviceDisplayName(), fail(), isSameOrigin(), MAX_INTERVAL_S, parseCaptureCommand() (+6 more)

### Community 34 - "ref_node_assert"
Cohesion: 0.14
Nodes (8): buildDeviceTree(), total(), TreeBranch, TreeDevice, TreeStore, createStaleCache(), Entry, StaleCacheOptions

### Community 35 - "report-service.ts"
Cohesion: 0.09
Nodes (37): dynamic, GET(), dynamic, firstReport(), metadata, ReportsPage(), shift(), formatDuration() (+29 more)

### Community 36 - "proxy.ts"
Cohesion: 0.13
Nodes (16): Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, SSO redirect loop guard, Verification, anonymousPageTarget() (+8 more)

### Community 37 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 38 - "usage-insights.ts"
Cohesion: 0.24
Nodes (14): add(), ascending(), DailyThreshold, dailyThreshold(), findSpikes(), FULL_DAY_HOURS, HourPattern, PeriodSummary (+6 more)

### Community 39 - "Store"
Cohesion: 0.11
Nodes (26): DashboardOverviewProps, createStoreIcon(), FloatingMapControls(), MapViewController(), NetworkMapLeaflet(), NetworkMapLeafletProps, NetworkMapLeaflet, NetworkMapWidget() (+18 more)

### Community 40 - "Sembunyikan toko DEMO dari Prioritas Pasang IoT di production"
Cohesion: 0.22
Nodes (8): Changed Files, Context and Sources, Decisions, Lanjutan di sparta-energy, Remaining Work and Risks, Scope, Sembunyikan toko DEMO dari Prioritas Pasang IoT di production, Verification

### Community 41 - "AI Context - SPARTA Smart Energy Monitor"
Cohesion: 0.11
Nodes (17): AI Context - SPARTA Smart Energy Monitoring, Alur IoT dan Flask, Alur Pengguna, Aturan Perhitungan Telemetri, Biaya PLN, Codebase Map, Energi (kWh), Format angka (+9 more)

### Community 42 - "equipment-catalog.ts"
Cohesion: 0.12
Nodes (27): dynamic, GET(), addPicked(), changeName(), chooseType(), patch(), AuditEquipment, AuditEquipmentResult (+19 more)

### Community 43 - "mail-settings.test.mjs"
Cohesion: 0.24
Nodes (7): derive(), isSecretKey(), openSecret(), SealedSecret, sealSecret(), KEY, subscribers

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
Nodes (10): dynamic, GET(), Changed Files, Context and Sources, Decisions, Portal Akses Role (Admin, Auditor, GS), Remaining Work and Risks, Scope (+2 more)

### Community 48 - "app/layout.tsx"
Cohesion: 0.13
Nodes (17): fontMono, geist, metadata, RootLayout(), isTypingTarget(), ThemeHotkey(), onKeyDown(), ThemeProvider() (+9 more)

### Community 49 - "energy-service.ts"
Cohesion: 0.10
Nodes (23): Aiven to Biznet VPS PostgreSQL Migration, Remove Hardcoded DB Secrets, VPS Database Migration and Dynamic Equipment Monitoring, Task 5: Data record sesi dan route-nya, createPoolConfig(), getTelemetryPool(), POOL_STATEMENT_TIMEOUT_MS, QueryClient (+15 more)

### Community 50 - "jakartaDate"
Cohesion: 0.15
Nodes (21): jakartaDate(), createMyEcoArchive(), MyEcoArchive, MYECO_POLL_MS, PowerSample, datesBetween(), decodeSamples(), encodeSamples() (+13 more)

### Community 51 - "DESIGN.md - UI/UX Specification"
Cohesion: 0.22
Nodes (9): DESIGN.md - UI/UX Specification, Multi-Utility & AI Cost Prediction Roadmap, Store Monitoring Detail Page (/monitoring/[storeId]), Overview Gallery Toko (/), Alfamart Store Card (3-column grid), Dashboard Time-Grain Switcher and Real Monthly History, SPARTA Brand CSS Tokens (oklch primary), MonthlyTrendSummary (+1 more)

### Community 52 - "📐 Rencana Arsitektur Sistem Monitoring &"
Cohesion: 0.14
Nodes (14): 🏗️ 1. Struktur Ekosistem (3 Proyek Terpisah), 🔗 2. Strategi Dual Database (Isolasi & Sinkronisasi), ⚙️ 3. Alur Penugasan Toko & Sesi Rekaman IoT, 🔑 4. Spesifikasi Environment Variables (`.env`), 🧩 5. Lapisan Akses Data di `smart-energy-monitoring`, 🚚 6. Riwayat Keputusan Infrastruktur, 📜 7. Kontrak View Antar-Repo (DB 1), `device_topology` (DB 2) (+6 more)

### Community 53 - "health-service.ts"
Cohesion: 0.06
Nodes (43): DATE_OPTIONS, Alert, ALERT_LIMITS, AlertDevice, AlertKind, AlertSensor, computeAlerts(), CRITICAL (+35 more)

### Community 54 - "myeco-service.ts"
Cohesion: 0.15
Nodes (22): dynamic, GET(), register(), jakartaToday(), appendSample(), findMyEcoStore(), MeterReading, MyEcoStore (+14 more)

### Community 55 - "types.ts"
Cohesion: 0.10
Nodes (28): GalleryToolbarProps, StatusBadgeProps, StoreGalleryProps, SangatBorosPriorityProps, Dynamic 7-Day Energy Trend Navigation, DailyConsumption interface, Store Analytics Widget with Load Profile, getStoreAnalyticsData() (+20 more)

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

### Community 60 - "next"
Cohesion: 0.12
Nodes (21): dynamic, GET(), DevicePage(), dynamic, metadata, DevicesPage(), dynamic, metadata (+13 more)

### Community 61 - "getRequestScope"
Cohesion: 0.10
Nodes (26): dynamic, loadSessions(), metadata, SessionsPage(), Changed Files, Context and Sources, Decisions, Pindah fitur Smart Energy Meter ke portal: Tahap 1 (+18 more)

### Community 62 - "xlsx.ts"
Cohesion: 0.20
Nodes (17): BulkDownload(), download(), fetchSession(), downloadSession(), exportExcel(), exportFileName(), sessionSheets(), SessionRecordsResult (+9 more)

### Community 63 - "myeco-ac-section.tsx"
Cohesion: 0.15
Nodes (19): AXIS, chartTooltip(), clock, dayClock, dayHour, dayLabel(), Grid(), HistoryChart() (+11 more)

### Community 64 - "getRequestScope"
Cohesion: 0.17
Nodes (19): bad(), DELETE(), dynamic, GET(), POST(), bad(), DELETE(), dynamic (+11 more)

### Community 65 - "workbook.ts"
Cohesion: 0.18
Nodes (20): ADDITIVE, asRecord(), compare(), DateRange, dueSlot(), fail(), isMain(), isPeriod() (+12 more)

### Community 66 - "workbook-service.ts"
Cohesion: 0.20
Nodes (16): dynamic, POST(), dynamic, POST(), Preview, readJsonBody(), buildPreview(), buildWorkbook() (+8 more)

### Community 67 - "phase-gauge-grid.tsx"
Cohesion: 0.31
Nodes (7): CircularGauge(), CircularGaugeProps, getPhaseColor(), PhaseGaugeGrid(), PhaseGaugeGridProps, SVG Circular Gauge Setup, Recharts

### Community 68 - "excel/page.tsx"
Cohesion: 0.17
Nodes (17): dynamic, load(), MailSettingsPage(), metadata, dynamic, formatTime(), loadSaved(), metadata (+9 more)

### Community 69 - "myeco.test.mjs"
Cohesion: 0.15
Nodes (12): createMyEcoClient(), body(), getToken(), requestToken(), send(), MyEcoClientOptions, MyEcoError, MyEcoErrorKind (+4 more)

### Community 70 - "check-agent-task-note.mjs"
Cohesion: 0.29
Nodes (6): Agent Task Note Pre-Commit Guard, Ignore Scratch Files and Update Gitignore, .gitignore, checkAgentTaskNote(), isExempt(), isTaskNote()

### Community 71 - "allowBuilds"
Cohesion: 0.22
Nodes (8): pnpm allowBuilds (sharp, prisma, @prisma/engines), allowBuilds, msw, prisma, @prisma/engines, sharp, unrs-resolver, packages

### Community 72 - "cn"
Cohesion: 0.13
Nodes (24): AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), Separator(), SidebarContext, SidebarContextProps, SidebarGroupAction() (+16 more)

### Community 73 - "device-control.ts"
Cohesion: 0.26
Nodes (16): captureStates(), ControlError, findDevice(), findSession(), runCaptureCommand(), runDeviceCommand(), runSessionCommand(), send() (+8 more)

### Community 74 - "reports.ts"
Cohesion: 0.15
Nodes (14): dynamic, GET(), Loaded, CONSUMPTION, MAIN, MAX_REPORT_DAYS, parseReportParams(), PLN_TARIFF (+6 more)

### Community 75 - "Agent Docs: Skills Matrix, graphify Rule"
Cohesion: 0.25
Nodes (7): Agent Docs: Skills Matrix, graphify Rules, and Project Context, Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Verification

### Community 76 - "Rapikan File Graphify dan Isi Repo"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Rapikan File Graphify dan Isi Repo, Remaining Work and Risks, Scope, Verification

### Community 77 - "Ignore graphify-out"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Ignore graphify-out, Remaining Work and Risks, Scope, Verification

### Community 78 - "cleanString"
Cohesion: 0.28
Nodes (17): cleanNumber(), cleanStatus(), cleanString(), asRecord(), normalizeAttachments(), parseForm(), parsePhotoChecks(), parseSignature() (+9 more)

### Community 79 - "Non-IoT security hardening"
Cohesion: 0.25
Nodes (7): Changed Files, Context and Sources, Decisions, Non-IoT security hardening, Remaining Work and Risks, Scope, Verification

### Community 80 - "sample-count-service.ts"
Cohesion: 0.26
Nodes (14): dynamic, GET(), countDays(), hoursOfDate(), windowStart(), getManagedDevices, HEALTH_DAYS, Counts (+6 more)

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

### Community 89 - "laporan/layout.tsx"
Cohesion: 0.20
Nodes (12): dynamic, POST(), isSubscribed(), ReportsLayout(), ReportNav(), Backlog, Laporan email untuk GS, hanya toko miliknya, Query energi tanpa membaca seluruh `history` (+4 more)

### Community 90 - "Standardize GitHub Actions Deploy Workfl"
Cohesion: 0.40
Nodes (5): Dokploy Webhook CI/CD Deploy, Smart-Energy-Meter-Vps project, sparta-energy project, Standardize GitHub Actions Deploy Workflow, .github/workflows/deploy.yml

### Community 91 - "IoT Session Assignment & Multi-Session Architecture"
Cohesion: 0.11
Nodes (5): Bugfix: Hydration & Base UI Button, Sidebar Active Indicator and Modern Hover, IoT Session Assignment & Multi-Session Architecture, MOCK_AUDIT_SESSIONS, MOCK_STORES

### Community 92 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 93 - "myeco.ts"
Cohesion: 0.27
Nodes (13): dailyUsage(), DayUsage, hourlyUsage(), HourUsage, isRecord(), listIn(), Log, numberIn() (+5 more)

### Community 94 - "Tombol "Kembali ke SPARTA" di header por"
Cohesion: 0.40
Nodes (4): Desain, Di luar cakupan, Latar belakang, Tombol "Kembali ke SPARTA" di header portal

### Community 95 - "control-route.ts"
Cohesion: 0.29
Nodes (7): dynamic, POST(), dynamic, POST(), dynamic, POST(), handleControl()

### Community 97 - "workbook.test.mjs"
Cohesion: 0.24
Nodes (6): mail, schedule(), sheet(), table, template(), workbook()

### Community 98 - "Alamat API Flask dan cache status capture"
Cohesion: 0.25
Nodes (7): Alamat API Flask dan cache status capture, Changed Files, Context and Sources, Decisions, Remaining Work and Risks, Scope, Verification

### Community 101 - "PhotosTab"
Cohesion: 0.29
Nodes (10): upload(), compressPhoto(), newAttachmentId(), nowJakartaStamp(), PhotosTab(), add(), fail(), patch() (+2 more)

### Community 102 - "utils.ts"
Cohesion: 0.36
Nodes (6): cellText(), SheetGrid(), SheetSurface(), usePreview(), MAX_SHEETS, columnName()

### Community 103 - "[storeId]/live/route.ts"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), parseDeviceId(), parseSinceParam()

### Community 104 - "[storeId]/page.tsx"
Cohesion: 0.46
Nodes (7): dynamic, MonitoringDetailPage(), PageProps, StoreDetail(), StoreDetailFallback(), StoreHero(), StoreMonitoringPage()

### Community 105 - "Dual-Database Integration Architecture"
Cohesion: 0.29
Nodes (5): IotAuditSession model (store_id, device_id, start/end time), Dual-Database Integration Architecture, 3-Pillar Ecosystem (sparta-energy, smart-energy-meter-vps, smart-energy-monitoring), smart-energy-meter-vps (sister project), sparta-energy (sister project)

### Community 106 - "Integrasi 12 Toko Sangat Boros"
Cohesion: 0.29
Nodes (6): Context and Sources, Decisions, Integrasi 12 Toko Sangat Boros, Remaining Work and Risks, Scope, Verification

### Community 107 - "Dashboard streaming dan cache biaya bulanan"
Cohesion: 0.29
Nodes (6): Context and Sources, Dashboard streaming dan cache biaya bulanan, Decisions, Remaining Work and Risks, Scope, Verification

### Community 108 - "telemetry-api.ts"
Cohesion: 0.57
Nodes (6): fetchTelemetryApi(), sendTelemetryCommand(), telemetryApiBase(), TelemetryApiError, TelemetryReply, tokenHeaders()

### Community 109 - "copy-assets.mjs"
Cohesion: 0.29
Nodes (5): __dirname, __filename, destDir, srcDir, possibleSrcDirs

### Community 110 - "Remove Hardcoded Date Fallbacks"
Cohesion: 0.33
Nodes (3): Default Analytics to Latest Recorded Date, Remove Hardcoded Date Fallbacks, getTelemetryChartData

### Community 111 - "MyEcoAcSection"
Cohesion: 0.60
Nodes (4): MyEcoAcSection(), Problem(), StoredPower(), useMyEco()

## Ambiguous Edges - Review These
- `Dual-Database Architecture (sparta_energy + energy_meter)` → `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)`  [AMBIGUOUS]
  docs/agent-notes/2026-08-21-1013-sparta-aiven-real-data-integration.md · relation: conceptually_related_to

## Knowledge Gaps
- **10 isolated node(s):** `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports`, `Store IoT Status Classification (live / historical / unassigned)`, `myECO Sub-Meter API & Recorder Service` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 658 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `checklist-list.tsx`, `report-mail-service.ts`, `telemetry-service.ts`, `checklist-editor.tsx`, `Button`, `perangkat/page.tsx`, `request-params.ts`, `checklist.ts`, `store-service.ts`, `dashboard-overview.tsx`, `app-sidebar.tsx`, `lucide-react`, `workbook-builder.tsx`, `package.json`, `device-table.tsx`, `getRequestAccess`, `dependencies`, `access.ts`, `report-service.ts`, `proxy.ts`, `Store`, `equipment-catalog.ts`, `getIotDeviceDataList`, `app/layout.tsx`, `health-service.ts`, `myeco-service.ts`, `breadcrumb.tsx`, `getRequestScope`, `getRequestScope`, `workbook-service.ts`, `excel/page.tsx`, `reports.ts`, `sample-count-service.ts`, `[filename]/route.ts`, `laporan/layout.tsx`, `control-route.ts`, `[storeId]/live/route.ts`, `[storeId]/page.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **What connects `RFC-2047`, `PLN B2/TR Tariff (Rp 1.444,7/kWh)`, `Custom Workbook & Scheduled Email Reports` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `checklist-equipment.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07337662337662337 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `checklist-list.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `checklist-editor.tsx`, `Button`, `perangkat/page.tsx`, `sheet-surface.tsx`, `sample-coverage-dialog.tsx`, `dashboard-overview.tsx`, `app-sidebar.tsx`, `lucide-react`, `workbook-builder.tsx`, `device-table.tsx`, `react`, `Store`, `app/layout.tsx`, `telemetry-date-picker.tsx`, `breadcrumb.tsx`, `phase-gauge-grid.tsx`, `laporan/layout.tsx`, `utils.ts`, `[storeId]/page.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `checklist-list.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14204081632653062 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Button` to `checklist-list.tsx`, `store-monitoring-page.tsx`, `store-analytics-widget.tsx`, `checklist-editor.tsx`, `perangkat/page.tsx`, `sheet-surface.tsx`, `store-service.ts`, `sample-coverage-dialog.tsx`, `dashboard-overview.tsx`, `lucide-react`, `workbook-builder.tsx`, `package.json`, `device-table.tsx`, `react`, `dependencies`, `access.ts`, `Store`, `app/layout.tsx`, `health-service.ts`, `types.ts`, `telemetry-date-picker.tsx`, `breadcrumb.tsx`, `next`, `xlsx.ts`, `myeco-ac-section.tsx`, `cn`, `sample-count-service.ts`, `utils.ts`, `[storeId]/page.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Dual-Database Architecture (sparta_energy + energy_meter)` and `Aiven IoT PostgreSQL/TimescaleDB (devices, telemetry, history)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._