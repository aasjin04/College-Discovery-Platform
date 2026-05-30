const colleges = [
  {
    name: "IIT Delhi",
    location: "New Delhi",
    fees: "₹2,50,000",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585",
  },
  {
    name: "BITS Pilani",
    location: "Rajasthan",
    fees: "₹4,20,000",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvbGxlZ2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "VIT Vellore",
    location: "Tamil Nadu",
    fees: "₹1,98,000",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
  },
];

export default function FeaturedColleges() {
  return (
    <section className="px-6 py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold">
              Featured Colleges
            </h2>

            <p className="text-gray-400 mt-3">
              Explore top rated colleges across India
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {colleges.map((college, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:scale-[1.02] transition"
            >
              <img
                src={college.image}
                alt={college.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold">
                    {college.name}
                  </h3>

                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                    ⭐ {college.rating}
                  </span>
                </div>

                <p className="text-gray-400 mt-3">
                  📍 {college.location}
                </p>

                <p className="text-gray-300 mt-2">
                  Annual Fees: {college.fees}
                </p>

                <button className="mt-6 w-full h-12 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}