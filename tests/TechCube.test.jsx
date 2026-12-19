import { act, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import TechCube from '../src/components/About/TechCube'

afterEach(() => vi.useRealTimers())

test('cycles through eleven technologies by changing only the rear face', () => {
  vi.useFakeTimers()
  render(<TechCube />)
  expect(screen.queryByRole('button')).toBeNull()
  const logos = () =>
    Array.from(document.querySelectorAll('.cube-face span'), (el) => el.textContent)
  const seen = new Set()
  for (let turn = 1; turn <= 11; turn++) {
    const before = logos()
    act(() => vi.advanceTimersByTime(2599))
    expect(logos()).toEqual(before)
    act(() => vi.advanceTimersByTime(1))
    const after = logos()
    expect(after).toHaveLength(6)
    expect(after.filter((logo, i) => logo !== before[i])).toEqual([after[(turn + 3) % 6]])
    seen.add(after[turn % 6])
  }
  expect(seen.size).toBe(11)
  expect(seen).toContain('Claude')
  expect(seen).not.toContain('Zoho CRM')
  expect(logos()[11 % 6]).toBe('React')
})

test('turns one edge at a time, including both passes through the last face', () => {
  vi.useFakeTimers()
  render(<TechCube />)
  const cube = document.querySelector('.tech-cube')
  const axes = () => {
    const values = cube.style.transform.slice('matrix3d('.length, -1).split(',').map(Number)
    return [0, 1, 2].map((i) => [values[i], values[i + 4], values[i + 8]])
  }
  const initial = axes()
  for (let turn = 0; turn < 12; turn++) {
    const [right, down, front] = axes()
    const opposite = (axis) => axis.map((value) => -value || 0)
    act(() => vi.advanceTimersByTime(2600))
    expect(axes()).toEqual(
      turn % 2 === 0 ? [opposite(front), down, right] : [right, front, opposite(down)]
    )
    if (turn % 6 === 5) expect(axes()).toEqual(initial)
  }
})

test('keeps the technology list available without rotation for reduced motion', () => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  render(<TechCube />)
  expect(screen.getByRole('list', { name: 'IT technologies' }).children).toHaveLength(11)
  expect(vi.getTimerCount()).toBe(0)
})
