// Mutants: each breaks one rule the lab depends on, in a copy of the source,
// and the tests must fail. A mutant that survives is a rule nothing checks.
//
//   npm run mutants                        every mutant
//   npm run mutants -- picture brief       those whose names have any of these words
//   npm run mutants -- --since origin/main those this change could have affected
//
// --since REF picks, against REF (the working tree included): mutants whose
// code is on or beside a changed line; mutants that are new or whose
// mutation changed; and mutants whose killing test's file changed, all of
// them if test/helpers.mjs did. A change to settle.mjs runs settle's mutants
// near the change, not the whole list. The Tests workflow runs this on every
// push; the full list runs weekly, and before anything big.
//
// Each mutant runs in its own copy of the lab, never in the source itself, so
// an interrupted run can't leave a rule broken. Before any mutant, the tests
// that will judge them must pass unmutated, or the run stops: a kill by a
// test that fails anyway is no kill. test/mutants.json remembers
// the test that killed each mutant last time, and that one test runs first,
// alone; only if it passes do all the files run, side by side, stopping at
// the first failure. Kept in git, so a fresh checkout starts fast too. A
// mutant is capped at MUTANT_TIMEOUT_MS (default 120 s); one that hits the
// cap counts as survived. MUTANT_JOBS mutants at once (default: one per core).

import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { join } from "node:path";
import { KINO, LAB } from "../tools/lib.mjs";

