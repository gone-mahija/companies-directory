import React, { useState, useEffect } from "react";
import useCompanies from "../hooks/useCompanies";
import CompanyTable from "../components/CompanyTable";
import Filters from "../components/Filters";
import CompanyCard from "../components/CompanyCard";
import { Grid, Button, Pagination } from "@mui/material";

const Home = () => {
  const { companies, loading, error } = useCompanies();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [viewType, setViewType] = useState("table");
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const locations = [...new Set(companies.map((c) => c.location))];
  const industries = [...new Set(companies.map((c) => c.industry))];

  const filteredCompanies = companies.filter((company) => {
    return (
      company.name.toLowerCase().includes(search.toLowerCase()) &&
      (location === "" || company.location === location) &&
      (industry === "" || company.industry === industry)
    );
  });

  let sortedCompanies = [...filteredCompanies];

  if (sortOrder === "asc") {
    sortedCompanies.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder === "desc") {
    sortedCompanies.sort((a, b) => b.name.localeCompare(a.name));
  }

  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCompanies = sortedCompanies.slice(startIndex, endIndex);

  useEffect(() => {
    setPage(1);
  }, [search, location, industry, sortOrder]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Companies Directory</h1>

      <Button
        variant="contained"
        onClick={() => setViewType(viewType === "table" ? "card" : "table")}
        sx={{ mb: 2 }}
      >
        Switch to {viewType === "table" ? "Card View" : "Table View"}
      </Button>

      <Button
        variant="outlined"
        sx={{ mb: 2, ml: 2 }}
        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
      >
        Sort {sortOrder === "asc" ? "Z-A" : "A-Z"}
      </Button>

      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        locations={locations}
        industries={industries}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      {viewType === "table" ? (
        <CompanyTable companies={paginatedCompanies} />
      ) : (
        <Grid container spacing={2}>
          {paginatedCompanies.map((company) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={company.id}>
              <CompanyCard company={company} />
            </Grid>
          ))}
        </Grid>
      )}

      {sortedCompanies.length > itemsPerPage && (
        <Pagination
          count={Math.ceil(sortedCompanies.length / itemsPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          sx={{ mt: 3 }}
        />
      )}
    </div>
  );
};

export default Home;
