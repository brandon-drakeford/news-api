import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import axios from 'axios'
import { afterEach, expect, it, vi } from 'vitest'
import HackerSearch from './HackerSearch'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
const get = vi.mocked(axios.get)

function response(page: number, title: string | null) {
  return {
    data: {
      hits: [{ objectID: String(page), title, author: 'reader', created_at: '2025-01-01' }],
      page, nbPages: 2, nbHits: 2,
    },
  }
}

function setup() {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const client = new QueryClient({ defaultOptions: { queries: { retryDelay: 0, gcTime: Infinity } } })
  render(
    <QueryClientProvider client={client}>
      <HackerSearch />
    </QueryClientProvider>
  )
  const input = screen.getByRole('searchbox', { name: 'Search Hacker News stories' })
  return (value: string) => fireEvent.change(input, { target: { value } })
}

afterEach(() => {
  cleanup()
  get.mockReset()
  vi.restoreAllMocks()
})

it('debounces trimmed story queries and clears invalid input immediately', async () => {
  get.mockResolvedValueOnce(response(0, null))
  const type = setup()
  type('rea')
  type(' react ')
  await screen.findByText('Untitled story')
  expect(get).toHaveBeenCalledTimes(1)
  expect(get.mock.calls[0][1]?.params).toEqual({ query: 'react', tags: 'story', page: 0 })
  type('  ab ')
  expect(screen.queryByText('Untitled story')).toBeNull()
  expect(screen.getByRole('status').textContent).toContain('at least 3')
  type('')
  expect(screen.getByRole('status').textContent).toBe('')
})

it('cancels a pending request when the input is cleared', async () => {
  get.mockImplementationOnce(() => new Promise(() => {}))
  const type = setup()
  type('react')
  await waitFor(() => expect(get).toHaveBeenCalledTimes(1))
  const signal = get.mock.calls[0][1]?.signal
  type('')
  expect(signal?.aborted).toBe(true)
})

it('retains the displayed page on failure, retries and resets pagination for a new term', async () => {
  get.mockResolvedValueOnce(response(0, 'First story'))
    .mockRejectedValueOnce(new Error('offline'))
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce(response(1, 'Second story'))
    .mockResolvedValueOnce({ data: { hits: [], nbHits: 0, nbPages: 0, page: 0 } })
  const type = setup()
  type('react')
  fireEvent.click(await screen.findByRole('button', { name: 'Next' }))
  await screen.findByRole('alert')
  expect(screen.getByText('First story')).toBeTruthy()
  expect(screen.getByText('Page 1 of 2')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
  await screen.findByText('Second story')
  expect(screen.queryByRole('alert')).toBeNull()
  type('another')
  expect(screen.queryByRole('navigation')).toBeNull()
  await screen.findByText(/No results found/)
  expect(get.mock.calls.map(([, config]) => config?.params)).toEqual([
    ...[0, 1, 1, 1].map((page) => ({ query: 'react', tags: 'story', page })),
    { query: 'another', tags: 'story', page: 0 },
  ])
})