const MUTANTS = [
  ["the brief without its picture", "tools/settle.mjs", "...(picture ? [`![", "...(false ? [`!["],
  ["a day without a picture unreported", "tools/settle.mjs", "if (!picture && SHIFT >=", "if (false && SHIFT >="],
  ["a later shift's bad picture throws away a good one", "tools/settle.mjs", "    report.push(`- The day's picture wasn't used", "    picture = null; report.push(`- The day's picture wasn't used"],
  ["images with scripts", "tools/figure.mjs", 'if (/<script\\b/i.test(text)) problems.push("has a script");', ""],
  ["images off the palette", "tools/figure.mjs", "if (strays.length) problems.push", "if (false) problems.push"],
  ["images without captions", "tools/render.mjs", "if (!caption?.trim()) throw", "if (false) throw"],
  ["images inside paragraphs", "tools/render.mjs", 'if (/!\\[[^\\]]*\\]\\(/.test(line)) throw', "if (false) throw"],
  ["images published though the house rules fail", "tools/settle.mjs", "if (problems.length) throw new Error(`has an image", "if (false) throw new Error(`has an image"],
  ["the lab's own notes count as takes", "tools/steers.mjs", "if (doc.generated?.length) { marks.push(mark); continue; }", ""],
  ["the first look replays history", "tools/steers.mjs", "if (baseline || item.kind", "if (item.kind"],
  ["experiments see the lab's secrets", "tools/replicate.mjs", "env: { ...settings, PATH: process.env.PATH, HOME: process.env.HOME,", "env: { ...process.env, ...settings,"],
  ["run.env may set anything", "tools/replicate.mjs", "    if (RESERVED.test(m[1])) throw", "    if (false) throw"],
  ["replication ignores a changed result", "tools/replicate.mjs", "?.of === of) continue;", ") continue;"],
  ["Exa spend left out of the bank", "tools/settle.mjs", "if (exaUsd > 0) {", "if (false) {"],
  ["Exa's slice not taken from the model's", "tools/prepare.mjs", "(money.maxUsd - exaUsd)", "(money.maxUsd)"],
  ["Exa unmetered", "tools/search.mjs", "if (left < 0.01)", "if (false)"],
  ["unhandled takes marked seen", "tools/settle.mjs", "if (handled.has(steer.id)) mark(steer.seen);", "mark(steer.seen);"],
  ["claims editable", "tools/settle.mjs", "if (lost.length || valid.length", "if (valid.length"],
  ["writes over the PI's notes", "tools/settle.mjs", "if (!pattern.test(name) && !isPublished(name))", "if (false)"],
  ["answers anywhere", "tools/render.mjs", "if (!answerable(target.href, origin, follow))", "if (false)"],
  ["threads before the claims they quote", "tools/settle.mjs", "parsed.sort((a, b) => FRAGMENTS.has(b.data.kind) - FRAGMENTS.has(a.data.kind) || a.file.localeCompare(b.file));", ""],
  ["a note's kind can change", "tools/settle.mjs", "if (update && shape(", "if (false && shape("],
  ["updates without a change note", "tools/settle.mjs", 'if (update && !String(data.change_note ?? "").trim()) {', "if (false) {"],
  ["claims quote", "tools/render.mjs", "if (fragment && extracted.quotes.length) throw", "if (false) throw"],
  ["claims any length", "tools/render.mjs", "if (claim && markdown.trim().length > maxClaim) throw", "if (false) throw"],
  ["lab ids published", "tools/render.mjs", "if (id) throw", "if (false) throw"],
  ["urls checked for ids", "tools/render.mjs", ".replace(/https?:\\/\\/\\S+/g, \" \")", ""],
  ["write-ups quotable", "tools/settle.mjs", "  if (thread) throw new Error(", "  if (false) throw new Error("],
  ["selections unchecked", "tools/render.mjs", "if (q.lines.length && !textContent(target.html).includes(", "if (false && !textContent(target.html).includes("],
  ["directives in code are quotes", "tools/render.mjs", "const d = !fence && line.match(DIRECTIVE);", "const d = line.match(DIRECTIVE);"],
  ["machinery not restored", "tools/restore-machinery.sh", 'then git checkout HEAD -- "$path"; fi', "then :; fi"],
  ["a shift with no cost report costs nothing", "tools/settle.mjs", "if (!output) {\n  recordSpend(", "if (false) {\n  recordSpend("],
  ["the time limit unreported", "tools/settle.mjs", "if (exit === 124) {", "if (false) {"],
  ["no brief", "tools/settle.mjs", "if (briefPage) {", "if (false) {"],
  ["claims in a voice", "tools/render.mjs", "if (voice && (fragment || kind === \"brief\")) throw", "if (false) throw"],
  ["any voice will do", "tools/settle.mjs", "|| !existsSync(guide)) {", ") {"],
  ["no daily limit on notes", "tools/settle.mjs", "if (earlierToday + count + claims >= config.publish.max_notes_per_day) {", "if (false) {"],
  ["claims don't count toward the daily limit", "tools/settle.mjs", "if (earlierToday + count + claims >= config.publish.max_notes_per_day) {", "if (earlierToday + count >= config.publish.max_notes_per_day) {"],
  ["a short day unreported", "tools/settle.mjs", "if (SHIFT >= (config.shifts?.per_day ?? 1) && dayTotal < floor) {", "if (false) {"],
  ["last night's summary stays put", "tools/prepare.mjs", 'if (existsSync(join(LAB, "MORNING.md"))) renameSync(', 'if (false) renameSync('],
  ["paradigm entries are threads", "tools/render.mjs", 'const fragment = claim || kind === "paradigm";', "const fragment = claim;"],
  ["a long paradigm entry unmentioned", "tools/settle.mjs", "guide && body.trim().length > guide)", "false)"],
  ["the brief links notes that were held back", "tools/settle.mjs", "withoutDeadLinks(withoutWaiting(s.said))", "withoutWaiting(s.said)"],
  ["every lab link taken for dead", "tools/settle.mjs", "name === BRIEF || isPublished(name)) return whole;", "name === BRIEF) return whole;"],
  ["a held-back paradigm escapes the promises", "tools/settle.mjs", "looked: [...worked], searched", "looked: [...looked], searched"],
  ["a held-back note isn't owed", "tools/prepare.mjs", "owedSection(readLedger(LAB), readHeldBack(LAB))", "owedSection(readLedger(LAB))"],
  ["a note sent again is still owed", "tools/settle.mjs", "  rmSync(join(rejected, file), { force: true });", ""],
  ["an entry for any paradigm", "tools/settle.mjs", 'if (data.kind === "paradigm" && !(tracker', "if (false && !(tracker"],
  ["the rotation never moves on", "tools/settle.mjs", "if (looked.size) {", "if (false) {"],
  ["the rotation ignores the cycle", "tools/lib.mjs", "Math.ceil(paradigms.length / Math.max(1, cycleDays))", "1"],
  ["Exa's agent unmetered", "tools/search.mjs", "if (left < price) throw", "if (false) throw"],
  ["a failed agent run costs nothing", "tools/search.mjs", "{ usd: Number(body?.costDollars?.total) || price }", "{ usd: 0 }"],
  ["the brief keeps the shift's headings", "tools/settle.mjs", '.replace(/^#{1,6}[ \\t]+(.+?)[ \\t#]*$/gm, "**$1**")', ""],
  ["any section will do", "tools/render.mjs", "if (section && !SECTIONS.includes(section)) throw", "if (false) throw"],
  ["entries shelved as the lab's", "tools/render.mjs", 'const shelf = kind === "paradigm" ? "tracker" :', 'const shelf = kind === "paradigm" ? "lab" :'],
  ["no tracker list for the site", "tools/settle.mjs", "if ((tracker.paradigms ?? []).length) {", "if (false) {"],
  ["the first shift takes the whole day", "tools/prepare.mjs", "money.maxUsd = Math.round(money.maxUsd * config.shifts.first_share * 100) / 100;", ""],
  ["the second shift rotates too", "tools/prepare.mjs", "const tonightParadigms = SHIFT === 1 && !SUNDAY ?", "const tonightParadigms = !SUNDAY ?"],
  ["the day's limit forgets the first shift", "tools/settle.mjs", "if (earlierToday + count + claims >= config.publish.max_notes_per_day) {", "if (count + claims >= config.publish.max_notes_per_day) {"],
  ["the brief forgets the first shift", "tools/settle.mjs", "const shiftsWith = (said) => [...earlierShifts.map((s) => ({ ...s, picture: null })), {", "const shiftsWith = (said) => [{"],
  ["the first shift judges the day", "tools/settle.mjs", "if (SHIFT >= (config.shifts?.per_day ?? 1) && dayTotal < floor) {", "if (dayTotal < floor) {"],
  ["the second shift needn't wait", "tools/check-shift.sh", 'elif [ "$shift_no" = 2 ] && ! has 1; then', 'elif false; then'],
  ["a settled shift runs again", "tools/check-shift.sh", "  if has \"$shift_no\"; then", "  if false; then"],
  ["a shift's Waiting on a human section in the brief", "tools/settle.mjs", "  const at = text.search(WAITING);", "  const at = -1;"],
  ["a shift's Waiting on a human line in the brief", "tools/settle.mjs", 'const text = (said ?? "").replace(WAITING_LINE, "");', 'const text = said ?? "";'],
  ["shares ignored", "tools/prepare.mjs", 'steers.push(...readingShares(join(LAB, "reading"),', 'steers.push(...readingShares(join(LAB, "elsewhere"),'],
  ["shares edited", "tools/restore-machinery.sh", "sources/archive-2025/about-2025.md reading)", "sources/archive-2025/about-2025.md)"],
  ["shares handled without the hopper", "tools/settle.mjs", 'if (String(line.disregarded ?? "").trim() || shareInHopper(line.steer.slice(6))) return true;', "return true;"],
  ["lab ids in the hopper", "tools/settle.mjs", '    : labIdIn(`<p>${line.title ?? ""} ${line.why ?? ""}</p>`) ? `says', '    : false ? `says'],
  ["the brief shows the day's first links, not its picks", "tools/settle.mjs", "...addedToday.filter((h) => picked.has(h.url)), ", ""],
  ["every link new every night", "tools/settle.mjs", "    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(line.added ?? \"\"))) line.added = run.date;", "    line.added = run.date;"],
  ["a background passes", "tools/figure.mjs", "  if (size && backgroundIn(text, size)) problems.push(", "  if (false) problems.push("],
  ["an opaque PNG passes", "tools/figure.mjs", "if (colourType !== 4 && colourType !== 6 && !bytes.includes(Buffer.from(\"tRNS\"))) problems.push(", "if (false) problems.push("],
  ["searches unlogged", "tools/search.mjs", "  appendFileSync(join(LAB, \"state/search-log.jsonl\"),", "  if (0) appendFileSync(join(LAB, \"state/search-log.jsonl\"),"],
  ["skipped kinds unsaid", "tools/settle.mjs", "  if (skipped.length) report.push(", "  if (false) report.push("],
  ["the late scheduler run stands down", "tools/check-shift.sh", "if [ \"${NIGHTLY:-}\" = true ] && [ \"$shift_no\" = 1 ] && has 1; then shift_no=2; fi", ""],
  ["yesterday's schedule works today", "tools/check-shift.sh", "  [ \"$at\" -lt \"$due\" ] && late=true", ""],
  ["no New in Reading", "tools/settle.mjs", "    ...(addedToday.length ? [", "    ...(false ? ["],
  ["notes may open with a label", "tools/render.mjs", "    const problem = leadProblem(html);", "    const problem = null;"],
  ["the byline leads", "tools/render.mjs", "return `${markdown.trimEnd()}\\n\\n_By [${voice}](${origin}about), one of the lab's AI voices_\\n`;", "return `_By [${voice}](${origin}about), one of the lab's AI voices_\\n\\n${markdown}`;"],
  ["the brief opens with a label", "tools/settle.mjs", "    ...(i > 0 || s.shift !== 1 ? [", "    ...(true ? ["],
  ["no account of the day to lead", "tools/settle.mjs", "const opening = [...(opensWithProse ? [] : [account]), ...body]", "const opening = [...body]"],
  ["no regional lens", "tools/prepare.mjs", "const region = regionFor(today, config.regions);", "const region = null;"],
  ["the country filter ignored", "tools/search.mjs", "country && `institutions.country_code:", "false && `institutions.country_code:"],
  ["Semantic Scholar gives up at once", "tools/sources.mjs", "    if (r.status !== 429) throw new Error(`Semantic Scholar answered ${r.status}`);", "    throw new Error(`Semantic Scholar answered ${r.status}`);"],
  ["SEC not told who is asking", "tools/sources.mjs", 'headers: { "user-agent": SEC_AGENT }', "headers: {}"],
  ["patents anywhere", "tools/search.mjs", '...(patents ? { includeDomains: ["patents.google.com"] } : {}),', ""],
  ["Sundays rotate too", "tools/prepare.mjs", "const tonightParadigms = SHIFT === 1 && !SUNDAY ?", "const tonightParadigms = SHIFT === 1 ?"],
  ["Sunday's depth on the light model", "tools/prepare.mjs", '  money.kind = "deep";', '  money.kind = "light";'],
  ["Sunday's clock as any other", "tools/prepare.mjs", "const MINUTES = SUNDAY && SHIFT === 2 ? config.sunday.depth_minutes : config.shift.minutes;", "const MINUTES = config.shift.minutes;"],
  ["Sunday's floor as any other", "tools/settle.mjs", "const floor = sundayPlan(run.date, config.sunday) ? config.sunday.floor :", "const floor = false ? config.sunday.floor :"],
  ["the machinery counts as change", "tools/week.mjs", ".filter(([author, subject]) => !BOTS.test(author) && !ROUTINE.test(subject))", ".filter(() => true)"],
  ["TeX left to markdown", "tools/render.mjs", "    maths = withMathsSet(extracted.markdown, mathml);", "    maths = { markdown: extracted.markdown, put: (h) => h };"],
  ["the brief's name up for grabs", "tools/settle.mjs", "if (name === BRIEF) {", "if (false) {"],
  ["timebox never stops", "tools/timebox.mjs", "  child.kill(\"SIGTERM\");", "  return;"],
  ["the tracker reads published/'s folders as notes", "tools/settle.mjs", 'readdirSync(join(LAB, "published")).filter((f) => f.endsWith(".md")) : []) {', 'readdirSync(join(LAB, "published")) : []) {'],
  ["the week in review reads published/'s folders as notes", "tools/week.mjs", 'readdirSync(join(lab, "published")).filter((f) => f.endsWith(".md")).sort()', 'readdirSync(join(lab, "published")).sort()'],
  ["a shift's figures renamed onto the last's", "tools/settle.mjs", 'cpSync(pictureDir, join(LAB, "published", BRIEF), { recursive: true, force: true });', 'for (const f of readdirSync(pictureDir)) renameSync(join(pictureDir, f), join(LAB, "published", BRIEF, f));'],
  ["the second shift pays for the first's searches", "tools/settle.mjs", "(!run.at || !l.at || l.at >= run.at)", "true"],
  ["the brief out with the night's notes", "tools/settle.mjs", "const briefHeld = holding && !briefLive;", "const briefHeld = false;"],
  ["Sunday's week in review out with the night", "tools/settle.mjs", 'const holdNotes = holding && run.sunday?.job === "week-in-review";', "const holdNotes = false;"],
  ["an overdue release waits for its trigger", "tools/settle.mjs", "const releasedFirst = release(LAB, KINO, now());", "const releasedFirst = [];"],
  ["a held brief goes out early", "tools/release.mjs", "if (!manifest || manifest.due > at) return [];", "if (!manifest) return [];"],
  ["settle doesn't check its own work", "tools/settle.mjs", "if (broken.length) {", "if (false) {"],
  ["a lost page passes settle's checks", "tools/settle.mjs", "  if (!notePath(n.name)) broken.push(", "  if (false) broken.push("],
  ["a lost claim passes settle's checks", "tools/settle.mjs", "if (committed.some((line, i) => claimsNow[i] !== line)) broken.push(", "if (false) broken.push("],
  ["what a shift asked goes unrecorded", "tools/settle.mjs", "asks: [...asksIn(shiftSaid), ...promiseAsks],", "asks: [...promiseAsks],"],
  ["the week counts the PI's attention from before it", "tools/week.mjs", 'readJsonl(join(lab, "state/attention.jsonl")).filter((a) => inWeek(a.date));', 'readJsonl(join(lab, "state/attention.jsonl"));'],
  ["the fast lane lets the mutant runner change", "tools/fast-lane.mjs", "/^test\\/[a-z0-9-]+\\.test\\.mjs$/,", '"test/",'],
  ["the fast lane lets tests be taken out", "tools/fast-lane.mjs", "if (testLinesRemoved) return", "if (false) return"],
  ["the fast lane takes code with no test", "tools/fast-lane.mjs", "if (code && !tested) return", "if (false) return"],
  ["the fast lane has no size limit", "tools/fast-lane.mjs", "if (size > MOST_LINES) return", "if (false) return"],
  ["stale write-ups unseen", "tools/steers.mjs", "&& (live.get(t.id)?.version ?? 0) > t.version);", "&& false);"],
  // What shipped on the roadmap (tools/shipped.mjs).
  ["the whole roadmap history named in the first brief", "tools/shipped.mjs", "if (!record) return { record: { earlier: done.map((i) => i.id) }, today: [] };", "if (!record) record = {};"],
  ["a shipped headline named every day", "tools/shipped.mjs", "const fresh = done.filter((i) => !named.has(i.id))", "const fresh = done.filter((i) => true)"],
  ["the second shift drops the first's shipped", "tools/shipped.mjs", "const ids = [...(record[date] ?? []), ...fresh];", "const ids = [...fresh];"],
  ["the brief says nothing of what shipped", "tools/settle.mjs", "...(shippedToday.length ? [", "...(false ? ["],
  ["a broken roadmap costs the night", "tools/settle.mjs", "try { return JSON.parse(readFileSync(roadmapPath, \"utf8\")); } catch { return {}; }", "return JSON.parse(readFileSync(roadmapPath, \"utf8\"));"],
  ["the week counts headlines from outside the week", "tools/shipped.mjs", "return on && on >= since && on <= until;", "return on && on <= until;"],
  ["the week counts headlines no longer done", "tools/shipped.mjs", "if (item?.status !== \"done\") return null;", ""],
  // The build shift (tools/build.mjs, tools/land.sh).
  ["the build may change its judges", "tools/build.mjs", "if (off.length) return { land: false, why: `it changes ${off", "if (false) return { land: false, why: `it changes ${off"],
  ["the build may take tests out", "tools/build.mjs", "if (testLinesRemoved) return { land: false", "if (false) return { land: false"],
  ["the build may land untested code", "tools/build.mjs", "if (code && !tested) return { land: false", "if (false) return { land: false"],
  ["the build may publish notes", "tools/build.mjs", "/^notes\\/(?!_roadmap\\.json$)/,", ""],
  ["the build tries an item twice a day", "tools/build.mjs", "if (mine.some((a) => a.date === date)) return false;", ""],
  ["the build rebuilds what's waiting on the PI or landed", "tools/build.mjs", "if (mine.some((a) => a.outcome === \"for the PI\" || a.outcome === \"landed\")) return false;", ""],
  ["the build tries forever", "tools/build.mjs", "return mine.length < most;", "return true;"],
  ["the build takes what was moved to Now today", "tools/build.mjs", "if (inNowSince(item) > daysBefore(date, wait)) return false;", ""],
  ["the build lands what the agent says isn't done", "tools/land.sh", "elif [ \"$done\" != yes ]; then", "elif false; then"],
  ["the build lands what failed its tests", "tools/land.sh", "[ \"${OK[$r]}\" = true ] ||", "true ||"],
  ["the build lands what goes to the PI", "tools/land.sh", "[ \"$land\" = true ] || outcome=\"for the PI\"", "true"],
  // The emphases (tools/emphases.mjs).
  ["the depth shift leads with any emphasis", "tools/emphases.mjs", "return [...current].sort((a, b) => (counts[a.id]?.last ?? \"\") .localeCompare(counts[b.id]?.last ?? \"\"))[0] ?? null;", "return current[0] ?? null;"],
  ["ended emphases still steer", "tools/emphases.mjs", "(!e.until || date <= e.until)", "true"],
  ["the week has no edge", "tools/emphases.mjs", "if (day > daysBefore(date, 7)) c.week += 1;", "c.week += 1;"],
  ["owed work left out of the briefing", "tools/prepare.mjs", "  ...owedSection(readLedger(LAB), readHeldBack(LAB)),\n", ""],
  ["the week's promises unsaid", "tools/prepare.mjs", "    ...(week.promises.length ? [", "    ...(false ? ["],
  ["regional searches not counted", "tools/promises.mjs", "if (regional >= looked.length) return", "if (true) return"],
  ["never escalated", "tools/promises.mjs", ".filter((p) => p.running >= 2);", ".filter((p) => p.running >= 3);"],
  ["a shift may rewrite the ledger", "tools/settle.mjs", "writeFileSync(ledgerPath, [...ledgerCommitted,", "writeFileSync(ledgerPath, [...ledgerNow,"],
  ["a new emphasis counted behind", "tools/promises.mjs", "filter((e) => days(date, e.from) >= 7)", "filter((e) => days(date, e.from) >= 0)"],
  ["an embedded claim counted as an image", "tools/promises.mjs", "const IMAGE = /^!\\[[^\\]]*\\]\\(/m;", "const IMAGE = /^!\\[/m;"],
  ["images held to none", "tools/promises.mjs", "if (notes.length - without.length >= IMAGE_SHARE * notes.length)", "if (true)"],
  ["claims asked for pictures", "tools/promises.mjs", ".filter((n) => ILLUSTRATED.includes(n.kind));", ";"],
  ["old notes count for the new promises", "tools/promises.mjs", "day < from || ", ""],
  ["a price counted as maths", "tools/render.mjs", "i % 2 === 0 && new RegExp", "new RegExp"],
  ["maths behind before its first week", "tools/promises.mjs", "if (days(date, PICTURES_FROM) < 6) return null;", ""],
  ["the unlooked-at late from the start", "tools/promises.mjs", "days(date, p.last_checked ?? dates[0]) > cycle", "days(date, p.last_checked ?? \"2000-01-01\") > cycle"],
  ["a new emphasis is called neglected", "tools/prepare.mjs", "${e.from > week.since ? `new, from ${e.from}` : \"running\"}", "running"],
  ["an emphasis behind goes unsaid", "tools/emphases.mjs", "...(behind.length ? [", "...(false ? ["],
  ["Matt's order ignored", "tools/emphases.mjs", "all.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));", ""],
  ["a stray emphasis unreported", "tools/settle.mjs", "if (data.emphasis && !currentOn(emphasisList, run.date).some((e) => e.id === data.emphasis)) {", "if (false) {"],
  ["the brief says nothing of the emphases", "tools/settle.mjs", "...(emphasisToday ? [emphasisToday] : []), ", ""],
  ["the site never hears of the emphases", "tools/settle.mjs", "writeFileSync(join(KINO, \"notes\", \"_emphases.json\")", "(() => {})(join(KINO, \"notes\", \"_emphases.json\")"],
  ["a shift may rewrite the emphases", "tools/restore-machinery.sh", "AGENT.md CHARTER.md emphases BUILD.md", "AGENT.md CHARTER.md BUILD.md"],
  ["a build may rewrite the emphases", "tools/build.mjs", "\"config/\", \"emphases/\",", "\"config/\","],
  // The mission (tools/mission.mjs).
  ["briefings without the mission", "tools/prepare.mjs", "...(mission ? [\"## The mission\", \"\", mission, \"\"] : []),", ""],
  ["the site never hears the mission", "tools/settle.mjs", "writeFileSync(join(KINO, \"notes\", \"_mission.json\")", "(() => {})(join(KINO, \"notes\", \"_mission.json\")"],
  ["the mission runs on into the next section", "tools/mission.mjs", "(?=^## |(?![\\s\\S]))", "(?![\\s\\S])"],
  // The guards against text that steers (HARDENING.md).
  ["a leaked key goes out as written", "tools/leaks.mjs", "out = out.split(value).join(\"[redacted]\");", ""],
  ["a note holding a secret is still published", "tools/leaks.mjs", "renameSync(path, join(root, \"outbox/rejected\", basename(path)));", ""],
  ["the runner guard trusts a changed PATH", "tools/runner-guard.sh", "[ \"$PATH\" = \"$BEFORE_PATH\" ] || problems+=(\"PATH changed\")", "true"],
  ["the fast lane merges a call to a new host", "tools/fast-lane.mjs", "if (fresh.length) return `it calls", "if (false) return `it calls"],
  // Varied pictures (r52).
  ["a repeated picture goes unremarked", "tools/settle.mjs", "if (again) report.push(", "if (false) report.push("],
  // Research steers from issues.
  ["an outsider's words in a research issue count as Matt's", "tools/steers.mjs", "    const mine = (who) => who === \"OWNER\";", "    const mine = () => true;"],
  // The roadmap in issues (r102).
  ["an outsider's issue starts work with its own now label", "tools/roadmap-issues.mjs", "(labels.includes(\"now\") && issue.author_association !== \"OWNER\")", "false"],
  ["the build doesn't mark an outsider's words", "tools/build.mjs", "...(item.by_matt === false ? [", "...(false ? ["],
  // Followed sources (r103).
  ["a note may answer any page on the web", "tools/follow.mjs", "return u.origin === new URL(origin).origin || (config?.sources", "return true || (config?.sources"],
  // The agent on a machine of its own (r99).
  ["the agent's machinery crosses to the settling machine", "tools/shift-work.sh", "    [ \"$path\" = \"$m\" ] && return 1\n", ""],
  ["the key proxy forwards anywhere", "tools/key-proxy.mjs", "  if (!m) return null;", "  if (!m) return { url: String(url).slice(1), headers: {}, service: \"exa\" };"],
  // The list itself (r86).
  ["a paradigm may vanish from the list", "tools/lib.mjs", "  for (const id of was.keys()) if (!seen.has(id)) problems.push(", "  for (const id of []) if (!seen.has(id)) problems.push("],
  ["a retired paradigm still comes round", "tools/lib.mjs", "const paradigms = all.filter((p) => !p.retired);", "const paradigms = all;"],
  // Three kinds of image (r101).
  ["art is held to the house palette", "tools/figure.mjs", "  if (art) return { kind, ...(size ?? {}), problems: [...new Set(problems)] };\n", ""],
  ["the charts-and-tables promise counts any image", "tools/promises.mjs", "const without = notes.filter((n) => !FIGURE.test(n.body));", "const without = notes.filter((n) => !IMAGE.test(n.body));"],
  ["a table's numbers sit left", "tools/figure.mjs", "const right = numeric[c] && i > 0;", "const right = false;"],
  // Alerts fixed by the build (r100).
  ["the build takes anyone's issue as an alert", "tools/build.mjs", "i.user?.login === BOT && ", ""],
  ["the build takes an alert meant for Matt", "tools/build.mjs", "String(i.body ?? \"\").startsWith(FIXABLE)", "true"],
  ["the briefing always suggests the same kind", "tools/figure.mjs", ".sort((a, b) => a.at - b.at || a.i - b.i)[0].k", "[0].k"],
];

