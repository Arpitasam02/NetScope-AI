import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface Threat {
    ip: string;
    type: string;
    severity: "Low" | "Medium" | "High";
    status: string;
}

interface ThreatTableProps {
    threats?: Threat[];
}

const ThreatTable: React.FC<ThreatTableProps> = ({ threats = [] }) => {
    return (
        <div className="w-full rounded-md border border-zinc-800 text-zinc-200">
            <Table className="text-zinc-200">
                <TableHeader className="bg-zinc-900">
                    <TableRow className="border-zinc-800">
                        <TableHead className="text-zinc-100">IP Address</TableHead>
                        <TableHead className="text-zinc-100">Threat Type</TableHead>
                        <TableHead className="text-zinc-100">Severity</TableHead>
                        <TableHead className="text-zinc-100">Status</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {threats.length === 0 ? (
                        <TableRow>
                            <TableCell className="text-zinc-400" colSpan={4}>
                                No threats available
                            </TableCell>
                        </TableRow>
                    ) : (
                        threats.map((threat, index) => (
                            <TableRow
                                key={index}
                                className="border-zinc-800 hover:bg-zinc-900"
                            >
                                <TableCell className="text-zinc-200">{threat.ip}</TableCell>

                                <TableCell className="text-zinc-200">
                                    {threat.type}
                                </TableCell>

                                {/* ✅ STEP 3: Severity color logic */}
                                <TableCell>
                                    <span
                                        className={
                                            threat.severity === "High"
                                                ? "text-red-500 font-semibold"
                                                : threat.severity === "Medium"
                                                    ? "text-yellow-400 font-semibold"
                                                    : "text-green-400 font-semibold"
                                        }
                                    >
                                        {threat.severity}
                                    </span>
                                </TableCell>

                                <TableCell className="text-zinc-200">
                                    {threat.status}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
};

export default ThreatTable;