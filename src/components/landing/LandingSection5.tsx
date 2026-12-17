import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import DemoLottie from "./DemoLottie";
import section5Desktop from "../../assets/animations/demo-section5-desktop.json";
import section5Tablet from "../../assets/animations/demo-section5-tablet.json";
import section5Mobile from "../../assets/animations/demo-section5-mobile.json";

interface LandingSection5Props {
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

const LandingSection5 = ({ registerRef }: LandingSection5Props) => {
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
            논문 너머 연구자의
            <br />
            연구 이력까지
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
            연구자의 연구 방향이 어떻게 변화해 왔는지 살펴보고
            <br />
            공저자와의 논문도 발견할 수 있어요
          </Typography>
        </Box>

        <DemoLottie
          sources={{
            desktop: section5Desktop,
            tablet: section5Tablet,
            mobile: section5Mobile,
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

export default LandingSection5;
