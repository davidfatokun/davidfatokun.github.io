import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, test, vi } from 'vitest'
import App from '../src/App'

function visit(path = '/') {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  )
  return user
}

test('restarts the loader on page changes without replacing the header', async () => {
  const user = visit('/missing')
  const header = screen.getByRole('banner')
  let loader = document.querySelector('.page-loader')
  expect(loader).toHaveAttribute('aria-hidden', 'true')
  for (const name of ['Home', 'About', 'Contact Me']) {
    await user.click(within(header).getByRole('link', { name }))
    const next = document.querySelector('.page-loader')
    expect(next).toHaveAttribute('aria-hidden', 'true')
    expect(next).not.toBe(loader)
    expect(screen.getByRole('banner')).toBe(header)
    loader = next
  }
  await user.click(screen.getByRole('button', { name: 'Toggle color theme' }))
  expect(document.querySelector('.page-loader')).toBe(loader)
})

test('navigates between the introduction, biography and contact form', async () => {
  const user = visit()
  expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('David Fatokun.')
  await user.click(screen.getByRole('link', { name: 'About me' }))
  expect(screen.getByRole('heading', { name: 'About me' })).toBeVisible()
  const intro = screen.getByText(/IT and web support at KCM Canada/i)
  expect(intro).toHaveTextContent(
    'Master of Professional Computer Science in Big Data at Simon Fraser University'
  )
  expect(intro).not.toHaveTextContent(/fourth.year student|looking for work/i)
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5)
  await user.click(screen.getByRole('link', { name: 'Contact Me' }))
  expect(screen.getByRole('heading', { name: 'Contact Me.' })).toBeVisible()
  expect(screen.getByRole('textbox', { name: 'Email' })).toBeRequired()
  expect(screen.getByRole('main')).toHaveFocus()
})

test('keeps the three page links together and the homepage free of extra sections', () => {
  visit()
  const nav = within(screen.getByRole('navigation'))
  expect(nav.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Home',
    'About',
    'Contact Me',
  ])
  expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  expect(screen.queryByText(/projects/i)).toBeNull()
  expect(screen.queryByRole('contentinfo')).toBeNull()
})

test('streams the role by letter and the introduction by word with intact readable text', () => {
  visit()
  const streams = screen.getByRole('main').querySelectorAll('.stream')
  expect(streams).toHaveLength(2)
  streams.forEach((stream, index) => {
    const text = stream.querySelector('.sr-only').textContent
    const animated = stream.querySelector('[aria-hidden="true"]')
    expect(animated.textContent).toBe(text)
    const parts = [...animated.querySelectorAll('.stream-part')]
    expect(parts.map((part) => part.textContent)).toEqual(
      index === 0 ? Array.from(text.replaceAll(' ', '')) : text.split(' ')
    )
    const steps = parts.map((part) => Number(part.style.getPropertyValue('--step')))
    expect(steps.every((step, i) => i === 0 || step > steps[i - 1])).toBe(true)
  })
})

test.each([
  ['/', 'David Fatokun.'],
  ['/about/', 'About me'],
  ['/contact/', 'Contact Me.'],
])(
  'staggered heading on %s keeps hover bounce and respects reduced motion',
  async (path, title) => {
    const user = visit(path)
    const heading = screen.getByRole('heading', { name: title })
    const letters = [...heading.querySelectorAll('.letter')]
    expect(heading.textContent).toBe(title)
    letters.forEach((glyph, index) => {
      expect(glyph.style.getPropertyValue('--step')).toBe(String(index))
    })
    const letter = letters[0]
    const animate = vi.fn()
    letter.firstElementChild.animate = animate
    await user.hover(letter)
    expect(animate).toHaveBeenCalledTimes(1)
    await user.unhover(letter)
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true }))
    )
    await user.hover(letter)
    expect(animate).toHaveBeenCalledTimes(1)
  }
)

test('offers a way back from an unknown route', async () => {
  const user = visit('/missing')
  expect(screen.getByRole('heading', { name: /Page not found/ })).toBeVisible()
  await user.click(screen.getByRole('link', { name: 'Back home' }))
  expect(screen.getByRole('heading', { name: 'David Fatokun.' })).toBeVisible()
})

test('theme switch persists the choice', async () => {
  const user = visit()
  const toggle = screen.getByRole('button', { name: 'Toggle color theme' })
  await user.click(toggle)
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('theme')).toBe('dark')
  await user.click(toggle)
  expect(document.documentElement.dataset.theme).toBe('light')
})

test.each(['/', '/about/', '/contact/', '/missing'])(
  'keeps the recipient out of the markup on %s',
  (path) => {
    visit(path)
    expect(document.body.innerHTML).not.toMatch(/mailto:|@|%40/i)
    const envelope = screen.queryByRole('link', {
      name: 'Contact David Fatokun',
    })
    if (path === '/contact/') expect(envelope).toBeNull()
    else expect(envelope).toHaveAttribute('href', '/contact/')
  }
)

test('social profiles appear on Home and About but not Contact Me', async () => {
  const user = visit()
  const profiles = () => screen.queryAllByRole('link', { name: /GitHub|LinkedIn/ })
  expect(profiles()).toHaveLength(2)
  await user.click(screen.getByRole('link', { name: 'About' }))
  expect(profiles()).toHaveLength(2)
  expect(screen.getByRole('contentinfo')).toBeVisible()
  await user.click(screen.getByRole('link', { name: 'Contact Me' }))
  expect(profiles()).toHaveLength(0)
  expect(screen.queryByRole('contentinfo')).toBeNull()
})
