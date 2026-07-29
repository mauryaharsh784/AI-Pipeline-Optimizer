import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PipelineFlow } from '../PipelineFlow'

describe('PipelineFlow', () => {
  it('renders a node for every step', () => {
    render(
      <PipelineFlow
        steps={[
          { id: 'planner', name: 'Planner', status: 'success' },
          { id: 'retriever', name: 'Retriever', status: 'success' },
          { id: 'final', name: 'Final Answer', status: 'error' },
        ]}
      />
    )
    expect(screen.getByText('Planner')).toBeInTheDocument()
    expect(screen.getByText('Retriever')).toBeInTheDocument()
    expect(screen.getByText('Final Answer')).toBeInTheDocument()
  })
})
