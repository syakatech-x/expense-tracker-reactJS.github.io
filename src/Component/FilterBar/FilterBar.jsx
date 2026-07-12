import { categories } from "../TransactionContext/TransactionContext.jsx";

export default function FilterBar({ categoryBy, sortBy, onFilter }) {
    let categoryTypeIncome = categories["INCOME"].map(c => {
        return (
            <option key={c.value} value={c.value}>
                {c.label}
            </option>
        );
    });
    let categoryTypeExpense = categories["EXPENSE"].map(c => {
        return (
            <option key={c.value} value={c.value}>
                {c.label}
            </option>
        );
    });

    return (
        <div className="filter-bar">
            <select
                name="category"
                value={categoryBy}
                onChange={e => onFilter({ categoryBy: e.target.value })}
            >
                <option value="ALL">All</option>
                {categoryTypeIncome}
                {categoryTypeExpense}
            </select>
            <select
                name="sort"
                value={sortBy}
                onChange={e => onFilter({ sortBy: e.target.value })}
            >
                <option value="newest">terbaru</option>
                <option value="oldest">terlama</option>
                <option value="ascending">A-Z</option>
                <option value="descending">Z-A</option>
            </select>
        </div>
    );
}
