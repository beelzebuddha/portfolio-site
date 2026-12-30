import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import Lightbox from '../../components/Lightbox';
import CaseStudyHero from '../../components/case-study/CaseStudyHero';
import StatCards from '../../components/case-study/StatCards';
import FactStrip from '../../components/case-study/FactStrip';
import Aside from '../../components/case-study/Aside';
import RuledList from '../../components/case-study/RuledList';
import DataTable from '../../components/case-study/DataTable';
import EndCTA from '../../components/case-study/EndCTA';
import OrgChart45 from './components/OrgChart45';
import OrgChart450 from './components/OrgChart450';
import styles from './page.module.css';

const JOURNEY_MAPS_URL =
  'https://www.figma.com/board/b8hWl6qmDhqAwQiVZqcMcE/Customer-Journey-example?node-id=0-1&t=OEHxS8l1rTj6EEKW-1';

const JOURNEY_MAPS = {
  src: '/images/dev-insights/journey-maps.png',
  width: 3336,
  height: 2098,
  alt: 'Two in-progress journey maps for a full-stack developer, one for interface registration and one for dataset registration. Pain points cluster in the preparation and submission stages.',
};

export const metadata: Metadata = {
  title:
    'Dev Insights: The data created the mandate for a standing research practice — Kevin B. Doyle',
  description:
    'How I founded a developer research program at Fannie Mae, grew its panel from 45 to 450 developers, and gave leadership the evidence that influenced division-wide OKRs.',
};

/** Rail label + claim headline on the left, the story on the right. */
function ClaimSection({
  id,
  label,
  claim,
  surface = false,
  rail,
  after,
  children,
}: {
  id: string;
  label: string;
  claim: ReactNode;
  /** --surface background instead of --bg. */
  surface?: boolean;
  /** Extra content under the claim, in the rail. */
  rail?: ReactNode;
  /** Full-width content below both columns. */
  after?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className={
        surface ? `${styles.section} ${styles.bgSurface}` : styles.section
      }
      aria-labelledby={id}
    >
      <div className={`container ${styles.inner} ${styles.sectionTight}`}>
        <div className={styles.railRow}>
          <div className={styles.rail}>
            <p className={styles.railLabel}>{label}</p>
            <h2 id={id} className={styles.claim}>
              {claim}
            </h2>
            {rail}
          </div>
          <div className={styles.story}>{children}</div>
        </div>
        {after}
      </div>
    </section>
  );
}

