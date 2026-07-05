import { Box, Typography } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProcurementTable from "../../components/procurement/ProcurementTable";
import LoadingSpinner from "../../components/common/LoadingSpinner";

import { fetchProcurements } from "../../features/procurement/procurementSlice";

const Procurement = () => {
  const dispatch = useDispatch();

  const loading = useSelector(
    (state) => state.procurement.loading
  );

  useEffect(() => {
    dispatch(fetchProcurements());
  }, [dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Procurement Workspace
      </Typography>

      <ProcurementTable />
    </Box>
  );
};

export default Procurement;