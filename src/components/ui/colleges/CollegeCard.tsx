import { College } from "@/types/college";

interface Props {
  college: College;
}

export default function CollegeCard({ college }: Props) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
      <img
        src={college.image}
        alt={college.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold">
          {college.name}
        </h2>

        <p className="text-gray-500 mt-1">
          {college.location}
        </p>

        <div className="flex justify-between mt-4">
          <span>⭐ {college.rating}</span>
          <span>₹ {college.fees}</span>
        </div>

        <button className="mt-4 w-full bg-black text-white py-2 rounded-lg">
          View Details
        </button>
      </div>
    </div>
  );
}