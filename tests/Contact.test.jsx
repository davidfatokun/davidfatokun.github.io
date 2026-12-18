import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import Contact from '../src/components/Contact'

test('disables submissions when the public form ID is missing', () => {
  vi.stubEnv('FORMSUBMIT_ID', '')
  render(<Contact />)
  expect(screen.getByText(/temporarily unavailable/)).toBeVisible()
  const button = screen.getByRole('button', { name: 'Send message' })
  expect(button).toBeDisabled()
  expect(button.form).not.toHaveAttribute('action')
  expect(fireEvent.submit(button.form)).toBe(false)
})

async function fillContact() {
  vi.stubEnv('FORMSUBMIT_ID', 'demo-id')
  const user = userEvent.setup()
  render(<Contact />)
  await user.type(screen.getByLabelText('Name'), 'Sam')
  await user.type(screen.getByLabelText('Email'), 'sam@example.com')
  await user.type(screen.getByLabelText('Subject'), 'Hello')
  await user.type(screen.getByLabelText('Message'), 'A project question')
  return user
}

test('hands a valid message to the hosted CAPTCHA flow using the public ID', async () => {
  await fillContact()
  const form = screen.getByLabelText('Name').form
  expect(form.action).toBe('https://formsubmit.co/demo-id')
  expect(form.method).toBe('post')
  expect(fireEvent.submit(form)).toBe(true)
  expect(Object.fromEntries(new FormData(form))).toEqual({
    name: 'Sam',
    email: 'sam@example.com',
    subject: 'Hello',
    message: 'A project question',
    _captcha: 'true',
    _subject: 'Portfolio | Hello',
    _honey: '',
  })
})

test('prevents empty submissions and whitespace-only messages', async () => {
  const user = await fillContact()
  const message = screen.getByLabelText('Message')
  await user.clear(message)
  expect(message.form.checkValidity()).toBe(false)
  await user.type(message, '   ')
  expect(fireEvent.submit(message.form)).toBe(false)
  expect(screen.getByText(/more than just spaces/)).toBeVisible()
  await user.type(message, 'Hi')
  expect(screen.queryByText(/more than just spaces/)).toBeNull()
  expect(screen.getByLabelText('Name')).toHaveValue('Sam')
})

test('blocks a filled honeypot before submitting to FormSubmit', async () => {
  await fillContact()
  const form = screen.getByLabelText('Name').form
  form.elements.namedItem('_honey').value = 'spam'
  expect(fireEvent.submit(form)).toBe(false)
})
