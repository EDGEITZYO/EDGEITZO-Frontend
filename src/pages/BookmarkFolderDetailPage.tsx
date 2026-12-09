import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Typography,
  CircularProgress,
  Snackbar,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { type SxProps, type Theme, useTheme } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import TopNavBar from "../components/layout/TopNavBar";
import BookmarkFilterBar from "../components/saved/BookmarkFilterBar";
import SavedPaperCard from "../components/saved/SavedPaperCard";
import FolderDialog from "../components/saved/FolderDialog";
import { type BookmarkFilter, type FolderDialogState } from "../types/saved";
import { bookmarkApi } from "../api/bookmark";
import Pagination from "../components/common/Pagination";
import {
  useBookmarkFolderQuery,
  useBookmarkSavedListQuery,
} from "../queries/useBookmarkQuery";
import { bookmarkKeys } from "../queries/keys";

const PAGE_SIZE = 10;

const INITIAL_DIALOG_STATE: FolderDialogState = {
  open: false,
  mode: "delete",
  targetFolder: null,
};

// ─── 스타일 ──────────────────────────────────────────────

const pageWrapperSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  backgroundColor: "background.paper",
};

const contentSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "24px",
  pt: { sm: "133px", lg: "166px" },
  pb: "64px",
  px: { sm: "64px" },
};

const filterRowSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "9px",
  width: "100%",
};

const countFrameSx: SxProps<Theme> = {
  display: "flex",
  padding: "0 4px",
  alignItems: "center",
  gap: "8px",
  flex: "1 0 0",
  whiteSpace: "nowrap",
};

const countTextSx: SxProps<Theme> = {
  color: "label.normal",
  fontSize: "24px",
  fontWeight: 600,
  lineHeight: "36px",
  letterSpacing: "-0.528px",
};

const listSx: SxProps<Theme> = {
  display: "flex",
  width: "100%",
  padding: "16px",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: { xs: "16px", sm: "8px" },
  borderRadius: "12px",
  border: { xs: "none", sm: "1px solid #FAFAFC" },
  backgroundColor: "static.white",
  backdropFilter: "blur(2.9px)",
  boxSizing: "border-box",
};

const mobileHeaderSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  px: "16px",
  py: "16px",
};

