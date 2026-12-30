import SectionHeader from './SectionHeader';
import styles from './ResourcesSection.module.css';

const templates = [
  {
    num: '01',
    label: 'Customer Interview template',
    href: 'https://www.figma.com/board/GVLBzadNoAVsp62kBdg1ZE/Customer-Interview-Template?node-id=0-1&t=P3Q6pA6Zhu5rwQNb-1',
  },
  {
    num: '02',
    label: 'Stakeholder Interview template',
    href: 'https://www.figma.com/board/XknDNApLjw6EwCz4am0UK4/Stakeholder-Interview-Template?node-id=0-1&t=ygdRjDiQyAbQYmWU-1',
  },
  {
    num: '03',
    label: 'Activity Planning template',
    href: 'https://www.figma.com/board/7i0zBQ7hWIBM8VS5WzQzUm/Activity-Planner-template',
  },
  {
    num: '04',
    label: 'Feature Discussion template',
    href: 'https://www.figma.com/board/pHTOnnNXSrqizrcO9JiEY7/Feature-Discussion-Template',
  },
  {
    num: '05',
    label: 'Customer Journey template',
    href: 'https://www.figma.com/board/77gww9fI1vSi77JYUnxvAU/Customer-Journey-template?node-id=0-1&t=TCzc9X4mnmoFhZGo-1',
  },
  { num: '06', label: 'Persona template', href: null },
  { num: '07', label: 'Usability Test Planning template', href: null },
];

export default function ResourcesSection() {
  return (
    <section className={styles.section} id="resources">
      <div className={`container ${styles.inner}`}>
        <SectionHeader label="RESOURCES" />
        <div className={styles.columns}>
          <div className={styles.intro}>
            <h2 className={styles.heading}>For Discovery</h2>
            <p className={styles.body}>
              These are some of the resources I use to gather the data to help
              me, the dev team, and stakeholders make informed decisions. These
              templates are for collaborative exercises — you&apos;re welcome to
              use them with your design team, developers, and business
              stakeholders.
            </p>
          </div>
          <div className={styles.grid}>
            {templates.map((t) =>
              t.href ? (
                <a
                  key={t.num}
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cellActive}
                >
                  <span className={styles.num}>{t.num}</span>
                  <span className={styles.linkLabel}>{t.label}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <div key={t.num} className={styles.cell}>
                  <span className={styles.comingSoon}>Coming Soon</span>
                  <span className={styles.num}>{t.num}</span>
                  <span className={styles.mutedLabel}>{t.label}</span>
                </div>
              ),
            )}
            <div className={styles.emptyCell} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
