import {
    useStateContext,
    useStateDispatchContext
} from "../TransactionContext/TransactionContext.jsx";

export default function SearchBar() {
    const searchText = useStateContext().filter.searchText;
    const dispatch = useStateDispatchContext();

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