const JOBS = Math.max(1, Number(process.env.MUTANT_JOBS ?? availableParallelism()));
const TIMEOUT_MS = Number(process.env.MUTANT_TIMEOUT_MS ?? 120_000);
const KILLERS_PATH = join(LAB, "test/mutants.json");
// name → { file, test, site }: the test that killed it, and a hash of the
// mutation it killed, so a changed mutation counts as new.
const killers = existsSync(KILLERS_PATH) ? JSON.parse(readFileSync(KILLERS_PATH, "utf8")) : {};
const siteOf = (from, to) => createHash("sha256").update(`${from}\0${to}`).digest("hex").slice(0, 12);

const args = process.argv.slice(2);
const since = args.includes("--since") ? args[args.indexOf("--since") + 1] : null;
const words = args.filter((a, i) => a !== "--since" && args[i - 1] !== "--since").map((w) => w.toLowerCase());

/** Lines changed since `ref`, by file, numbered as they are now. */
function changedLines(ref) {
  const diff = execFileSync("git", ["diff", "-U0", "--no-color", ref, "--", "."], { cwd: LAB, encoding: "utf8", maxBuffer: 64 << 20 });
  const changed = new Map();
  let file = null;
  for (const line of diff.split("\n")) {
    const f = line.match(/^\+\+\+ (?:b\/(.*)|\/dev\/null)$/);
    if (f) { file = f[1] ?? null; if (file && !changed.has(file)) changed.set(file, new Set()); continue; }
    const h = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
    if (h && file) {
      const start = Number(h[1]);
      const count = h[2] === undefined ? 1 : Number(h[2]);
      // A pure deletion touches the line it was deleted beside.
      for (let n = Math.max(1, start); n < start + Math.max(count, 1); n++) changed.get(file).add(n);
    }
  }
  return changed;
}

