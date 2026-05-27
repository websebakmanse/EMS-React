import React, { useEffect, useState } from "react";
import Login from "./components/auth/Login";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import { setLocalStorage, getLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";
import { useContext } from "react";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const authData = useContext(AuthContext);

  useEffect(() => {
    if (!localStorage.getItem("employees") || !localStorage.getItem("admin")) {
      setLocalStorage();
    }

    const loggedinUser = localStorage.getItem("loggedInUser");
    if (loggedinUser) {
      const userData = JSON.parse(loggedinUser);
      setUser({ role: userData.role });
      if (userData.data) {
        setLoggedInUserData(userData.data);
      }
    }
  }, []);

  const handleLogin = (email, password) => {
    // ডেটা না থাকলে রিস্টোর করে পেজ রিলোড করবে
    if (!authData || !authData.employees || !authData.admin) {
      setLocalStorage();
      alert("Database was empty and has been initialized! Please click login again.");
      window.location.reload();
      return;
    }

    if (authData) {
      const admin = authData.admin?.find(
        (e) => e.email === email && e.password === password,
      );
      const employee = authData.employees?.find(
        (emp) => emp.email === email && emp.password === password,
      );

      if (admin) {
        setUser({ role: "admin" });
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
        console.log("Admin logged in");
      } else if (employee) {
        setUser({ role: "employee" });
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee }),
        );
        console.log("Employee logged in");
      } else {
        alert("Invalid credentials");
      }
    } else {
      alert("Invalid credentials");
    }
  };

  const handleLogOut = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setLoggedInUserData(null);
    window.location.reload();
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user && user.role === "admin" ? (
        <AdminDashboard handleLogOut={handleLogOut} />
      ) : user && user.role === "employee" ? (
        <EmployeeDashboard handleLogOut={handleLogOut} data ={loggedInUserData} />
      ) : null}
    </>
  );
};

export default App;
