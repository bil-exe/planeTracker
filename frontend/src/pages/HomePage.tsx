import { Plane, Search } from "lucide-react";
import Navbar from "../components/reUsable/NavBar";
import StatCard from "../components/reUsable/StatCard";
import FlightSearch from "../components/reUsable/FlightSearch";
import { useState } from "react";
import RecentsFlights from "../components/reUsable/RecentFlights";
import type { flights } from "../types/flights";


const HomePage = () => {

const [search, setSearch] = useState("");

const dataFlights: flights[] = [
  {
    id: "1",
    callsign: "AFR123",
    origin: "Paris",
    destination: "London",
    status: "Coming",
  },
  {
    id: "2",
    callsign: "BAW456",
    origin: "London",
    destination: "New York",
    status: "Coming",
  },
  {
    id: "3",
    callsign: "DLH789",
    origin: "Frankfurt",
    destination: "Paris",
    status: "Landed",
  },
  {
    id: "4",
    callsign: "EZY234",
    origin: "Barcelona",
    destination: "Paris",
    status: "Scheduled",
  },
];

    return (
        <>
            <div className="min-h-screen bg-[#16305a]">
                <Navbar />

                <main className="max-x-[1800px] mx-auto p-4 md:p-6 lg:p-8">
                    {/* HEADER */}
                    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 ">

                        <div>

                            <h1 className=" font-bold text-2xl md:text-3xl text-amber-50">
                                Flights Overview
                            </h1>

                            <p className="text-slate-400 text-sm mt-2">
                                Monitor the skies. Discover every journey !
                            </p>

                        </div>

                        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20
                                        rounded-lg px-3 py-2 w-fit">

                            <span className="w-2 h-2 rounded-full
                                        bg-green-400 animate-pulse" />

                            <span className="text-green-400 font-medium text-xs ">
                                SYSTEME ONLINE
                            </span>
                        </div>
                    </header>
                    {/* SEARCH  */}
                    
                    <FlightSearch value={search} onChange={setSearch} />
                    <RecentsFlights flights={dataFlights}/> 
                    {/* exemple pour l'instant  */}
                    <StatCard title="Aircrafts" value="12,450" icon={Plane} description="demo data" /> 
                    
                    


                </main>

            </div>


        </>
    )
}

export default HomePage;