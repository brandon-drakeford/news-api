export interface SearchResponse {
  hits: HackerResult[]
  page: number
  nbPages: number
  nbHits: number
}

export interface HackerResult {
  objectID: string
  title: string | null
  url: string | null
  author: string
  points: number | null
  num_comments: number | null
  story_text: string | null
  created_at: string
  created_at_i: number
}
