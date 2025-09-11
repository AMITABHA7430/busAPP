import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="text-3xl font-bold mb-6">Welcome to BUSlive</h1>
      <div className="space-x-4">
        <Link to="/map">
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg">
            Enter as Passenger
          </button>
        </Link>
        <Link to="/map">
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg">
            Enter as Driver
          </button>
        </Link>
      </div>
     <Link to="/login">
  <button className="mt-6 px-6 py-2 bg-white border border-blue-500 text-blue-600 rounded-lg shadow hover:bg-blue-50 transition duration-200">
    Login
  </button>
</Link>

    </div>
  );
}

export default Home;
