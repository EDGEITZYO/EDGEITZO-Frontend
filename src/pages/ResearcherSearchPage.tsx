import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Box, Typography, CircularProgress } from "@mui/material";
import { type SxProps, type Theme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import TopNavBar from "../components/layout/TopNavBar";
import ResearcherCard from "../components/researcher/ResearcherCard";
import ResearcherSortDropdown from "../components/researcher/ResearcherSortDropdown";
import {
  useResearcherSearchQuery,
  useSaveRecentResearcherSearchMutation,
} from "../queries/useResearcherQuery";
import { type ResearcherSortType } from "../types/researcher";
import { UserRoundX } from "lucide-react";
import Pagination from "../components/common/Pagination";

// ─── 스타일 ─────────────────────────────────────────────

const pageSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  minHeight: "100vh",
  backgroundColor: { xs: "background.default", sm: "background.paper" },
};

const contentSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
};

const contentAreaSx: SxProps<Theme> = {
  display: { xs: "none", sm: "flex" },
  flexDirection: "column",
  alignItems: "center",
  paddingTop: { sm: "166px", lg: "169px" },
  paddingX: { sm: "64px", lg: "144px" },
  paddingBottom: { sm: "96px", lg: "60px" },
  gap: "24px",
  width: "100%",
};

const mobileContentSx: SxProps<Theme> = {
  display: { xs: "flex", sm: "none" },
  flexDirection: "column",
  alignItems: "flex-start",
  width: "100%",
  overflow: "hidden",
};

const mobileHeaderSx: SxProps<Theme> = {
  display: "flex",
  padding: "16px",
  alignItems: "center",
  gap: "8px",
  alignSelf: "stretch",
};

const innerSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "24px",
  width: { sm: "100%", lg: "912px" },
};

const countRowSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  gap: "9px",
  alignSelf: "stretch",
};

const listSx: SxProps<Theme> = {
  display: "flex",
  width: "100%",
  padding: "16px",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "8px",
  borderRadius: "12px",
  border: "1px solid",
  borderColor: "#FAFAFC",
  backgroundColor: "static.white",
  backdropFilter: "blur(2.9px)",
};

const mobileFilterSx: SxProps<Theme> = {
  display: "flex",
  padding: "0 16px",
  alignItems: "center",
  gap: "4px",
  alignSelf: "stretch",
};

const mobileListSx: SxProps<Theme> = {
  display: "flex",
  width: "100%",
  padding: "16px",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "16px",
  borderRadius: "12px",
  backgroundColor: "static.white",
  backdropFilter: "blur(2.9px)",
};

// ─── 컴포넌트 ────────────────────────────────────────────

const LoadingView = () => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: "16px",
      py: "120px",
      width: "100%",
    }}
  >
    <CircularProgress size={32} sx={{ color: "primary.main" }} />
    <Typography
      sx={{
        fontSize: "16px",
        fontWeight: 400,
        lineHeight: "24px",
        letterSpacing: "-0.336px",
        color: "label.alternative",
      }}
    >
      연구자를 검색하고 있어요.
    </Typography>
  </Box>
);

const EmptyView = () => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: "4px",
      py: "120px",
      width: "100%",
    }}
  >
    <UserRoundX size={20} color="#A4A7B2" />
    <Typography
      sx={{
        fontSize: "16px",
        fontWeight: 400,
        lineHeight: "27px",
        letterSpacing: "-0.336px",
        color: "label.alternative",
      }}
    >
      해당하는 연구자를 찾을 수 없어요.
    </Typography>
  </Box>
);

const ResearcherSearchPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const sort = (searchParams.get("sort") ??
    "citation_count") as ResearcherSortType;
  const page = Number(searchParams.get("page") ?? "1");

  const { data, isFetching } = useResearcherSearchQuery(query, page, sort);
  const { mutate: saveRecentSearch } = useSaveRecentResearcherSearchMutation();

  const handleSortChange = (newSort: ResearcherSortType) => {
    setSearchParams({ q: query, sort: newSort, page: "1" });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ q: query, sort, page: String(newPage) });
  };

  const handleCardClick = (researcherId: string) => {
    navigate(`/researcher/${researcherId}?q=${encodeURIComponent(query)}`);
  };

  const hasSaved = useRef(false);

  useEffect(() => {
    if (data && data.search_type && !hasSaved.current) {
      hasSaved.current = true;
      saveRecentSearch({ query, search_type: data.search_type });
    }
  }, [data, query, saveRecentSearch]);

  const researchers = data?.items ?? [];

  const renderList = (isMobile: boolean) => (
    <Box sx={isMobile ? mobileListSx : listSx}>
      {researchers.map((researcher) => (
        <ResearcherCard
          key={researcher.researcher_id}
          researcher={researcher}
          onClick={() => handleCardClick(researcher.researcher_id)}
        />
      ))}
    </Box>
  );

  if (!query) {
    navigate("/researcher");
    return null;
  }

  return (
    <Box sx={pageSx}>
      {/* 데스크탑/태블릿 TopNavBar */}
      <Box sx={{ display: { xs: "none", sm: "block" }, width: "100%" }}>
        <TopNavBar
          onBack={() => navigate("/researcher")}
          researcherConfig={{ query }}
        />
      </Box>

      <Box sx={contentSx}>
        {/* 데스크탑/태블릿 */}
        <Box sx={contentAreaSx}>
          <Box sx={innerSx}>
            {!isFetching && (
              <Box sx={countRowSx}>
                <Box
                  sx={{
                    display: "flex",
                    padding: "0 4px",
                    alignItems: "center",
                    gap: "8px",
                    flex: "1 0 0",
                  }}
                >
                  <Typography variant="h3" sx={{ color: "label.normal" }}>
                    {`연구자 ${data?.total ?? 0}명`}
                  </Typography>
                </Box>
                <ResearcherSortDropdown
                  value={sort}
                  onChange={handleSortChange}
                />
              </Box>
            )}
            {isFetching ? (
              <LoadingView />
            ) : researchers.length === 0 ? (
              <EmptyView />
            ) : (
              <>
                {renderList(false)}
                {(data?.total ?? 0) > 0 && (
                  <Pagination
                    total={data?.total ?? 0}
                    page={page}
                    size={6}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </Box>
        </Box>

        {/* 모바일 */}
        <Box sx={mobileContentSx}>
          <Box sx={mobileHeaderSx}>
            <Box
              sx={{
                display: "flex",
                width: "28px",
                height: "28px",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
                cursor: "pointer",
              }}
              onClick={() => navigate("/researcher")}
            >
              <CloseIcon
                sx={{ width: "23px", height: "23px", color: "label.normal" }}
              />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Typography variant="h5" sx={{ color: "secondary.dark" }}>
                {query}
              </Typography>
              <Typography variant="h5" sx={{ color: "label.normal" }}>
                검색 결과
              </Typography>
            </Box>
          </Box>
          <Box sx={mobileFilterSx}>
            <ResearcherSortDropdown
              value={sort}
              onChange={handleSortChange}
              size="small"
            />
          </Box>
          {isFetching ? (
            <LoadingView />
          ) : researchers.length === 0 ? (
            <EmptyView />
          ) : (
            <>
              {renderList(true)}
              {(data?.total ?? 0) > 0 && (
                <Pagination
                  total={data?.total ?? 0}
                  page={page}
                  size={6}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ResearcherSearchPage;
