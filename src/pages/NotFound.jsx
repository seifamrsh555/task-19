
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-5">
      
      <div className="text-center max-w-xl">

        <h1 className="text-[150px] md:text-[220px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-white mt-6">
          Page Not Found
        </h2>

        <p className="text-gray-400 text-base md:text-lg mt-4 mb-8 leading-relaxed">
          Oops! The page you're looking for doesn't exist
          or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-block px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-blue-500/30"
        >
          Back To Home
        </Link>

        <p className="text-gray-600 text-sm mt-10">
          Error Code: 404
        </p>

      </div>
    </div>
  );
}