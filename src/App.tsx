import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import AppHeader from "./components/AppHeader";
import MainMap from "./components/MainMap";

export default function App() {
  return (
    <div id="app-container" className="flex h-screen flex-col overflow-hidden">
      <AppHeader />
      <div className="min-h-0 flex-1 w-full">
        <MainMap />
      </div>
    </div>
  );
}