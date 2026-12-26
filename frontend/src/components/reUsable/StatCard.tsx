import { Icon } from "lucide-react"
import type { LucideIcon } from "lucide-react/types"

interface StatCardProps {
    title: string,
    value: string,
    icon: LucideIcon,
    description: string
}

export default function StatCard({ title, value, icon, description } : StatCardProps) {

    return (
        <>
            <div className="bg-[#485368] border
      border-slate-700/50 rounded-xl p-4
      hover:border-sky-500/40 transition">

                <div className="flex justify-between items-center mb-4">

                    <span className=" text-sm text-slate-400">
                        The title 
                        {/* {title} */}

                    </span>

                    <Icon className="text-sky-300" size={20} />
                </div>

                <h2 className="text-2xl font-bold text-gray-400 font-mono">
                    Test
                    {/* {value} */}
                </h2>
                <p className="text-xs text-green-400">
                    This is a test fot the description a statCard 
                    {/* {description} */}
                </p>
            </div>
        </>
    );
}