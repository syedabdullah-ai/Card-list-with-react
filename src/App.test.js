import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';
import { validateExpense } from './expenses';
beforeEach(() => localStorage.clear());
function add(title, price, date) {
  fireEvent.change(screen.getByLabelText('Title'), {target:{value:title}});
  fireEvent.change(screen.getByLabelText('Price (USD)'), {target:{value:price}});
  fireEvent.change(screen.getByLabelText('Date'), {target:{value:date}});
  fireEvent.click(screen.getByRole('button',{name:'Add expense'}));
}
test('adds a current-year decimal expense, persists, edits and deletes', () => {
  const view=render(<App/>);
  add('Bus fare','15.25','2026-12-29');
  expect(screen.getByRole('heading',{name:'Bus fare'})).toBeInTheDocument();
  expect(screen.getAllByText('$15.25')).toHaveLength(3);
  view.unmount();render(<App/>);
  fireEvent.click(screen.getByRole('button',{name:'Edit Bus fare'}));
  fireEvent.change(screen.getByLabelText('Price (USD)'),{target:{value:'17.50'}});
  fireEvent.click(screen.getByRole('button',{name:'Update expense'}));
  expect(screen.getAllByText('$17.50')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button',{name:'Delete Bus fare'}));
  expect(screen.getByText('No expenses yet')).toBeInTheDocument();
});
test('deleting the entry being edited clears the edit form', () => {
  render(<App/>);add('Tea','2.50','2026-12-29');
  fireEvent.click(screen.getByRole('button',{name:'Edit Tea'}));
  fireEvent.click(screen.getByRole('button',{name:'Delete Tea'}));
  expect(screen.getByLabelText('Title')).toHaveValue('');
  expect(screen.getByRole('button',{name:'Add expense'})).toBeInTheDocument();
});
test('validates whitespace, amount, and invalid dates', () => {
  expect(validateExpense({title:'   ',price:'2',date:'2026-12-29'})).toMatch(/title/);
  expect(validateExpense({title:'Tea',price:'1.001',date:'2026-12-29'})).toMatch(/price/);
  expect(validateExpense({title:'Tea',price:'5.25',date:'2026-02-30'})).toMatch(/date/);
});
test('search finds entries without changing totals', () => {
  render(<App/>);add('Tea','2.50','2026-12-29');add('Bus fare','7.50','2026-12-29');
  fireEvent.change(screen.getByRole('searchbox'),{target:{value:'bus'}});
  expect(screen.getByRole('heading',{name:'Bus fare'})).toBeInTheDocument();
  expect(screen.queryByRole('heading',{name:'Tea'})).not.toBeInTheDocument();
  expect(screen.getByText('$10.00')).toBeInTheDocument();
});
