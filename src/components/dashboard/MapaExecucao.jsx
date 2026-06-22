import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CORES_TIPO_PONTO } from "../../api/constants";

// Ícone colorido por tipo de ponto (confinamento/descarga/entrega)
function criarIcone(cor) {
  return L.divIcon({
    className: "",
    html: `<div style="
      background:${cor}; width:22px; height:22px; border-radius:50% 50% 50% 0;
      transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 1px 4px rgba(0,0,0,.3);
    "></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 22],
  });
}

const CENTRO_RECIFE = [-8.0631, -34.8711];

export default function MapaExecucao({ pontos = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">Mapa de Execução Georreferenciado</h3>
        <button className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
          Hoje
        </button>
      </div>

      <div className="h-80 rounded-lg overflow-hidden">
        <MapContainer center={CENTRO_RECIFE} zoom={13} className="w-full h-full">
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {pontos.map((ponto) => (
            <Marker
              key={ponto.id}
              position={[ponto.lat, ponto.lng]}
              icon={criarIcone(CORES_TIPO_PONTO[ponto.tipo] ?? "#6366F1")}
            >
              <Popup>
                <strong className="capitalize">{ponto.tipo}</strong>
                <br />
                {ponto.label}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}