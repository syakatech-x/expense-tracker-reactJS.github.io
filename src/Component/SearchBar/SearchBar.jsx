export default function SearchBar({ searchText, dispatch }) {
    return (
        <input
            type="text"
            value={searchText}
            onChange={e =>
                dispatch({
                    type: "SET_FILTER",
                    payload: {
                        name: "searchText",
                        value: e.target.value
                    }
                })
            }
            placeholder="Masukkan judul transaksi disini..."
        />
    );
}
