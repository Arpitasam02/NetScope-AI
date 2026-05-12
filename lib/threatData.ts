export interface Threat {
    ip: string;
    type: string;
    severity: "Low" | "Medium" | "High";
    status: "Blocked" | "Monitoring" | "Active";
}

export const generateThreats = (): Threat[] => {
    return [
        {
            ip: "192.168.1.10",
            type: "DDoS",
            severity: "High",
            status: "Blocked",
        },
        {
            ip: "10.0.0.25",
            type: "Port Scan",
            severity: "Medium",
            status: "Monitoring",
        },
        {
            ip: "172.16.0.5",
            type: "Brute Force",
            severity: "High",
            status: "Active",
        },
    ];
};