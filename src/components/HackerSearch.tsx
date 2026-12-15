import { useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { useHackerSearch } from '../hooks/useHackerSearch'
import type { SearchResponse } from '../types/hacker'
import Pagination from './Pagination'
import StoryCard from './StoryCard'

export default function HackerSearch() {
  const [input, setInput] = useState('')
  const term = input.trim()
  const debounced = useDebounce(term, 500)
  const ready = term.length >= 3 && term === debounced

  return (
    <div style={{ paddingTop: '20px', paddingBottom: '80px' }}>
      <div className="ui fluid icon input" style={{ marginBottom: '16px' }}>
        <input
          type="search"
          aria-label="Search Hacker News stories"
          onChange={(event) => setInput(event.target.value)}
          value={input}
          placeholder="Enter Search Term..."
        />
        <i className="search icon" aria-hidden="true" />
      </div>

      <div role="status">
        {term.length > 0 && term.length < 3 && (
          <div className="ui info message">Enter at least 3 characters to search.</div>
        )}
      </div>
      {ready && <SearchResults key={term} term={term} />}
    </div>
  )
}

function SearchResults({ term }: { term: string }) {
  // Keep a successful page available even if the next request fails.
  const [{ page, previous }, navigate] = useState<{ page: number; previous?: SearchResponse }>({
    page: 0,
  })
  const { data, isFetching, isError, refetch } = useHackerSearch(term, page)
  const visible = data ?? previous

  function changePage(next: number) {
    if (next === page) {
      void refetch()
      return
    }
    navigate({ page: next, previous: visible })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div role="status" aria-atomic="true">
        {isFetching ? (
          <div className="ui active inline loader" aria-label="Loading stories" />
        ) : visible && (
          <div className="ui secondary segment">
            {visible.hits.length === 0 ? (
              <>No results found for &ldquo;{term}&rdquo;.</>
            ) : (
              <>
                <strong>{visible.nbHits.toLocaleString()}</strong> results for &ldquo;{term}&rdquo;
                {' · '}Page {visible.page + 1} of {visible.nbPages}
              </>
            )}
          </div>
        )}
      </div>
      {isError && !isFetching && (
        <div role="alert" className="ui negative message">
          Could not load page {page + 1}.{' '}
          <button className="ui small button" onClick={() => void refetch()}>Retry</button>
        </div>
      )}
      {visible && (
        <>
          {visible.hits.map((result) => (
            <StoryCard key={result.objectID} result={result} />
          ))}
          <Pagination
            page={visible.page}
            nbPages={visible.nbPages}
            loading={isFetching}
            onChange={changePage}
          />
        </>
      )}
    </>
  )
}
