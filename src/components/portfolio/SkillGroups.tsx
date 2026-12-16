import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChartColumn, ChartSpline, Database, Layers, BrainCircuit, Workflow, Terminal, Users, Boxes } from "lucide-react";
import type { Skill } from "@/lib/api";
import { EVIDENCE_LINKED_SKILL_GROUPS as studies } from "@/lib/positioning";

const foundation = /\s*\(foundational\)$/i;
const clean = (s: string) => s.trim().replace(/\s+/g, " ");
export function groupSkills(skills: Skill[]) {
  const groups = new Map<string, { title: string; items: Skill[] }>();
  const seen = new Set<string>();
  for (const skill of skills) {
    const title = clean(skill.category);
    const key = title.toLowerCase();
    const name = clean(skill.name);
    const id = name.replace(foundation, "").toLowerCase();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const group = groups.get(key) ?? { title, items: [] as Skill[] };
    group.items.push({ ...skill, name });
    groups.set(key, group);
  }
  return Array.from(groups.values());
}

const categories = new Map<string, [typeof Boxes, number?]>([
  ["Data Analytics & Business Intelligence", [ChartColumn, 0]],
  ["Python & Statistical Analysis", [ChartSpline, 2]],
  ["Data Engineering", [Database, 1]],
  ["Microsoft Fabric & Azure", [Layers]],
  ["Artificial Intelligence & Machine Learning", [BrainCircuit, 3]],
  ["AI Agents & Automation", [Workflow]],
  ["Cloud & Development Tools", [Terminal]],
  ["Business & Professional Skills", [Users]],
]);

export function SkillGroups({ skills }: { skills: Skill[] }) {
  const groups = groupSkills(skills);
  return (
    <>
      <div className="mb-8 flex flex-col gap-1 md:mb-10">
        <span className="font-mono text-mono-sm font-medium uppercase text-accent">Skills &amp; evidence</span>
        <h2 className="font-headline text-headline-lg font-semibold text-on-surface">Technical &amp; business skills</h2>
      </div>
      {!groups.length && <Link to="/projects" className="underline">Explore project case studies</Link>}
      <ul className="expertise-grid">
        {groups.map(({ title, items }, index) => {
          const [Icon, study] = categories.get(title) ?? [Boxes, undefined];
          const links = study === undefined ? [] : studies[study]?.evidence ?? [];
          const core = items.filter(s => !foundation.test(s.name));
          const learning = items.filter(s => foundation.test(s.name));
          return (
            <li key={title} className="expertise-card">
              <div className="expertise-heading">
                <span aria-hidden="true" className="expertise-icon"><Icon size={24} strokeWidth={1.7} /></span>
                <h3>{title}</h3>
                <span aria-hidden="true" className="expertise-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              {core.length > 0 && <ul className="expertise-tags">
                {core.map(s => <li key={s.id}>{s.name}</li>)}
              </ul>}
              {learning.length > 0 && <div className="expertise-learning">
                <h4>Foundational</h4>
                <p>{learning.map(s => s.name.replace(foundation, "")).join(" · ")}</p>
              </div>}
              {links.length > 0 && <div className="expertise-links">
                {links.map(ev => (
                  <Link key={ev.slug} to="/projects/$slug" params={{ slug: ev.slug }}>
                    {ev.label}<ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
