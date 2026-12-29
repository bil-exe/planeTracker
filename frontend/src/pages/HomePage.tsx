import { Activity, ArrowUpRight, Building, Globe, Plane, Radio, Search } from "lucide-react";
import Navbar from "../components/reUsable/NavBar";
import StatCard from "../components/reUsable/StatCard";
import FlightSearch from "../components/reUsable/FlightSearch";
import { useMemo, useState } from "react";
import RecentsFlights from "../components/reUsable/RecentFlights";
import type { flights } from "../types/flights";
import HomePageMap from "../components/reUsable/HomePageMap";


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
    
    const filteredFlights = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return dataFlights;

        return dataFlights.filter((flight) =>
            [
                flight.callsign,
                flight.origin,
                flight.destination,
            ].some((value) =>
                value.toLowerCase().includes(query)
            )
        );

    }, [search]);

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

                    {/*    split layout  */}
                    {/* left panel  */}
                    <div className="grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-6">

                        <aside className="space-y-6">
                            <section>
                                <h2 className="font-semibold text-amber-50 mb-4">
                                    Global statitiscs
                                </h2>

                                <div className="grid grid-cols-2 gap-3">
                                    {/* exemple pour l'instant de stats  */}
                                    <StatCard title="Aircrafts" value="12,450" icon={Plane} description="demo data" />
                                    <StatCard title="Active Flights" value="8,167" icon={Activity} description="demo data" />
                                    <StatCard title="Airports" value="5,694" icon={Building} description="demo data" />
                                    <StatCard title="Country" value="195" icon={Globe} description="demo data" />
                                </div>
                            </section>

                            {/* SEARCH  */}
                            <section>
                                <h2 className="text-shadow-white font-semibold mb-4">
                                    Find a flight
                                </h2>

                                <FlightSearch value={search} onChange={setSearch} />
                                <p className="text-xs text-slate-500 mt-1 mb-2">
                                    Search by callsign, origin or destination.
                                </p>

                                {/* Recents flights */}
                                <RecentsFlights flights={filteredFlights} />
                            </section>

                        </aside>

                        {/* Right Panel */}

                        <div>
                            <section className="min-w-0 space-y-4">
                                <div className="flex items-center justify-between">

                                    <div>
                                        <h2 className="text-amber-50 font-semibold">
                                            Live Traffic
                                        </h2>
                                    </div>

                                    <p className="text-slate-400 text-xs">
                                        Aircraft traffic map
                                    </p>
                                    <button className="flex items-center gap-2 text-sky-400 text-sm hover:text-sky-300 transition">

                                        Explore map

                                        <ArrowUpRight size={15} />
                                    </button>
                                </div>

                                <HomePageMap />

                                {/* Map footer */}
                                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">

                                    <div className="flex items-center gap-2">
                                        <Radio size={14} className=" text-sky-400" />
                                        Aircraft Position
                                    </div>

                                    <span>
                                        Map data OpenStreetMap / CARTO
                                    </span>

                                </div>
                            </section>
                        </div>

                    </div>












                </main>

            </div>


        </>
    )
}

export default HomePage;