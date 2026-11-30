"use client";

import { useState } from "react";
import { PageHeader } from "@/site/docs/PageHeader";
import { PlatformTabs } from "@/components/ui/PlatformTabs";
import { ArrowList, DocSection, DocTable, PreviewSection, SourceNote, UsageGrid } from "@/site/docs/PatternDoc";

const CODE = {
  react: {
    filename: "handoff.ts",
    code: `// The record travels inside the URL fragment, which browsers never send to a server.
// https://example.com/app/card#data=<base64url(zlib(json))>

export interface CardPayload { schemaVersion: 1; fullName: string; email?: string; githubUsername?: string; /* …only shareable fields */ }

export async function encodeCardURL(card: CardPayload): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(card));
  const deflated = await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer();
  const b64 = btoa(String.fromCharCode(...new Uint8Array(deflated))).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");
  const url = \`https://example.com/app/card#data=\${b64}\`;
  if (url.length > 8_000) throw new Error("Card is too large for a link. Share it as a file instead.");
  return url;
}

// Import never writes on open: decode, find a match, then show the confirm step.
export function findMatch(card: CardPayload, records: Candidate[]) {
  const byEmail = card.email && records.find(r => r.email?.toLowerCase() === card.email!.toLowerCase());
  if (byEmail) return { record: byEmail, reason: "email" as const };
  // Never match on name alone: two people can share one.
  const gh = card.githubUsername?.toLowerCase();
  const byGitHub = gh && records.find(r => r.githubUsername?.toLowerCase() === gh);
  return byGitHub ? { record: byGitHub, reason: "githubUsername" as const } : null;
}

// Merge fills blanks and unions lists. It never touches notes, status or history.
export function merge(card: CardPayload, into: Candidate): Candidate {
  const fill = (cur?: string, next?: string) => (cur?.trim() ? cur : next ?? cur);
  return { ...into, email: fill(into.email, card.email), phone: fill(into.phone, card.phone),
           skills: unionCaseInsensitive(into.skills, card.skills) };
}`,
  },
  html: {
    filename: "import-confirm.html",
    code: `<dialog class="handoff" aria-labelledby="handoff-title">
  <h2 id="handoff-title">Candidate Card</h2>
  <p class="handoff__provenance">Shared directly by the sender. Nothing was uploaded.</p>

  <fieldset>
    <legend>Already in your network</legend>
    <label><input type="radio" name="as" value="update" checked> Update Maya Chen</label>
    <label><input type="radio" name="as" value="create"> Create a new candidate</label>
    <p class="hint">Matched by email. Updating fills empty fields and adds new skills; your notes, status and history are kept.</p>
  </fieldset>

  <dl class="handoff__fields"><!-- read-only preview of every incoming field --></dl>

  <footer>
    <button value="cancel">Cancel</button>
    <button value="confirm" class="primary">Update</button>
  </footer>
</dialog>`,
  },
  swift: {
    filename: "CardImportSheet.swift",
    code: `import SwiftUI

/// Confirmation step for an incoming record (Universal Link or document).
/// Nothing is written until the user chooses Update or Create.
struct CardImportSheet: View {
    let card: CandidateCardPayload
    let match: CardMatch?                       // found by email, then GitHub username
    var onCommit: (ImportChoice) -> Void
    @State private var choice: ImportChoice = .update
    @Environment(\\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Label("Shared directly by the sender. Nothing was uploaded; the card travelled inside the link or file.",
                          systemImage: "arrow.down.circle.fill")
                        .font(.footnote).foregroundStyle(.secondary)
                }
                if let match {
                    Section {
                        Picker("Import as", selection: $choice) {
                            Text("Update \\(match.record.fullName)").tag(ImportChoice.update)
                            Text("Create a new candidate").tag(ImportChoice.create)
                        }
                        .pickerStyle(.inline).labelsHidden()
                    } header: { Text("Already in your network") }
                      footer: { Text("Matched by \\(match.reason.label). Your notes, status and history are kept.") }
                }
                Section("Candidate") {
                    LabeledContent("Name", value: card.fullName)
                    if let email = card.email { LabeledContent("Email", value: email) }
                }
            }
            .formStyle(.grouped)
            .navigationTitle("Candidate Card")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button(match != nil && choice == .update ? "Update" : "Add to Network") { onCommit(choice); dismiss() }
                }
            }
        }
    }
}

// Route links and files to the same sheet.
// .onOpenURL { url in router.pendingCard = try? CandidateCardPayload.decode(from: url) }`,
  },
};

