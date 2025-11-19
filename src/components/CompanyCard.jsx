import { Card, CardContent, Typography } from "@mui/material";
import React from "react";

const CompanyCard = ({ company }) => {
  return (
    <Card
      sx={{
        width: 300,
        borderRadius: 2,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
          {company.name}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          <strong>Location:</strong> {company.location}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          <strong>Industry:</strong> {company.industry}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CompanyCard;
