import { useEffect, useState } from "react";
import "./App.css";
import Form from "./components/form";
import CardList from "./components/cardList";
import { formatMoney, newIdFor, normalize, readExpenses, toCents, validateExpense, writeExpenses } from "./expenses";

function App() {
  const [list, setList] = useState(readExpenses);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [notice, setNotice] = useState('');
  useEffect(() => { setStorageAvailable(writeExpenses(list)); }, [list]);
  const editingItem = editingId === null ? null : list.find(item => item.id === editingId);
  const total = list.reduce((sum, item) => sum + toCents(item.data), 0);
  const visible = list.filter(item => item.data.title.toLowerCase().includes(query.trim().toLowerCase()));

  function save(data) {
    if (validateExpense(data)) return false;
    const clean = normalize(data);
    setList(previous => editingId !== null ? previous.map(item => item.id === editingId ? {...item, data: clean} : item) : [{data: clean, id: newIdFor(previous)}, ...previous]);
    setNotice(editingId !== null ? 'Expense updated.' : 'Expense added.');
    setEditingId(null);
    return true;
  }
  function deleteItem(id) {
    setList(previous => previous.filter(item => item.id !== id));
    if (id === editingId) setEditingId(null);
    setNotice('Expense deleted.');
  }
  return <main className="ledger">
    <header className="ledger-header"><p className="ledger-kicker">REACT EXPENSE TRACKER</p><h1>Expense cards</h1><p>Record, review and update everyday expenses. Your entries stay in this browser.</p><span className="ledger-storage">{storageAvailable ? 'Local storage enabled' : 'Storage unavailable — changes are temporary'}</span></header>
    <section className="ledger-stats" aria-label="Expense summary"><article><span>Total recorded</span><strong>{formatMoney(total)}</strong></article><article><span>Expenses</span><strong>{list.length}</strong></article><article><span>Average expense</span><strong>{formatMoney(list.length ? Math.round(total / list.length) : 0)}</strong></article></section>
    <div className="ledger-layout"><Form listData={save} editingItem={editingItem} cancelEditing={() => setEditingId(null)}/>
      <section className="ledgerlist"><div className="ledger-toolbar"><div><h2>Expense history</h2><span>{visible.length} of {list.length} entries</span></div><label htmlFor="expense-search">Search <input id="expense-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find an expense"/></label></div><p className="ledger-notice" role="status">{notice}</p><CardList listData={visible} deleteItem={deleteItem} editItem={setEditingId} hasExpenses={list.length > 0}/></section>
    </div>
    <footer>Local educational project · no account or external data upload</footer>
  </main>;
}

export default App;
