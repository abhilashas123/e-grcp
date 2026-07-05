import { Box, Typography } from "@mui/material";

import VendorProfileTabs from "../../components/vendors/VendorProfileTabs";

const VendorProfile = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        Vendor Profile
      </Typography>

      <VendorProfileTabs />
    </Box>
  );
};

export default VendorProfile;