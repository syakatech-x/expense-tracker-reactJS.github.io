import {
    formatDate,
    formatNumber,
    useStateDispatchContext
} from "../TransactionContext/TransactionContext.jsx";
import "./TransactionTable.css";

export default function TransactionTable({ filteredTransactions }) {
    const transactionRows = !filteredTransactions.length ? (
        <td colSpan={6}>Tidak ada hasil</td>
    ) : (
        filteredTransactions.map(t => {
            return <TransactionRow key={t.id} transaction={t} />;
        })
    );

    return (
        <div className="tableWrapper">
            <table>
                <TableHeader />
                <tbody>{transactionRows}</tbody>
            </table>
        </div>
    );
}

function TableHeader() {
    return (
        <thead>
            <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Category</th>
                <th>Date</th>
                <th>Action</th>
            </tr>
        </thead>
    );
}

function TransactionRow({ transaction }) {
    const { title, amount, type, category, date } = transaction;
    const dispatch = useStateDispatchContext();

    const actionButtons = (
        <div className="actionButtons">
            <button
                className="editButton"
                onClick={() =>
                    dispatch({
                        type: "OPEN_EDIT_MODAL",
                        transaction: transaction
                    })
                }
            >
                ✏️
            </button>
            <button
                className="deleteButton"
                onClick={() =>
                    dispatch({
                        type: "DELETE_TRANSACTION",
                        transactionId: transaction.id
                    })
                }
            >
                🗑️
            </button>
        </div>
    );

    return (
        <tr>
            <td>{title}</td>
            <td>{formatNumber(amount)}</td>
            <td>{type === "INCOME" ? "🟢Income" : "🔴Expense"}</td>
            <td>
                {category[0].toUpperCase() + category.slice(1).toLowerCase()}
            </td>
            <td>{formatDate(date)}</td>
            <td>{actionButtons}</td>
        </tr>
    );
}
