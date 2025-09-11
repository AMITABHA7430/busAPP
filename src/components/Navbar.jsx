function Navbar({ role, setRole }) {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">TRAX</h1>
      <div className="space-x-2">
        <button
          className={`px-3 py-1 rounded-lg text-sm ${
            role === "passenger" ? "bg-blue-800" : "bg-blue-500"
          }`}
          onClick={() => setRole("passenger")}
        >
          Passenger
        </button>
        <button
          className={`px-3 py-1 rounded-lg text-sm ${
            role === "driver" ? "bg-blue-800" : "bg-blue-500"
          }`}
          onClick={() => setRole("driver")}
        >
          Driver
        </button>
      </div>
    </nav>
  );
}
export default Navbar;

