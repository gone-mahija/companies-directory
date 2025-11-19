import { Box, MenuItem, TextField } from "@mui/material";
import React from "react";

const Filters = ({
  search,
  setSearch,
  location,
  setLocation,
  industry,
  setIndustry,
  locations,
  industries,
  sortOrder,
  setSortOrder,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {/* Search Filter */}
      <TextField
        label="Search by Name"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ width: "250px" }}
      />

      {/* Location Filter */}
      <TextField
        select
        label="Location"
        variant="outlined"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        sx={{ width: "200px" }}
      >
        <MenuItem value="">All</MenuItem>
        {locations.map((loc) => (
          <MenuItem key={loc} value={loc}>
            {loc}
          </MenuItem>
        ))}
      </TextField>

      {/* Industry Filter */}
      <TextField
        select
        label="Industry"
        variant="outlined"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        sx={{ width: "200px" }}
      >
        <MenuItem value="">All</MenuItem>
        {industries.map((ind) => (
          <MenuItem key={ind} value={ind}>
            {ind}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        label="Sort by Name"
        variant="outlined"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        sx={{ width: "200px" }}
      >
        <MenuItem value="">None</MenuItem>
        <MenuItem value="asc">A - Z</MenuItem>
        <MenuItem value="desc">Z - A</MenuItem>
      </TextField>
    </Box>
  );
};

export default Filters;