export default function DevInsightsPage() {
  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <CaseStudyHero
          breadcrumb="Dev Insights"
          company="FANNIE MAE"
          category="RESEARCH LEADERSHIP"
          title="The data created the mandate for a standing research practice"
          dek="Fannie Mae’s technology division had no reliable way to hear from its developers. We were building resources for them without solid, current input. I started small, with 45 developers helping us prioritize features and shape designs. Leadership saw it work, and we grew to 450 developers and a quarterly survey that heavily influenced division-wide OKRs."
          tags={['Experience strategy', 'Research ops', 'Developer experience']}
          aside={
            <StatCards
              groups={[
                {
                  title: 'What I built',
                  cards: [
                    {
                      label: 'Panel growth',
                      value: '45 → 450',
                      spokenValue: '45 to 450',
                      note: 'Reaching about 1\u00a0in\u00a07 developers',
                    },
                    {
                      label: 'Response rate',
                      value: '93%',
                      note: 'On our panel’s pilot survey. Earlier division-wide surveys drew under 10%.',
                    },
                  ],
                },
                {
                  title: 'What improved',
                  cards: [
                    {
                      label: 'Deep work',
                      value: '+12%',
                      note: 'Developers’ ratings of their focus time, April to July 2026',
                    },
                    {
                      label: 'Build and test',
                      value: '+12.5%',
                      note: 'Developers’ ratings of building and testing code, April to July 2026',
                    },
                  ],
                },
              ]}
            />
          }
        />

        <FactStrip
          asDescriptionList
          facts={[
            { label: 'ROLE', value: 'Founder and Lead, Dev Insights' },
            {
              label: 'ORGANIZATION',
              value: 'Fannie Mae, Enterprise Developer Experience',
            },
            {
              label: 'POPULATION',
              value: '3,000+ developers across 6 technology orgs',
            },
            {
              label: 'TIMELINE',
              value: (
                <>
                  Spring 2024 – Aug 2026
                  <br />
                  Research program
                </>
              ),
            },
          ]}
        />

        <ClaimSection
          id="the-problem"
          label="The problem"
          claim="We were building for ourselves, not for our 3,000+ developers"
        >
          <p className={styles.lede}>
            Some portfolios ran their own surveys, and others went on intuition.
            On my team, we built what we thought developers needed.
          </p>
          <p>
            Chassis CodeGen showed the cost of building without outside
            feedback. We had no analytics, and when usage dipped, we had no way
            to ask why.
          </p>
          <p>
            That was the user problem: developers had no voice in the tools they
            had to use. Underneath it sat an organizational problem. Leaders had
            no evidence to decide where developer-experience investment should
            go.
          </p>
        </ClaimSection>

        <ClaimSection
          id="where-we-started"
          label="Where we started"
          claim="The organization had data everywhere and research nowhere"
          surface
        >
          <p className={styles.lede}>
            In spring 2024, Fannie Mae had no formal research practice for
            developers – not yet. Fannie had many data scientists and analysts,
            but they sat inside their own silos and rarely shared what they
            learned. Developer feedback came through three weak channels:
          </p>
          <RuledList
            fill="bg"
            items={[
              {
                lead: 'A yearly org survey',
                text: 'that wasn’t focused on developers',
              },
              {
                lead: 'Ad hoc surveys,',
                text: 'run by some teams and never repeated',
              },
              {
                lead: 'Support tickets,',
                text: 'which only showed what had already broken',
              },
            ]}
          />
          <p>
            The first org-wide developer-experience survey came later, in summer
            2024, run with Gartner. Of about 2,200 developers invited, 210
            responded: roughly 9.5%. The survey was solid, but with so few
            responses, we couldn’t trust it to represent our developers.
          </p>
        </ClaimSection>

        <ClaimSection
          id="the-mandate"
          label="The mandate"
          claim="I built the panel before I had permission"
          rail={<OrgChart45 />}
        >
          <p className={styles.lede}>
            I went by “it’s better to ask for forgiveness than permission.” My
            manager agreed to bring in a designer from Marketing &amp;
            Communications, and I handed my general design work to him. That
            freed me to build a voice-of-customer program.
          </p>
          <p>
            I asked designers, product managers and team leads which developers
            they worked well with. Then I asked those developers the same
            question, and kept following the thread. I characterized each
            panelist in one spreadsheet using Active Directory data, interviews
            and focus groups. It recorded front-end, back-end or full-stack
            preference; IDE; tenure; experience; assets supported; and reporting
            chain.
          </p>
          <p>
            That spreadsheet drew attention, first inside the Enterprise
            Developer Experience team, then outside it.{' '}
            <strong>The data created the mandate.</strong> When the organization
            needed someone to support its Gartner survey, my manager assigned me
            because of that developer data.
          </p>
        </ClaimSection>

        <ClaimSection
          id="the-research"
          label="The research"
          claim="Conversations came first, because a survey can’t ask a follow-up"
          surface
        >
          <p className={styles.lede}>
            The program’s questions grew with its mandate:
          </p>
          <RuledList
            fill="bg"
            items={[
              {
                lead: 'Phase 1 (2024–2025), for our own team:',
                text: 'Why aren’t developers using the products we build for them?',
              },
              {
                lead: 'Phase 2 (Oct 2025 onward), for the division’s OKRs:',
                text: 'What is limiting developer productivity and efficiency? How can we improve how developers find the information they need to work and stay focused?',
              },
            ]}
          />
          <p className={styles.lede}>
            Each question called for a different method:
          </p>
          <DataTable
            caption="Research questions and the methods used to answer them"
            columns={['What we needed to know', 'How we found out']}
            rows={[
              [
                'Why aren’t developers using what we build?',
                'Interviews, focus groups and empathy sessions, design reviews with cognitive walkthroughs',
              ],
              [
                'Where does the work around the code slow down?',
                'Journey and service mapping, priority card sorting',
              ],
              [
                'What limits productivity across the division?',
                'Quarterly DX Snapshot, DX Studies deep-dive surveys',
              ],
              [
                'Which AI tools are worth buying?',
                'Pilot assessments with the panel',
              ],
            ]}
          />
          <p>
            In Phase 1, I ran 1:1 interviews, focus groups and empathy sessions,
            and design reviews with cognitive walkthroughs. I chose conversation
            over surveys for two reasons. Survey response rates were low, and a
            survey can’t change course when a developer says something
            unexpected. The conversations then gave us what we needed to write
            better surveys and build personas, journey maps and service maps.
          </p>
          <p>
            Each session had a facilitator and an observer. I facilitated; our
            product manager and production team manager observed and took notes.
            We debriefed after every session, coded findings in spreadsheets,
            and used ChatGPT to help analyze the data.
          </p>
          <p>
            <strong>What we found first:</strong> “full-stack” hid real
            differences. Leadership treated 3,000+ developers as one group. From
            the first interviews, and later in the surveys and the Snapshot, I
            asked developers which area of development they preferred. The
            answers split by role, tooling and experience, and each group needed
            different things.
          </p>
        </ClaimSection>

        <ClaimSection
          id="the-instrument"
          label="The instrument"
          claim={
            <>
              A 9.5% response rate wasn’t evidence. <em>93% was.</em>
            </>
          }
        >
          <p className={styles.lede}>
            When the division needed a standing measure of developer experience,
            we evaluated the DX Intelligence Platform. Its main selling point
            was a response rate above 90%. After the Gartner survey’s 9.5%, that
            was the deciding factor.
          </p>
          <p>
            We tested the claim before buying. The October 2025 pilot Snapshot
            reached a 93% response rate. The decision belonged to the VP of the
            Developer Platform portfolio, and that participation rate won him
            over. He approved a limited-seat license, and Dev Insights became
            permanent at 450 developers. The rate held: 93.5% in the first
            quarterly Snapshot in April 2026, and 92% in July.
          </p>
          <p>
            The two surveys weren’t a like-for-like test. One went to about
            2,200 developers, while the other went to a panel we had recruited
            and stayed in touch with. That relationship was the point.
          </p>
          <p>
            The license capped the panel size, and I sampled to fill it well. I
            used ChatGPT to sort the organization’s data and find the strongest
            candidates from teams in every org, so the panel reached about 1 in
            7 developers across all six.
          </p>
        </ClaimSection>

        <ClaimSection
          id="the-panel"
          label="The panel"
          claim="Two tiers: 45 champions for depth, 450 participants for reach"
          surface
          after={<OrgChart450 />}
        >
          <p className={styles.lede}>
            The original 45 came by referral. That got us engaged developers
            fast, but referral sampling favors the visible and well-connected,
            and many teams had no voice. Growing to 450 gave us insight that
            better represented our 3,000+ developers.
          </p>
          <p>
            I kept all 45 and made them <strong>Champions</strong>. They
            encouraged their teams to take the Snapshot, found developers for
            studies, raised pain points from their teams, and stayed our first
            call for interviews, focus groups and design reviews.
          </p>
          <p>
            Leaders acted as advocates. They shared their goals for developer
            experience, gave us access to their developers, and attended monthly
            updates. Developers gave about five hours a month. We ran everything
            through a dedicated Teams channel, monthly check-ins and weekly
            office hours.
          </p>
        </ClaimSection>

        <ClaimSection
          id="the-developers-journey"
          label="The developer’s journey"
          claim="The slowest workflows ran outside the code"
          surface
          after={
            <>
              <figure className={styles.figure}>
                <Lightbox
                  src={JOURNEY_MAPS.src}
                  alt={JOURNEY_MAPS.alt}
                  width={JOURNEY_MAPS.width}
                  height={JOURNEY_MAPS.height}
                >
                  <div
                    className={styles.mapFrame}
                    style={{
                      aspectRatio: `${JOURNEY_MAPS.width}/${JOURNEY_MAPS.height}`,
                    }}
                  >
                    <Image
                      src={JOURNEY_MAPS.src}
                      alt={JOURNEY_MAPS.alt}
                      fill
                      className={styles.mapImage}
                      sizes="(min-width: 1240px) 1080px, (min-width: 900px) calc(100vw - 80px), calc(100vw - 40px)"
                      quality={90}
                    />
                  </div>
                </Lightbox>
                <figcaption className={styles.caption}>
                  In-progress Service Map/Customer Journey
                </figcaption>
              </figure>
              <p className={styles.lede}>
                <a
                  href={JOURNEY_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.featureLink}
                >
                  View Customer Journey in FigJam{' '}
                  <span aria-hidden="true">→</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </>
          }
        >
          <p className={styles.lede}>
            I mapped two registration processes that every data-producing team
            had to complete: interface registration (ICR) and dataset
            registration (DSET). The maps followed a developer through six or
            seven stages, from awareness to continuous improvement. Each stage
            had six layers: steps, pain points, positive points, frontstage,
            backstage and support. We invited people from the teams who owned
            those processes to build the maps with us, and ran priority card
            sorts together.
          </p>
          <RuledList
            fill="bg"
            items={[
              'Developers entered every field of the source-to-target mapping by hand.',
              'Preparing and submitting ran as a loop, four to five times per registration. Errors came back in about an hour, and most were formatting errors.',
              'Developers resubmitted spreadsheets they had already submitted, because earlier submissions were hard to find.',
              'Some integration patterns needed three separate requests.',
              'Developers asked for one interface to select mappings and generate the request.',
            ]}
          />
          <p>
            That request became the foundation of the developer platform the
            organization began building near the end of my time at Fannie Mae.
          </p>
        </ClaimSection>

        <ClaimSection
          id="prioritization"
          label="Prioritization"
          claim="Six areas fell below benchmark. I put two in front of leadership."
        >
          <p className={styles.lede}>
            The first quarterly Snapshot, in April 2026, flagged six areas below
            the industry P75 benchmark: deep work, build and test,
            documentation, cross-team collaboration, code review, and change
            confidence. Six priorities would have meant none, so I led with two.
          </p>
          <p>
            I chose them on two criteria: how far each fell below P75, and how
            much developers said it mattered. Deep work and build and test led
            on both. The other four stayed in the data and the research
            repository, out of the headline. We followed up with DX Studies
            deep-dive surveys on the areas that needed the most attention.
          </p>
          <p>
            The choice reframed the leadership conversation from “developer
            productivity” to “developer focus.” Developers weren’t failing at
            their jobs. Meetings, tool switching and slow feedback loops were
            keeping them from doing them.
          </p>
        </ClaimSection>

        <ClaimSection
          id="how-the-research-was-used"
          label="How the research was used"
          claim="Leaders stopped waiting for slides and queried the research themselves"
        >
          <p className={styles.lede}>
            Decision-makers used the research through three channels:
          </p>
          <RuledList
            fill="bg"
            items={[
              {
                lead: 'Readouts to the VP’s leadership team,',
                text: 'the Principals, Directors and Senior Directors of the Developer Platform portfolio',
              },
              {
                lead: 'Monthly updates',
                text: 'with leader advocates',
              },
              {
                lead: 'A self-serve AI research assistant.',
                text: 'I built a ChatGPT project holding the developer spreadsheet, personas, journey and service maps, every Snapshot and deep-dive study, and our branded presentation and document templates. I wrote its instructions so all the generated documentation came out consistent. It let me produce readouts quickly, and the VP and his leadership team used it to query the research directly.',
              },
            ]}
          />
          <p>
            Teams also used the research without me. Developers could comment on
            Snapshot questions and come back to add or like comments. Some team
            leads used those threads to start their own improvement
            conversations with their teams. The most active threads matched the
            areas the division most needed to improve.
          </p>
          <p>
            The findings heavily influenced division-wide OKRs. Leadership wrote
            them, using Snapshot results as the evidence base. We also ran pilot
            assessments of AI coding tools with the panel. Budget was tight, so
            we tested what to buy against business needs and developer needs
            before committing.
          </p>
        </ClaimSection>

        <ClaimSection
          id="the-outcomes"
          label="The outcomes"
          claim="In one quarter, deep work rose 12% and build and test 12.5%"
        >
          <p className={styles.lede}>
            From the April to the July 2026 Snapshot, our 450-person panel
            reported:
          </p>
          <DataTable
            caption="Results, the interventions behind them, and who led each one"
            columns={['Result', 'Intervention', 'Led by']}
            rows={[
              [
                <>
                  <strong>+12%</strong> deep work
                </>,
                'No Recurring Meeting Thursdays, a division-wide protected day',
                'Developer Platform team Senior Director',
              ],
              [
                <>
                  <strong>+12.5%</strong> build and test
                </>,
                'GitHub Copilot in VS Code and Codex, chosen through the AI tool pilot assessments',
                'Developer Platform team Principal',
              ],
            ]}
          />
          <p>
            I didn’t run these interventions. My part was the evidence that
            pointed to these two areas, the pilot assessments behind the tool
            choice, and the measurement that showed the change.
          </p>
          <Aside label="THE TRADEOFF">
            One cycle isn’t a trend. No survey wave can separate a protected
            Thursday or a new tool from everything else that happened that
            quarter. We’d want several more waves before calling either gain
            durable.
          </Aside>
          <p>
            <strong>Beyond the metrics, what lasted was the practice:</strong> a
            characterized two-tier panel, a quarterly measurement rhythm,
            journey maps that became a platform foundation, and leaders used to
            asking the research before deciding.
          </p>
        </ClaimSection>

        <ClaimSection
          id="strategy"
          label="Strategy"
          claim="Strategy meant deciding what we wouldn’t do"
        >
          <p className={styles.lede}>
            Dev Insights’ strategy came down to three choices, each defined by
            what it ruled out:
          </p>
          <RuledList
            fill="bg"
            items={[
              {
                lead: 'A standing panel, not one-off studies.',
                text: 'We built research capacity before the questions arrived. When a product team asked something, the right developers were already characterized and ready.',
              },
              {
                lead: 'Evidence before permission.',
                text: 'I didn’t wait for a mandate. I built the data that earned one.',
              },
              {
                lead: 'Representative, not convenient.',
                text: 'We turned down a survey that reached 9.5% of developers and moved off referral-only sampling. We chose an instrument and a panel because they better represented the division.',
              },
            ]}
          />
          <p>
            Together, these choices moved research from reactive to strategic.
            The program was <strong>proactive</strong> (a panel ready before
            questions were asked). It{' '}
            <strong>focused research on experience</strong> (journey maps of the
            work around the code). And it{' '}
            <strong>built organizational expertise</strong> (champions, team
            leads running their own threads, leaders querying the research). Its
            effect on the roadmap was influence rather than ownership:
            leadership wrote the OKRs, using our evidence.
          </p>
          <p>
            The tactics were the craft that carried the strategy: recruiting and
            characterizing panelists, facilitating sessions, synthesis, journey
            maps, deep-dive surveys, readout decks and the AI assistant. They
            mattered, but any of them could have been done differently. The
            three choices above could not.
          </p>
        </ClaimSection>

        <ClaimSection
          id="what-id-do-differently"
          label="What I’d do differently"
          claim="The program outgrew one person, and I should have said so sooner"
        >
          <p className={styles.lede}>
            The research worked. The outreach didn’t scale. Reaching a division
            of 3,000+ developers and their leaders takes steady, deliberate
            communication, and I ran it alongside my design work, without the
            time or the experience for outreach at that size.
          </p>
          <p>
            I also let findings bottleneck with my manager. I should have worked
            directly and regularly with the VP’s leadership team much earlier,
            rather than routing updates through one channel.
          </p>
          <p>
            My goal was to make the program important enough to earn a dedicated
            team. If I did it again, I’d make that request earlier and more
            specifically, starting with an outreach specialist. What I carry
            forward is the power of outreach: create places for people to talk,
            both live and on their own time, and tend them regularly.
          </p>
        </ClaimSection>

        <EndCTA current="/case-studies/dev-insights" />
      </main>
      <SiteFooter />
    </>
  );
}
