import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

interface LandingSection3Props {
  registerRef: (el: HTMLElement | null) => void;
}

const sectionSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
  backgroundColor: "#FFFFFF",
  paddingTop: {
    xs: "calc(60 / 360 * 100vw)",
    sm: "112px",
  },
  paddingBottom: {
    xs: "calc(60 / 360 * 100vw)",
    sm: "64px",
  },
  paddingLeft: {
    xs: "calc(16 / 360 * 100vw)",
    sm: "120px",
    lg: 0,
  },
  paddingRight: {
    xs: "calc(16 / 360 * 100vw)",
    sm: "120px",
    lg: 0,
  },
};

const contentSx: SxProps<Theme> = {
  width: "100%",
  maxWidth: { lg: "1200px" },
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: { xs: "24px", sm: "32px" },
};

const iconTitleSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "18px",
  alignSelf: "stretch",
};

const titleSx: SxProps<Theme> = {
  color: "#1E2026",
  textAlign: "center",
  fontFamily: "Pretendard Variable",
  fontWeight: 700,
  fontSize: { xs: "28px", sm: "44px" },
  lineHeight: { xs: "42px", sm: "144%" },
  letterSpacing: { xs: "-0.728px", sm: "-1.232px" },
};

const subtitleSx: SxProps<Theme> = {
  color: "#73757F",
  textAlign: "center",
  fontFamily: "Pretendard Variable",
  fontWeight: { xs: 400, sm: 500 },
  fontSize: { xs: "16px", sm: "20px" },
  lineHeight: { xs: "24px", sm: "30px" },
  letterSpacing: { xs: "-0.336px", sm: "-0.46px" },
};

const LandingSection3 = ({ registerRef }: LandingSection3Props) => {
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

          {/* 모바일: 강제 줄바꿈 */}
          <Typography sx={{ ...titleSx, display: { xs: "block", lg: "none" } }}>
            논문 탐색하다 길을 잃을 걱정
            <br />
            NO!
          </Typography>
          {/* 데스크탑/태블릿: 자연스러운 줄바꿈 (너비에 따라 NO!가 알아서 다음 줄로) */}
          <Typography sx={{ ...titleSx, display: { xs: "none", lg: "block" } }}>
            논문 탐색하다 길을 잃을 걱정 NO!
          </Typography>

          <Typography sx={subtitleSx}>
            바이옴은 사용자가 탐색한 경로를
            <br />
            저장하고 기록해요
          </Typography>
        </Box>

        <Box
          component="img"
          src="/landing/illustration-section3.svg"
          alt=""
          sx={{
            width: { xs: "180.957px", sm: "231.996px" },
            height: { xs: "172.84px", sm: "221.59px" },
          }}
        />
      </Box>
    </Box>
  );
};

export default LandingSection3;
