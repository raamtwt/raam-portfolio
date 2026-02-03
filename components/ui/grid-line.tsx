interface GridLineProps {
  axis: "horizontal" | "vertical";
}

const GridLine = ({ axis = "horizontal" }: GridLineProps) => {
  const isHorizontal = axis === "horizontal";
  return (
    <div
      aria-hidden="true"
      className={`${isHorizontal ? "w-full h-px" : "h-full w-px"} text-stroke`}
    >
      <svg className="block w-full h-full overflow-visible">
        <line
          x1={isHorizontal ? "0" : "0.5"}
          y1={isHorizontal ? "0.5" : "0"}
          x2={isHorizontal ? "100%" : "0.5"}
          y2={isHorizontal ? "0.5" : "100%"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 4"
          strokeLinecap="square"
          shapeRendering="crispEdges"
        />
      </svg>
    </div>
  );
};

export default GridLine;
