export function Navbar() {
    return (
        <div className="h-16 border-b border-zinc-800 bg-[#0f0f0f] flex items-center justify-between px-6">
            <h1 className="text-xl font-bold text-white">Dashboard</h1>

            <button className="px-4 py-2 rounded-lg bg-[#00ff88] text-black font-medium">
                Toggle Theme
            </button>
        </div>
    )
}