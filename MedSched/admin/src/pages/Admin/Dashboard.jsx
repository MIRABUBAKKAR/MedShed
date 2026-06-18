import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { aToken, getDashData, dashData, cancelAppointment } =
    useContext(AdminContext);

  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken]);

  return (
    dashData && (
      <div className="m-5">
        {/* Dashboard Summary Cards */}
        <div className="flex flex-wrap gap-3">
          {/* Doctors Card */}
          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
            <img className="w-14" src={assets.doctor_icon} alt="Doctor Icon" />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.doctors}
              </p>
              <p className="text-gray-400">Doctors</p>
            </div>
          </div>

          {/* Appointments Card */}
          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
            <img
              className="w-14"
              src={assets.appointments_icon}
              alt="Appointments Icon"
            />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.appointments}
              </p>
              <p className="text-gray-400">Appointments</p>
            </div>
          </div>

          {/* Patients Card */}
          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
            <img
              className="w-14"
              src={assets.patients_icon}
              alt="Patients Icon"
            />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.patient}
              </p>
              <p className="text-gray-400">Patients</p>
            </div>
          </div>
        </div>

        {/* Latest Bookings Section */}
        <div className="bg-white mt-10 rounded border">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b">
            <img src={assets.list_icon} alt="List Icon" />
            <p className="font-semibold">Latest Bookings</p>
          </div>
          <div className="py-4 border border-t-0">
            {dashData.latestAppointments.length === 0 ? (
              <p className="text-center text-gray-500 py-4">
                No recent bookings found.
              </p>
            ) : (
              dashData.latestAppointments.map((items, index) => (
                <div
                  key={index}
                  className="flex items-center px-4 py-3 gap-3 hover:bg-gray-100"
                >
                  <div className="flex items-center gap-4 w-full">
                    <img
                      className="w-10 h-10 rounded-full object-cover"
                      src={items.docData.image}
                      alt={items.docData.name}
                    />
                    <div className="flex-1 text-sm">
                      <p className="text-gray-800 font-medium">
                        {items.docData.name}
                      </p>
                      <p className="text-gray-600">
                        {slotDateFormat(items.slotDate)}
                      </p>
                    </div>
                    {items.cancelled ? (
                      <p className="text-red-400 font-medium text-xs">
                        Cancelled
                      </p>
                    ) : (
                      <img
                        onClick={() => cancelAppointment(items._id)}
                        className="w- cursor-pointer"
                        src={assets.cancel_icon}
                        alt="Cancel Appointment"
                      />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default Dashboard;
