import { useState, useEffect } from "react";
import "./App.css";

function Header() {
    return <h1>Expense Tracker</h1>;
}

function Summary({ totalIncome, totalExpense, balance, totalTransactions }) {
    return (
        <>
            <SummaryCard data={totalIncome} type="Income" />
            <SummaryCard data={totalExpense} type="Expense" />
            <SummaryCard data={balance} type="Balance" />
            <SummaryCard data={totalTransactions} type="Total Transactions" />
        </>
    );
}

function SummaryCard({ data, type }) {
    return <h4>{`${type} ${data}`}</h4>;
}

function SearchBar({ searchText, onFilter }) {
    return (
        <input
            type="text"
            value={searchText}
            onChange={e => onFilter({ searchText: e.target.value })}
            placeholder="Masukkan text disini..."
        />
    );
}

function FilterBar({ categoryBy, sortBy, onFilter }) {
    return (
        <div className="filter-bar">
            <select
                name="category"
                value={categoryBy}
                onChange={e => onFilter({ searchText: e.target.value })}
            >
                <option value="ALL">All</option>
                <option value="SALARY">Salary</option>
                <option value="FREELANCE">Freelance</option>
                <option value="BONUS">Bonus</option>
                <option value="INVESTMENT">Investment</option>
                <option value="FOOD">Food</option>
                <option value="TRANSPORT">Transport</option>
                <option value="EDUCATION">Education</option>
                <option value="HEALTH">Health</option>
                <option value="ENTERTAINMENT">Entertainment</option>
                <option value="SHOPPING">Shopping</option>
                <option value="INTERNET">Internet</option>
                <option value="OTHER">Other</option>
            </select>
            <select
                name="sort"
                value={sortBy}
                onChange={e => onFilter({ searchText: e.target.value })}
            >
                <option value="newest">terbaru</option>
                <option value="oldest">terlama</option>
                <option value="ascending">A-Z</option>
                <option value="descending">Z-A</option>
            </select>
        </div>
    );
}

function TransactionTable({ filteredTransactions, onEdit, onDelete }) {
    const transactionRows = filteredTransactions.map(t => {
        return (
            <TransactionRow
                key={t.id}
                transaction={t}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        );
    });

    return (
        <table>
            <TableHeader />
            <tBody>{transactionRows}</tBody>
        </table>
    );
}

function TableHeader() {
    return (
        <tHead>
            <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Category</th>
                <th>Date</th>
                <th>Action</th>
            </tr>
        </tHead>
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
            <td>{amount}</td>
            <td>{type}</td>
            <td>{category}</td>
            <td>{date}</td>
            <td>{actionButtons}</td>
        </tr>
    );
}

function FloatingButton({ onClick }) {
    return <button onClick={onClick}>+</button>;
}

function TransactionModal({ modal, onSave, onClose }) {
    const emptyTransaction = {
        title: "",
        amount: "",
        type: "EXPENSE",
        category: "OTHER",
        date: ""
    };

    return (
        <>
            <div className="modalOverlay">
                <div className="modalContainer">
                    <TransactionForm
                        modal={modal}
                        onSave={onSave}
                        onClose={onClose}
                        emptyTransaction={emptyTransaction}
                    />
                </div>
            </div>
        </>
    );
}

function TransactionForm({ modal, onSave, onClose, emptyTransaction }) {
    const [form, setForm] = useState(emptyTransaction);

    const initialForm = modal.transaction ?? emptyTransaction;
    useEffect(() => {
        setForm(initialForm);
    }, [initialForm]);

    function handleFormChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    return (
        <form>
            <div className="formGroup">
                <label htmlFor="type">Type:</label>
                <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={handleFormChange}
                >
                    <option value="INCOME">Income</option>
                    <option value="EXPENSE">Expense</option>
                </select>
            </div>
            <div className="formGroup">
                <label htmlFor="title">Title:</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={form.title}
                    onChange={handleFormChange}
                />
            </div>
            <div className="formGroup">
                <label htmlFor="amount">Amount:</label>
                <input
                    type="number"
                    id="amount"
                    name="amount"
                    value={form.amount}
                    onChange={handleFormChange}
                />
            </div>
            <div className="formGroup">
                <label htmlFor="category">Category:</label>
                <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                >
                    <option value="FOOD">FOOD</option>
                    <option value="INTERNET">INTERNET</option>
                </select>
            </div>
        </form>
    );
}

