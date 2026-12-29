import styles from "./index.module.css";
import { formatMoney, toCents } from "../../expenses";

export default function CardList({ listData, deleteItem, editItem, hasExpenses }) {
  if (!listData.length) return <div className={styles.empty}><h3>{hasExpenses ? 'No matching expenses' : 'No expenses yet'}</h3><p>{hasExpenses ? 'Try a different search.' : 'Add your first expense using the form.'}</p></div>;
  return <div className={styles.listContainer}>
    {listData.map(({id, data}) => <article key={id} className={styles.card}>
      <div><h3>{data.title}</h3><p><time dateTime={data.date}>{new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(data.date + 'T00:00:00Z'))}</time></p></div>
      <strong>{formatMoney(toCents(data))}</strong>
      <div className={styles.buttonGroup}><button type="button" aria-label={'Edit ' + data.title} onClick={() => editItem(id)}>Edit</button><button type="button" aria-label={'Delete ' + data.title} className={styles.deleteBtn} onClick={() => deleteItem(id)}>Delete</button></div>
    </article>)}
  </div>;
}
