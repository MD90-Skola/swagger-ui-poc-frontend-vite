export default function SearchBar({ value, onChange, onSearch }) {
    return (
        <div className="row" style={{marginBottom:12}}>
            <input
                placeholder="Sök titel / beskrivning / assignee…"
                value={value}
                onChange={e => onChange(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') onSearch?.() }}
            />
            <button className="ghost" onClick={onSearch}>Search</button>
        </div>
    )
}
