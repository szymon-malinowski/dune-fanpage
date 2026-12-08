import { act, fireEvent, render, screen } from '@testing-library/react'
import { SiteHeader } from './SiteHeader'

jest.mock('@tanstack/react-router', () => ({
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
}))

describe('SiteHeader theme toggle', () => {
  beforeEach(() => localStorage.clear())

  it('switches to night mode and persists the preference', () => {
    render(<SiteHeader />)
    const toggle = screen.getByRole('button', { name: /switch to desert night theme/i })

    act(() => fireEvent.click(toggle))

    expect(document.documentElement).toHaveAttribute('data-theme', 'dune-night')
    expect(localStorage.getItem('dune-theme')).toBe('night')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })
})
