"use client";

import { apiClient } from "@/app/lib/api";
import {
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  MessageSquare,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

interface Stats {
  projects: number;
  blogs: number;
  services: number;
  team: number;
  clients: number;
  messages: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    projects: 0,
    blogs: 0,
    services: 0,
    team: 0,
    clients: 0,
    messages: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const safeList = (response: any): any[] => {
    if (response?.success && Array.isArray(response.data)) return response.data;
    return []; // Prevent UI crash
  };

  const fetchStats = async () => {
    try {
      const [projects, blogs, services, team, clients, messages] =
        await Promise.all([
          apiClient.getProjects(),
          apiClient.getBlogs(),
          apiClient.getServices(),
          apiClient.getTeam(),
          apiClient.getClients(),
          apiClient.getMessages(),
        ]);

      setStats({
        projects: safeList(projects).length,
        blogs: safeList(blogs).length,
        services: safeList(services).length,
        team: safeList(team).length,
        clients: safeList(clients).length,
        messages: safeList(messages).length,
      });
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      icon: FolderKanban,
      label: "Projects",
      value: stats.projects,
      color: "text-blue-500",
    },
    {
      icon: FileText,
      label: "Blogs",
      value: stats.blogs,
      color: "text-green-500",
    },
    {
      icon: Briefcase,
      label: "Services",
      value: stats.services,
      color: "text-purple-500",
    },
    {
      icon: Users,
      label: "Team Members",
      value: stats.team,
      color: "text-orange-500",
    },
    {
      icon: Building2,
      label: "Clients",
      value: stats.clients,
      color: "text-pink-500",
    },
    {
      icon: MessageSquare,
      label: "Messages",
      value: stats.messages,
      color: "text-cyan-500",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 ">
        <h1 className="text-3xl font-bold text-teal-950  mb-2">Dashboard</h1>
        <p className="text-teal-950">
          Welcome back! Here's an overview of your portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-6 ">
              <div className="flex items-center justify-between ">
                <div>
                  <p className="text-sm text-slate-200 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-200">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg text-slate-200 ${stat.color}`}>
                  <Icon size={32} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
