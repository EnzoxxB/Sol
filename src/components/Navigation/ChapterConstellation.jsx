const constellations = {
  universe: {
    points: [
      [10, 35], [30, 15], [48, 35], [70, 10], [90, 35],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  beginning: {
    points: [
      [15, 15], [40, 30], [65, 10], [85, 40], [55, 65], [25, 75],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
  },
  memories: {
    points: [
      [15, 50], [35, 20], [55, 50], [75, 20], [90, 50],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  distance: {
    points: [
      [15, 20], [40, 45], [65, 20], [85, 55], [55, 80],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  future: {
    points: [
      [15, 65], [35, 35], [50, 10], [65, 35], [85, 65],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
}

export default function ChapterConstellation({
  chapterId,
  progress = 0,
  isVisited = false,
}) {
  const constellation = constellations[chapterId]

  if (!constellation) return null

  const litCount = isVisited
    ? Math.max(1, Math.ceil((progress / 100) * constellation.points.length))
    : 0

  return (
    <svg
      viewBox="0 0 100 90"
      className="w-24 h-20 mx-auto overflow-visible"
    >
      {constellation.lines.map(([start, end], index) => {
        const isLit = start < litCount && end < litCount

        return (
          <line
            key={index}
            x1={constellation.points[start][0]}
            y1={constellation.points[start][1]}
            x2={constellation.points[end][0]}
            y2={constellation.points[end][1]}
            stroke="currentColor"
            strokeWidth="1"
            className={isLit ? 'text-violet-300' : 'text-violet-200/20'}
          />
        )
      })}

      {constellation.points.map(([x, y], index) => {
        const isLit = index < litCount

        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={isLit ? 2.5 : 1.8}
            fill="currentColor"
            className={
              isLit
                ? 'text-violet-200'
                : 'text-violet-200/30'
            }
            style={
              isLit
                ? { filter: 'drop-shadow(0 0 4px #c4b5fd)' }
                : {}
            }
          />
        )
      })}
    </svg>
  )
}