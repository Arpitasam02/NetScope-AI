import {
    LayoutDashboard,
    Globe,
    ShieldAlert,
    Ban,
    FileText,
    Download,
} from "lucide-react"

export function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-black border-r border-zinc-800 text-white p-4">
            <div className="flex items-center gap-2 mb-10">
                <ShieldAlert className="text-[#00ff88]" />
                <h1 className="text-xl font-bold">NetScope AI</h1>
            </div>

            <nav className="space-y-4">
                <div className="flex items-center gap-3 hover:text-[#00ff88] cursor-pointer">
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                </div>

                <div className="flex items-center gap-3 hover:text-[#00ff88] cursor-pointer">
                    <Globe size={18} />
                    <span>Domains</span>
                </div>

                <div className="flex items-center gap-3 hover:text-[#00ff88] cursor-pointer">
                    <ShieldAlert size={18} />
                    <span>Threads</span>
                </div>

                <div className="flex items-center gap-3 hover:text-[#00ff88] cursor-pointer">
                    <Ban size={18} />
                    <span>Blocked Rules</span>
                </div>

                <div className="flex items-center gap-3 hover:text-[#00ff88] cursor-pointer">
                    <FileText size={18} />
                    <span>Logs</span>
                </div>

                <div className="flex items-center gap-3 hover:text-[#00ff88] cursor-pointer">
                    <Download size={18} />
                    <span>Export</span>
                </div>
            </nav>
        </aside>
    )
}