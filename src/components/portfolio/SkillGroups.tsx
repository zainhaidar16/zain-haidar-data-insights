import type { Skill } from "@/lib/api";
export function groupSkills(skills: Skill[]) {
  return Object.entries(
    skills.reduce<Record<string, Skill[]>>((groups, s) => {
      (groups[s.category] ??= []).push(s);
      return groups;
    }, {}),
  );
}
export function SkillGroups({ skills }: { skills: Skill[] }) {
  if (!skills.length) return null;
  return (
    <div className="mt-10">
      <h3 className="mb-5 font-headline text-headline-sm font-semibold text-on-surface">
        Skills by category
      </h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {groupSkills(skills).map(([category, items]) => (
          <details key={category} className="min-w-0 rounded-lg border border-border-hairline p-5">
            <summary className="cursor-pointer font-headline font-semibold text-on-surface hover:text-accent">
              {category}
            </summary>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((s) => (
                <li key={s.id} className="rounded border border-border-hairline bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm font-medium text-on-surface">
                  {s.name}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
