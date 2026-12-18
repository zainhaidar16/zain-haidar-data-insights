import { ZainiSettings } from "@/components/ZainiSettings";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  getDashboardStats,
  getRecentLeads,
  DashboardStats,
  Lead,
} from "@/lib/adminApi";

import {
  AlertCircle,
  ArrowUpRight,
  FolderKanban,
  Layers,
  Inbox,
  Database,
  Award,
  Briefcase,
} from "lucide-react";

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

        const [statsData, leadsData] = await Promise.all([
          getDashboardStats(),
          getRecentLeads(),
        ]);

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
          icon: FolderKanban,
          label: "Projects",
          href: "/admin/projects",
          value: stats.totalProjects,
          badge: `${stats.publishedProjects} published`,
        },
        {
          icon: Layers,
          label: "Services",
          href: "/admin/services",
          value: stats.totalServices,
          badge: `${stats.activeServices} active`,
        },
        {
          icon: Inbox,
          label: "Enquiries",
          href: "/admin/leads",
          value: stats.totalLeads,
          badge: `${stats.newLeads} new`,
        },
        {
          icon: Database,
          label: "Skills",
          href: "/admin/skills",
          value: stats.totalSkills,
          badge: "",
        },
        {
          icon: Award,
          label: "Certifications",
          href: "/admin/certifications",
          value: stats.totalCertifications,
          badge: "",
        },
        {
          icon: Briefcase,
          label: "Experience",
          href: "/admin/experience",
          value: stats.totalExperience,
          badge: "",
        },
      ]
    : [];

  return (
    <div className="flex flex-col gap-6">
      <section className="studio-intro">
        <div>
          <h2>Portfolio overview</h2>
          <p>Manage your content and follow up on enquiries.</p>
        </div>
        <div className="studio-actions">
          <Link to="/admin/projects">Manage projects</Link>
          <Link to="/admin/leads" className="admin-action-primary">
            Open enquiries
          </Link>
        </div>
      </section>
      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-on-error-container/30 bg-error-container px-5 py-4 font-body text-body-sm font-medium text-on-error-container"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="studio-metrics">
        {metrics.map((m) => (
          <Link to={m.href} key={m.href} className="studio-metric">
            <span className="studio-label">
              <m.icon size={19} aria-hidden="true" />
              {m.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
            <span className="studio-value">{m.value}</span>
            {m.badge && <span className="studio-note">{m.badge}</span>}
          </Link>
        ))}
      </div>
      <section className="admin-card studio-recent">
        <div className="studio-table-title">
          <h3 className="font-headline text-headline-sm font-medium text-on-surface">
            Recent enquiries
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
            No enquiries yet. New messages from your contact form will appear
            here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table
              aria-label="Recent enquiries"
              className="w-full border-collapse text-left"
            >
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
                    contacted: "bg-surface-secondary text-on-surface",
                    in_progress: "bg-surface-secondary text-on-surface",
                    closed: "bg-success-container text-on-success-container",
                    rejected: "bg-error-container text-on-error-container",
                  };

                  return (
                    <tr
                      key={lead.id}
                      className="transition-colors hover:bg-surface-secondary/50"
                    >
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
                          {lead.project_type?.replace(/_/g, " ") ||
                            "General enquiry"}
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
                            statusClass[lead.status] ||
                            "bg-draft-container text-on-draft-container"
                          }`}
                        >
                          {lead.status.replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right font-mono text-mono-sm text-on-surface-muted tabular-nums">
                        {lead.created_at
                          ? new Date(lead.created_at).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : "N/A"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <ZainiSettings />
    </div>
  );
}
