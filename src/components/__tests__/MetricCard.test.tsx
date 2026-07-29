import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MetricCard } from '../MetricCard'

describe('MetricCard', () => {
  it('renders label, value, and sublabel', () => {
    render(<MetricCard label="Input tokens" value="18,204" sublabel="down from 100k" />)
    expect(screen.getByText('Input tokens')).toBeInTheDocument()
    expect(screen.getByText('18,204')).toBeInTheDocument()
    expect(screen.getByText('down from 100k')).toBeInTheDocument()
  })
})
