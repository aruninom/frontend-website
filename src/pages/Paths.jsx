import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import paths from "../data/paths.json";
import Card from "../components/Card";
import { motion } from "framer-motion";

// Fix Leaflet marker images
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function Paths() {
  const [selectedPath, setSelectedPath] = useState(null);

  // ✅ LIVE LOCATION
  const [userLocation, setUserLocation] = useState(null);

  // ✅ TRAIL (user ka path)
  const [trail, setTrail] = useState([]);

  // ✅ LIVE TRACKING (REAL-TIME)
  useEffect(() => {
    let watchId;

    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const newLocation = [
            pos.coords.latitude,
            pos.coords.longitude,
          ];

          setUserLocation(newLocation);

          // trail update
          setTrail((prev) => [...prev, newLocation]);
        },
        (err) => {
          console.log("Location error:", err);
        },
        {
          enableHighAccuracy: true,
          maximumAge: 0,
          timeout: 5000,
        }
      );
    }

    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#fff7e6,_#ffecd1,_#ffe6e6)] -z-10"></div>

      {/* Hero */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1800&auto=format&fit=crop"
          alt="Parikrama"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Cards */}
      <section className="container py-10 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Paths & Parikrama Routes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {paths.map((p) => (
            <Card key={p.id}>
              <div className="h-48">
                <MapContainer
                  center={p.coords[0]}
                  zoom={13}
                  style={{ height: "100%", width: "100%" }}
                  scrollWheelZoom={false}
                  dragging={false}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="© OpenStreetMap"
                  />

                  <Polyline positions={p.coords} color="blue" />

                  {/* START */}
                  <Marker position={p.coords[0]}>
                    <Popup>{p.name} Start</Popup>
                  </Marker>

                  {/* END */}
                  <Marker position={p.coords[p.coords.length - 1]}>
                    <Popup>{p.name} End</Popup>
                  </Marker>

                  {/* 🔥 USER LIVE LOCATION */}
                  {userLocation && (
                    <Marker position={userLocation}>
                      <Popup>📍 Aap yaha ho</Popup>
                    </Marker>
                  )}

                  {/* 🔥 USER TRAIL */}
                  {trail.length > 0 && (
                    <Polyline positions={trail} color="green" />
                  )}
                </MapContainer>
              </div>

              <div className="p-4">
                <h3 className="font-bold">{p.name}</h3>
                <p>Distance: {p.distance_km} km</p>

                <button
                  onClick={() => setSelectedPath(p)}
                  className="mt-3 bg-blue-600 text-white px-3 py-2 rounded"
                >
                  View Details
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* FULL MAP */}
        {selectedPath && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-5xl rounded-xl relative">

              <button
                onClick={() => setSelectedPath(null)}
                className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded"
              >
                ✕
              </button>

              <MapContainer
                center={selectedPath.coords[0]}
                zoom={14}
                style={{ height: "60vh", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="© OpenStreetMap"
                />

                <Polyline positions={selectedPath.coords} color="red" />

                <Marker position={selectedPath.coords[0]}>
                  <Popup>Start</Popup>
                </Marker>

                <Marker position={selectedPath.coords[selectedPath.coords.length - 1]}>
                  <Popup>End</Popup>
                </Marker>

                {/* 🔥 USER LOCATION */}
                {userLocation && (
                  <Marker position={userLocation}>
                    <Popup>📍 Aap yaha ho</Popup>
                  </Marker>
                )}

                {/* 🔥 TRAIL */}
                {trail.length > 0 && (
                  <Polyline positions={trail} color="green" />
                )}
              </MapContainer>

              <div className="p-6">
                <h2 className="text-2xl font-bold">{selectedPath.name}</h2>
                <p>Distance: {selectedPath.distance_km} km</p>

                <button
                  onClick={() => {
                    if (userLocation) {
                      window.open(
                        `https://www.google.com/maps/dir/${userLocation[0]},${userLocation[1]}/${selectedPath.coords[0][0]},${selectedPath.coords[0][1]}`
                      );
                    }
                  }}
                  className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
                >
                  Start Navigation 🚀
                </button>
              </div>

            </div>
          </div>
        )}
      </section>
    </div>
  );
}