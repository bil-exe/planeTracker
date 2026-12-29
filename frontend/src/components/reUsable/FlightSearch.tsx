import { Search } from "lucide-react";

interface FlightSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export default function FlightSearch({ value, onChange, } : FlightSearchProps) {
    return (
        <>
            <div className="relative">

                {/* logo */}
                <Search className="absolute left-4 top-1/2-translate-y-1/2 text-slate-500 mt-3" size={20}/>

                <input type="text"value= {value} onChange={(e) => onChange(e.target.value)} className="w-full bg-[#101A2B] border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition"
                placeholder="Type a callsign or a flight "/>
            </div>

        </>
    )
}