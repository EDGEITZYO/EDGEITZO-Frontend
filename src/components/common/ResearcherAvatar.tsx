import { Avatar } from "@mui/material";
import { type SxProps, type Theme } from "@mui/material/styles";
import { getAvatarColorPair } from "../../utils/avatarColor";

interface ResearcherAvatarProps {
  researcherId: string;
  name: string | null;
  size?: number;
}

const ResearcherAvatar = ({
  researcherId,
  name,
  size = 54,
}: ResearcherAvatarProps) => {
  const { background, text } = getAvatarColorPair(researcherId);
  const initial = name?.trim().charAt(0) ?? "";

  const avatarSx: SxProps<Theme> = {
    width: size,
    height: size,
    bgcolor: background,
    color: text,
    fontFamily: "Pretendard Variable",
    fontSize: "24px",
    fontWeight: 600,
    lineHeight: "36px",
    letterSpacing: "-0.528px",
  };

  return <Avatar sx={avatarSx}>{initial}</Avatar>;
};

export default ResearcherAvatar;
