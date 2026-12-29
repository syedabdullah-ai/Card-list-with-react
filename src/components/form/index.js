import styles from "./index.module.css";
import { useState, useEffect } from "react";
import { validateExpense } from "../../expenses";
const blank = () => ({title: "", price: "", date: ""});

export default function Form({ listData, editingItem, cancelEditing }) {
  const [data, setData] = useState(blank);
  const [error, setError] = useState('');
  useEffect(() => { setData(editingItem ? {...editingItem.data} : blank());setError(''); }, [editingItem]);
  function handleChange(event) {
    const {name, value} = event.target;
    setData(previous => ({...previous, [name]: value}));
    setError('');
  }
  function handleSubmit(event) {
    event.preventDefault();
    const message = validateExpense(data);
    if (message) {setError(message);return;}
    if (listData(data)) {setData(blank());setError('');}
  }
  return <form className={styles.form} onSubmit={handleSubmit} noValidate>
    <p className="ledger-kicker">NEW ENTRY</p><h2>{editingItem ? 'Edit expense' : 'Add an expense'}</h2>
    <label htmlFor="expense-title">Title</label><input id="expense-title" name="title" type="text" required minLength={2} maxLength={50} placeholder="e.g. Groceries" value={data.title} onChange={handleChange}/>
    <label htmlFor="expense-price">Price (USD)</label><input id="expense-price" name="price" type="number" inputMode="decimal" required min="0.01" max="5000" step="0.01" placeholder="0.00" value={data.price} onChange={handleChange}/>
    <label htmlFor="expense-date">Date</label><input id="expense-date" name="date" type="date" required value={data.date} onChange={handleChange}/>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <button className={styles.primary} type="submit">{editingItem ? 'Update expense' : 'Add expense'}</button>
    {editingItem && <button className={styles.cancel} type="button" onClick={cancelEditing}>Cancel edit</button>}
  </form>;
}
