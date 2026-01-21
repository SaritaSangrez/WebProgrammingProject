import React, { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";

const Dashboard = () => {
  const [data, setData] = useState({
    totalUsers: 0,
    totalRecipes: 0,
    totalGalleryItems: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      const res = await getDashboardData();
      setData(res);
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Dashboard</h2>
      <ul>
        <li>Total Users: {data.totalUsers}</li>
        <li>Total Recipes: {data.totalRecipes}</li>
        <li>Total Gallery Items: {data.totalGalleryItems}</li>
      </ul>
    </div>
  );
};

export default Dashboard;
