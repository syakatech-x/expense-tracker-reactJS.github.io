import { formatDate, formatNumber } from "../TransactionContext/TransactionContext.jsx";

export default function TransactionTable({ filteredTransactions, onEdit, onDelete }) {
    const transactionRows = !filteredTransactions.length ? (
        <p style={{ backgroundColor: "blue" }}>Tidak ada hasil</p>
    ) : (
        filteredTransactions.map(t => {
            return (
                <TransactionRow
                    key={t.id}
                    transaction={t}
                    onEdit={onEdit}
                    onDelete={onDelete}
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

function TransactionRow({ transaction, onEdit, onDelete }) {
    const { title, amount, type, category, date } = transaction;

    const actionButtons = (
        <>
            <button onClick={() => onEdit(transaction)}>✏️</button>
            <button onClick={() => onDelete(transaction.id)}>🗑️</button>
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