/** Why a mutant needs running for changes since `ref`, or null. */
function reasonFor([name, file, from, to], changed) {
  const known = killers[name];
  if (!known || known.site !== siteOf(from, to)) return "new or changed";
  const lines = changed.get(file);
  if (lines) {
    const source = readFileSync(join(LAB, file), "utf8");
    const at = source.indexOf(from);
    if (at === -1) return "its code changed";
    const first = source.slice(0, at).split("\n").length;
    const last = first + from.split("\n").length - 1;
    // Beside counts: a condition two lines up can change what the site does.
    for (let n = first - 3; n <= last + 3; n++) if (lines.has(n)) return "its code changed";
  }
  if (changed.has(known.file)) return "its test changed";
  if (changed.has("test/helpers.mjs") && known.file !== "test/unit.test.mjs") return "the test lab changed";
  return null;
}

let chosen = words.length ? MUTANTS.filter(([name]) => words.some((w) => name.toLowerCase().includes(w))) : MUTANTS;
const reasons = new Map();
if (since) {
  const changed = changedLines(since);
  chosen = chosen.filter((m) => {
    const why = reasonFor(m, changed);
    if (why) reasons.set(m[0], why);
    return why;
  });
  const counts = {};
  for (const why of reasons.values()) counts[why] = (counts[why] ?? 0) + 1;
  console.log(`${chosen.length} of ${MUTANTS.length} mutants for changes since ${since}${chosen.length ? `: ${Object.entries(counts).map(([w, n]) => `${n} ${w}`).join(", ")}` : ""}`);
}

