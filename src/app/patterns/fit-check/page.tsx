"use client";

import { useState } from "react";
import { PageHeader } from "@/site/docs/PageHeader";
import { PlatformTabs } from "@/components/ui/PlatformTabs";
import { ArrowList, DocSection, DocTable, PreviewSection, SourceNote, UsageGrid } from "@/site/docs/PatternDoc";

type Severity = "blocker" | "warning" | "confirm";

interface Conflict {
  severity: Severity;
  message: string;
}

interface Person {
  id: string;
  name: string;
  initials: string;
  headline: string;
  conflicts: Conflict[];
}

const PEOPLE: Person[] = [
  { id: "1", name: "Maya Chen", initials: "MC", headline: "Staff iOS Engineer · $210k floor", conflicts: [] },
  {
    id: "2",
    name: "Daniel Okafor",
    initials: "DO",
    headline: "Senior Backend Engineer · $185k floor",
    conflicts: [{ severity: "confirm", message: "Based in Calgary; open to relocating to Vancouver" }],
  },
  {
    id: "3",
    name: "Priya Raman",
    initials: "PR",
    headline: "Engineering Manager · $240k floor",
    conflicts: [
      { severity: "warning", message: "Floor $240k is above the top of the $200–230k band" },
      { severity: "confirm", message: "Needs visa sponsorship: ask the client" },
    ],
  },
  {
    id: "4",
    name: "Sam Whitfield",
    initials: "SW",
    headline: "Senior iOS Engineer · $170k floor",
    conflicts: [
      { severity: "blocker", message: "Wants remote; role is hybrid" },
      { severity: "blocker", message: "Non-negotiable “No on-call” matches the role's must-have “On-call rotation”" },
      { severity: "confirm", message: "Missing must-have: SwiftData" },
    ],
  },
];

const RANK: Record<Severity, number> = { confirm: 0, warning: 1, blocker: 2 };

const SEVERITY_STYLE: Record<Severity, { label: string; icon: string; text: string; bg: string }> = {
  blocker: { label: "Dealbreaker", icon: "✕", text: "text-[rgb(var(--status-danger-text))]", bg: "bg-[rgb(var(--status-danger))]/12" },
  warning: { label: "Warning", icon: "!", text: "text-[rgb(var(--status-warning-text))]", bg: "bg-[rgb(var(--status-warning))]/12" },
  confirm: { label: "Confirm", icon: "?", text: "text-[rgb(var(--accent-text))]", bg: "bg-[rgb(var(--accent-subtle))]" },
};

function worst(conflicts: Conflict[]): Severity | null {
  return conflicts.reduce<Severity | null>((w, c) => (w === null || RANK[c.severity] > RANK[w] ? c.severity : w), null);
}

function SummaryBadge({ conflicts }: { conflicts: Conflict[] }) {
  const w = worst(conflicts);
  const base = "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap";
  if (w === null)
    return <span className={`${base} bg-[rgb(var(--status-success))]/12 text-[rgb(var(--status-success-text))]`}>✓ Clear fit</span>;
  const s = SEVERITY_STYLE[w];
  const label =
    w === "blocker"
      ? `${conflicts.filter((c) => c.severity === "blocker").length} dealbreaker`
      : w === "warning"
        ? "Check fit"
        : `${conflicts.length} to confirm`;
  return (
    <span className={`${base} ${s.bg} ${s.text}`}>
      <span aria-hidden>{s.icon}</span> {label}
    </span>
  );
}

function ConflictLine({ c }: { c: Conflict }) {
  const s = SEVERITY_STYLE[c.severity];
  return (
    <li className="flex gap-2 text-[12px] text-[rgb(var(--text-secondary))]">
      <span aria-hidden className={`font-bold ${s.text}`}>{s.icon}</span>
      <span>
        <span className="sr-only">{s.label}: </span>
        {c.message}
      </span>
    </li>
  );
}

