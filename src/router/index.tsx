import { createBrowserRouter } from "react-router-dom";
import AuthGuard from "./AuthGuard";
import GuestGuard from "./GuestGuard";
import OnboardingGuard from "./OnboardingGuard";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import SignupVerifyPage from "../pages/SignupVerifyPage";
import SignupCompletePage from "../pages/SignupCompletePage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import ForgotPasswordCompletePage from "../pages/ForgotPasswordCompletePage";
import OnboardingPage from "../pages/OnboardingPage";
import HomePage from "../pages/HomePage";
import SearchPage from "../pages/SearchPage";
import KeywordMapPage from "../pages/KeywordMapPage";
import BookmarkPage from "../pages/BookmarkPage";
import RecentPaperPage from "../pages/RecentPaperPage";
import MyPage from "../pages/MyPage";
import PaperDetailPage from "../pages/PaperDetailPage";
import BookmarkFolderDetailPage from "../pages/BookmarkFolderDetailPage";
import RecentPaperFullscreenPage from "../pages/RecentPaperFullscreenPage";
import MyPageEditPage from "../pages/MyPageEditPage";
import OAuthCallbackPage from "../pages/OAuthCallbackPage";
import ResearcherPage from "../pages/ResearcherPage";
import ResearcherSearchPage from "../pages/ResearcherSearchPage";
import ResearcherDetailPage from "../pages/ResearcherDetailPage";
import CoauthoredPapersPage from "../pages/CoauthoredPapersPage";
import FooterLayout from "../components/layout/FooterLayout";

const router = createBrowserRouter([
  {
    element: <FooterLayout />,
    children: [
      // 랜딩 (로그인 상태면 /home으로)
      {
        path: "/",
        element: (
          <GuestGuard>
            <LandingPage />
          </GuestGuard>
        ),
      },
      {
        path: "/home",
        element: (
          <AuthGuard>
            <HomePage />
          </AuthGuard>
        ),
      },
    ],
  },

  // 공개 경로 (로그인 상태면 /home으로)
  {
    path: "/login",
    element: (
      <GuestGuard>
        <LoginPage />
      </GuestGuard>
    ),
  },
  {
    path: "/signup",
    element: (
      <GuestGuard>
        <SignupPage />
      </GuestGuard>
    ),
  },
  {
    path: "/signup/verify",
    element: (
      <GuestGuard>
        <SignupVerifyPage />
      </GuestGuard>
    ),
  },
  {
    path: "/signup/complete",
    element: (
      <OnboardingGuard>
        <SignupCompletePage />
      </OnboardingGuard>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <GuestGuard>
        <ForgotPasswordPage />
      </GuestGuard>
    ),
  },
  {
    path: "/forgot-password/complete",
    element: (
      <GuestGuard>
        <ForgotPasswordCompletePage />
      </GuestGuard>
    ),
  },

  // 온보딩
  {
    path: "/onboarding",
    element: (
      <OnboardingGuard>
        <OnboardingPage />
      </OnboardingGuard>
    ),
  },

  // OAuth 콜백 (가드 없음)
  { path: "/profile", element: <OAuthCallbackPage type="new" /> },
  { path: "/main", element: <OAuthCallbackPage type="existing" /> },

  // 보호된 경로
  {
    path: "/search",
    element: (
      <AuthGuard>
        <SearchPage />
      </AuthGuard>
    ),
  },
  {
    path: "/keyword-map",
    element: (
      <AuthGuard>
        <KeywordMapPage />
      </AuthGuard>
    ),
  },
  {
    path: "/mypage",
    element: (
      <AuthGuard>
        <MyPage />
      </AuthGuard>
    ),
  },
  {
    path: "/mypage/edit",
    element: (
      <AuthGuard>
        <MyPageEditPage />
      </AuthGuard>
    ),
  },
  {
    path: "/papers/:id",
    element: (
      <AuthGuard>
        <PaperDetailPage />
      </AuthGuard>
    ),
  },
  {
    path: "/saved/bookmark/:folderId",
    element: (
      <AuthGuard>
        <BookmarkFolderDetailPage />
      </AuthGuard>
    ),
  },
  {
    path: "/saved/recent/fullscreen",
    element: (
      <AuthGuard>
        <RecentPaperFullscreenPage />
      </AuthGuard>
    ),
  },
  {
    path: "/saved/bookmark",
    element: (
      <AuthGuard>
        <BookmarkPage />
      </AuthGuard>
    ),
  },
  {
    path: "/saved/recent",
    element: (
      <AuthGuard>
        <RecentPaperPage />
      </AuthGuard>
    ),
  },
  {
    path: "/researcher",
    element: (
      <AuthGuard>
        <ResearcherPage />
      </AuthGuard>
    ),
  },
  {
    path: "/researcher/search",
    element: (
      <AuthGuard>
        <ResearcherSearchPage />
      </AuthGuard>
    ),
  },
  {
    path: "/researcher/:id",
    element: (
      <AuthGuard>
        <ResearcherDetailPage />
      </AuthGuard>
    ),
  },
  {
    path: "/researcher/:researcherId/coauthored-papers/:coauthorId",
    element: (
      <AuthGuard>
        <CoauthoredPapersPage />
      </AuthGuard>
    ),
  },
]);

export default router;