// What a copy of the lab needs to run its tests, and no more: the machinery,
// the tests, and what they read. Not its history or state (the tests build
// their own), nor caches; its packages linked, not copied.
const NEEDED = ["tools", "test", "config", "voices", ".github", "AGENT.md", "CHARTER.md", "README.md", "LICENSE", "LICENSES.md", "package.json", ".nvmrc", "reading/_note.html"];
function copyLab() {
  const root = mkdtempSync(join(tmpdir(), "mutant-"));
  for (const path of NEEDED) {
    if (existsSync(join(LAB, path))) cpSync(join(LAB, path), join(root, path), { recursive: true });
  }
  symlinkSync(join(LAB, "node_modules"), join(root, "node_modules"), "dir");
  return root;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** One test file in `lab` (one test of it, if `test`): resolves to the name of the first test that failed, or null. */
function runFile(lab, file, test, stops) {
  return new Promise((resolve) => {
    const only = test ? [`--test-name-pattern=^${escapeRe(test)}$`] : [];
    // Its own process group, so a stop takes the processes it started with it.
    const child = spawn(process.execPath, ["--test", "--test-reporter=tap", ...only, file], {
      cwd: lab, detached: true, stdio: ["ignore", "pipe", "ignore"], env: { ...process.env, KINO_DIR: KINO },
    });
    const stop = () => { try { process.kill(-child.pid, "SIGKILL"); } catch {} };
    stops.push(stop);
    let failed = null;
    let tail = "";
    child.stdout.on("data", (chunk) => {
      // Matched before trimming: a big chunk can carry the line well back.
      const seen = tail + chunk;
      const m = !failed && seen.match(/^not ok \d+ - (.+)$/m);
      if (m) { failed = m[1].trim(); stop(); }
      tail = seen.slice(-2000);
    });
    child.on("close", (code) => resolve(failed ?? (code === 0 ? null : "(the file failed)")));
  });
}

/** Files side by side until a test fails: { file, test }, null if all passed, or "timed out". */
function firstFailure(lab, files, test = null) {
  return new Promise((resolve) => {
    const stops = [];
    let done = false;
    let left = files.length;
    const finish = (value) => { if (done) return; done = true; clearTimeout(timer); stops.forEach((s) => s()); resolve(value); };
    const timer = setTimeout(() => finish("timed out"), TIMEOUT_MS);
    for (const file of files) {
      runFile(lab, file, test, stops).then((failed) => {
        if (failed) finish({ file, test: failed });
        else if (--left === 0) finish(null);
      });
    }
  });
}

async function worker(queue, results) {
  const lab = copyLab();
  const files = readdirSync(join(lab, "test")).filter((f) => f.endsWith(".test.mjs")).map((f) => `test/${f}`).sort();
  try {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const [name, file, from, to] = next;
      const path = join(lab, file);
      const original = readFileSync(path, "utf8");
      if (!original.includes(from)) { results.push([name, "site not found"]); console.log(`?  ${name}: mutation site not found in ${file}`); continue; }
      writeFileSync(path, original.replace(from, to));
      const started = Date.now();
      // The test that killed it last time, alone; then, if need be, everything.
      const known = killers[name] && files.includes(killers[name].file) ? killers[name] : null;
      let killer = known ? await firstFailure(lab, [known.file], known.test) : null;
      let verdict = null;
      // Then every file at once. A kill found that way is confirmed with that
      // test alone: a test that fails only under load is no kill, and is
      // named so it can be fixed; the search goes on, twice at most.
      const flaky = [];
      for (let tries = 0; !killer && tries < 2; tries++) {
        const found = await firstFailure(lab, files);
        if (!found || found === "timed out") { killer = found; break; }
        if (await firstFailure(lab, [found.file], found.test)) killer = found;
        else flaky.push(found.test);
      }
      if (!killer && flaky.length) verdict = `killed only under load, by ${[...new Set(flaky)].join("; ")}`;
      else if (flaky.length) console.log(`   (flaky under load: ${[...new Set(flaky)].join("; ")})`);
      writeFileSync(path, original);
      verdict ??= killer === "timed out" ? "timed out" : killer ? "killed" : "survived";
      if (verdict === "killed") killers[name] = { file: killer.file, test: killer.test, site: siteOf(from, to) };
      results.push([name, verdict]);
      const why = reasons.has(name) ? ` [${reasons.get(name)}]` : "";
      console.log(`${verdict === "killed" ? "✓  killed" : `✗  ${verdict}`}: ${name} (${((Date.now() - started) / 1000).toFixed(1)}s${verdict === "killed" ? `, ${killer.file.slice(5)}` : ""})${why}`);
    }
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
}

const started = Date.now();
// First, with no mutant: what will judge the mutants must pass, or every
// "kill" means nothing. Each chosen mutant's killing test, alone; all the
// files if any chosen mutant has none yet.
if (chosen.length) {
  const lab = copyLab();
  try {
    const files = readdirSync(join(lab, "test")).filter((f) => f.endsWith(".test.mjs")).map((f) => `test/${f}`).sort();
    const known = chosen.map(([name]) => killers[name]).filter((k) => k && files.includes(k.file));
    const checks = known.length === chosen.length
      ? [...new Map(known.map((k) => [`${k.file}\0${k.test}`, k])).values()].map((k) => firstFailure(lab, [k.file], k.test))
      : [firstFailure(lab, files)];
    const failing = (await Promise.all(checks)).find(Boolean);
    if (failing) {
      console.log(`The tests fail with no mutant (${failing === "timed out" ? "timed out" : `${failing.file}: ${failing.test}`}); fix that before judging mutants.`);
      process.exit(2);
    }
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
}
const queue = [...chosen];
const results = [];
await Promise.all(Array.from({ length: Math.min(JOBS, queue.length) }, () => worker(queue, results)));
// Only mutants still in the list are remembered.
const names = new Set(MUTANTS.map(([name]) => name));
writeFileSync(KILLERS_PATH, `${JSON.stringify(Object.fromEntries(Object.entries(killers).filter(([n, k]) => names.has(n) && typeof k === "object").sort(([a], [b]) => a.localeCompare(b))), null, 2)}\n`);
const survived = results.filter(([, verdict]) => verdict !== "killed");
console.log(`${survived.length ? `${survived.length} of ${results.length} mutant(s) survived` : `all ${results.length} mutants killed`} in ${((Date.now() - started) / 1000).toFixed(0)}s`);
process.exit(survived.length ? 1 : 0);