const CODE = {
  react: {
    filename: "FitCheck.tsx",
    code: `type Severity = "confirm" | "warning" | "blocker";   // ascending
interface Conflict { kind: string; severity: Severity; message: string }

const rank = { confirm: 0, warning: 1, blocker: 2 } as const;
export const worst = (cs: Conflict[]) =>
  cs.reduce<Severity | null>((w, c) => (!w || rank[c.severity] > rank[w] ? c.severity : w), null);

// Pure, explainable rules: every flag carries the sentence that justifies it.
export function evaluate(candidate: Profile, role: Role): Conflict[] {
  const out: Conflict[] = [];
  if (candidate.work === "remote" && role.work !== "remote")
    out.push({ kind: "work", severity: "blocker", message: \`Wants remote; role is \${role.work}\` });
  if (role.work !== "remote" && !sameMetro(candidate.location, role.location))
    out.push(candidate.willingToRelocate
      ? { kind: "location", severity: "confirm", message: \`Based in \${candidate.location}; open to relocating\` }
      : { kind: "location", severity: "blocker", message: \`Won't relocate to \${role.location}\` });
  // …compensation, non-negotiables, visa, must-haves
  return dedupe(out).sort((a, b) => rank[b.severity] - rank[a.severity]);
}

export function FitSummaryBadge({ conflicts }: { conflicts: Conflict[] }) {
  switch (worst(conflicts)) {
    case "blocker": return <Badge variant="danger" icon="x-octagon">{conflicts.filter(c => c.severity === "blocker").length} dealbreaker</Badge>;
    case "warning": return <Badge variant="warning" icon="alert-triangle">Check fit</Badge>;
    case "confirm": return <Badge variant="accent" icon="help-circle">{conflicts.length} to confirm</Badge>;
    default:        return <Badge variant="success" icon="check-circle">Clear fit</Badge>;
  }
}`,
  },
  html: {
    filename: "fit-check.html",
    code: `<li class="fit-row">
  <div class="fit-row__head">
    <span class="avatar" aria-hidden="true">SW</span>
    <div><p class="fit-row__name">Sam Whitfield</p><p class="fit-row__sub">Senior iOS Engineer · $170k floor</p></div>
    <span class="fit-badge fit-badge--blocker">2 dealbreaker</span>
  </div>
  <!-- Blockers stay visible while the row is collapsed -->
  <ul class="fit-row__conflicts">
    <li><span class="sr-only">Dealbreaker: </span>Wants remote; role is hybrid</li>
  </ul>
</li>

<style>
.fit-badge { border-radius: 999px; padding: 2px 8px; font-size: 11px; font-weight: 600; }
.fit-badge--blocker { color: rgb(var(--status-danger-text));  background: rgb(var(--status-danger) / .12); }
.fit-badge--warning { color: rgb(var(--status-warning-text)); background: rgb(var(--status-warning) / .12); }
.fit-badge--confirm { color: rgb(var(--accent-text));         background: rgb(var(--accent-subtle)); }
.fit-badge--clear   { color: rgb(var(--status-success-text)); background: rgb(var(--status-success) / .12); }
</style>`,
  },
  swift: {
    filename: "FitSummaryBadge.swift",
    code: `import SwiftUI

struct FitConflict: Identifiable, Hashable {
    enum Severity: Int, Comparable {
        case confirm, warning, blocker            // ascending
        static func < (l: Self, r: Self) -> Bool { l.rawValue < r.rawValue }
    }
    var kind: String
    var severity: Severity
    var message: String                            // the reason, in one sentence
    var id: String { "\\(kind)|\\(message)" }
}

/// One badge summarizing the worst conflict; the list itself explains why.
struct FitSummaryBadge: View {
    let conflicts: [FitConflict]

    var body: some View {
        switch conflicts.map(\\.severity).max() {
        case .blocker?:
            SitkaBadge(label: "\\(conflicts.filter { $0.severity == .blocker }.count) dealbreaker",
                       variant: .danger, icon: "xmark.octagon.fill")
        case .warning?:
            SitkaBadge(label: "Check fit", variant: .warning, icon: "exclamationmark.triangle.fill")
        case .confirm?:
            SitkaBadge(label: "\\(conflicts.count) to confirm", variant: .info, icon: "questionmark.circle")
        case nil:
            SitkaBadge(label: "Clear fit", variant: .success, icon: "checkmark.circle.fill")
        }
    }
}

struct ConflictRow: View {
    let conflict: FitConflict
    var body: some View {
        Label(conflict.message, systemImage: conflict.severity.symbol)
            .font(.footnote)
            .accessibilityLabel("\\(conflict.severity.label): \\(conflict.message)")
    }
}`,
  },
};

