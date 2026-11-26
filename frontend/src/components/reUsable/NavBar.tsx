import  { CircleUserRound} from "lucide-react"

export default function Navbar() {
    return (
        <nav className="h-16 border-b border-slate-800
      bg-[#101A2B] px-6 flex items-center
      justify-between">

            <div className="flex items-center gap-3">
                <div className=" bg-gray-100/20 p-2 rounded-lg">
                    {/* <Plane className="text-sky-400" size={22} /> */}
                </div>

                <span className="text-white font-bold tracking-tighter"> Plane Tracker </span>
            </div>
            <div className="hidden-md: flex items-center gap-7 text-sm ">
                <a href="" className="text-white">
                    home
                </a>
                <a href="" className="hover: text-white transition">
                    map
                </a>
                <a href="" className="text-white">
                    Flights
                </a>
                <a href="" className="text-white">
                    Airports
                </a>
                <a href="" className="text-white">
                    Account
                </a>
                <button className="text-slate-400">
                    <CircleUserRound size={25} />
                </button>

            </div>

        </nav>
    )
}

