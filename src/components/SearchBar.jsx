 function SearchBar({ value, onChange }) {
  return (
    <div className=" rounded-lg border-8px border-solid ">
      <h2>Search Projects</h2>
      <input
        type="text"
        placeholder="Search..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
export default SearchBar;