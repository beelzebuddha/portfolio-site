import styles from './StatCards.module.css';

export type StatCard = {
  label: string;
  value: string;
  /** Read out instead of `value` when the glyphs don't speak well ("45 → 450"). */
  spokenValue?: string;
  note: string;
};

export type StatGroup = { title: string; cards: StatCard[] };

/** Titled groups of stat cards for a case study hero. */
export default function StatCards({ groups }: { groups: StatGroup[] }) {
  return (
    <div className={styles.groups}>
      {groups.map((group) => (
        <div key={group.title} className={styles.group}>
          <p className={styles.title}>{group.title}</p>
          <dl className={styles.cards}>
            {group.cards.map((card) => (
              <div key={card.label} className={styles.card}>
                <dt className={styles.label}>{card.label}</dt>
                <dd className={styles.value}>
                  {card.spokenValue ? (
                    <>
                      <span aria-hidden="true">{card.value}</span>
                      <span className="sr-only">{card.spokenValue}</span>
                    </>
                  ) : (
                    card.value
                  )}
                </dd>
                <dd className={styles.note}>{card.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
