import { useState } from "react";

import {
  Box,
  Grid,
  Paper,
  Tab,
  Tabs,
  Typography
} from "@mui/material";

const RiskDetailsTabs = () => {
  const [value, setValue] = useState(0);

  return (
    <Paper sx={{ p: 3 }}>
      <Tabs
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
      >
        <Tab label="Risk Details" />
        <Tab label="Mitigation Plan" />
        <Tab label="Assessment" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {value === 0 && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="subtitle2">
                  Risk ID
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  R001
                </Typography>

                <Typography variant="subtitle2">
                  Risk Title
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  Vendor Delay
                </Typography>

                <Typography variant="subtitle2">
                  Category
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  Procurement
                </Typography>

                <Typography variant="subtitle2">
                  Risk Level
                </Typography>

                <Typography>
                  High
                </Typography>
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="subtitle2">
                  Owner
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  Procurement Team
                </Typography>

                <Typography variant="subtitle2">
                  Status
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  Open
                </Typography>

                <Typography variant="subtitle2">
                  Reported Date
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  20 June 2026
                </Typography>

                <Typography variant="subtitle2">
                  Description
                </Typography>

                <Typography>
                  Delay in vendor delivery may impact procurement timelines.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        )}

        {value === 1 && (
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              Mitigation Strategy
            </Typography>

            <Typography sx={{ mb: 2 }}>
              Follow up with vendor every week until delivery is completed.
            </Typography>

            <Typography variant="subtitle2">
              Responsible Team
            </Typography>

            <Typography sx={{ mb: 2 }}>
              Procurement Department
            </Typography>

            <Typography variant="subtitle2">
              Target Completion
            </Typography>

            <Typography>
              30 June 2026
            </Typography>
          </Paper>
        )}

        {value === 2 && (
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">
              Probability
            </Typography>

            <Typography sx={{ mb: 2 }}>
              High
            </Typography>

            <Typography variant="subtitle2">
              Impact
            </Typography>

            <Typography sx={{ mb: 2 }}>
              High
            </Typography>

            <Typography variant="subtitle2">
              Overall Risk Score
            </Typography>

            <Typography sx={{ mb: 2 }}>
              9 / 10
            </Typography>

            <Typography variant="subtitle2">
              Assessment Result
            </Typography>

            <Typography>
              Immediate monitoring and mitigation required.
            </Typography>
          </Paper>
        )}
      </Box>
    </Paper>
  );
};

export default RiskDetailsTabs;