export default function RecordHandoffPage() {
  const [includeContact, setIncludeContact] = useState(true);
  const [choice, setChoice] = useState<"update" | "create">("update");
  const [done, setDone] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Record Handoff"
        badge="New"
        description="Send a record from one person's app to another's with no server: the data rides inside a link fragment or a file. The sender picks what to include; the receiver sees a confirm step that matches existing records and merges without overwriting their own data."
      />
      <SourceNote
        sources={[
          { app: "TalentFlo", file: "Features/Network/CardImportSheet.swift" },
          { app: "TalentFlo", file: "Shared/Services/HandoffCodec.swift" },
          { app: "TalentFlo", file: "Shared/Services/CardImportService.swift" },
        ]}
      />

      <PreviewSection>
        <div className="grid gap-4 md:grid-cols-2">
          {/* Sender */}
          <div className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[rgb(var(--text-tertiary))]">Sender · Share sheet</p>
            <label className="flex items-center justify-between gap-3 border-b border-[rgb(var(--border-subtle))] pb-3 text-[14px] text-[rgb(var(--text-primary))]">
              Include email &amp; phone
              <input type="checkbox" checked={includeContact} onChange={(e) => setIncludeContact(e.target.checked)} />
            </label>
            <p className="mt-2 text-[11px] text-[rgb(var(--text-tertiary))]">
              Cards never include your notes, relationship status, role shortlists or GitHub snapshot. The data rides inside the
              link; nothing is uploaded.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-[14px] font-medium text-[rgb(var(--accent-text))]">
              <span>🔗 Share Link</span>
              <span>⧉ Copy Link</span>
              <span>📄 Share .talentflo File</span>
            </div>
          </div>

          {/* Receiver */}
          <div className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[rgb(var(--text-tertiary))]">Receiver · Confirm import</p>
            <p className="mb-3 text-[12px] text-[rgb(var(--text-secondary))]">⬇ Shared directly by the sender. Nothing was uploaded.</p>
            <fieldset className="rounded-lg border border-[rgb(var(--border-subtle))] p-3">
              <legend className="px-1 text-[11px] font-semibold uppercase tracking-wider text-[rgb(var(--text-tertiary))]">
                Already in your network
              </legend>
              {(["update", "create"] as const).map((v) => (
                <label key={v} className="flex items-center gap-2 py-1 text-[14px] text-[rgb(var(--text-primary))]">
                  <input type="radio" name="import-as" checked={choice === v} onChange={() => setChoice(v)} />
                  {v === "update" ? "Update Maya Chen" : "Create a new candidate"}
                </label>
              ))}
              <p className="mt-1 text-[11px] text-[rgb(var(--text-tertiary))]">
                Matched by email. Updating fills empty fields and adds new skills; your notes, status and history are kept.
              </p>
            </fieldset>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[13px]">
              <dt className="text-[rgb(var(--text-secondary))]">Name</dt>
              <dd className="text-right text-[rgb(var(--text-primary))]">Maya Chen</dd>
              {includeContact && (
                <>
                  <dt className="text-[rgb(var(--text-secondary))]">Email</dt>
                  <dd className="text-right text-[rgb(var(--text-primary))]">maya@example.com</dd>
                </>
              )}
              <dt className="text-[rgb(var(--text-secondary))]">Comp floor</dt>
              <dd className="text-right text-[rgb(var(--text-primary))]">$210k</dd>
            </dl>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDone(null)}
                className="rounded-full px-3 py-1.5 text-[13px] font-semibold text-[rgb(var(--accent-text))]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setDone(choice === "update" ? "Maya Chen updated. Notes and history kept." : "Added to your network.")}
                className="rounded-full bg-[rgb(var(--accent))] px-3 py-1.5 text-[13px] font-semibold text-[rgb(var(--on-accent))]"
              >
                {choice === "update" ? "Update" : "Add to Network"}
              </button>
            </div>
            <p role="status" className="mt-2 min-h-[1.25rem] text-[12px] text-[rgb(var(--status-success-text))]">
              {done}
            </p>
          </div>
        </div>
      </PreviewSection>

      <DocSection title="Flow">
        <DocTable
          headers={["Step", "Rule"]}
          rows={[
            ["1. Choose fields", "The sender sees a toggle for anything personal (contact details) and a footer listing what is never included (private notes, status, internal links). The payload is an explicit allow-list type, never the full model."],
            ["2. Encode", "JSON (sorted keys) → zlib → base64url, no padding, in the URL fragment (#data=…). Fragments aren't sent to the server, so a static landing page can hand off to the app. Carry a schemaVersion and decode older versions."],
            ["3. Share", "Offer a link (Messages, email) and a typed document (.talentflo) for AirDrop or attachments. Same payload; the file has no length limit."],
            ["4. Open", "Universal Link, opened file and in-app file importer all route to one confirm sheet. Opening never writes. Cap the decompressed size so a crafted link can't exhaust memory."],
            ["5. Match", "Look for an existing record by unique keys only: email first, then GitHub username. Never by name; two people can share one. Say which key matched."],
            ["6. Confirm", "Update (default when matched) or Create. The primary button names the action (“Update”, “Add to Network”). Paywall limits apply only to Create."],
            ["7. Merge", "Fill empty fields, union lists case-insensitively, keep everything the receiver wrote. Then open the record."],
          ]}
        />
      </DocSection>

      <DocSection title="Cross-app handoff">
        <p className="mb-4 text-[14px] text-[rgb(var(--text-secondary))]">
          The same mechanism hands records between sibling apps: TalentFlo sends a role spec or interview prep to the
          candidate's JobFlo as a tracked job, and a candidate sends their card from JobFlo to a recruiter's TalentFlo. Each kind gets its own payload type and its own button (“Role Spec”, “Interview
          Prep”), and the card explains that the receiving app opens it directly.
        </p>
        <ArrowList
          items={[
            "Put the receiving app's name in the copy (“Opens straight in the candidate's JobFlo app”) so the sender knows what the recipient will see.",
            "If the receiving app isn't installed, the link lands on a static web page that explains what it is and links to the App Store. Never show raw JSON.",
            "Offer “Copy as JSON” only in a secondary menu, for power users and support.",
          ]}
        />
      </DocSection>

      <DocSection title="When to use">
        <UsageGrid
          items={[
            { heading: "Local-first apps", body: "Data lives on-device and in the user's private iCloud; there is no shared backend to post to.", good: true },
            { heading: "One-off, person-to-person", body: "A recruiter sends a candidate card to a colleague, or a role to a candidate.", good: true },
            { heading: "Ongoing collaboration", body: "If both people need to keep editing the same record, use Collaboration & Sharing (CloudKit sharing), not repeated cards.", good: false },
            { heading: "Silent import", body: "Never write on open. A link anyone can send must not be able to change someone's data without a tap.", good: false },
          ]}
        />
      </DocSection>

      <DocSection title="Implementation">
        <PlatformTabs code={CODE} />
      </DocSection>

      <DocSection title="Accessibility">
        <ArrowList
          items={[
            "The Update / Create choice is a radio group with a visible legend (“Already in your network”); the match reason is in its description.",
            "The confirm button's label changes with the choice, so it is announced correctly when focus reaches it.",
            "Announce the result (“Maya Chen updated”) with role=\"status\" or a snackbar before navigating to the record.",
            "Error alerts say what went wrong in plain words (“This link is from a newer version of TalentFlo”), not decoder errors.",
          ]}
        />
      </DocSection>
    </div>
  );
}
