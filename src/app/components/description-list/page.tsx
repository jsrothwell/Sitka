import type { Metadata } from "next";
import { PageHeader } from "@/site/docs/PageHeader";
import { PropsTable } from "@/site/docs/PropsTable";
import { PlatformTabs } from "@/components/ui/PlatformTabs";
import { ArrowList, DocSection, DocTable, PreviewSection, SourceNote, UsageGrid } from "@/site/docs/PatternDoc";
import { ArrowUpToLine, Calendar, Home, MapPin, Plane, IdCard } from "lucide-react";

export const metadata: Metadata = { title: "Description List" };

const PROPS = [
  { name: "items", type: "{ icon?: ReactNode; label: string; value?: string; emphasize?: boolean }[]", required: true, description: "Rows in display order. A missing or empty value renders an em dash in tertiary text." },
  { name: "emptyValue", type: "string", default: '"—"', description: "Placeholder for empty values. Keep it a dash; “N/A” and “Unknown” read as data." },
  { name: "layout", type: '"inline" | "stacked"', default: '"inline"', description: "inline puts label and value on one row (value trailing); stacked puts the value under the label for long values." },
  { name: "className", type: "string", description: "Extra classes for the <dl>." },
];

const ROWS = [
  { icon: ArrowUpToLine, label: "Comp floor", value: "$210k", emphasize: true },
  { icon: MapPin, label: "Location", value: "Vancouver, BC" },
  { icon: Home, label: "Work style", value: "Hybrid" },
  { icon: Plane, label: "Relocation", value: "Open to it (Toronto, Seattle)" },
  { icon: Calendar, label: "Notice", value: "" },
  { icon: IdCard, label: "Visa", value: "Citizen" },
];

const CODE = {
  react: {
    filename: "DescriptionList.tsx",
    code: `import type { ReactNode } from "react";

interface Item { icon?: ReactNode; label: string; value?: string; emphasize?: boolean }

export function DescriptionList({ items, emptyValue = "—" }: { items: Item[]; emptyValue?: string }) {
  return (
    <dl className="flex flex-col gap-2">
      {items.map(({ icon, label, value, emphasize }) => {
        const empty = !value?.trim();
        return (
          <div key={label} className="flex items-baseline gap-2">
            {icon && <span aria-hidden className="w-5 shrink-0 text-[rgb(var(--text-tertiary))]">{icon}</span>}
            <dt className="text-[13px] text-[rgb(var(--text-secondary))]">{label}</dt>
            <dd className={\`ml-auto text-right text-[14px] \${empty ? "text-[rgb(var(--text-tertiary))]" : "text-[rgb(var(--text-primary))]"} \${emphasize ? "font-semibold" : ""}\`}>
              {empty ? <><span aria-hidden>{emptyValue}</span><span className="sr-only">Not set</span></> : value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}`,
  },
  html: {
    filename: "description-list.html",
    code: `<dl class="dlist">
  <div class="dlist__row">
    <dt>Comp floor</dt><dd class="is-emphasized">$210k</dd>
  </div>
  <div class="dlist__row">
    <dt>Notice</dt><dd class="is-empty"><span aria-hidden="true">—</span><span class="sr-only">Not set</span></dd>
  </div>
</dl>

<style>
.dlist { display: flex; flex-direction: column; gap: 8px; }
.dlist__row { display: flex; align-items: baseline; gap: 8px; }
.dlist dt { font-size: 13px; color: rgb(var(--text-secondary)); }
.dlist dd { margin-left: auto; text-align: right; font-size: 14px; color: rgb(var(--text-primary)); }
.dlist dd.is-empty { color: rgb(var(--text-tertiary)); }
.dlist dd.is-emphasized { font-weight: 600; }
</style>`,
  },
  swift: {
    filename: "FactRow.swift",
    code: `import SwiftUI

/// One label–value row. Stack several in a VStack inside a card section.
struct FactRow: View {
    let symbol: String
    let label: String
    let value: String
    var emphasize = false
    @Environment(\\.sitkaTheme) private var theme

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: theme.spacing.sm) {
            Image(systemName: symbol)
                .frame(width: 20)                                   // icons align in a column
                .foregroundStyle(theme.colors.textTertiary)
            Text(label)
                .font(theme.typography.bodySmall)
                .foregroundStyle(theme.colors.textSecondary)
            Spacer(minLength: theme.spacing.sm)
            Text(value.isEmpty ? "—" : value)
                .font(emphasize ? theme.typography.labelLarge : theme.typography.bodyMedium)
                .foregroundStyle(value.isEmpty ? theme.colors.textTertiary : theme.colors.textPrimary)
                .multilineTextAlignment(.trailing)
        }
        .accessibilityElement(children: .combine)              // “Notice, —” → reads as one row
        .accessibilityValue(value.isEmpty ? "Not set" : value)
    }
}

// For forms and sheets, prefer the system row:
// LabeledContent("Comp floor", value: candidate.minimumCompensation)`,
  },
};