export default function FitCheckPage() {
  const [hideBlocked, setHideBlocked] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const ranked = [...PEOPLE]
    .filter((p) => !hideBlocked || !p.conflicts.some((c) => c.severity === "blocker"))
    .sort((a, b) => {
      const count = (p: Person, s: Severity) => p.conflicts.filter((c) => c.severity === s).length;
      return count(a, "blocker") - count(b, "blocker") || count(a, "warning") - count(b, "warning") || a.conflicts.length - b.conflicts.length;
    });

  return (
    <div>
      <PageHeader
        title="Fit Check"
        badge="New"
        description="Compares a record against a set of requirements and flags every conflict at one of three severities (dealbreaker, warning, confirm) with a sentence explaining why. One summary badge per row; the list ranks fewest dealbreakers first."
      />
      <SourceNote
        sources={[
          { app: "TalentFlo", file: "Shared/Services/ConflictEngine.swift" },
          { app: "TalentFlo", file: "Features/Roles/RolesView.swift" },
        ]}
      />

      <PreviewSection>
        <div className="mx-auto max-w-md rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold text-[rgb(var(--text-primary))]">Senior iOS Engineer</p>
              <p className="text-[12px] text-[rgb(var(--text-secondary))]">Hybrid · Vancouver · $200–230k</p>
            </div>
            <label className="flex items-center gap-2 text-[12px] text-[rgb(var(--text-secondary))]">
              <input type="checkbox" checked={hideBlocked} onChange={(e) => setHideBlocked(e.target.checked)} />
              Hide dealbreakers
            </label>
          </div>
          <ul className="divide-y divide-[rgb(var(--border-subtle))]">
            {ranked.map((p) => {
              const open = expanded === p.id;
              const visible = open ? p.conflicts : p.conflicts.filter((c) => c.severity === "blocker");
              return (
                <li key={p.id} className="py-3">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpanded(open ? null : p.id)}
                    className="flex w-full items-center gap-3 text-left"
                  >
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--accent-subtle))] text-[11px] font-semibold text-[rgb(var(--accent-text))]"
                    >
                      {p.initials}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium text-[rgb(var(--text-primary))]">{p.name}</span>
                      <span className="block truncate text-[12px] text-[rgb(var(--text-secondary))]">{p.headline}</span>
                    </span>
                    <SummaryBadge conflicts={p.conflicts} />
                  </button>
                  {visible.length > 0 && (
                    <ul className="mt-2 space-y-1 pl-11">
                      {visible.map((c) => (
                        <ConflictLine key={c.message} c={c} />
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[11px] text-[rgb(var(--text-tertiary))]">
            Ranked by fewest dealbreakers, then warnings. Tap a row for every flag.
          </p>
        </div>
      </PreviewSection>

      <DocSection title="Severities" intro="Three levels, each with its own action. Sort conflicts by severity, highest first, everywhere they appear.">
        <DocTable
          headers={["Severity", "Means", "Colour", "What the user does"]}
          rows={[
            ["Dealbreaker", "Directly contradicts a stated hard requirement (remote-only vs. a hybrid role; won't relocate).", "--status-danger-text", "Don't proceed. Shown even when the row is collapsed."],
            ["Warning", "Probably a problem, but negotiable (comp floor above the band, hybrid vs. fully on-site).", "--status-warning-text", "Talk it through before proceeding."],
            ["Confirm", "The app can't verify it from the data it has (visa sponsorship, a must-have not listed).", "--accent-text", "Ask. Not a negative signal."],
            ["Clear fit", "No conflicts found by the rules.", "--status-success-text", "Proceed. Say “clear fit”, not “perfect match”: rules only check what was entered."],
          ]}
        />
      </DocSection>

      <DocSection title="Anatomy">
        <DocTable
          headers={["Part", "Purpose"]}
          rows={[
            ["Summary badge", "The worst severity, with a count for dealbreakers (“2 dealbreaker”) or confirms (“3 to confirm”). One badge per row, never one per conflict."],
            ["Conflict line", "Severity icon + one sentence naming both sides (“Wants remote; role is hybrid”). The sentence is the explanation; no score or percentage."],
            ["Collapsed row", "Shows dealbreakers only. Expanding reveals warnings and confirms, plus row actions (Open profile, Remove)."],
            ["Ranking", "Fewest dealbreakers, then fewest warnings, then fewest conflicts, then a domain tiebreak (actively looking first)."],
            ["Hide toggle", "“Hide dealbreakers” on in matchers, off on a shortlist the user built themselves."],
          ]}
        />
      </DocSection>

      <DocSection title="Rules engine">
        <ArrowList
          items={[
            "Keep the engine a pure function over plain value snapshots (not database models), so it is unit-testable and runs anywhere the badge renders.",
            "Be conservative: when two values can't be compared (different currencies, unparseable text), emit a Confirm, never a Dealbreaker.",
            "De-duplicate by kind + message: a “Remote only” tag and a remote work preference should produce one flag, not two.",
            "Match loosely where people type freely: “Vancouver, BC” and “vancouver” are the same metro.",
            "Free-text hard requirements are checked against the other side's free text. Treat a match as a Dealbreaker and say which two phrases matched.",
          ]}
        />
      </DocSection>

      <DocSection title="When to use">
        <UsageGrid
          items={[
            { heading: "Hard constraints on both sides", body: "Candidate vs. role, tenant vs. listing, part vs. assembly: anywhere one side's requirements can contradict the other's facts.", good: true },
            { heading: "Pre-flight before an action", body: "Before pitching, booking or submitting, so the user never acts on an incompatible match.", good: true },
            { heading: "Graded quality", body: "If the question is “how good”, not “is anything wrong”, use Score Explainer's letter grade and breakdown instead.", good: false },
            { heading: "Opaque match scores", body: "Don't collapse conflicts into a percentage. “72% match” hides the one dealbreaker that matters.", good: false },
          ]}
        />
      </DocSection>

      <DocSection title="Implementation">
        <PlatformTabs code={CODE} />
      </DocSection>

      <DocSection title="Accessibility">
        <ArrowList
          items={[
            "Severity is never colour alone: each line has a distinct icon (✕, !, ?) and a spoken prefix (“Dealbreaker: …”).",
            "The summary badge is text (“2 dealbreaker”), so it reads correctly with the row's combined accessibility label.",
            "Expandable rows use a button with aria-expanded; the conflicts list follows it in reading order.",
            "Status text uses --status-*-text tokens, which clear 4.5:1 on every surface in both themes.",
          ]}
        />
      </DocSection>
    </div>
  );
}
