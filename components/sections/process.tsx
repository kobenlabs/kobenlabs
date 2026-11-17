import { LayerStack } from '@/components/brand/layer-stack'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { processSteps } from '@/content/home'

export function ProcessSection() {
  return (
    <section className="section process-section" id="process" data-section-name="Process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-heading section-heading--split"><div><Eyebrow>Our approach</Eyebrow><h2 id="process-title">From idea<br />to <em>impact.</em></h2></div><p>Make progress visible, keep the right people involved, and build confidence one step at a time.</p></div>
        <Reveal delay={0.06}>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article key={step.number} className="process-step">
                <div className="process-step-top"><LayerStack size="sm" layers={index + 1} /><span>{step.number}</span></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {index < processSteps.length - 1 && <span className="process-connector" aria-hidden="true" />}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
