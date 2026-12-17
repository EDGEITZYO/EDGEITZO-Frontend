import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { type ReactNode } from "react";
import DemoLottie from "./DemoLottie";
import qnaDesktop from "../../assets/animations/demo-section2-qna-desktop.json";
import qnaTablet from "../../assets/animations/demo-section2-qna-tablet.json";
import qnaMobile from "../../assets/animations/demo-section2-qna-mobile.json";
import keywordDesktop from "../../assets/animations/demo-section2-keyword-desktop.json";
import keywordTablet from "../../assets/animations/demo-section2-keyword-tablet.json";
import keywordMobile from "../../assets/animations/demo-section2-keyword-mobile.json";

interface LandingSection2Props {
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
    sm: "136px",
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
  flexDirection: { xs: "column", lg: "row" },
  alignItems: "flex-start",
  gap: { xs: "32px", sm: "48px", lg: "60px" },
};

const leftColumnSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "18px",
  flex: { lg: "1 0 0" },
  alignSelf: "stretch",
};

const rightColumnSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "flex-start",
  gap: { xs: "40px", sm: "60px" },
  flex: { lg: "1 0 0" },
  alignSelf: "stretch",
};

interface FeatureBlockProps {
  titleLine1: string;
  titleLine2: string;
  description: string;
  media: ReactNode;
}

const FeatureBlock = ({
  titleLine1,
  titleLine2,
  description,
  media,
}: FeatureBlockProps) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: { xs: "16px", sm: "24px" },
      alignSelf: "stretch",
    }}
  >
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "8px",
        alignSelf: "stretch",
      }}
    >
      <Typography
        sx={{
          color: "#0A0A0D",
          fontFamily: "Pretendard Variable",
          fontWeight: 700,
          fontSize: { xs: "24px", sm: "28px" },
          lineHeight: { xs: "36px", sm: "42px" },
          letterSpacing: { xs: "-0.528px", sm: "-0.728px" },
        }}
      >
        {titleLine1}
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          {" "}
        </Box>
        <Box component="br" sx={{ display: { xs: "inline", sm: "none" } }} />
        {titleLine2}
      </Typography>
      <Typography
        sx={{
          color: "#73757F",
          fontFamily: "Pretendard Variable",
          fontWeight: 400,
          fontSize: { xs: "16px", sm: "20px" },
          lineHeight: { xs: "27px", sm: "30px" },
          letterSpacing: "-0.46px",
          whiteSpace: "pre-line",
        }}
      >
        {description}
      </Typography>
    </Box>

    {media}
  </Box>
);

const LandingSection2 = ({ registerRef }: LandingSection2Props) => {
  return (
    <Box component="section" sx={sectionSx}>
      <Box ref={registerRef} sx={contentSx}>
        <Box sx={leftColumnSx}>
          <Box
            component="img"
            src="/landing/icon-section.svg"
            alt=""
            sx={{
              width: { xs: "31.837px", sm: "52px" },
              height: { xs: "31.837px", sm: "52px" },
            }}
          />
          <Typography
            sx={{
              color: "#1E2026",
              fontFamily: "Pretendard Variable",
              fontWeight: 700,
              fontSize: { xs: "28px", sm: "44px" },
              lineHeight: { xs: "42px", sm: "144%" },
              letterSpacing: { xs: "-0.728px", sm: "-1.232px" },
            }}
          >
            효율적인 논문 탐색을
            <br />
            바이옴이 도와드려요
          </Typography>
        </Box>

        <Box sx={rightColumnSx}>
          <FeatureBlock
            titleLine1="막막한 논문 탐색은"
            titleLine2="바이옴 AI와 함께"
            description={
              "어떤 논문을 찾아야 할지 막막할 때는\n바이옴에게 질문하며 탐색하기"
            }
            media={
              <DemoLottie
                sources={{
                  desktop: qnaDesktop,
                  tablet: qnaTablet,
                  mobile: qnaMobile,
                }}
                sx={{
                  width: { xs: "328px", sm: "528px", lg: "570px" },
                  aspectRatio: "19 / 13",
                }}
              />
            }
          />
          <FeatureBlock
            titleLine1="연구 분야 키워드 찾기는"
            titleLine2="키워드 검색"
            description={
              "잘 모르는 연구 분야는 키워드 탐색으로\n딱 맞는 검색 키워드 찾고 관련 논문까지 한 번에"
            }
            media={
              <DemoLottie
                sources={{
                  desktop: keywordDesktop,
                  tablet: keywordTablet,
                  mobile: keywordMobile,
                }}
                sx={{
                  width: { xs: "328px", sm: "528px", lg: "570px" },
                  aspectRatio: "19 / 13",
                }}
              />
            }
          />
        </Box>
      </Box>
    </Box>
  );
};

export default LandingSection2;
