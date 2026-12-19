import { useEffect, useState } from 'react'
import { FaCss3, FaDocker, FaGitAlt, FaHtml5, FaJava, FaReact } from 'react-icons/fa6'
import { SiClaude, SiJavascript, SiMysql, SiTypescript } from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'

const technologies = [
  ['React', FaReact, '#087ea4'],
  ['Claude', SiClaude, '#cc5836'],
  ['TypeScript', SiTypescript, '#3178c6'],
  ['Java', FaJava, '#cd342f'],
  ['MySQL', SiMysql, '#00618a'],
  ['JavaScript', SiJavascript, '#c28b00'],
  ['Docker', FaDocker, '#0879de'],
  ['Azure', VscAzure, '#0078d4'],
  ['Git', FaGitAlt, '#e4492b'],
  ['HTML5', FaHtml5, '#e34f26'],
  ['CSS3', FaCss3, '#1665b2'],
]

// Alternate left and downward quarter turns. Interpolate the whole pose so
// the browser never spins individual rotation angles to reach the next face.
const x = [1, 0, 0]
const y = [0, 1, 0]
const z = [0, 0, 1]
const reverse = (axis) => axis.map((value) => -value)

function pose(right, down, front) {
  const matrix = [0, 1, 2].flatMap((i) => [right[i], down[i], front[i], 0])
  return `matrix3d(${matrix.join(',')},0,0,0,1)`
}

const rotations = [
  pose(x, y, z),
  pose(reverse(z), y, x),
  pose(reverse(z), x, reverse(y)),
  pose(y, x, reverse(z)),
  pose(y, reverse(z), reverse(x)),
  pose(x, reverse(z), y),
]

export default function TechCube() {
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    function syncMotion() {
      clearInterval(timer)
      if (!motion.matches) {
        timer = setInterval(() => setTurn((t) => t + 1), 2600)
      }
    }
    syncMotion()
    motion.addEventListener?.('change', syncMotion)
    return () => {
      clearInterval(timer)
      motion.removeEventListener?.('change', syncMotion)
    }
  }, [])

  const front = turn % 6

  return (
    <div className="tools">
      <div className="cube-stage" aria-hidden="true">
        <div className="tech-cube" style={{ transform: rotations[front] }}>
          {rotations.map((_, side) => {
            // Map two previous and three upcoming logos around the front.
            // Only the rear face changes as the cube turns.
            const offset = ((side - front + 6 + 2) % 6) - 2
            const index = (turn + offset + technologies.length) % technologies.length
            const [label, Icon, color] = technologies[index]
            return (
              <div key={side} className="cube-face" style={{ color }}>
                <Icon />
                <span>{label}</span>
              </div>
            )
          })}
        </div>
      </div>
      <ul className="tech-list" aria-label="IT technologies">
        {technologies.map(([label, Icon]) => (
          <li key={label}>
            <Icon aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
