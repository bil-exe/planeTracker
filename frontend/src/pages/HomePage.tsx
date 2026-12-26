import Navbar from "../components/reUsable/NavBar";
import StatCard from "../components/reUsable/StatCard";

const HomePage = () => {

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
                    <StatCard title={""} value={""} icon={null} description={""} /> <StatCard title={""} value={""} icon={null} description={""} />
                    <StatCard title={""} value={""} icon={null} description={""} />

                </main>

            </div>


        </>
    )
}

export default HomePage;