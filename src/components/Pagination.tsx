const menuButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 'inherit',
}

interface PaginationProps {
  page: number
  nbPages: number
  loading: boolean
  onChange: (page: number) => void
}

export default function Pagination({ page, nbPages, loading, onChange }: PaginationProps) {
  if (nbPages <= 1) return null
  return (
    <div className="ui center aligned segment">
      <nav aria-label="Story pages" className="ui pagination menu">
        <button
          style={menuButtonStyle}
          className={`item ${page === 0 ? 'disabled' : ''}`}
          disabled={loading || page === 0}
          onClick={() => page > 0 && onChange(page - 1)}
        >
          <i className="chevron left icon"></i> Previous
        </button>
        <div className="item">
          Page {page + 1} of {nbPages}
        </div>
        <button
          style={menuButtonStyle}
          className={`item ${page >= nbPages - 1 ? 'disabled' : ''}`}
          disabled={loading || page >= nbPages - 1}
          onClick={() => page < nbPages - 1 && onChange(page + 1)}
        >
          Next <i className="chevron right icon"></i>
        </button>
      </nav>
    </div>
  )
}
