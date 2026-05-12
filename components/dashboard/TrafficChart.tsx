"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const data = [
    { time: "00:00", tcp: 2400, udp: 1800 },
    { time: "04:00", tcp: 1400, udp: 2100 },
    { time: "08:00", tcp: 4800, udp: 2800 },
    { time: "12:00", tcp: 3900, udp: 3200 },
    { time: "16:00", tcp: 4800, udp: 2900 },
    { time: "20:00", tcp: 3800, udp: 2500 },
    { time: "24:00", tcp: 2300, udp: 1900 },
];

export default function TrafficChart() {
    return (
        <div className="bg-[#020b2d] rounded-3xl p-6 shadow-lg border border-slate-800">

            {/* Heading */}
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">
                    📈 Network Traffic Analysis
                </h2>

                <p className="text-sm text-slate-300 mt-2">
                    Real-time TCP/UDP traffic monitoring over 24 hours
                </p>
            </div>

            {/* Chart */}
            <div className="h-[450px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>

                        {/* Grid */}
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#1e293b"
                        />

                        {/* X Axis */}
                        <XAxis
                            dataKey="time"
                            tick={{
                                fill: "#cbd5e1",
                                fontSize: 14,
                            }}
                            stroke="#475569"
                        />

                        {/* Y Axis */}
                        <YAxis
                            tick={{
                                fill: "#cbd5e1",
                                fontSize: 14,
                            }}
                            stroke="#475569"
                        />

                        {/* Tooltip */}
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#020617",
                                border: "1px solid #334155",
                                borderRadius: "12px",
                                color: "#ffffff",
                            }}
                            labelStyle={{
                                color: "#ffffff",
                            }}
                        />

                        {/* Legend */}
                        <Legend
                            wrapperStyle={{
                                color: "#ffffff",
                                paddingTop: "20px",
                                fontSize: "16px",
                            }}
                        />

                        {/* TCP Line */}
                        <Line
                            type="monotone"
                            dataKey="tcp"
                            stroke="#00ff99"
                            strokeWidth={3}
                            dot={{
                                r: 5,
                                fill: "#00ff99",
                            }}
                            activeDot={{
                                r: 8,
                            }}
                            name="TCP Traffic"
                        />

                        {/* UDP Line */}
                        <Line
                            type="monotone"
                            dataKey="udp"
                            stroke="#00c8ff"
                            strokeWidth={3}
                            dot={{
                                r: 5,
                                fill: "#00c8ff",
                            }}
                            activeDot={{
                                r: 8,
                            }}
                            name="UDP Traffic"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}