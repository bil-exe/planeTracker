import Navbar from "../components/reUsable/NavBar";
import StatCard from "../components/reUsable/StatCard";

const HomePage = () => {

    return (
        <>
        {/* navbar  */}
            <Navbar />
            
            <StatCard title={""} value={""} icon={null} description={""}/> <StatCard title={""} value={""} icon={null} description={""}/>
            <StatCard title={""} value={""} icon={null} description={""}/>

        </>
    )
}

export default HomePage;