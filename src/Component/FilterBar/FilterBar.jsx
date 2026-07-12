import { categories } from "../TransactionContext/TransactionContext.jsx";

export default function FilterBar({
    typeBy,
    categoryBy,
    sortBy,
    onFilter,
    filter
}) {
    const currentCategory = categories[filter.typeBy].map(c => {
        return (
            <option key={c.value} value={c.value}>
                {c.label}
            </option>
        );
    });

    function handleTypeChange(e) {
      onFilter({
        typeBy: e.target.value,
        categoryBy: "ALL",
      })
    }

    return (
        <div className="filter-bar">
            <select
                name="type"
                value={typeBy}
                onChange={handleTypeChange}
            >
                <option value="ALL">All</option>
                <option value="INCOME">Income</option>
                <option value="EXPENSE">Expense</option>
            </select>
            <select
                name="category"
                value={categoryBy}
                onChange={e => onFilter({ categoryBy: e.target.value })}
            >
                <option value="ALL">All</option>
                {currentCategory}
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
