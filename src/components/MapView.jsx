import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function MapView({ role, busPos }) {
  return (
    <MapContainer center={busPos} zoom={15} className="h-full w-full">
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={busPos}>
        <Popup>
          {role === "passenger"
            ? "🚌 Bus is on the way"
            : "📡 Driver broadcasting location"}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
export default MapView;
