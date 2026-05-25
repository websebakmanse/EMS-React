import React from "react";
import Header from "../../other/Header";
import CreateTaxk from "../../other/CreateTaxk";
import AllTask from "../../other/AllTask";

const AdminDashboard = () => {
  return (
    <>
     <div className="p-4 sm:p-10 bg-gray-100 h-screen overflow-y-auto overflow-x-hidden">
      <Header/>
      <CreateTaxk/>
      <AllTask/>
     </div>
     
    </>
  );
};

export default AdminDashboard;