export default function DescriptionListPage() {
  return (
    <div>
      <PageHeader
        title="Description List"
        badge="New"
        description="Label–value rows for read-only facts: an optional icon column, the label, and a trailing value. Empty values show a tertiary em dash so missing data is visible without looking like data."
      />
      <SourceNote sources={[{ app: "TalentFlo", file: "Shared/Components/CommonViews.swift (FactRow)" }]} />

      <PreviewSection>
        <div className="mx-auto max-w-sm rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-5">
          <p className="mb-3 text-[15px] font-semibold text-[rgb(var(--text-primary))]">Dealbreakers &amp; Logistics</p>
          <dl className="flex flex-col gap-2">
            {ROWS.map(({ icon: Icon, label, value, emphasize }) => {
              const empty = !value.trim();
              return (
                <div key={label} className="flex items-baseline gap-2">
                  <Icon aria-hidden size={14} className="w-5 shrink-0 self-center text-[rgb(var(--text-tertiary))]" />
                  <dt className="text-[13px] text-[rgb(var(--text-secondary))]">{label}</dt>
                  <dd
                    className={`ml-auto text-right text-[14px] ${empty ? "text-[rgb(var(--text-tertiary))]" : "text-[rgb(var(--text-primary))]"} ${emphasize ? "font-semibold" : ""}`}
                  >
                    {empty ? (
                      <>
                        <span aria-hidden>—</span>
                        <span className="sr-only">Not set</span>
                      </>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </PreviewSection>

      <DocSection title="Anatomy">
        <DocTable
          headers={["Part", "Token", "Notes"]}
          rows={[
            ["Icon", "--text-tertiary, 20pt column", "Optional, but all-or-nothing within one list so labels line up."],
            ["Label", "--text-secondary, body small", "Short noun phrase (“Comp floor”, not “Minimum compensation the candidate will accept”)."],
            ["Value", "--text-primary, body medium", "Trailing-aligned. Wraps onto multiple lines and stays right-aligned."],
            ["Emphasized value", "label large / font-semibold", "At most one or two per list: the fact the user scans for first."],
            ["Empty value", "--text-tertiary “—”", "Spoken as “Not set”. Keep the row so the gap prompts the user to fill it."],
          ]}
        />
      </DocSection>

      <DocSection title="When to use">
        <UsageGrid
          items={[
            { heading: "Read-only facts in a card", body: "Profile logistics, order details, a role setup: short labels, short values.", good: true },
            { heading: "Show missing data", body: "Keep empty rows with a dash when the gap is useful information (“Notice: —” means ask on the next call).", good: true },
            { heading: "Editable fields", body: "Use a Form with inputs. Tapping a description row should open the editor, not edit in place.", good: false },
            { heading: "Comparing many records", body: "Use a Table. A description list describes one thing.", good: false },
          ]}
        />
      </DocSection>

      <DocSection title="Props">
        <PropsTable props={PROPS} />
      </DocSection>

      <DocSection title="Implementation">
        <PlatformTabs code={CODE} />
      </DocSection>

      <DocSection title="Accessibility">
        <ArrowList
          items={[
            "On the web use <dl>, <dt> and <dd> so screen readers announce label–value pairs.",
            "In SwiftUI, combine each row into one accessibility element so VoiceOver reads “Comp floor, $210k” in one swipe.",
            "Empty values are spoken as “Not set”, never “em dash”.",
            "Icons are decorative (aria-hidden); the label carries the meaning.",
          ]}
        />
      </DocSection>
    </div>
  );
}
