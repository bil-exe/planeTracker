import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";

export default function HomePageMap() {
    const aircraft = [
        {
            id: "AF123",
            lat: 48.8566,
            lng: 2.3522,
            altitude: "10,500 m",
        },
        {
            id: "BA456",
            lat: 51.5072,
            lng: -0.1276,
            altitude: "11,000 m",
        },
        {
            id: "LH789",
            lat: 50.1109,
            lng: 8.6821,
            altitude: "9,800 m",
        },
        {
            id: "AF234",
            lat: 45.4642,
            lng: 9.19,
            altitude: "10,200 m",
        },
    ];
    return (
        <>
            <div className="h-155 w-full overflow-hidden rounded-xl border border-slate-700/50 relative">
                <MapContainer center={[48.8, 5]} zoom={5} scrollWheelZoom={true} className="h-full w-full">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />

                    {aircraft.map((plane) => (
                        <CircleMarker key={plane.id} center={[plane.lat, plane.lng]} radius={6}
                            pathOptions={{
                                color: "#38BDF8",
                                fillColor: "#38BDF8",
                                fillOpacity: 1,
                            }}>

                            <Popup>
                                <strong>{plane.id}</strong>
                                <br />
                                Altitude: {plane.altitude}
                            </Popup>

                        </CircleMarker>
                    ))};

                </MapContainer>
                <div className="absolute top-4 left-4 z-1000 bg-[#101A2B]/95 border border-slate-700 rounded-lg px-3 py-2">
                    <p className="text-xs text-slate-400">
                        MAP STATUS 
                    </p>
                    <p className="text-sm text-green-400">
                        Operationnal 
                    </p>
                </div>




            </div>
        </>
    )
}