const BookmarkFolderDetailPage = () => {
  const navigate = useNavigate();
  const { folderId } = useParams<{ folderId: string }>();
  const queryClient = useQueryClient();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<BookmarkFilter>({
    year_start: null,
    year_end: null,
    type: null,
    kci: null,
    sci: null,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingName, setEditingName] = useState("");
  const [dialogState, setDialogState] =
    useState<FolderDialogState>(INITIAL_DIALOG_STATE);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // 필터 변경 시 페이지 초기화
  const handleFilterChange = (newFilter: BookmarkFilter) => {
    setFilter(newFilter);
    setPage(1);
  };

  const { data: folder, isPending: isFolderPending } = useBookmarkFolderQuery(
    folderId ?? "",
  );

  const { data: bookmarkData, isPending: isBookmarksPending } =
    useBookmarkSavedListQuery({
      folderId,
      folder_id: folderId === "all" ? undefined : folderId,
      page,
      size: PAGE_SIZE,
      year_start: filter.year_start ?? undefined,
      year_end: filter.year_end ?? undefined,
      type: filter.type ?? undefined,
      kci: filter.kci ?? undefined,
      sci: filter.sci ?? undefined,
    });

  const papers = bookmarkData?.items ?? [];
  const totalCount = bookmarkData?.total ?? 0;

  // 북마크 삭제
  const { mutate: removeBookmark } = useMutation({
    mutationFn: (paperId: string) => bookmarkApi.removeBookmark(paperId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: bookmarkKeys.savedListAll(),
      });
      queryClient.invalidateQueries({
        queryKey: bookmarkKeys.folder(folderId!),
      });
      queryClient.invalidateQueries({ queryKey: bookmarkKeys.savedFolders() });
      queryClient.invalidateQueries({ queryKey: bookmarkKeys.savedTotal() });
      queryClient.invalidateQueries({ queryKey: bookmarkKeys.folders() });
      setSnackbarMessage("북마크가 삭제되었어요");
      setSnackbarOpen(true);
    },
    onError: () => {
      setSnackbarMessage("북마크 삭제에 실패했어요");
      setSnackbarOpen(true);
    },
  });

  // 폴더 수정
  const { mutate: updateFolder } = useMutation({
    mutationFn: ({ name }: { name: string }) =>
      bookmarkApi.updateFolder(folderId!, name),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: bookmarkKeys.folder(folderId!),
      });
      queryClient.invalidateQueries({ queryKey: bookmarkKeys.savedFolders() });
    },
    onError: () => {
      setSnackbarMessage("폴더 수정에 실패했어요");
      setSnackbarOpen(true);
    },
  });

  // 폴더 삭제
  const { mutate: deleteFolder } = useMutation({
    mutationFn: () => bookmarkApi.deleteFolder(folderId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookmarkKeys.savedFolders() });
      navigate("/saved/bookmark");
    },
    onError: () => {
      setSnackbarMessage("폴더 삭제에 실패했어요");
      setSnackbarOpen(true);
    },
  });

  const handleBack = () => navigate("/saved/bookmark");

  const handleEditingCommit = () => {
    const trimmed = editingName.trim();
    if (trimmed && trimmed !== folder?.name) {
      updateFolder({ name: trimmed });
    }
    setIsEditing(false);
  };

  const handleEditingCancel = () => setIsEditing(false);

  const handleMenuEdit = () => {
    setEditingName(folder?.name ?? "");
    setIsEditing(true);
  };

  const handleMenuDelete = () => {
    if (!folder) return;
    setDialogState({ open: true, mode: "delete", targetFolder: folder });
  };

  const handleDialogClose = () => setDialogState(INITIAL_DIALOG_STATE);

  const handleDialogConfirm = () => {
    deleteFolder();
    handleDialogClose();
  };

  const handlePaperClick = (paperId: string) => {
    navigate(
      `/papers/${paperId}?returnTo=${encodeURIComponent(`/saved/bookmark/${folderId}`)}`,
    );
  };

  const handleBookmarkToggle = (paperId: string) => {
    removeBookmark(paperId);
  };

  const folderName = folderId === "all" ? "전체 파일" : (folder?.name ?? "");

  if (isFolderPending && folderId !== "all") {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // 모바일
  if (isMobile) {
    return (
      <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
        <Box sx={mobileHeaderSx}>
          <IconButton
            sx={{ p: 0, width: "28px", height: "28px" }}
            onClick={handleBack}
          >
            <CloseIcon sx={{ fontSize: 24, color: "label.normal" }} />
          </IconButton>
          <Typography
            sx={{
              fontSize: "18px",
              fontWeight: 600,
              lineHeight: "29px",
              letterSpacing: "-0.378px",
              color: "label.normal",
            }}
          >
            {folderName}
          </Typography>
        </Box>

        <Box
          sx={{
            pb: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {isBookmarksPending ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: "40px" }}>
              <CircularProgress />
            </Box>
          ) : papers.length > 0 ? (
            <Box sx={listSx}>
              {papers.map((paper) => (
                <SavedPaperCard
                  key={paper.paper_id}
                  variant="bookmark"
                  paper={paper}
                  onBookmarkToggle={handleBookmarkToggle}
                  onClick={handlePaperClick}
                />
              ))}
            </Box>
          ) : (
            <Box sx={{ display: "flex", justifyContent: "center", py: "80px" }}>
              <Typography sx={{ fontSize: "16px", color: "label.alternative" }}>
                아직 북마크한 논문이 없어요
              </Typography>
            </Box>
          )}

          {/* ── 페이지네이션 ── */}
          {totalCount > 0 && (
            <Pagination
              total={totalCount}
              page={page}
              size={PAGE_SIZE}
              onPageChange={setPage}
            />
          )}
        </Box>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          message={snackbarMessage}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        />
      </Box>
    );
  }

  // 데스크탑 / 태블릿
  return (
    <Box sx={pageWrapperSx}>
      <TopNavBar
        onBack={handleBack}
        title={folderId === "all" ? "전체" : undefined}
        folderConfig={
          folderId !== "all"
            ? {
                name: folderName,
                isEditing,
                editingName,
                onEditingNameChange: setEditingName,
                onEditingCommit: handleEditingCommit,
                onEditingCancel: handleEditingCancel,
                onMenuEdit: handleMenuEdit,
                onMenuDelete: handleMenuDelete,
              }
            : undefined
        }
      />

      <Box sx={contentSx}>
        {/* 논문 개수 + 필터 */}
        <Box sx={filterRowSx}>
          <Box sx={countFrameSx}>
            <Typography sx={countTextSx}>논문 {totalCount}개</Typography>
          </Box>
          <BookmarkFilterBar
            filter={filter}
            onFilterChange={handleFilterChange}
            yearMin={bookmarkData?.year_min ?? 2016}
            yearMax={bookmarkData?.year_max ?? 2025}
          />
        </Box>

        {/* 논문 리스트 */}
        {isBookmarksPending ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: "40px" }}>
            <CircularProgress />
          </Box>
        ) : papers.length > 0 ? (
          <Box sx={listSx}>
            {papers.map((paper) => (
              <SavedPaperCard
                key={paper.paper_id}
                variant="bookmark"
                paper={paper}
                onBookmarkToggle={handleBookmarkToggle}
                onClick={handlePaperClick}
              />
            ))}
          </Box>
        ) : (
          <Box sx={{ display: "flex", justifyContent: "center", py: "80px" }}>
            <Typography sx={{ fontSize: "16px", color: "label.alternative" }}>
              아직 북마크한 논문이 없어요
            </Typography>
          </Box>
        )}

        {/* ── 페이지네이션 ── */}
        {totalCount > 0 && (
          <Pagination
            total={totalCount}
            page={page}
            size={PAGE_SIZE}
            onPageChange={setPage}
          />
        )}
      </Box>

      <FolderDialog
        key={`${dialogState.mode}-${dialogState.targetFolder?.id ?? "none"}`}
        open={dialogState.open}
        mode={dialogState.mode}
        targetFolder={dialogState.targetFolder}
        onClose={handleDialogClose}
        onConfirm={handleDialogConfirm}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
};

export default BookmarkFolderDetailPage;