export default function App() {
    const [transactions, setTransactions] = useState(initialData);
    const [filter, setFilter] = useState({
        searchText: "",
        categoryBy: "ALL",
        sortBy: "newest"
    });
    const [modal, setModal] = useState({
        isOpen: false,
        mode: "",
        transaction: null
    });
    const filteredTransactions = filterTransactions(transactions, filter);
    const [totalIncome, totalExpense, balance, totalTransactions] =
        calculateSummary(transactions);

    // === EVENT HANDLER === \\
    function handleAddTransaction(transaction) {
        setTransactions(prev => [...prev, transaction]);
    }

    function handleEditTransaction(updatedTransaction) {
        setTransactions(prev =>
            prev.map(t => {
                if (t.id === updatedTransaction.id) {
                    return updatedTransaction;
                } else {
                    return t;
                }
            })
        );
    }

    function handleDeleteTransaction(transactionId) {
        setTransactions(prev => prev.filter(t => t.id !== transactionId));
    }

    function handleFilterChange(newFilter) {
        setFilter(prev => ({ ...prev, ...newFilter }));
    }

    function handleSaveTransaction(transaction) {
        if (modal.mode === "add") {
            handleAddTransaction(transaction);
        } else {
            handleEditTransaction(transaction);
        }
        setModal({ isOpen: false, mode: "", transaction: null });
    }

    return (
        <>
            <div className="app">
                <main className="container">
                    <Header />
                    <Summary
                        totalIncome={totalIncome}
                        totalExpense={totalExpense}
                        balance={balance}
                        totalTransactions={totalTransactions}
                    />
                    <SearchBar
                        searchText={filter.searchText}
                        onFilter={handleFilterChange}
                    />
                    <FilterBar
                        categoryBy={filter.categoryBy}
                        sortBy={filter.sortBy}
                        onFilter={handleFilterChange}
                    />
                    <TransactionTable
                        filteredTransactions={filteredTransactions}
                        onEdit={tx =>
                            setModal({
                                isOpen: true,
                                mode: "edit",
                                transaction: tx
                            })
                        }
                        onDelete={handleDeleteTransaction}
                    />
                    <FloatingButton
                        onClick={() =>
                            setModal({
                                isOpen: true,
                                mode: "add",
                                transaction: null
                            })
                        }
                    />
                    {modal.isOpen && (
                        <TransactionModal
                            onSave={handleSaveTransaction}
                            onClose={() =>
                                setModal({
                                    isOpen: false,
                                    mode: "",
                                    transaction: null
                                })
                            }
                            modal={modal}
                        />
                    )}
                </main>
            </div>
        </>
    );
}

const initialData = [
    {
        id: 1,
        type: "INCOME",
        title: "Gaji Kerja.",
        amount: 3000000,
        category: "SALARY",
        date: "2/7/2026"
    },
    {
        id: 2,
        type: "EXPENSE",
        title: "kuota 2gb/hari selama seminggu.",
        amount: 25000,
        category: "OTHER",
        date: "2/7/2026"
    },
    {
        id: 3,
        type: "EXPENSE",
        title: "biaya untuk makan hari ini.",
        amount: 25000,
        category: "FOOD",
        date: "2/7/2026"
    },
    {
        id: 4,
        type: "EXPENSE",
        title: "biaya untuk bahan bakar kendaraan.",
        amount: 20000,
        category: "TRANSPORT",
        date: "2/7/2026"
    }
];

// FUNCTION UTILITIES
function calculateSummary(transactions) {
    let totalIncome = 0;
    let totalExpense = 0;
    let balance;
    let totalTransactions = transactions.length;

    for (let t of transactions) {
        if (t.type === "INCOME") {
            totalIncome += t.amount;
        } else {
            totalExpense += t.amount;
        }
    }

    balance = totalIncome - totalExpense;

    return [totalIncome, totalExpense, balance, totalTransactions];
}

function filterTransactions(transactions, filter) {
    const { searchText, categoryBy, sortBy } = filter;

    let filteredTransactions = transactions.filter(t => {
        const cleanSearch = searchText.trim().toLowerCase();
        const matchesSearch =
            cleanSearch === ""
                ? true
                : t.title.toLowerCase().includes(cleanSearch);
        const matchesCategory =
            categoryBy === "ALL" ||
            t.category.toLowerCase() === categoryBy.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    filteredTransactions = [...filteredTransactions].sort((a, b) => {
        switch (sortBy) {
            case "newest":
                return b.id - a.id;
            case "oldest":
                return a.id - b.id;
            case "ascending":
                return a.id - b.id;
            case "descending":
                return b.id - a.id;
            default:
                return 0;
        }
    });

    return filteredTransactions;
}
