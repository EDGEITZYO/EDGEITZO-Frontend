import { Box, Typography } from "@mui/material";
import { type SxProps, type Theme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

interface LandingLastSectionProps {
  registerRef: (el: HTMLElement | null) => void;
}

const sectionSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
  backgroundColor: "#292B33",
  paddingTop: { xs: "calc(80 / 360 * 100vw)", sm: "80px" },
  paddingBottom: { xs: "calc(80 / 360 * 100vw)", sm: "120px" },
  paddingLeft: { xs: "calc(16 / 360 * 100vw)", sm: "120px", lg: 0 },
  paddingRight: { xs: "calc(16 / 360 * 100vw)", sm: "120px", lg: 0 },
};

const contentSx: SxProps<Theme> = {
  width: "100%",
  maxWidth: { lg: "1200px" },
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "24px",
};

const buttonSx: SxProps<Theme> = {
  display: "flex",
  width: { xs: "328px", sm: "371px" },
  padding: "12px 0",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  borderRadius: "8px",
  backgroundColor: "#2C7C02",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "#029B56",
  },
};

const LandingLastSection = ({ registerRef }: LandingLastSectionProps) => {
  const navigate = useNavigate();

  return (
    <Box component="section" sx={sectionSx}>
      <Box ref={registerRef} sx={contentSx}>
        <Typography
          sx={{
            alignSelf: "stretch",
            color: "#FAFAFC",
            textAlign: "center",
            fontFamily: "Pretendard Variable",
            fontWeight: 700,
            fontSize: { xs: "28px", sm: "32px" },
            lineHeight: { xs: "42px", sm: "144%" },
            letterSpacing: { xs: "-0.728px", sm: "-0.896px" },
            whiteSpace: "pre-line",
          }}
        >
          {"생명공학 논문 탐색할 때는\n바이옴에서"}
        </Typography>

        <Box sx={buttonSx} onClick={() => navigate("/login")}>
          <Typography
            sx={{
              color: "#FFFFFF",
              fontFamily: "Pretendard Variable",
              fontWeight: 600,
              fontSize: "18px",
              lineHeight: "29px",
              letterSpacing: "-0.378px",
            }}
          >
            시작하기
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LandingLastSection;
