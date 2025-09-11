function PassengerPanel() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-200">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        🚏 Passenger Panel
      </h2>

      <label className="block text-sm text-gray-600 mb-1">Enter Stop</label>
      <input
        className="border rounded-lg p-2 w-full mb-4 focus:ring-2 focus:ring-blue-400"
        placeholder="e.g. Park Street"
      />

      <label className="block text-sm text-gray-600 mb-1">Enter Bus Number</label>
      <input
        className="border rounded-lg p-2 w-full mb-4 focus:ring-2 focus:ring-blue-400"
        placeholder="e.g. 22A"
      />

      <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-xl transition">
        ✅ Join Bus Channel
      </button>
    </div>
  );
}
export default PassengerPanel;

