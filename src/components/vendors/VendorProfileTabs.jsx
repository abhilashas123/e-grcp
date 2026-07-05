import { useState } from "react";

import {
  Box,
  Paper,
  Tab,
  Tabs
} from "@mui/material";

import BasicDetailsTab from "./BasicDetailsTab";
import ContactsTab from "./ContactsTab";
import DocumentsTab from "./DocumentsTab";
import RiskInformationTab from "./RiskInformationTab";
import HistoryTab from "./HistoryTab";

const VendorProfileTabs = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={handleChange}
      >
        <Tab label="Basic Details" />
        <Tab label="Contacts" />
        <Tab label="Documents" />
        <Tab label="Risk Information" />
        <Tab label="History" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && <BasicDetailsTab />}
        {value === 1 && <ContactsTab />}
        {value === 2 && <DocumentsTab />}
        {value === 3 && <RiskInformationTab />}
        {value === 4 && <HistoryTab />}
      </Box>
    </Paper>
  );
};

export default VendorProfileTabs;