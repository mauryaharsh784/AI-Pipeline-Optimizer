import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusBadge } from '../StatusBadge'

describe('StatusBadge', () => {
  it('renders the default label for a status', () => {
    render(<StatusBadge status="error" />)
    expect(screen.getByText('Error')).toBeInTheDocument()
  })

  it('renders a custom label when provided', () => {
    render(<StatusBadge status="success" label="Recovered" />)
    expect(screen.getByText('Recovered')).toBeInTheDocument()
  })
})
