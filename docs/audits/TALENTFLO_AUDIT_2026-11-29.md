# TalentFlo pattern audit (2026-11-29)

TalentFlo is a local-first recruiter CRM (SwiftUI, SwiftData + CloudKit) built on SitkaFlo. This pass reviewed every view in `output/TalentFlo` at `d17a0f8` ("Add TalentFlo app icon and align UI with Sitka components") for components and patterns Sitka doesn't document yet.

## 1. Added to Sitka (1.14.0)

| Sitka page | Type | TalentFlo source | Why it's new |
|---|---|---|---|
| `/patterns/fit-check` | Pattern | `ConflictEngine.swift`, `FitSummaryBadge`, `ShortlistRow`, `ShortlistMatcherSheet` | Three-severity conflict check (dealbreaker / warning / confirm) with one explanatory sentence per flag, a worst-severity summary badge and fewest-dealbreakers-first ranking. Score Explainer covers graded quality; nothing covered pass/fail constraints. |
| `/patterns/record-handoff` | Pattern | `HandoffCodec.swift`, `CardImportSheet.swift`, `CardImportService.swift`, `RoleHandoffSheet` | Serverless record sharing (JSON → zlib → base64url in a link fragment, or a typed file), a sender-side field allow-list, and a receiver confirm step that matches by unique key and merges without overwriting. Also the TalentFlo ↔ JobFlo cross-app handoff. Collaboration & Sharing only covered live CloudKit sharing. |
| `/components/description-list` | Component | `FactRow` (`CommonViews.swift`) | Icon / label / trailing value rows with a tertiary em dash for empty values. Used in every TalentFlo detail card; Sitka had no key–value list. |
| `/components/chip` → Tag editor | Update | `TagEditor` (`CommonViews.swift`) | Comma-paste, case-insensitive de-duplication, suggestion row that hides added values. |
| `/patterns/review-sweep` → Threshold dashboard | Update | `PulseView.swift` | Standing "going cold" list: segmented threshold with counts per option, "Never logged" rows, one-tap prefilled check-in, exclusions. |

## 2. Already covered (no change)

- Notes timeline (`NotesTimeline.swift`): typed icons on a vertical rail. Covered by Activity Feed and Journey Timeline.
- Stat tiles on Pulse: `SitkaStatTile`, KPI Tile.
- Soft-limit meter in Settings (`SitkaProgressBar` of free candidates used): Paywall soft-limit variant.
- iCloud sync row (`FloSyncStatusIcon`): Sync Status.
- JSON backup / CSV export / merge-only restore: Import / Export.
- Filter chip bar with counts and an overflow menu (`NetworkFilterBar`): Chip filter variant.
- Empty states via `ContentUnavailableView`: Empty States foundation.

## 3. Token findings (not applied)

These need a decision, so no token changes were made.

1. **Per-app brand hue.** TalentFlo sets `brandPrimary` to indigo (`#4F46E5` / `#818CF8`) and `brandSecondary` to teal so it reads as a sibling of JobFlo's green. Sitka's accent is now green (`brand.500`). This is the same open per-app-accent question first raised in the 1.9.0 ecosystem audit.
2. **Dealbreaker hue.** `DealbreakerStyle.tint` (`#BE123C` / `#FB7185`) is a dedicated rose used for non-negotiable pills, separate from `statusDanger`. Recommend TalentFlo use `--status-danger-text` plus the `nosign` icon instead; the icon already carries the distinction.
3. **Raw status colours.** `CandidateStatus.tint` and `FitConflict.Severity.tint` use Tailwind hex values (`#EA580C`, `#16A34A`, `#DC2626`, `#D97706`, `#2563EB`) instead of `statusWarning`, `statusSuccess`, `statusDanger` and the accent. The light-mode values are fills; as text they need the `status*Text` tones from 1.13.0.
4. **Language bar palette.** `ProofOfWorkCard` mixes brand colours with system `.orange`, `.pink`, `.gray`. Should use `color.categorical.1–8`.

## 4. SitkaFlo gaps seen in TalentFlo

- `InitialsAvatar` is hand-built because SitkaFlo 1.0.0's `SFAvatarGroup` renders only one letter.
- `EmptyStateView` wraps `ContentUnavailableView` because `SitkaEmptyState` ships after SitkaFlo 1.0.0.
- `FlowLayout` (wrapping chip row) is app-local; it is needed by every tag list and belongs in SitkaFlo.
