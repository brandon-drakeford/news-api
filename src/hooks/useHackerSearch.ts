import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import type { SearchResponse } from '../types/hacker'

export function useHackerSearch(term: string, page: number) {
  return useQuery({
    queryKey: ['stories', term, page],
    queryFn: async ({ signal }) => {
      const { data } = await axios.get<SearchResponse>('https://hn.algolia.com/api/v1/search', {
        params: { query: term, page, tags: 'story' },
        signal,
        timeout: 10000,
      })
      return data
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  })
}
