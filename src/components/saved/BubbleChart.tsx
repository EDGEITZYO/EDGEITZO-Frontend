import { useEffect, useMemo, useRef, useState } from "react";
import { Box } from "@mui/material";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { type RecentPaperChartItem } from "../../types/saved";

// ─── 타입 ─────────────────────────────────────────────────

interface BubbleChartProps {
  papers: RecentPaperChartItem[];
  selectedPaperIds: string[] | null;
  onDotClick: (paperIds: string[]) => void;
  onBackgroundClick: () => void;
}

interface ChartDot {
  x: number;
  y: number;
  paperIds: string[];
  isCluster: boolean;
  clusterCount: number;
}

interface Entity {
  paperIds: string[];
  // 데이터 그대로 변환한 "원래" 픽셀 위치. 밀어낼 때 이 지점으로부터
  // 얼마나 벗어났는지(MAX_DISPLACEMENT) 판단하는 기준점.
  anchorPx: number;
  anchorPy: number;
  // 실제로 그려질 현재 픽셀 위치 (밀어낸 결과 반영).
  px: number;
  py: number;
  // 아직 합쳐지지 않은 단일 논문이면 true. 한 번 합쳐지면(클러스터가 되면)
  // 더 이상 밀어내지 않고 중심에 고정.
  movable: boolean;
}

// 발행 시점을 비교 가능한 숫자(타임스탬프)로 변환.
// published_at이 있으면 그걸 쓰고, 없거나 파싱 실패하면 published_year의 1월 1일로 fallback.
const getPublishTimestamp = (paper: RecentPaperChartItem): number => {
  if (paper.published_at) {
    const parsed = new Date(paper.published_at).getTime();
    if (!Number.isNaN(parsed)) return parsed;
  }
  return new Date(paper.published_year, 0, 1).getTime();
};

// ─── 상수 ─────────────────────────────────────────────────

const DOT_RADIUS = 16;
const DOT_COLOR = "#92E268";
const DOT_CLUSTER_COLOR = "#03C26C";
const DOT_SELECTED_COLOR = "#029B56";
const DOT_DIMMED_COLOR = "#D1D5DB";

// 버블끼리 겹침을 얼마나 허용할지 (0 = 전혀 안 겹침, 1 = 완전히 겹쳐도 허용).
const MAX_OVERLAP_RATIO = 0.15;

// 밀어낼 때 원래 데이터 위치에서 최대 몇 px까지 벗어날 수 있는지.
// 이 한도 안에서 해결이 안 되면 클러스터로 합쳐짐.
const MAX_DISPLACEMENT = 24;

const MAX_ITERATIONS = 200;

const CHART_MARGIN = { top: 85, right: 85, bottom: 85, left: 85 };

const MAX_CLUSTER_RADIUS = 60;
const RADIUS_GROWTH_PER_ITEM = 3;

const getRadius = (count: number): number =>
  count <= 1
    ? DOT_RADIUS
    : Math.min(
        DOT_RADIUS * 2 + count * RADIUS_GROWTH_PER_ITEM,
        MAX_CLUSTER_RADIUS,
      );

// ─── 겹침 해소: 밀어내기 → 안 되면 병합 ───────────────────

