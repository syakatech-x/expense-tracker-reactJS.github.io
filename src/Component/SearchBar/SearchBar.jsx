export default function SearchBar({ searchText, onFilter }) {
    return (
        <input
            type="text"
            value={searchText}
            onChange={e => onFilter({ searchText: e.target.value })}
            placeholder="Masukkan judul transaksi disini..."
        />
    );
}