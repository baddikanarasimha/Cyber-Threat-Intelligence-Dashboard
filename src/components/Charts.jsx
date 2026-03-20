import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Doughnut, Bar, Line } from 'react-chartjs-2'
import { CHART_COLORS, TYPE_COLORS } from '../data/threats'

ChartJS.register(
  ArcElement, BarElement, LineElement, PointElement,
  CategoryScale, LinearScale, Tooltip, Legend, Filler
)

const CHART_DEFAULTS = {
  plugins: { legend: { labels: { color: '#8b949e', font: { size: 11 } } } },
}

export function SeverityDonut({ threats }) {
  const counts = ['Critical', 'High', 'Medium', 'Low'].map(
    s => threats.filter(t => t.severity === s).length
  )
  const data = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [{
      data: counts,
      backgroundColor: ['#dc3545', '#fd7e14', '#ffc107', '#20c997'],
      borderColor: '#161b22',
      borderWidth: 2,
      hoverOffset: 6,
    }],
  }
  const options = {
    ...CHART_DEFAULTS,
    cutout: '65%',
    plugins: {
      ...CHART_DEFAULTS.plugins,
      legend: { position: 'bottom', labels: { color: '#8b949e', font: { size: 11 }, padding: 12 } },
    },
  }
  return <Doughnut data={data} options={options} />
}

export function TypeBar({ threats }) {
  const types = [...new Set(threats.map(t => t.type))]
  const counts = types.map(type => threats.filter(t => t.type === type).length)
  const data = {
    labels: types,
    datasets: [{
      label: 'Events',
      data: counts,
      backgroundColor: TYPE_COLORS,
      borderRadius: 4,
    }],
  }
  const options = {
    ...CHART_DEFAULTS,
    indexAxis: 'y',
    plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } },
    scales: {
      x: { ticks: { color: '#8b949e', font: { size: 10 } }, grid: { color: '#21262d' } },
      y: { ticks: { color: '#8b949e', font: { size: 10 } }, grid: { display: false } },
    },
  }
  return <Bar data={data} options={options} />
}

export function ActivityLine() {
  const hours = Array.from({ length: 12 }, (_, i) => {
    const h = new Date()
    h.setHours(h.getHours() - (11 - i))
    return h.getHours() + ':00'
  })
  const counts = [3, 5, 2, 8, 6, 11, 4, 7, 9, 13, 6, 10]
  const data = {
    labels: hours,
    datasets: [{
      label: 'Threats Detected',
      data: counts,
      borderColor: '#58a6ff',
      backgroundColor: 'rgba(88,166,255,0.08)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#58a6ff',
      pointRadius: 3,
    }],
  }
  const options = {
    ...CHART_DEFAULTS,
    plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } },
    scales: {
      x: { ticks: { color: '#8b949e', font: { size: 10 } }, grid: { color: '#21262d' } },
      y: { ticks: { color: '#8b949e', font: { size: 10 } }, grid: { color: '#21262d' } },
    },
  }
  return <Line data={data} options={options} />
}
