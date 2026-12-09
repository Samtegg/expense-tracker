import { Text } from "react-native";
import ExpensesOutput from "../components/ExpensesOutput/ExpensesOutput";
import { useExpense } from "../store/expense-context";
import { getDateMinusDays } from "../util/date";

function RecentExpenses(){
    const {expenses} = useExpense();
    const recentExpenses = expenses.filter((expense) => {
        const today = new Date();
        const date7DaysAgo = getDateMinusDays(today, 7);

        return expense.date >= date7DaysAgo && expense.date <= today
    })

    return <ExpensesOutput expenses={recentExpenses} expensesPeriod="Last 7 Days" 
    fallback="No expenses registered for the last 7 days"
    />
}

export default RecentExpenses;