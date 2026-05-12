"use client";

type StatsProps = {
    data?: {
        total_packets?: number;
        suspicious_packets?: number;
        normal_packets?: number;
        threats_detected?: number;
    };
};

export default function StatsCards({ data }: StatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-400 text-sm">Total Packets</h2>
                <p className="text-3xl font-bold text-white">
                    {data?.total_packets ?? 0}
                </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-400 text-sm">Suspicious Packets</h2>
                <p className="text-3xl font-bold text-red-400">
                    {data?.suspicious_packets ?? 0}
                </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-400 text-sm">Normal Packets</h2>
                <p className="text-3xl font-bold text-green-400">
                    {data?.normal_packets ?? 0}
                </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-400 text-sm">Threats Detected</h2>
                <p className="text-3xl font-bold text-yellow-400">
                    {data?.threats_detected ?? 0}
                </p>
            </div>

        </div>
    );
}