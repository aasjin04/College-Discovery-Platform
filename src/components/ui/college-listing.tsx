"use client";

export default function CollegeListing() {
  const colleges = [
    {
      name: "IIT Delhi",
      location: "New Delhi",
      fees: "₹2.5 Lakh/year",
      rating: "4.8",
    },
    {
      name: "NIT Trichy",
      location: "Tamil Nadu",
      fees: "₹1.8 Lakh/year",
      rating: "4.7",
    },
    {
      name: "DTU",
      location: "Delhi",
      fees: "₹2.1 Lakh/year",
      rating: "4.5",
    },
  ];

  return (
    <section className="w-full px-6 py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-3xl font-bold mb-8">
          Top Colleges
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {colleges.map((college, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-white transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">
                  {college.name}
                </h3>

                <span className="bg-white text-black text-sm px-3 py-1 rounded-full">
                  ⭐ {college.rating}
                </span>
              </div>

              <p className="text-zinc-400 mb-2">
                📍 {college.location}
              </p>

              <p className="text-zinc-400 mb-6">
                💰 {college.fees}
              </p>

              <button className="w-full bg-white text-black py-3 rounded-xl font-medium hover:bg-zinc-200 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}