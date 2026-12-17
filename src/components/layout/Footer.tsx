import { Box, Typography } from "@mui/material";

type FooterVariant = "dark" | "light";

interface FooterProps {
  variant: FooterVariant;
}

const FOOTER_STYLES: Record<
  FooterVariant,
  {
    backgroundColor: string;
    labelNormal: string;
    labelAlternative: string;
    logoSrc: string;
  }
> = {
  dark: {
    backgroundColor: "#292B33",
    labelNormal: "#FAFAFC",
    labelAlternative: "#FAFAFC",
    logoSrc: "/biome-logo-dark.svg",
  },
  light: {
    backgroundColor: "#F7F8FA",
    labelNormal: "#1E2026",
    labelAlternative: "#73757F",
    logoSrc: "/biome-logo-light.svg",
  },
};

export default function Footer({ variant }: FooterProps) {
  const { backgroundColor, labelNormal, labelAlternative, logoSrc } =
    FOOTER_STYLES[variant];

  return (
    <Box
      component="footer"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: { xs: 3, sm: 3.5, lg: 3.5 },
        px: { xs: 2, sm: 8, lg: 33 },
        pb: { xs: 4, sm: 5, lg: 5 },
        backgroundColor,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          justifyContent: { lg: "space-between" },
          alignItems: "flex-start",
          alignSelf: "stretch",
          gap: { xs: 2.5, lg: 0 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 1.25,
          }}
        >
          <Box
            component="img"
            src={logoSrc}
            alt="BIOME"
            sx={{ width: 88, height: 22 }}
          />
          <Typography
            sx={{
              color: labelAlternative,
              fontFamily: "Pretendard Variable",
              fontSize: 13,
              fontWeight: 400,
              lineHeight: "22px",
              letterSpacing: "-0.26px",
            }}
          >
            논문 탐색의 경험을 환하게 밝히는 AI 에이전트
          </Typography>
        </Box>

        <Box
          sx={{ display: "flex", alignItems: "center", gap: { xs: 2, lg: 3 } }}
        >
          <Typography
            sx={{
              color: labelNormal,
              fontFamily: "Pretendard Variable",
              fontSize: 16,
              fontWeight: 400,
              lineHeight: "24px",
              letterSpacing: "-0.336px",
            }}
          >
            이용약관
          </Typography>
          <Typography
            sx={{
              color: labelNormal,
              fontFamily: "Pretendard Variable",
              fontSize: 16,
              fontWeight: 400,
              lineHeight: "24px",
              letterSpacing: "-0.336px",
            }}
          >
            개인정보 처리방침
          </Typography>
          <Typography
            sx={{
              color: labelNormal,
              fontFamily: "Pretendard Variable",
              fontSize: 16,
              fontWeight: 400,
              lineHeight: "24px",
              letterSpacing: "-0.336px",
            }}
          >
            문의하기
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          gap: 1.5,
          alignSelf: "stretch",
        }}
      >
        <Typography
          sx={{
            color: labelAlternative,
            fontFamily: "Pretendard Variable",
            fontSize: 13,
            fontWeight: 400,
            lineHeight: "22px",
            letterSpacing: "-0.26px",
          }}
        >
          © 2026 BIOME. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
