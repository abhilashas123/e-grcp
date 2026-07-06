import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Grid,
} from "@mui/material";

const departments = [
  "IT",
  "Finance",
  "HR",
  "Operations",
  "Admin",
];

const vendors = [
  "Dell",
  "HP",
  "Lenovo",
  "Cisco",
  "IBM",
];

const statuses = [
  "Pending",
  "Approved",
  "Rejected",
];

const NewProcurement = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: "",
    itemName: "",
    department: "",
    vendor: "",
    amount: "",
    status: "Pending",
    requestedBy: "",
    priority: "",
    requiredDate: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existing =
      JSON.parse(localStorage.getItem("procurements")) || [];

    existing.push({
      ...formData,
      amount: Number(formData.amount),
    });

    localStorage.setItem(
      "procurements",
      JSON.stringify(existing)
    );

    navigate("/procurement");
  };

  return (
  <Box sx={{ maxWidth: 1200, mx: "auto" }}>
    <Typography variant="h4" fontWeight={700} mb={3}>
      New Procurement Request
    </Typography>

    <Paper sx={{ p: 4, borderRadius: 3 }}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Request ID"
              name="id"
              value={formData.id}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Item Name"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              {departments.map((dept) => (
                <MenuItem key={dept} value={dept}>
                  {dept}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Vendor"
              name="vendor"
              value={formData.vendor}
              onChange={handleChange}
            >
              {vendors.map((vendor) => (
                <MenuItem key={vendor} value={vendor}>
                  {vendor}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              type="number"
              label="Amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Requested By"
              name="requestedBy"
              value={formData.requestedBy}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              type="date"
              name="requiredDate"
              value={formData.requiredDate}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {statuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{ xs: 12 }}
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
            <Button
              variant="outlined"
              onClick={() => navigate("/procurement")}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              type="submit"
            >
              Save Request
            </Button>
          </Grid>

        </Grid>
      </form>
    </Paper>
  </Box>
);
};

export default NewProcurement;