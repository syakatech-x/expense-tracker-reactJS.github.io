import { formatNumber } from  "../TransactionContext/TransactionContext.jsx";

export default function Summary({ totalIncome, totalExpense, balance, totalTransactions }) {
    const summaryData = [
        {
            text: "Income",
            data: totalIncome
        },
        {
            text: "Expense",
            data: totalExpense
        },
        {
            text: "Balance",
            data: balance
        },
        {
            text: "Total Transaction",
            data: totalTransactions
        }
    ];

    const summaryCards = summaryData.map(sc => {
        return (
            <SummaryCard
                key={sc.text}
                text={sc.text}
                data={sc.data}
                summaryData={summaryData}
            />
        );
    });

    return <>{summaryCards}</>;
}

function SummaryCard({ data, text, summaryData }) {
    const formatedData =
        text !== summaryData[summaryData.length - 1].text
            ? formatNumber(data)
            : data;

    return <h4>{`${text}: ${formatedData}`}</h4>;
}