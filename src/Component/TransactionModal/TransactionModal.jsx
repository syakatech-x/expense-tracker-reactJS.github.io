import { useState, useEffect } from "react";
import {
    getTodayDate,
    categories,
    useStateContext,
    useStateDispatchContext
} from "../TransactionContext/TransactionContext.jsx";
import "./TransactionModal.css";

export default function TransactionModal({ nextIdRef }) {
    const emptyTransaction = {
        title: "",
        amount: "",
        type: "EXPENSE",
        category: "OTHER",
        date: getTodayDate()
    };

    return (
        <>
            <div className="modalOverlay">
                <div className="modalContainer">
                    <HeaderForm />
                    <TransactionForm
                        emptyTransaction={emptyTransaction}
                        nextIdRef={nextIdRef}
                    />
                </div>
            </div>
        </>
    );
}

function HeaderForm() {
    const modal = useStateContext().modal;
    const dispatch = useStateDispatchContext();

    return (
        <>
            <header className="headerForm">
                <button onClick={() => dispatch({ type: "CLOSE_MODAL" })}>
                    Close
                </button>
                <h2>{modal.mode} Transaction</h2>
            </header>
        </>
    );
}

function TransactionForm({ emptyTransaction, nextIdRef }) {
    const modal = useStateContext().modal;
    const dispatch = useStateDispatchContext();
    const [form, setForm] = useState(emptyTransaction);
    const initialForm = modal.transaction ?? emptyTransaction;
    const currentCategory = categories[form.type];

    useEffect(() => {
        setForm(initialForm);
    }, [initialForm]);

    function handleFormChange(e) {
        const { name, value } = e.target;
        let newValue = value;

        if (name === "type") {
            setForm(prev => ({ ...prev, [name]: newValue, category: "OTHER" }));
            return;
        }

        if (name === "amount" && !value) {
            newValue = "";
        } else if (name === "amount" && value) {
            newValue = Number(value);
        }

        setForm(prev => ({ ...prev, [name]: newValue }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        const messages = {
            name: "Name is required",
            amount: "Minimum amount is 1000",
            date: "Date is required"
        };

        if (!form.title) return alert(messages.name);
        if (form.amount < 1000) return alert(messages.amount);
        if (!form.date) return alert(messages.date);

        dispatch({
            type: "SAVE_TRANSACTION",
            transaction: {
                ...form,
                id: modal.mode === "add" ? nextIdRef.current++ : form.id
            }
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="formGroup">
                <label htmlFor="type">Type:</label>
                <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={handleFormChange}
                    required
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
                    required
                    minLength={3}
                    maxLength={100}
                    placeholder="Masukkan judul transaksi disini..."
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
                    required
                    min={1}
                    placeholder="Masukkan nominal transaksi disini..."
                />
            </div>
            <div className="formGroup">
                <label htmlFor="category">Category:</label>
                <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                    required
                >
                    {currentCategory.map(c => {
                        return (
                            <option key={c.value} value={c.value}>
                                {c.label}
                            </option>
                        );
                    })}
                </select>
            </div>
            <div className="formGroup">
                <label htmlFor="date">Date:</label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={form.date}
                    onChange={handleFormChange}
                    required
                    max={getTodayDate()}
                />
            </div>
            <FormActions />
        </form>
    );
}

function FormActions() {
    const modal = useStateContext().modal;
    const dispatch = useStateDispatchContext();
    const submitButtonText = modal.mode === "add" ? "Add" : "Save";

    return (
        <div className="FormActions">
            <button
                type="button"
                onClick={() => dispatch({ type: "CLOSE_MODAL" })}
            >
                Cancel
            </button>
            <button type="submit">{submitButtonText}</button>
        </div>
    );
}
