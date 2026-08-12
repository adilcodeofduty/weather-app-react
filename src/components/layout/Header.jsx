import { Search } from "lucide-react";
import logo from "../../assets/images/logo.png";
import { useState } from "react";

const Header = ({ onSearch, error, loading }) => {
  const [searchCity, setSearchCity] = useState("");

  const handleSearch = () => {
    if (!searchCity.trim()) return;
    onSearch(searchCity);
  };

  return (
    <header className="w-full bg-white border border-gray-200 rounded-3xl px-5 py-4 sm:px-6 lg:px-8 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Logo */}
        <div className="flex md:items-center items-end gap-2">
          <img src={logo} alt="Weather Logo" className="size-9" />
          <h1 className="md:text-3xl text-2xl font-bold text-slate-900">
            Weather.
          </h1>
        </div>

        {/* Search */}
        <div className="sm:flex  w-full md:w-auto items-start gap-3">
          {/* Input + Error */}
          <div className="flex flex-col flex-1 lg:w-115 md:w-96">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Search for city..."
                className={`h-14 w-full rounded-2xl border bg-white pl-12 pr-4 text-base text-slate-700 placeholder:text-slate-400 outline-none transition focus:ring-4 ${
                  error
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                }`}
              />
            </div>

            {error && (
              <p className="mt-2 text-sm font-medium text-red-500">{error}</p>
            )}
          </div>

          {/* Button */}
          <button
            onClick={handleSearch}
            disabled={loading}
            type="button"
            className="sm:h-14 h-11 mt-2 sm:mt-0 rounded-2xl bg-blue-600 px-6 sm:px-8 text-base font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-blue-400 cursor-pointer"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Loading...</span>
              </div>
            ) : (
              "Search"
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
