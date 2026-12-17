import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

interface LandingSection1Props {
  onGuestLogin: () => void;
  isLoading: boolean;
  registerRef: (el: HTMLElement | null) => void;
}

const sectionSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  backgroundColor: "#F7F8FA",
  paddingTop: {
    xs: "calc(100 / 360 * 100vw)",
    sm: "calc(144 / 768 * 100vw)",
    lg: "170px",
  },
  gap: { xs: "56px", sm: "79px", lg: "82px" },
};

// 보이는 높이만큼만 자르는 클리핑 컨테이너
const ellipseClipSx: SxProps<Theme> = {
  position: "relative",
  overflow: "hidden",
  width: "100%",
  height: { xs: "124px", sm: "228px", lg: "307px" },
};

// 실제 타원 (클리핑 박스보다 훨씬 큼, top:0으로 윗부분만 보여줌)
const ellipseSx: SxProps<Theme> = {
  position: "absolute",
  top: 0,
  left: "50%",
  transform: "translateX(-50%) rotate(-180deg)",
  borderRadius: "50%",
  backgroundColor: "#FFFFFF",
  boxShadow: "0 0 250px 0 rgba(219, 245, 205, 0.25)",
  width: { xs: "964.08px", sm: "1334.88px", lg: "1854px" },
  height: { xs: "544.44px", sm: "753.84px", lg: "1047px" },
};

const LandingSection1 = ({
  onGuestLogin,
  isLoading,
  registerRef,
}: LandingSection1Props) => {
  return (
    <Box component="section" sx={sectionSx}>
      <Box
        ref={registerRef}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          width: { xs: "328px", sm: "auto" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            alignSelf: "stretch",
          }}
        >
          <Typography
            sx={{
              color: "#0A0A0D",
              textAlign: "center",
              fontFamily: "Pretendard Variable",
              fontWeight: 700,
              fontSize: { xs: "28px", sm: "36px" },
              lineHeight: "144%",
              letterSpacing: { xs: "-0.728px", sm: "-1.008px" },
              display: { xs: "block", sm: "none" },
            }}
          >
            흩어진 연구를
            <br />
            하나의 생태계로
          </Typography>
          <Typography
            sx={{
              color: "#0A0A0D",
              textAlign: "center",
              fontFamily: "Pretendard Variable",
              fontWeight: 700,
              fontSize: { xs: "28px", sm: "36px" },
              lineHeight: "144%",
              letterSpacing: { xs: "-0.728px", sm: "-1.008px" },
              display: { xs: "none", sm: "block" },
            }}
          >
            흩어진 연구를 하나의 생태계로
          </Typography>
          <Typography
            sx={{
              color: "#292B33",
              textAlign: "center",
              fontFamily: "Pretendard Variable",
              fontWeight: { xs: 400, sm: 500 },
              fontSize: { xs: "16px", sm: "20px" },
              lineHeight: { xs: "24px", sm: "30px" },
              letterSpacing: { xs: "-0.336px", sm: "-0.46px" },
            }}
          >
            탐색에 빛을 더하는 BIOME
          </Typography>
        </Box>

        <Box
          onClick={onGuestLogin}
          sx={{
            display: "flex",
            width: { xs: "328px", sm: "371px" },
            padding: "12px 0",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            borderRadius: "8px",
            backgroundColor: "#2C7C02",
            cursor: isLoading ? "default" : "pointer",
            opacity: isLoading ? 0.7 : 1,
          }}
        >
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
            {isLoading ? "로그인 중..." : "게스트 로그인"}
          </Typography>
        </Box>
      </Box>

      <Box sx={ellipseClipSx}>
        <Box sx={ellipseSx} />
      </Box>
    </Box>
  );
};

export default LandingSection1;
