import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function LiveLocation() {

  useEffect(() => {

    // ✅ Fix marker icon issue
    delete L.Icon.Default.prototype._getIconUrl;

    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
      iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    });

    // ✅ Map initialize
    const map = L.map("map").setView([0, 0], 2);

    // ✅ Map tiles (:contentReference[oaicite:0]{index=0})
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    // ✅ Get Live Location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          // zoom to user
          map.setView([lat, lng], 15);

          // marker
          L.marker([lat, lng])
            .addTo(map)
            .bindPopup("Aap yaha ho 📍")
            .openPopup();
        },
        () => {
          alert("Location allow nahi kiya bhai 😅");
        }
      );
    }

  }, []);

  return (
    <div>
      <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>
        📍 Live Location
      </h2>

      <div id="map" style={{ height: "400px", width: "100%" }}></div>

      {/* 🔥 Navigation Button */}
      <button
        style={{
          marginTop: "10px",
          padding: "10px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onClick={() => {
          navigator.geolocation.getCurrentPosition((pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            window.open(`https://www.google.com/maps?q=${lat},${lng}`);
          });
        }}
      >
        Start Navigation 🚀
      </button>
    </div>
  );
}