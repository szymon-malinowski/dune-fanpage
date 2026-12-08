import { render, screen } from '@testing-library/react'
import { BookCard } from './BookCard'

jest.mock('@tanstack/react-router', () => ({
  Link: ({ children, ...props }: { children: React.ReactNode; to: string }) => <a href={props.to}>{children}</a>,
}))

describe('BookCard', () => {
  it('renders the book metadata and summary', () => {
    render(<BookCard number="01" title="Dune" year="1965" description="The desert planet Arrakis." />)

    expect(screen.getByText('Dune')).toBeInTheDocument()
    expect(screen.getByText('1965')).toBeInTheDocument()
    expect(screen.getByText('The desert planet Arrakis.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /read entry/i })).toHaveAttribute('href', '/books')
  })
})
