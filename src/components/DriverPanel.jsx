import { useState } from "react";

function DriverPanel() {
  const [broadcasting, setBroadcasting] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-200">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">👨‍✈️ Driver Panel</h2>

      {!broadcasting ? (
        <button
          onClick={() => setBroadcasting(true)}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-xl transition"
        >
          🚀 Start Broadcasting
        </button>
      ) : (
        <div className="text-green-600 font-semibold text-center">
          📡 Broadcasting in demo mode...
        </div>
      )}
    </div>
  );
}
export default DriverPanel;
