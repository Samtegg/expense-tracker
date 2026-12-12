import { Text } from "react-native";
import ExpensesOutput from "../components/ExpensesOutput/ExpensesOutput";
import { useExpense } from "../store/expense-context";
import { getDateMinusDays } from "../util/date";
import { useEffect, useState } from "react";
import { fetchExpenses } from "../util/https";
import LoadingOverlay from "../components/UI/LoadingOverlay";
import ErrorOverlay from "../components/UI/ErrorOverlay";

function RecentExpenses(){
    const [isFetching, setIsFetching] = useState(true)
    const [error, setError] = useState()

    const {expenses, setExpenses} = useExpense();



    useEffect(() => {
        async function getExpenses() {
            setIsFetching(true);
            try {
                const expenses = await fetchExpenses();
                setExpenses(expenses);

            } catch (error) {
                setError('Could not fetch expenses')
            }
     
         
            setIsFetching(false);
       
        }

        getExpenses();
    }, [])

    function errorHandler(){
        setError(null)
    }

    if(error && !isFetching){
        return <ErrorOverlay message={error} onConfirm={errorHandler} />
    }

        if(isFetching){
        return <LoadingOverlay />
    }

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