const layoutDots = (
  papers: RecentPaperChartItem[],
  width: number,
  height: number,
): ChartDot[] => {
  if (papers.length === 0 || width <= 0 || height <= 0) return [];

  const timestamps = papers.map(getPublishTimestamp);
  const citations = papers.map((p) => p.citation_count ?? 0);
  const minX = Math.min(...timestamps);
  const maxX = Math.max(...timestamps);
  const minY = Math.min(...citations);
  const maxY = Math.max(...citations);

  const innerWidth = width - CHART_MARGIN.left - CHART_MARGIN.right;
  const innerHeight = height - CHART_MARGIN.top - CHART_MARGIN.bottom;

  const scaleX = (year: number): number =>
    maxX === minX
      ? width / 2
      : CHART_MARGIN.left + ((year - minX) / (maxX - minX)) * innerWidth;

  const scaleY = (citation: number): number =>
    maxY === minY
      ? height / 2
      : CHART_MARGIN.top +
        innerHeight -
        ((citation - minY) / (maxY - minY)) * innerHeight;

  const unscaleX = (px: number): number =>
    maxX === minX
      ? minX
      : minX + ((px - CHART_MARGIN.left) / innerWidth) * (maxX - minX);

  const unscaleY = (py: number): number =>
    maxY === minY
      ? minY
      : minY + (1 - (py - CHART_MARGIN.top) / innerHeight) * (maxY - minY);

  let entities: Entity[] = papers.map((p) => {
    const px = scaleX(getPublishTimestamp(p));
    const py = scaleY(p.citation_count ?? 0);
    return {
      paperIds: [p.paper_id],
      anchorPx: px,
      anchorPy: py,
      px,
      py,
      movable: true,
    };
  });

  for (let iter = 0; iter < MAX_ITERATIONS; iter++) {
    let mutated = false;

    outer: for (let i = 0; i < entities.length; i++) {
      for (let j = i + 1; j < entities.length; j++) {
        const a = entities[i];
        const b = entities[j];

        const radiusA = getRadius(a.paperIds.length);
        const radiusB = getRadius(b.paperIds.length);
        const allowedDistance = (radiusA + radiusB) * (1 - MAX_OVERLAP_RATIO);

        let dx = b.px - a.px;
        let dy = b.py - a.py;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance >= allowedDistance) continue;

        // 완전히 같은 좌표라서 방향을 못 정하는 경우, 인덱스 기반으로
        // 임의의 방향을 줘서 서로 벌어지게 함.
        if (distance < 0.001) {
          const angle = ((i + 1) * 47 + j * 13) % 360;
          dx = Math.cos((angle * Math.PI) / 180);
          dy = Math.sin((angle * Math.PI) / 180);
          distance = 0.001;
        }

        const nx = dx / distance;
        const ny = dy / distance;
        const push = (allowedDistance - distance) / 2;

        if (a.movable && b.movable) {
          const newAPx = a.px - nx * push;
          const newAPy = a.py - ny * push;
          const newBPx = b.px + nx * push;
          const newBPy = b.py + ny * push;

          const aMoved = Math.hypot(newAPx - a.anchorPx, newAPy - a.anchorPy);
          const bMoved = Math.hypot(newBPx - b.anchorPx, newBPy - b.anchorPy);

          if (aMoved <= MAX_DISPLACEMENT && bMoved <= MAX_DISPLACEMENT) {
            a.px = newAPx;
            a.py = newAPy;
            b.px = newBPx;
            b.py = newBPy;
            mutated = true;
            continue;
          }
        }

        // 밀어내기로 해결 안 됨(이동 한도 초과, 또는 둘 중 하나가 이미
        // 클러스터라 더 못 밂) → 병합.
        const countA = a.paperIds.length;
        const countB = b.paperIds.length;
        const totalCount = countA + countB;

        const merged: Entity = {
          paperIds: [...a.paperIds, ...b.paperIds],
          anchorPx: (a.anchorPx * countA + b.anchorPx * countB) / totalCount,
          anchorPy: (a.anchorPy * countA + b.anchorPy * countB) / totalCount,
          px: (a.anchorPx * countA + b.anchorPx * countB) / totalCount,
          py: (a.anchorPy * countA + b.anchorPy * countB) / totalCount,
          movable: false,
        };

        entities = entities
          .filter((_, idx) => idx !== i && idx !== j)
          .concat(merged);
        mutated = true;
        break outer; // 인덱스가 바뀌었으니 처음부터 다시 스캔
      }
    }

    if (!mutated) break;
  }

  return entities.map((e) => ({
    x: unscaleX(e.px),
    y: unscaleY(e.py),
    paperIds: e.paperIds,
    isCluster: e.paperIds.length > 1,
    clusterCount: e.paperIds.length,
  }));
};

// ─── 커스텀 점 렌더러 ─────────────────────────────────────

const CustomDot = (props: {
  cx?: number;
  cy?: number;
  payload?: ChartDot;
  selectedPaperIds: string[] | null;
  onClick: (paperIds: string[]) => void;
}) => {
  const { cx = 0, cy = 0, payload, selectedPaperIds, onClick } = props;
  if (!payload) return null;

  const isSelected = selectedPaperIds
    ? payload.paperIds.some((id) => selectedPaperIds.includes(id))
    : false;
  const isDimmed = selectedPaperIds !== null && !isSelected;
  const radius = getRadius(payload.clusterCount);
  const color = isDimmed
    ? DOT_DIMMED_COLOR
    : isSelected
      ? DOT_SELECTED_COLOR
      : payload.isCluster
        ? DOT_CLUSTER_COLOR
        : DOT_COLOR;

  return (
    <g
      onClick={(e) => {
        e.stopPropagation();
        onClick(payload.paperIds);
      }}
      style={{ cursor: "pointer" }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill={color}
        stroke={isSelected ? DOT_SELECTED_COLOR : "none"}
        strokeWidth={isSelected ? 2 : 0}
      />
      {payload.isCluster && (
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fff"
          fontSize={24}
          fontWeight={600}
        >
          +{payload.clusterCount}
        </text>
      )}
    </g>
  );
};

// ─── 컴포넌트 ─────────────────────────────────────────────

const BubbleChart = ({
  papers,
  selectedPaperIds,
  onDotClick,
  onBackgroundClick,
}: BubbleChartProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dots = useMemo(
    () => layoutDots(papers, size.width, size.height),
    [papers, size.width, size.height],
  );

  const chartContent = (
    <Box
      ref={containerRef}
      sx={{
        position: "relative",
        width: "100%",
        height: "100%",
        "& .recharts-zIndex-layer": { outline: "none" },
        "& *:focus": { outline: "none" },
      }}
      onClick={onBackgroundClick}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={CHART_MARGIN}>
          <XAxis
            dataKey="x"
            hide
            type="number"
            domain={["dataMin", "dataMax"]}
          />
          <YAxis
            dataKey="y"
            hide
            type="number"
            domain={["dataMin", "dataMax"]}
          />
          <Tooltip content={() => null} cursor={false} />
          <Scatter
            data={dots}
            shape={(props: unknown) => (
              <CustomDot
                {...(props as { cx?: number; cy?: number; payload?: ChartDot })}
                selectedPaperIds={selectedPaperIds}
                onClick={onDotClick}
              />
            )}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </Box>
  );

  return chartContent;
};

export default BubbleChart;
