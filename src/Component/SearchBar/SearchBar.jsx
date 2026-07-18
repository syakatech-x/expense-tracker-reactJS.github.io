import {
    useStateContext,
    useStateDispatchContext
} from "../TransactionContext/TransactionContext.jsx";
import "./SearchBar.css";

export default function SearchBar() {
    const searchText = useStateContext().filter.searchText;
    const dispatch = useStateDispatchContext();

    return (
        <div className="searchInputArea">
            <input
                className="searchInput"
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
        </div>
    );
}
