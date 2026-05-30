"use client";

import { Search, MapPin, SlidersHorizontal } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 -mt-10 relative z-20">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-2xl">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Search College */}
          <div className="flex items-center gap-3 bg-black rounded-xl px-4 py-3 border border-zinc-800">
            <Search className="w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search colleges..."
              className="bg-transparent outline-none text-white w-full placeholder:text-zinc-500"
            />
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 bg-black rounded-xl px-4 py-3 border border-zinc-800">
            <MapPin className="w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="Location"
              className="bg-transparent outline-none text-white w-full placeholder:text-zinc-500"
            />
          </div>

          {/* Filter */}
          <select className="bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none">
            <option>Engineering</option>
            <option>MBA</option>
            <option>Medical</option>
            <option>Law</option>
          </select>

          {/* Button */}
          <button className="bg-white text-black rounded-xl font-semibold hover:bg-zinc-200 transition-all">
            Search Colleges
          </button>
        </div>

        {/* Quick Tags */}
        <div className="flex flex-wrap gap-3 mt-4">
          {["Top Rated", "Low Fees", "Best Placements", "Delhi NCR"].map(
            (tag) => (
              <button
                key={tag}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-black border border-zinc-800 text-sm text-zinc-300 hover:bg-zinc-800 transition"
              >
                <SlidersHorizontal className="w-4 h-4" />
                {tag}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}