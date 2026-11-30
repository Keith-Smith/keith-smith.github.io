"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Activity,
  Users,
  CheckCircle,
  Clock,
  ArrowRight,
  PlusCircle,
  ArrowLeft,
} from "lucide-react";
import PrescreeningWizard from "./wizard";
import {
  pssClient,
  isRemoteMode,
  type Study,
  type Stats,
  type StudyReport,
} from "@/lib/pss-client";

export default function PSSPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [studies, setStudies] = useState<Study[]>([]);
  const [loading, setLoading] = useState(true);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<"dashboard" | "reports">("dashboard");
  const [reports, setReports] = useState<Record<string, StudyReport>>({});

  const refreshData = async () => {
    try {
      const [studiesData, statsData, reportsData] = await Promise.all([
        pssClient.getStudies(),
        pssClient.getStats(),
        pssClient.getReports(),
      ]);
      setStudies(studiesData);
      setStats(statsData);
      setReports(reportsData);
    } catch (error) {
      console.error("Failed to load PSS data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    async function loadInitial() {
      try {
        const [studiesData, statsData, reportsData] = await Promise.all([
          pssClient.getStudies(),
          pssClient.getStats(),
          pssClient.getReports(),
        ]);
        if (cancelled) return;
        setStudies(studiesData);
        setStats(statsData);
        setReports(reportsData);
      } catch (error) {
        console.error("Failed to load PSS data", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Projects
        </Link>
        <span className="text-xs px-3 py-1 rounded-full border border-border bg-secondary/50 text-muted-foreground">
          {isRemoteMode
            ? "Connected to Cloud Run API"
            : "Interactive Browser Mode (In-Memory Demo)"}
        </span>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Patient Prescreening System
          </h1>
          <p className="text-muted-foreground mt-1">
            Clinical Trial Recruitment &amp; &quot;Work Done&quot; Analytics
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-secondary/60 p-1 rounded-lg border border-border/50">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                activeTab === "dashboard"
                  ? "bg-background shadow text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab("reports")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                activeTab === "reports"
                  ? "bg-background shadow text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Reports
            </button>
          </div>

          <button
            onClick={() => setIsWizardOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-sm font-medium text-sm"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            New Prescreening
          </button>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            title="Total Candidates"
            value={stats.total}
            icon={<Users className="w-5 h-5 text-blue-500" />}
          />
          <StatCard
            title="Screened (Work Done)"
            value={stats.screened}
            icon={<CheckCircle className="w-5 h-5 text-green-500" />}
          />
          <StatCard
            title="Pending Review"
            value={stats.pending}
            icon={<Clock className="w-5 h-5 text-amber-500" />}
            highlight={stats.pending > 0}
          />
          <StatCard
            title="Efficiency Rate"
            value={stats.efficiency}
            icon={<Activity className="w-5 h-5 text-purple-500" />}
          />
        </div>
      )}

      {activeTab === "dashboard" ? (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Active Clinical Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <p className="text-muted-foreground">Loading studies...</p>
            ) : (
              studies.map((study) => (
                <Link
                  href={`/pss/study?id=${study.id}`}
                  key={study.id}
                  className="group block"
                >
                  <div className="h-full bg-card hover:bg-secondary/30 border border-border rounded-xl p-6 transition-all duration-200 hover:shadow-md relative">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-primary/10 text-primary">
                        {study.protocol_number}
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {study.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                        {study.category}
                      </span>
                      {study.icd_codes.map((code) => (
                        <span
                          key={code}
                          className="text-xs px-2 py-0.5 rounded-full border border-border text-muted-foreground font-mono"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Prescreening Reports by Study</h2>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">Study</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                  <th className="px-6 py-3 font-medium">Approved</th>
                  <th className="px-6 py-3 font-medium">Declined</th>
                  <th className="px-6 py-3 font-medium">Failed IRB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {Object.entries(reports).map(([title, data]) => (
                  <tr key={title}>
                    <td className="px-6 py-4 font-medium">{title}</td>
                    <td className="px-6 py-4">{data.total}</td>
                    <td className="px-6 py-4 text-green-500">{data.approved}</td>
                    <td className="px-6 py-4 text-red-500">{data.declined}</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {data.failed_irb}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {isWizardOpen && (
        <PrescreeningWizard
          onComplete={() => {
            setIsWizardOpen(false);
            refreshData();
          }}
          onCancel={() => setIsWizardOpen(false)}
        />
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  highlight,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`bg-card border ${
        highlight ? "border-amber-400/50" : "border-border"
      } p-5 rounded-xl`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 rounded-lg bg-secondary/70">{icon}</div>
      </div>
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-2xl font-bold tracking-tight mt-0.5">{value}</p>
    </div>
  );
}
