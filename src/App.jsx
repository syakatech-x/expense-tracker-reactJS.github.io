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
    initialData,
    StateContext,
    StateDispatchContext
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
            <StateContext value={state}>
                <StateDispatchContext value={dispatch}>
                    <div className="app">
                        <main className="container">
                            <Header />
                            <Summary
                                totalIncome={totalIncome}
                                totalExpense={totalExpense}
                                balance={balance}
                                totalTransactions={totalTransactions}
                            />
                            <SearchBar />
                            <FilterBar />
                            <TransactionTable
                                filteredTransactions={filteredTransactions}
                            />
                            <FloatingButton />
                            {state.modal.isOpen && (
                                <TransactionModal nextIdRef={nextIdRef} />
                            )}
                        </main>
                    </div>
                </StateDispatchContext>
            </StateContext>
        </>
    );
}
