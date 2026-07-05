import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Link } from "react-router-dom";
import "leaflet/dist/leaflet.css";

import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const InteractiveMap = ({ items = [], events = [] }) => {
  const position = [45.6427, 25.5887];

  const mapData = [...items, ...events];

  return (
    <div className="w-full h-125 md:h-150 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
      <MapContainer
        center={position}
        zoom={14}
        scrollWheelZoom={false}
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mapData.map((item) => {
          const lat = item.lat || item.latitude;
          const lng = item.lng || item.longitude;

          if (!lat || !lng) return null;

          const isEvent = item.title !== undefined;
          const displayName = isEvent ? item.title : item.name;
          const targetRoute = isEvent
            ? `/eveniment/${item.id}`
            : `/locatie/${item.id}`;

          const displayImage = item.imageUrl || item.image_url || item.image;

          return (
            <Marker
              key={`${isEvent ? "ev" : "loc"}-${item.id}`}
              position={[lat, lng]}
            >
              <Popup className="custom-popup rounded-xl">
                <div className="flex flex-col gap-2 p-1 min-w-37.5 w-48">
                  {displayImage && (
                    <img
                      src={displayImage}
                      alt={displayName}
                      className="w-full h-24 object-cover rounded-lg mb-1 shadow-sm"
                    />
                  )}

                  {item.category && (
                    <span className="text-[10px] uppercase tracking-wider font-bold text-amber-600">
                      {item.category}
                    </span>
                  )}

                  <h3 className="font-bold text-[#1A0F08] text-sm leading-tight m-0">
                    {displayName}
                  </h3>

                  <Link
                    to={targetRoute}
                    className="mt-2 text-xs bg-[#8B4513] hover:bg-[#654321] text-white! px-3 py-2 rounded-lg text-center transition-colors font-medium no-underline"
                  >
                    Vezi detalii
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
