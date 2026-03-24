import React from "react";

const category = [
  { id: 1,name: "Backend Developer",count: "4600 Open Positions",},
  { id: 2, name: "Machine learning Engineer", count: "5000 Open Positions" },
  { id: 3, name: "Frontend Developer", count: "5022 Open Positions" },
  { id: 4, name: "HR Manager", count: "5009 Open Positions" },
  { id: 5, name: "Software Developer", count: "3002 Open Positions" },
  { id: 6, name: "Data Scientist", count: "3454 Open Positions" },
  { id: 7, name: "Financial Manager", count: "5983 Open Positions" },
  { id: 8, name: "Technical Writer", count: "8976 Open Positions" },
  { id: 9, name: "IT Manager", count: "5433 Open Positions" },
  { id: 10, name: "Research Analysis", count: "4343 Open Positions" },
  { id: 11, name: "Quality Assurance Engineer", count: "5432 Open Positions" },
  { id: 12, name: "DevOps Developer", count: "2134 Open Positions" },
];

const PopularCategory = () => {
  return (
    <div className="max-w-7xl mx-auto md:px-12 px-6 mb-20">
      <h2 className="md:text-3xl text-2xl font-semibold mb-5">Most Popular Vacancies</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {
            category.map(({name, id, count}) => (
                <div key={id}>
                    <p className="text-lg text-[#18191C]">{name}</p>
                    <p className="text-sm text-[#767F8C]">{count}</p>
                </div>
            ))
        }
      </div>

    </div>
  );
};

export default PopularCategory;
