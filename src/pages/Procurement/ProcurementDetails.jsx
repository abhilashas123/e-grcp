import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import procurementData from "../../mocks/procurementData";
import ProcurementDetailsTabs from "../../components/procurement/ProcurementDetailsTabs";

const ProcurementDetails = () => {
  const { id } = useParams();

  const request = procurementData.find(
    (item) => item.id === id
  );

  if (!request) {
    return (
      <Typography variant="h5">
        Procurement Request Not Found
      </Typography>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Procurement Details
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Request ID : {request.id}
      </Typography>

      <ProcurementDetailsTabs request={request} />
    </Box>
  );
};

export default ProcurementDetails;