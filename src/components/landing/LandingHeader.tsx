import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

const headerSx: SxProps<Theme> = {
  display: "flex",
  padding: { xs: "12px 16px", sm: "18px 32px" },
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "stretch",
};

const innerSx: SxProps<Theme> = {
  display: "flex",
  width: "100%",
  maxWidth: "1440px",
  justifyContent: "space-between",
  alignItems: "center",
};

const startButtonSx: SxProps<Theme> = {
  display: "flex",
  height: "32px",
  padding: "4px 10px",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  borderRadius: "6px",
  backgroundColor: "#2C7C02",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "#029B56",
  },
};

const LandingHeader = () => {
  const navigate = useNavigate();

  return (
    <Box sx={headerSx}>
      <Box sx={innerSx}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "6.686px" }}>
          <Box
            component="img"
            src="/landing/logo-mark.svg"
            alt="BIOME"
            sx={{ width: "33.949px", height: "26.844px" }}
          />
          <Box
            component="img"
            src="/landing/logo-text.svg"
            alt="BIOME"
            sx={{ width: "85.681px", height: "21.6px" }}
          />
        </Box>

        <Box sx={startButtonSx} onClick={() => navigate("/login")}>
          <Typography
            sx={{
              color: "#EDFAE6",
              fontSize: "16px",
              fontWeight: 600,
              lineHeight: "24px",
              letterSpacing: "-0.336px",
            }}
          >
            시작하기
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LandingHeader;
