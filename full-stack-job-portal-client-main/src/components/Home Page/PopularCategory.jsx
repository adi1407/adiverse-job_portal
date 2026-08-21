import React from "react";
import {
  FaCode,
  FaBrain,
  FaLaptopCode,
  FaUserTie,
  FaLaptop,
  FaChartLine,
  FaCoins,
  FaPenFancy,
  FaNetworkWired,
  FaSearch,
  FaCheckDouble,
  FaServer,
} from "react-icons/fa";

const category = [
  {
    id: 1,
    name: "Backend Developer",
    count: "4,600 Open Positions",
    icon: FaServer,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 2,
    name: "Machine Learning Engineer",
    count: "5,000 Open Positions",
    icon: FaBrain,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 3,
    name: "Frontend Developer",
    count: "5,022 Open Positions",
    icon: FaLaptopCode,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 4,
    name: "HR Manager",
    count: "5,009 Open Positions",
    icon: FaUserTie,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 5,
    name: "Software Developer",
    count: "3,002 Open Positions",
    icon: FaCode,
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 6,
    name: "Data Scientist",
    count: "3,454 Open Positions",
    icon: FaChartLine,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 7,
    name: "Financial Manager",
    count: "5,983 Open Positions",
    icon: FaCoins,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 8,
    name: "Technical Writer",
    count: "8,976 Open Positions",
    icon: FaPenFancy,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 9,
    name: "IT Manager",
    count: "5,433 Open Positions",
    icon: FaNetworkWired,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 10,
    name: "Research Analyst",
    count: "4,343 Open Positions",
    icon: FaSearch,
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b35d08?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 11,
    name: "Quality Assurance Engineer",
    count: "5,432 Open Positions",
    icon: FaCheckDouble,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&h=240&q=80",
  },
  {
    id: 12,
    name: "DevOps Engineer",
    count: "2,134 Open Positions",
    icon: FaLaptop,
    image:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=400&h=240&q=80",
  },
];

const PopularCategory = () => {
  return (
    <div className="max-w-7xl mx-auto md:px-12 px-6 mb-20">
      <h2 className="md:text-3xl text-2xl font-semibold mb-8 text-[#18191C]">
        Most Popular Vacancies
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {category.map(({ name, id, count, icon: Icon, image }) => (
          <div
            key={id}
            className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative h-28 overflow-hidden">
              <img
                src={image}
                alt={name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
              <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#247BF7]">
                <Icon className="text-base" />
              </span>
            </div>
            <div className="p-4">
              <p className="text-base font-semibold text-[#18191C]">{name}</p>
              <p className="mt-1 text-sm text-[#767F8C]">{count}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularCategory;
