function transactionsReducer(transactions, action) {
    switch (action.type) {
        case "": {
            return;
        }
        default: {
            throw Error(`Unknown action: ${action.type}`);
        }
    }
}

// INITIAL DATA
export const initialData = [
    {
        id: 1,
        type: "INCOME",
        title: "Gaji Kerja.",
        amount: 3000000,
        category: "SALARY",
        date: "2026-06-26"
    },
    {
        id: 2,
        type: "EXPENSE",
        title: "kuota 2gb/hari selama seminggu.",
        amount: 25000,
        category: "INTERNET",
        date: "2026-06-26"
    },
    {
        id: 3,
        type: "EXPENSE",
        title: "biaya untuk makan hari ini.",
        amount: 25000,
        category: "FOOD",
        date: "2026-06-26"
    },
    {
        id: 4,
        type: "EXPENSE",
        title: "biaya untuk bahan bakar kendaraan.",
        amount: 20000,
        category: "TRANSPORT",
        date: "2026-06-26"
    }
];

// DATA CATEGORIES
export const categories = {
    ALL: [
        { value: "SALARY", label: "Salary" },
        { value: "FREELANCE", label: "Freelance" },
        { value: "BUSINESS", label: "Business" },
        { value: "INVESTMENT", label: "Investment" },
        { value: "BONUS", label: "Bonus" },
        { value: "GIFT", label: "Gift" },
        { value: "FOOD", label: "Food" },
        { value: "TRANSPORT", label: "Transport" },
        { value: "SHOPPING", label: "Shopping" },
        { value: "HEALTH", label: "Health" },
        { value: "EDUCATION", label: "Education" },
        { value: "ENTERTAINMENT", label: "Entertainment" },
        { value: "BILLS", label: "Bills" },
        { value: "OTHER", label: "Other" }
    ],
    INCOME: [
        { value: "SALARY", label: "Salary" },
        { value: "FREELANCE", label: "Freelance" },
        { value: "BUSINESS", label: "Business" },
        { value: "INVESTMENT", label: "Investment" },
        { value: "BONUS", label: "Bonus" },
        { value: "GIFT", label: "Gift" },
        { value: "OTHER", label: "Other" }
    ],
    EXPENSE: [
        { value: "FOOD", label: "Food" },
        { value: "TRANSPORT", label: "Transport" },
        { value: "SHOPPING", label: "Shopping" },
        { value: "HEALTH", label: "Health" },
        { value: "EDUCATION", label: "Education" },
        { value: "ENTERTAINMENT", label: "Entertainment" },
        { value: "BILLS", label: "Bills" },
        { value: "OTHER", label: "Other" }
    ]
};

// FUNCTION UTILITIES
export function calculateSummary(transactions) {
    let totalIncome = 0;
    let totalExpense = 0;
    let balance = 0;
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

export function filterTransactions(transactions, filter) {
    const { searchText, typeBy, categoryBy, sortBy } = filter;

    let filteredTransactions = transactions.filter(t => {
        const cleanSearch = searchText.trim().toLowerCase();
        const matchesSearch =
            cleanSearch === ""
                ? true
                : t.title.toLowerCase().includes(cleanSearch);
        const matchesType =
            typeBy === "ALL" || t.type.toLowerCase() === typeBy.toLowerCase();
        const matchesCategory =
            categoryBy === "ALL" ||
            t.category.toLowerCase() === categoryBy.toLowerCase();

        return matchesSearch && matchesType && matchesCategory;
    });

    filteredTransactions = [...filteredTransactions].sort((a, b) => {
        switch (sortBy) {
            case "newest":
                return b.id - a.id;
            case "oldest":
                return a.id - b.id;
            case "ascending":
                return a.title.localeCompare(b.title);
            case "descending":
                return b.title.localeCompare(a.title);
            default:
                return 0;
        }
    });

    return filteredTransactions;
}

export function formatNumber(number) {
    const formatedNumber = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);

    return formatedNumber;
}

export function formatDate(date) {
    const [year, month, day] = date.split("-");
    const formatedDate = `${day}/${month}/${year}`;

    return formatedDate;
}

export function getTodayDate() {
    return new Date().toISOString().split("T")[0];
}
