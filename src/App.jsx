import { useState, useReducer, useRef } from "react";
import Header from "./Component/Header/Header.jsx";
import Summary from "./Component/Summary/Summary.jsx";
import SearchBar from "./Component/SearchBar/SearchBar.jsx";
import FilterBar from "./Component/FilterBar/FilterBar.jsx";
import TransactionTable from "./Component/TransactionTable/TransactionTable.jsx";
import TransactionModal from "./Component/TransactionModal/TransactionModal.jsx";
import FloatingButton from "./Component/FloatingButton/FloatingButton.jsx";
import {
    filterTransactions,
    calculateSummary,
    transactionsReducer,
    initialData
} from "./Component/TransactionContext/TransactionContext.jsx";
import "./App.css";

export default function App() {
    const [state, dispatch] = useReducer(transactionsReducer, initialData);
    const nextIdRef = useRef(5);

    const filteredTransactions = filterTransactions(
        state.transactions,
        state.filter
    );
    const [totalIncome, totalExpense, balance, totalTransactions] =
        calculateSummary(state.transactions);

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
                        searchText={state.filter.searchText}
                        dispatch={dispatch}
                    />
                    <FilterBar
                        dispatch={dispatch}
                        filter={state.filter}
                    />
                    <TransactionTable
                        filteredTransactions={filteredTransactions}
                        dispatch={dispatch}
                    />
                    <FloatingButton dispatch={dispatch} />
                    {state.modal.isOpen && (
                        <TransactionModal
                            dispatch={dispatch}
                            modal={state.modal}
                            nextIdRef={nextIdRef}
                        />
                    )}
                </main>
            </div>
        </>
    );
}
