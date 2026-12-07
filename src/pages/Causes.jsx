import React from 'react';
import PageHero from '../components/PageHero';

const CAUSES_DATA = [
  {
    id: 'child-care',
    title: 'Holistic Care for Children',
    sdg: 'SDG 4: Quality Education',
    sdgColor: 'gold',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-one.jpg',
    defaultAmount: 1500,
    problem: 'Hundreds of rural schools face foundational learning deficits, inadequate library access, and lack of stimulating educational aids.',
    solution: 'SCT conducts pedagogy development, provides child-centric workbooks, establishes reading corners in primary schools, and organizes Olympiads and Science Congresses across Odisha.',
    impact: 'Reaching over 20,00,000 students across 24,000 schools in 15 districts through evidence-based learning recovery.'
  },
  {
    id: 'health-nutrition',
    title: 'Health & Nutrition Causes',
    sdg: 'SDG 3: Good Health & Well-Being',
    sdgColor: 'primary',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-two.jpg',
    defaultAmount: 1000,
    problem: 'Chronic malnutrition, anemia, and preventable infections disproportionately impair children’s cognitive development in backward blocks.',
    solution: 'Focusing on SDG 3, the Trust conducts health screening camps, distributes nutritional micro-supplements, and provides maternal and child health education in partnership with local healthcare centers.',
    impact: 'Regular health camps covering remote tribal hamlets with direct nutritional intervention for anemic school children.'
  },
  {
    id: 'livelihood',
    title: 'Livelihood & Capacity Building',
    sdg: 'SDG 10: Reduced Inequalities',
    sdgColor: 'gold',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-three.jpg',
    defaultAmount: 2500,
    problem: 'Lack of market linkages, limited vocational skills, and climate volatility leave vulnerable households vulnerable to debt traps.',
    solution: 'Driven by SDG 10, SCT facilitates community self-help groups (SHGs), promotes sustainable agri-allied enterprises, and imparts financial literacy to build family resilience.',
    impact: 'Supporting hundreds of rural families with micro-enterprise coaching and sustainable livelihood models.'
  },
  {
    id: 'women-empowerment',
    title: 'Women Empowerment',
    sdg: 'SDG 5: Gender Equality',
    sdgColor: 'primary',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-4.jpg',
    defaultAmount: 2000,
    problem: 'Gender parity in rural education and leadership remains a challenge, leaving adolescent girls vulnerable to early dropout.',
    solution: 'In all its institutions, SCT guarantees equal rights, STEM scholarships for girls, reproductive health awareness, and vocational tailoring / handicraft training for women.',
    impact: 'Encouraging girl scholars in science and mathematics, plus economic independence programs for rural mothers.'
  },
  {
    id: 'skill-dev',
    title: 'Skill & Entrepreneurship Development',
    sdg: 'SDG 8: Decent Work & Economic Growth',
    sdgColor: 'gold',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-5.jpg',
    defaultAmount: 3000,
    problem: 'A massive youth demographic requires vocational training and technological exposure to succeed in modern industries.',
    solution: 'Working in tandem with Skill Development Institutes (SDI) and technical universities, SCT designs market-driven trade workshops, digital literacy bootcamps, and career mentoring.',
    impact: 'Direct youth counseling, exposure visits to premier manufacturing and IT facilities, and vocational training.'
  },
  {
    id: 'environment',
    title: 'Environment, Technology & Sustainability',
    sdg: 'SDG 11 & 13: Climate Action',
    sdgColor: 'primary',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-6.jpg',
    defaultAmount: 1000,
    problem: 'Rising temperatures, loss of green cover, and climate disasters threaten coastal ecosystems and agricultural communities.',
    solution: 'SCT leads statewide afforestation drives, solar energy adoption in rural schools, climate change awareness circles, and eco-friendly waste management practices.',
    impact: 'Thousands of native saplings planted in school compounds and sustainable solar lighting installations in rural centers.'
  },
  {
    id: 'wash',
    title: 'Water, Sanitation & Hygiene (WASH)',
    sdg: 'SDG 6: Clean Water & Sanitation',
    sdgColor: 'gold',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-7.jpg',
    defaultAmount: 2500,
    problem: 'Unsafe drinking water and inadequate school toilets lead to recurring illness and high absenteeism among adolescent girls.',
    solution: 'Guiding factor of SDG 6: SCT constructs and repairs child-friendly school toilets, installs bio-sand water filters, and conducts hygiene and handwashing demonstrations.',
    impact: 'Over 50+ rural schools supported with safe potable water systems and clean sanitary facilities.'
  },
  {
    id: 'relief',
    title: 'Emergency Relief & Calamity Response',
    sdg: 'SDG 1 & 2: Zero Hunger & No Poverty',
    sdgColor: 'primary',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-8.jpg',
    defaultAmount: 5000,
    problem: 'Odisha’s coastal geography makes it perpetually vulnerable to severe cyclones, storm surges, and seasonal river floods.',
    solution: 'SCT maintains a rapid disaster task force providing cooked meals, dry rations, solar lanterns, tarpaulins, medical kits, and post-disaster educational material replacements.',
    impact: 'Immediate ground response during catastrophic cyclones (Fani, Amphan, Yaas) aiding over 15,000 distress-hit families.'
  }
];

export default function Causes() {
  return (
    <div className="causes-page animate-fade-in">
      <PageHero
        tag="UN Sustainable Development Goals"
        title="What We Do &amp;"
        highlight="Thematic Interventions"
        subtitle="Addressing grassroots challenges through 8 interconnected humanitarian and educational causes guided by the United Nations SDGs."
        breadcrumbs={[{ label: 'What We Do' }]}
      />

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '32px' }}>
            {CAUSES_DATA.map((cause) => (
              <div key={cause.id} id={cause.id} className="cause-card" style={{ border: '1px solid rgba(15,23,42,0.08)' }}>
                <div className="cause-img-box">
                  <img src={cause.image} alt={cause.title} />
                  <span className={`cause-sdg-tag ${cause.sdgColor}`}>{cause.sdg}</span>
                </div>

                <div className="cause-body">
                  <h3 className="cause-title" style={{ fontSize: '1.35rem' }}>{cause.title}</h3>
                  
                  <div style={{ marginBottom: '14px' }}>
                    <strong style={{ fontSize: '0.82rem', color: 'var(--primary-800)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>The Challenge:</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: '1.5' }}>{cause.problem}</p>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <strong style={{ fontSize: '0.82rem', color: 'var(--accent-600)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SCT Intervention:</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: '1.5' }}>{cause.solution}</p>
                  </div>

                  <div style={{ background: 'var(--primary-50)', padding: '10px 14px', borderRadius: '6px', borderLeft: '3px solid var(--primary-500)', marginTop: 'auto' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--primary-900)' }}>
                      <i className="fa-solid fa-chart-line" style={{ marginRight: '6px', color: 'var(--primary-600)' }}></i>
                      Impact: {cause.impact}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
