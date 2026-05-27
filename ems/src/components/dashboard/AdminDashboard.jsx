import React from "react";
import Header from "../../other/Header";
import CreateTaxk from "../../other/CreateTaxk";
import AllTask from "../../other/AllTask";

const AdminDashboard = ({handleLogOut,data}) => {
  return (
    <div className="h-screen bg-gray-100 overflow-y-auto overflow-x-hidden">
      <div className="sticky top-0 z-50">
        <Header handleLogOut={handleLogOut} data={data} />
      </div>
      <div className="p-4 sm:p-10">
        <CreateTaxk />
        <AllTask />
      </div>
    </div>
  );
};

export default AdminDashboard;
