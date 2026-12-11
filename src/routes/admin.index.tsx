import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getDashboardStats, getRecentLeads, DashboardStats, Lead } from "@/lib/adminApi";
import { FadeUp, SpotlightCard } from "@/components/portfolio/EditorialMotion";
import { AlertCircle } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [{ title: "Dashboard Overview — Zain Haidar Studio" }],
  }),
  component: AdminDashboardIndex,
});

function AdminDashboardIndex() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadDashboardData() {
      setLoading(true);
      setError("");

      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;

        if (!session) {
          navigate({ to: "/admin/login" });
          return;
        }

        const [statsData, leadsData] = await Promise.all([getDashboardStats(), getRecentLeads()]);

        setStats(statsData);
        setRecentLeads(leadsData);
      } catch (err: unknown) {
        console.error("Dashboard metrics load failed:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load dashboard metrics. Check console for details.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-28 animate-pulse rounded-xl border border-border-hairline bg-surface p-6"
            />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-xl border border-border-hairline bg-surface p-6" />
      </div>
    );
  }

  const metrics = stats
    ? [
        {
          label: "Projects",
          href: "/admin/projects",
          value: stats.totalProjects,
          badge: `${stats.publishedProjects} Published`,
          badgeClass: "bg-success-container text-on-success-container",
          valueClass: "text-on-surface",
        },
        {
          label: "Services",
          href: "/admin/services",
          value: stats.totalServices,
          badge: `${stats.activeServices} Active`,
          badgeClass: "bg-accent-tint text-on-accent-tint",
          valueClass: "text-on-surface",
        },
        {
          label: "Enquiries",
          href: "/admin/leads",
          value: stats.totalLeads,
          badge: `${stats.newLeads} New`,
          badgeClass: "bg-accent-tint text-on-accent-tint",
          valueClass: stats.newLeads > 0 ? "text-accent" : "text-on-surface",
        },
        {
          label: "Skills",
          href: "/admin/skills",
          value: stats.totalSkills,
          badge: "Toolkit",
          badgeClass: "bg-surface-secondary text-on-surface-muted",
          valueClass: "text-on-surface",
        },
        {
          label: "Courses & Certifications",
          href: "/admin/certifications",
          value: stats.totalCertifications,
          badge: "Verified",
          badgeClass: "bg-surface-secondary text-on-surface-muted",
          valueClass: "text-on-surface",
        },
        {
          label: "Experience",
          href: "/admin/experience",
          value: stats.totalExperience,
          badge: "Roles",
          badgeClass: "bg-surface-secondary text-on-surface-muted",
          valueClass: "text-on-surface",
        },
      ]
    : [];

  return (
    <div className="flex flex-col gap-8">
      {/* Action Header */}
      <FadeUp className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-headline text-headline-sm font-medium text-on-surface">
            Studio telemetry
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted">
            Live content inventory synced to zainhaidar.me
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/leads"
            className="rounded-lg border border-border-hairline bg-white/80 px-4 py-2 font-label text-label-md font-medium text-on-surface backdrop-blur-sm transition-colors hover:border-accent/40 hover:bg-white"
          >
            Open enquiries
          </Link>
          <Link
            to="/admin/projects"
            className="rounded-lg bg-primary px-4 py-2 font-label text-label-md font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Manage projects
          </Link>
        </div>
      </FadeUp>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-on-error-container/30 bg-error-container px-5 py-4 font-body text-body-sm font-medium text-on-error-container"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Compact 3x2 KPI Grid with SpotlightCard */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m, idx) => (
          <FadeUp key={m.label} delay={idx * 0.06}>
            <SpotlightCard>
              <Link to={m.href} className="group flex items-center justify-between p-6">
                <div>
                  <span className="block font-label text-label-sm text-on-surface-muted">
                    {m.label}
                  </span>
                  <span
                    className={`mt-1 block font-mono text-mono-lg font-semibold tabular-nums ${m.valueClass}`}
                  >
                    {m.value}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-mono-sm ${m.badgeClass}`}
                >
                  {m.badge}
                </span>
              </Link>
            </SpotlightCard>
          </FadeUp>
        ))}
      </div>

      {/* Padded Recent Enquiries Table */}
      <FadeUp delay={0.12}>
        <SpotlightCard disableLift>
          <div className="flex items-center justify-between border-b border-border-hairline px-6 py-4">
            <h3 className="font-headline text-headline-sm font-medium text-on-surface">
              Recent Enquiries
            </h3>
            <Link
              to="/admin/leads"
              className="group inline-flex items-center gap-1 font-mono text-mono-sm text-accent hover:underline"
            >
              <span>View all</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-[4px]"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>

        {error ? (
          <p className="p-6 font-body text-body-sm text-on-surface-muted">
            Enquiries could not be loaded. Refresh the page to try again.
          </p>
        ) : recentLeads.length === 0 ? (
          <div className="p-12 text-center font-body text-body-sm text-on-surface-muted">
            No enquiries yet. New messages from your contact form will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table aria-label="Recent enquiries" className="w-full border-collapse text-left">
              <thead className="border-b border-border-hairline bg-surface-secondary">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 font-label text-label-sm uppercase text-on-surface-muted"
                  >
                    Client
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 font-label text-label-sm uppercase text-on-surface-muted"
                  >
                    Intent / Budget
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 font-label text-label-sm uppercase text-on-surface-muted"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-right font-label text-label-sm uppercase text-on-surface-muted"
                  >
                    Received
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline">
                {recentLeads.map((lead) => {
                  const statusClass: Record<string, string> = {
                    new: "bg-accent-tint text-on-accent-tint",
                    contacted: "bg-accent-tint text-on-accent-tint",
                    in_progress: "bg-accent-tint text-on-accent-tint",
                    closed: "bg-success-container text-on-success-container",
                    rejected: "bg-error-container text-on-error-container",
                  };

                  return (
                    <tr key={lead.id} className="transition-colors hover:bg-surface-secondary/50">
                      <td className="px-6 py-4">
                        <span className="block font-label text-label-md font-medium text-on-surface">
                          {lead.name}
                          {lead.company ? ` · ${lead.company}` : ""}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-muted">
                          {lead.email}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="block font-body text-body-sm capitalize text-on-surface">
                          {lead.project_type?.replace(/_/g, " ") || "General Inquiry"}
                        </span>
                        {lead.budget && (
                          <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                            {lead.budget.replace(/_/g, " ")}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-mono-sm capitalize ${
                            statusClass[lead.status] || "bg-draft-container text-on-draft-container"
                          }`}
                        >
                          {lead.status.replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right font-mono text-mono-sm text-on-surface-muted tabular-nums">
                        {lead.created_at
                          ? new Date(lead.created_at).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "N/A"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        </SpotlightCard>
      </FadeUp>
    </div>
  );
}
