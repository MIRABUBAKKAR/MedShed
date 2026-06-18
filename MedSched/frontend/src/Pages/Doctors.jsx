import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const specialties = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  // Function to apply the filter based on speciality
  const applyFilter = () => {
    if (speciality) {
      // Filter doctors by speciality if provided
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      // If no speciality is provided, show all doctors
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter(); // Apply filter whenever doctors or speciality changes
  }, [doctors, speciality]);

  // Navigate to the selected speciality
  const handleSpecialtyClick = (specialty) => {
    if (speciality === specialty) {
      navigate("/doctors"); // If already in this speciality, go back to all doctors
    } else {
      navigate(`/doctors/${specialty}`); // Otherwise, navigate to the selected speciality
    }
  };

  return (
    <div>
      <p className="text-gray-600 text-center sm:text-left">
        Browse through the doctors specialist.
      </p>
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <button
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
            showFilter ? "bg-primary text-white" : ""
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filter
        </button>
        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}
        >
          {specialties.map((specialty) => (
            <p
              key={specialty}
              onClick={() => handleSpecialtyClick(specialty)}
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
                specialty === speciality ? "bg-indigo-100 text-black" : ""
              }`}
            >
              {specialty}
            </p>
          ))}
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 gap-y-6">
          {filterDoc.length > 0 ? (
            filterDoc.map((item, index) => (
              <div
                onClick={() => navigate(`/appointment/${item._id}`)} // Redirect to appointment page
                className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
                key={index}
              >
                <img className="bg-blue-50" src={item.image} alt={item.name} />
                <div className="p-4">
                  <div
                    className={`flex items-center gap-2 text-sm text-center ${
                      item.available ? "text-green-500" : "text-gray-500 "
                    }`}
                  >
                    <p
                      className={`w-2 h-2 rounded-full ${
                        item.available ? "bg-green-500" : "bg-gray-500"
                      }`}
                    ></p>
                    <p>{item.available ? "Available" : "Unavailable"}</p>
                  </div>

                  <p className="text-gray-900 font-medium">{item.name}</p>
                  <p className="text-gray-600 font-sm">{item.speciality}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No doctors available for this specialty.</p> // Display message if no doctors are found
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
