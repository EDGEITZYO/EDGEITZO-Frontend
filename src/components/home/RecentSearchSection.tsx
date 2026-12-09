import { useState } from "react";
import { Box, Typography } from "@mui/material";
import RecentSearchCard from "./RecentSearchCard";
import { type RecentSearch, type SearchType } from "../../types/home";

type TabType = "all" | SearchType;

const TABS: { label: string; value: TabType }[] = [
  { label: "전체", value: "all" },
  { label: "AI 검색", value: "ai" },
  { label: "키워드", value: "keyword" },
];

interface RecentSearchSectionProps {
  searches: RecentSearch[];
}

const RecentSearchSection = ({ searches }: RecentSearchSectionProps) => {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const filtered = searches
    .filter((s) => activeTab === "all" || s.type === activeTab)
    .slice(0, 2);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* 헤더: 타이틀 + 탭 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: { xs: "flex-start", sm: "space-between" },
          gap: { xs: "8px", sm: 0 },
          paddingLeft: { xs: 0, sm: "16px" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            paddingLeft: { xs: "9px", sm: 0 },
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Typography
            sx={{
              display: { xs: "-webkit-box", sm: "block" },
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: { xs: 1, sm: "unset" },
              overflow: { xs: "hidden", sm: "visible" },
              textOverflow: { xs: "ellipsis", sm: "clip" },
              color: "label.normal",
              fontFamily: "Pretendard Variable",
              fontSize: { xs: "18px", sm: "24px" },
              fontWeight: { xs: 600, sm: 500 },
              lineHeight: { xs: "29px", sm: "36px" },
              letterSpacing: { xs: "-0.378px", sm: "-0.576px" },
            }}
          >
            최근 탐색 이어하기
          </Typography>
        </Box>

        {/* 탭 */}
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: "4px",
          }}
        >
          {TABS.map((tab) => (
            <Box
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              sx={{
                display: "flex",
                padding: "8px 13px",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                borderRadius: "24px",
                backgroundColor:
                  activeTab === tab.value ? "label.normal" : "fill.normal",
                cursor: "pointer",
                "&:hover": {
                  backgroundColor:
                    activeTab === tab.value ? "label.neutral" : "fill.strong",
                },
              }}
            >
              <Typography
                sx={{
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  fontFamily: "Pretendard Variable",
                  fontSize: "16px",
                  fontWeight: 600,
                  lineHeight: "24px",
                  letterSpacing: "-0.336px",
                  color:
                    activeTab === tab.value
                      ? "static.white"
                      : "label.alternative",
                }}
              >
                {tab.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* 카드 리스트 or 빈 상태 */}
      {filtered.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            py: "48px",
          }}
        >
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "label.assistive",
            }}
          >
            최근 탐색 이력이 없어요
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "16px",
            padding: { xs: 0, sm: "16px" },
            borderRadius: "8px",
            backgroundColor: { xs: "transparent", sm: "background.default" },
            alignSelf: "stretch",
          }}
        >
          {filtered.map((search) => (
            <RecentSearchCard key={search.id} data={search} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default RecentSearchSection;
