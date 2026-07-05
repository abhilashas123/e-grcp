import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardGrid from "../../components/dashboard/DashboardGrid";
import LoadingSpinner from "../../components/common/LoadingSpinner";

import { fetchDashboard } from "../../features/dashboard/dashboardSlice";

const Dashboard = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchDashboard());

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Box>
      <DashboardHeader />
      <DashboardGrid />
    </Box>
  );
};

export default Dashboard;