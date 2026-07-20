import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import AppHeader from "./components/AppHeader";
import MainMap from "./components/MainMap";
import SidebarMenu from "./components/SidebarMenu";

export default function App() {
  return (
    <div id="app-container" className="flex h-screen overflow-hidden">
      <AppHeader />
      <div className="min-h-0 flex-1 flex w-full">
        <MainMap />
        <SidebarMenu />
      </div>
    </div>
  );
}