interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function SearchBar({ query, onQueryChange }: SearchBarProps) {
  return (
    <label className="search-bar">
      <span>搜索记录</span>
      <input
        type="search"
        value={query}
        placeholder="标题、内容或标签"
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </label>
  );
}
