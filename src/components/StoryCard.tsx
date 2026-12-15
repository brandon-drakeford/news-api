import type { HackerResult } from '../types/hacker'
import { formatRelativeTime } from '../utils/formatRelativeTime'

// Only allow http/https URLs to prevent javascript: and other protocol attacks
const isSafeUrl = (url: string | null | undefined): url is string => {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

const stripHtml = (html: string): string => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export default function StoryCard({ result }: { result: HackerResult }) {
  const title = result.title || 'Untitled story'
  return (
    <div className="ui fluid card" style={{ marginBottom: '12px' }}>
      <div className="content">
        <div className="header" style={{ fontSize: '1rem', marginBottom: '6px' }}>
          {isSafeUrl(result.url) ? (
            <a href={result.url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            <span>{title}</span>
          )}
        </div>
        {result.story_text && (
          <div className="description" style={{ marginTop: '6px', marginBottom: '6px' }}>
            {stripHtml(result.story_text)}
          </div>
        )}
        <div className="meta" style={{ marginTop: '6px' }}>
          {formatRelativeTime(result.created_at)}
        </div>
        <div className="description" style={{ marginTop: '6px' }}>
          by{' '}
          <a
            href={`https://news.ycombinator.com/user?id=${encodeURIComponent(result.author)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {result.author}
          </a>
        </div>
      </div>
      <div className="extra content">
        <a
          href={`https://news.ycombinator.com/item?id=${encodeURIComponent(result.objectID)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="comment outline icon"></i>
          {result.num_comments ?? 0} comments
        </a>
        <span className="right floated">
          <i className="arrow up icon"></i>
          {result.points ?? 0} points
        </span>
      </div>
    </div>
  )
}
