import type { ReactNode } from 'react';
import styles from './DataTable.module.css';

/** A ruled table with equal columns. The first cell of each row is its header. */
export default function DataTable({
  caption,
  columns,
  rows,
}: {
  /** Announced to screen readers; not shown. */
  caption: string;
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <table className={styles.table}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col" className={styles.head}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r}>
            {row.map((cell, c) =>
              c === 0 ? (
                <th key={c} scope="row" className={styles.cell}>
                  {cell}
                </th>
              ) : (
                <td key={c} className={styles.cell}>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
