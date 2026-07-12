import { useState, useEffect } from 'react';
import { getTodayDate, categories } from "../TransactionContext/TransactionContext.jsx";

export default function TransactionModal({ modal, onSave, onClose }) {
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
                    <HeaderForm modal={modal} onClose={onClose} />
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

function HeaderForm({ modal, onClose }) {
    return (
        <>
            <header className="headerForm">
                <button onClick={onClose}>Close</button>
                <h2>{modal.mode} Transaction</h2>
            </header>
        </>
    );
}

function TransactionForm({ modal, onSave, onClose, emptyTransaction }) {
    const [form, setForm] = useState(emptyTransaction);
    const initialForm = modal.transaction ?? emptyTransaction;
    const currentCategory = categories[form.type];

    useEffect(() => {
        setForm(initialForm);
    }, [initialForm]);

    function handleFormChange(e) {
        const { name, value } = e.target;
        let newValue = value;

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

        onSave(form);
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
            <FormActions
                modal={modal}
                form={form}
                onSave={onSave}
                onClose={onClose}
            />
        </form>
    );
}

function FormActions({ modal, form, onClose, onSave }) {
    const submitButtonText = modal.mode === "Add" ? "Add" : "Save";

    return (
        <div className="FormActions">
            <button type="button" onClick={onClose}>
                Cancel
            </button>
            <button type="submit">{submitButtonText}</button>
        </div>
    );
}
