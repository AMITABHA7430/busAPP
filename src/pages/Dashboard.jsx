import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import MapView from "../components/MapView";
import PassengerPanel from "../components/PassengerPanel";
import DriverPanel from "../components/DriverPanel";

function Dashboard() {
  const [role, setRole] = useState("passenger");

  // Simulate bus moving (frontend-only demo)
  const [busPos, setBusPos] = useState([22.5726, 88.3639]); // Kolkata
  useEffect(() => {
    if (role === "driver") {
      const interval = setInterval(() => {
        setBusPos(([lat, lng]) => [lat + 0.0003, lng + 0.0003]);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [role]);

  return (
    <div className="h-screen flex flex-col">
      <Navbar role={role} setRole={setRole} />
      <div className="relative flex-1">
        <MapView role={role} busPos={busPos} />

        {/* Overlay panels */}
        <div className="absolute top-4 left-4 w-72 max-w-[85%]">
          {role === "passenger" ? <PassengerPanel /> : <DriverPanel />}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
