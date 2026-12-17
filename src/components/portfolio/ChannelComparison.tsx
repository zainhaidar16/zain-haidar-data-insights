import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PITCHSIDE_SLUG } from "@/lib/positioning";

// Growth & Focus, all regions. The denominators differ, so redraw the
// zero-based comparison against the larger value of the selected measure.
const measures = [
  { title: "Kit revenue", values: [2.4, 2.2], unit: "M", note: "Kits only · Web leads by $200K." },
  {
    title: "Revenue / session",
    values: [1.2, 1.36],
    unit: "",
    note: "All categories · App leads by $0.16 per session.",
  },
];

export function ChannelComparison() {
  const [index, select] = useState(0);
  const measure = measures[index];
  return (
    <div className="channel-chart">
      <div className="switch" role="group" aria-label="Compare sales channels">
        {measures.map(({ title }, i) => (
          <button type="button" key={title} aria-pressed={i === index} onClick={() => select(i)}>
            {title}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="bars">
          {measure.values.map((value, i) => (
            <div key={i}>
              {i ? "App" : "Web"}
              <span aria-hidden="true">
                <em style={{ transform: `scaleX(${value / Math.max(...measure.values)})` }} />
              </span>
              <b>
                ${value.toFixed(measure.unit ? 1 : 2)}
                {measure.unit}
              </b>
            </div>
          ))}
        </div>
        <div className="caption">{measure.note}</div>
      </div>
    </div>
  );
}

export function FeaturedAnalysis() {
  return (
    <article className="feature">
      <div className="spread">
        <small>Featured analysis / 01</small>
        <small>Power BI + DAX</small>
      </div>
      <Link className="pitch" to="/projects/$slug" params={{ slug: PITCHSIDE_SLUG }}>
        <img src="/editorial/field.webp" fetchPriority="high" width="1300" height="867" alt="" />
        <div className="target" aria-hidden="true" />
        <strong>Pitchside Pro</strong>
        <ArrowUpRight aria-hidden="true" />
      </Link>
      <ChannelComparison />
    </article>
  );
}
