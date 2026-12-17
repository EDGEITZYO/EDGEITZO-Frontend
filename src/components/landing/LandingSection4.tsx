import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import DemoLottie from "./DemoLottie";
import section4Desktop from "../../assets/animations/demo-section4-desktop.json";
import section4Tablet from "../../assets/animations/demo-section4-tablet.json";
import section4Mobile from "../../assets/animations/demo-section4-mobile.json";

interface LandingSection4Props {
  registerRef: (el: HTMLElement | null) => void;
}

const sectionSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
  backgroundColor: "#FFFFFF",
  paddingTop: { xs: "calc(60 / 360 * 100vw)", sm: "112px" },
  paddingBottom: { xs: "calc(60 / 360 * 100vw)", sm: "136px" },
  paddingLeft: { xs: "calc(16 / 360 * 100vw)", sm: "120px", lg: 0 },
  paddingRight: { xs: "calc(16 / 360 * 100vw)", sm: "120px", lg: 0 },
};

const contentSx: SxProps<Theme> = {
  width: "100%",
  maxWidth: { lg: "1200px" },
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: { xs: "32px", sm: "48px", lg: "60px" },
};

const iconTitleSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "18px",
  alignSelf: "stretch",
};

const LandingSection4 = ({ registerRef }: LandingSection4Props) => {
  return (
    <Box component="section" sx={sectionSx}>
      <Box ref={registerRef} sx={contentSx}>
        <Box sx={iconTitleSx}>
          <Box
            component="img"
            src="/landing/icon-section.svg"
            alt=""
            sx={{
              width: { xs: "32px", sm: "52px" },
              height: { xs: "32px", sm: "52px" },
            }}
          />
          <Typography
            sx={{
              color: "#1E2026",
              textAlign: "center",
              fontFamily: "Pretendard Variable",
              fontWeight: 700,
              fontSize: { xs: "28px", sm: "44px" },
              lineHeight: { xs: "42px", sm: "144%" },
              letterSpacing: { xs: "-0.728px", sm: "-1.232px" },
            }}
          >
            논문 인용 관계를
            <br />
            그래프로 한눈에 확인해요
          </Typography>
          <Typography
            sx={{
              color: "#73757F",
              textAlign: "center",
              fontFamily: "Pretendard Variable",
              fontWeight: { xs: 400, sm: 500 },
              fontSize: { xs: "16px", sm: "20px" },
              lineHeight: { xs: "27px", sm: "30px" },
              letterSpacing: { xs: "-0.336px", sm: "-0.46px" },
            }}
          >
            읽고 있던 논문의 인용 관계를 확인하고
            <br />
            연관된 논문을 추가로 불러올 수 있어요
          </Typography>
        </Box>

        <DemoLottie
          sources={{
            desktop: section4Desktop,
            tablet: section4Tablet,
            mobile: section4Mobile,
          }}
          sx={{
            width: { xs: "328px", sm: "528px", lg: "570px" },
            aspectRatio: "19 / 13",
          }}
        />
      </Box>
    </Box>
  );
};

export default LandingSection4;
