import { Plane } from "lucide-react"
import type { flights } from "../../types/flights"

interface RecentFlightsProps {
    flights: flights[]
}

export default function RecentsFlights({ flights }: RecentFlightsProps) {
    
    return (
        <>
            <section className="bg-[#17243A] border border-slate-700/50 rounded-xl p-4">

                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white semi-bold">
                        Recent Flights
                    </h3>

                    <span className="text-xs text-sky-400"> View all </span>
                </div>

                <div className="space-x-3.5">
                    {flights.map((flight) => (

                        <div key={flight.id} className="flex items-center justify-between gap-3 border-b border-slate-700/50 pb-3 last:border-0 last:pb-0">
                            <div className="flex items-center gap-3">

                                <div className="bg-sky-500/10 rounded-lg p-2">

                                    <Plane size={20} className="text-sky-400" />
                                </div>
                                <p className="text-white text-sm font-medium">
                                    {flight.callsign}

                                </p>
                                <p className="text-xs text-slate-400">
                                    {flight.origin} To {flight.destination}
                                </p>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-md whitespace-nowrap ${flight.status === "Coming" ? "bg-green-500/10 text-green-400" : flight.status === "Landed" ? "bg-slate-500/10 text-slate-400" : "bg-amber-500/10 text-amber-400"}`}> 
                            
                            {flight.status}

                            </span>
                        </div>

                    ))}

                    {flights.length === 0 && (
                        <p className="text-sm text-slate-400">
                            No flights found 
                        </p>
                    )}
                    
                </div>
            </section>

        </>
    )
}