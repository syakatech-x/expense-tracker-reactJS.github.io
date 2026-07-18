import {
    useStateContext,
    useStateDispatchContext,
    categories
} from "../TransactionContext/TransactionContext.jsx";
import "./FilterBar.css";

export default function FilterBar() {
    const filter = useStateContext().filter;
    const dispatch = useStateDispatchContext();
  
    const currentCategory = categories[filter.typeBy].map(c => {
        return (
            <option key={c.value} value={c.value}>
                {c.label}
            </option>
        );
    });

    return (
        <div className="filterBar">
            <select
                name="type"
                value={filter.typeBy}
                onChange={e =>
                    dispatch({
                        type: "SET_FILTER",
                        payload: {
                            name: "typeBy",
                            value: e.target.value
                        }
                    })
                }
            >
                <option value="ALL">All</option>
                <option value="INCOME">Income</option>
                <option value="EXPENSE">Expense</option>
            </select>
            <select
                name="category"
                value={filter.categoryBy}
                onChange={e =>
                    dispatch({
                        type: "SET_FILTER",
                        payload: {
                            name: "categoryBy",
                            value: e.target.value
                        }
                    })
                }
            >
                <option value="ALL">All</option>
                {currentCategory}
            </select>
            <select
                name="sort"
                value={filter.sortBy}
                onChange={e =>
                    dispatch({
                        type: "SET_FILTER",
                        payload: {
                            name: "sortBy",
                            value: e.target.value
                        }
                    })
                }
            >
                <option value="newest">terbaru</option>
                <option value="oldest">terlama</option>
                <option value="ascending">A-Z</option>
                <option value="descending">Z-A</option>
            </select>
        </div>
    );
}
