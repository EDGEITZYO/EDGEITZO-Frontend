import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import { useAuthStore } from "../stores/authStore";
import { authApi } from "../api/auth";
import { useFadeIn } from "../hooks/useFadeIn";
import LandingHeader from "../components/landing/LandingHeader";
import LandingSection1 from "../components/landing/LandingSection1";
import LandingSection2 from "../components/landing/LandingSection2";
import LandingSection3 from "../components/landing/LandingSection3";
import LandingSection4 from "../components/landing/LandingSection4";
import LandingSection5 from "../components/landing/LandingSection5";
import LandingLastSection from "../components/landing/LandingLastSection";
import useToast from "../hooks/useToast";
import Toast from "../components/common/Toast";

const LandingPage = () => {
  const navigate = useNavigate();
  const { setAccessToken } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const { registerRef } = useFadeIn();
  const { toastMessage, showToast } = useToast();

  const handleGuestLogin = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const { data } = await authApi.guestLogin();
      setAccessToken(data.data.access_token);
      navigate("/home", { replace: true });
    } catch (error) {
      if (error instanceof Error) {
        const axiosError = error as {
          response?: { status?: number; data?: { message?: string } };
        };
        if (axiosError.response?.status === 429) {
          showToast(
            axiosError.response.data?.message ??
              "요청이 너무 많아요. 잠시 후 다시 시도해주세요.",
          );
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        "& .fade-in-target": {
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        },
        "& .fade-in-visible": {
          opacity: 1,
          transform: "translateY(0)",
        },
      }}
    >
      <LandingHeader />
      <LandingSection1
        onGuestLogin={handleGuestLogin}
        isLoading={isLoading}
        registerRef={registerRef}
      />
      <LandingSection2 registerRef={registerRef} />
      <LandingSection3 registerRef={registerRef} />
      <LandingSection4 registerRef={registerRef} />
      <LandingSection5 registerRef={registerRef} />
      <LandingLastSection registerRef={registerRef} />
      {toastMessage && <Toast message={toastMessage} />}
    </Box>
  );
};

export default LandingPage;
