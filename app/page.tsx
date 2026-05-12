"use client";

import { useEffect, useState } from "react";

import StatsCards from "@/components/dashboard/StatsCards";
import TrafficChart from "@/components/dashboard/TrafficChart";
import ThreatTable from "@/components/dashboard/ThreatTable";
import { UploadZone } from "@/components/dashboard/UploadZone";

export default function Home() {
  const [stats, setStats] = useState({
    total_packets: 12456,
    suspicious_packets: 2341,
    normal_packets: 10115,
    threats_detected: 87,
  });

  useEffect(() => {
    // future backend API integration
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">NetScope AI Dashboard</h1>

        <div className="flex items-center gap-2 mt-3">
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

          <p className="text-green-400 font-medium">
            Live Monitoring Active
          </p>
        </div>
      </div>

      {/* ALL COMPONENTS WITH GOOD SPACING */}
      <div className="space-y-10">

        {/* STATS CARDS */}
        <StatsCards data={stats} />

        {/* TRAFFIC CHART */}
        <div className="bg-[#081028] rounded-2xl p-6 shadow-2xl">
          <TrafficChart />
        </div>

        {/* THREAT TABLE */}
        <div className="bg-[#081028] rounded-2xl p-6 shadow-2xl overflow-x-auto">
          <ThreatTable />
        </div>

        {/* UPLOAD ZONE */}
        <div className="bg-[#081028] rounded-2xl p-6 shadow-2xl">
          <UploadZone onUploadSuccess={() => { }} />
        </div>

      </div>
    </main>
  );
}