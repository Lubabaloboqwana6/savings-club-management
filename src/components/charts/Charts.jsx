import { useMemo, useState } from 'react'
import { formatCurrency, formatMonthShort } from '../../lib/format'

/**
 * Simple dependency-free SVG area/line chart for monthly totals.
 * data: [{ date: '2026-01-01', value: 12345 }]
 */
export function AreaChart({ data, height = 200, valueFormatter = formatCurrency, ariaLabel }) {
  const [hover, setHover] = useState(null)
  const width = 600
  const padX = 8
  const padY = 12

  const { points, areaPath, linePath, min, max } = useMemo(() => {
    if (!data || data.length < 2) return { points: [], areaPath: '', linePath: '', min: 0, max: 1 }
    const values = data.map((d) => d.value)
    const minV = Math.min(...values)
    const maxV = Math.max(...values)
    const range = maxV - minV || 1
    const stepX = (width - padX * 2) / (data.length - 1)
    const pts = data.map((d, i) => {
      const x = padX + i * stepX
      const y = padY + (1 - (d.value - minV) / range) * (height - padY * 2)
      return { x, y, ...d }
    })
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
    const area = `${line} L${pts[pts.length - 1].x.toFixed(1)},${height - padY} L${pts[0].x.toFixed(1)},${height - padY} Z`
    return { points: pts, areaPath: area, linePath: line, min: minV, max: maxV }
  }, [data, height])

  if (!data || data.length < 2) {
    return (
      <div className="flex items-center justify-center h-[200px] text-xs text-slate-400">
        Not enough data to plot
      </div>
    )
  }

  const labelEvery = Math.ceil(points.length / 6)

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        style={{ height }}
        role="img"
        aria-label={ariaLabel || 'Line chart'}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#31598f" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#31598f" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={padX}
            x2={width - padX}
            y1={padY + f * (height - padY * 2)}
            y2={padY + f * (height - padY * 2)}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}
        <path d={areaPath} fill="url(#areaFill)" />
        <path d={linePath} fill="none" stroke="#274773" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {hover != null && points[hover] && (
          <>
            <line
              x1={points[hover].x}
              x2={points[hover].x}
              y1={padY}
              y2={height - padY}
              stroke="#94a3b8"
              strokeDasharray="3 3"
            />
            <circle cx={points[hover].x} cy={points[hover].y} r="4" fill="#274773" stroke="#fff" strokeWidth="2" />
          </>
        )}
        {points.map((p, i) => (
          <rect
            key={i}
            x={p.x - (width - padX * 2) / (points.length - 1) / 2}
            y={0}
            width={(width - padX * 2) / (points.length - 1)}
            height={height}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
        {points.map((p, i) =>
          i % labelEvery === 0 ? (
            <text key={`l${i}`} x={p.x} y={height - 1} textAnchor="middle" fontSize="10" fill="#94a3b8">
              {formatMonthShort(p.date)}
            </text>
          ) : null,
        )}
      </svg>
      {hover != null && points[hover] && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full bg-navy-900 text-white text-xs rounded-md px-2.5 py-1.5 shadow-overlay whitespace-nowrap tabular-nums"
          style={{ left: `${(points[hover].x / width) * 100}%`, top: `${(points[hover].y / height) * height - 8}px` }}
        >
          <span className="font-semibold">{valueFormatter(points[hover].value)}</span>
          <span className="ml-1.5 opacity-70">{formatMonthShort(points[hover].date)} {new Date(points[hover].date).getFullYear()}</span>
        </div>
      )}
      <p className="mt-1 text-right text-[10px] text-slate-400 tabular-nums">
        {valueFormatter(min)} – {valueFormatter(max)}
      </p>
    </div>
  )
}

/** Horizontal bar chart for category totals, e.g. loan status breakdown. */
export function BarList({ items, valueFormatter = formatCurrency }) {
  const max = Math.max(...items.map((i) => Math.abs(i.value)), 1)
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-medium text-slate-700">{item.label}</span>
            <span className="tabular-nums text-slate-500">{valueFormatter(item.value)}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full ${item.tone || 'bg-navy-500'} transition-all duration-500`}
              style={{ width: `${(Math.abs(item.value) / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Donut chart for proportions, e.g. savings vs loans. */
export function DonutChart({ items, size = 160, thickness = 18, centerLabel, centerValue }) {
  const total = items.reduce((sum, i) => sum + i.value, 0) || 1
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="flex items-center gap-6 flex-wrap">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} role="img" aria-label="Donut chart">
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {items.map((item) => {
              const fraction = item.value / total
              const dash = fraction * circumference
              const el = (
                <circle
                  key={item.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={thickness}
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={-offset}
                  className="transition-all duration-500"
                />
              )
              offset += dash
              return el
            })}
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] uppercase tracking-wide text-slate-400">{centerLabel}</span>
          <span className="text-sm font-semibold text-slate-900 tabular-nums">{centerValue}</span>
        </div>
      </div>
      <ul className="space-y-2 min-w-[140px]">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} aria-hidden="true" />
            <span className="text-slate-600">{item.label}</span>
            <span className="ml-auto font-medium text-slate-900 tabular-nums">
              {Math.round((item.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
