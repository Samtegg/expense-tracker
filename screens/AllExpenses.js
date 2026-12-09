import { Text, View } from "react-native";
import ExpensesOutput from "../components/ExpensesOutput/ExpensesOutput";
import { useExpense } from "../store/expense-context";

function AllExpenses(){
    const {expenses} = useExpense(); 
    return <ExpensesOutput expenses={expenses} expensesPeriod="Total" 
      fallback="No registered expenses found"
    />
}

export default AllExpenses;

