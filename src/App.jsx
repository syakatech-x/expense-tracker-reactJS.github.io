import { useState, useRef } from "react";
import Header from "./Component/Header/Header.jsx";
import Summary from "./Component/Summary/Summary.jsx";
import SearchBar from "./Component/SearchBar/SearchBar.jsx";
import FilterBar from "./Component/FilterBar/FilterBar.jsx";
import TransactionTable from "./Component/TransactionTable/TransactionTable.jsx";
import TransactionModal from "./Component/TransactionModal/TransactionModal.jsx";
import FloatingButton from "./Component/FloatingButton/FloatingButton.jsx";
import { filterTransactions, calculateSummary, initialData } from "./Component/TransactionContext/TransactionContext.jsx";
import "./App.css";

export default function App() {
    const [transactions, setTransactions] = useState(initialData);
    const [filter, setFilter] = useState({
        searchText: "",
        typeBy: "ALL",
        categoryBy: "ALL",
        sortBy: "newest"
    });
    const [modal, setModal] = useState({
        isOpen: false,
        mode: "",
        transaction: null
    });
    const nextIdRef = useRef(5);
  
    const filteredTransactions = filterTransactions(transactions, filter);
    const [totalIncome, totalExpense, balance, totalTransactions] =
        calculateSummary(transactions);

    // === EVENT HANDLER === \\
    function handleAddTransaction(transaction) {
        const newTransaction = {
            id: nextIdRef.current++,
            ...transaction
        };
        setTransactions(prev => [...prev, newTransaction]);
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
        if (modal.mode === "Add") {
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
                        typeBy={filter.typeBy}
                        categoryBy={filter.categoryBy}
                        sortBy={filter.sortBy}
                        onFilter={handleFilterChange}
                        filter={filter}
                    />
                    <TransactionTable
                        filteredTransactions={filteredTransactions}
                        onEdit={tx =>
                            setModal({
                                isOpen: true,
                                mode: "Edit",
                                transaction: tx
                            })
                        }
                        onDelete={handleDeleteTransaction}
                    />
                    <FloatingButton
                        onClick={() =>
                            setModal({
                                isOpen: true,
                                mode: "Add",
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

