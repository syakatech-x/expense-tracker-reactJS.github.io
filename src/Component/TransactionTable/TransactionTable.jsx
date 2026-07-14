import {
    formatDate,
    formatNumber
} from "../TransactionContext/TransactionContext.jsx";

export default function TransactionTable({ filteredTransactions, dispatch }) {
    const transactionRows = !filteredTransactions.length ? (
        <td colSpan={6}>Tidak ada hasil</td>
    ) : (
        filteredTransactions.map(t => {
            return (
                <TransactionRow
                    key={t.id}
                    transaction={t}
                    dispatch={dispatch}
                />
            );
        })
    );

    return (
        <table>
            <TableHeader />
            <tbody>{transactionRows}</tbody>
        </table>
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

function TransactionRow({ transaction, dispatch }) {
    const { title, amount, type, category, date } = transaction;

    const actionButtons = (
        <>
            <button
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
                onClick={() =>
                    dispatch({
                        type: "DELETE_TRANSACTION",
                        transactionId: transaction.id
                    })
                }
            >
                🗑️
            </button>
        </>
    );

    return (
        <tr>
            <td>{title}</td>
            <td>{formatNumber(amount)}</td>
            <td>{type}</td>
            <td>{category}</td>
            <td>{formatDate(date)}</td>
            <td>{actionButtons}</td>
        </tr>
    );
}
