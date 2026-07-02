import {useState} from 'react';

function App(){
  const[expenses, setExpenses]=useState([])
  const[name, setName]=useState('')
  const[amount, setAmount]=useState('')

  const addExpense=()=>{
    if(name.trim()=='' || amount==='')return;
    const newExpense={
      id:Date.now(),
      name:name.trim(),
      amount:Number(amount)
    }
    setExpenses([...expenses, newExpense])
    setName('')
    setAmount('')

  }

  const deleteExpense=(id)=>{
    setExpenses(expenses.filter(expense=>expense.id!==id))
  }

  return(
    <div className="App">
      <h1>Expense Tracker</h1>
      <input type="text" placeholder="Expense Name" value={name} onChange={(e)=>setName(e.target.value)}/>
      <input type="number" placeholder="Amount" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
      <button onClick={addExpense}>Add Expense</button>
      <p>Total Expenses:{expenses.length}</p>
      <p>Total Spent:${expenses.reduce((total,expenses)=>total+expenses.amount,0)}</p>
      <ul>
        {expenses.map((expenses)=>(
          <li key={expenses.id}>
            {expenses.name}-${expenses.amount}
            <button onClick={()=>deleteExpense(expenses.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;