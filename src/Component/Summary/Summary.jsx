import { formatNumber } from "../TransactionContext/TransactionContext.jsx";
import "./Summary.css";

export default function Summary({
    totalIncome,
    totalExpense,
    balance,
    totalTransactions
}) {
    const summaryData = [
        {
            text: "Income",
            data: totalIncome,
            dataColor: "lightgreen",
            emoji: "💰"
        },
        {
            text: "Expense",
            data: totalExpense,
            dataColor: "red",
            emoji: "💸"
        },
        {
            text: "Balance",
            data: balance,
            dataColor: "blue",
            emoji: "🏦"
        },
        {
            text: "Total Transaction",
            data: totalTransactions,
            dataColor: "grey",
            emoji: "🧾"
        }
    ];

    const summaryCards = summaryData.map(sc => {
        return (
            <SummaryCard
                key={sc.text}
                text={sc.text}
                data={sc.data}
                dataColor={sc.dataColor}
                emoji={sc.emoji}
                summaryData={summaryData}
            />
        );
    });

    return <div className="summaryCards">{summaryCards}</div>;
}

function SummaryCard({ data, text, dataColor, emoji, summaryData }) {
    const formatedData =
        text !== summaryData[summaryData.length - 1].text
            ? formatNumber(data)
            : data;

    return (
        <div className="card" data-color={dataColor}>
            <h4>
                {text}:<br />
                {formatedData}
                {emoji}
            </h4>
        </div>
    );
}
