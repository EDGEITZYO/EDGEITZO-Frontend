import { Box, useMediaQuery, useTheme } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { Lottie, LottieInteractions, lottieInView } from "lottie-react";

export interface DemoLottieSources {
  mobile: Record<string, unknown>;
  tablet: Record<string, unknown>;
  desktop: Record<string, unknown>;
}

interface DemoLottieProps {
  sources: DemoLottieSources;
  sx?: SxProps<Theme>;
}

const DemoLottie = ({ sources, sx }: DemoLottieProps) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"));

  const currentData = isDesktop
    ? sources.desktop
    : isTablet
      ? sources.tablet
      : sources.mobile;

  return (
    <LottieInteractions interactions={[lottieInView()]}>
      <Box
        component={Lottie}
        src={currentData}
        loop
        autoplay={false}
        sx={{
          borderRadius: "12px",
          width: "570px",
          maxWidth: "100%",
          aspectRatio: "19 / 13",
          ...sx,
        }}
      />
    </LottieInteractions>
  );
};

export default DemoLottie;
