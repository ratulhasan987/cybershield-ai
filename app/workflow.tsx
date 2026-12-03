'use client';

import { useEffect, useState } from 'react';
import { modules } from './data';
import type { ModuleId, Screen } from './data';
import { Icon } from './icons';

type Step = { title: string; text: string; icon: string };
const step = (title: string, text: string, icon: string): Step => ({ title, text, icon });
const flows: Record<ModuleId, Step[]> = {
  cybershield: [step('Share a sample', 'Paste a fictional message or URL.', 'grid'), step('Check patterns', 'Local rules look for configured warning signals.', 'activity'), step('Understand risk', 'Review the score and matching reasons.', 'alert'), step('Take action', 'Read safety guidance or submit a private demo report.', 'shield')],
  safecampus: [step('Describe an incident', 'Choose a category and enter a fictional description.', 'users'), step('Submit privately', 'Create a local demo case and choose referral consent.', 'lock'), step('Review priority', 'A simulated case officer assigns a priority.', 'activity'), step('Track support', 'Review the case stage and consent-based support workflow.', 'check')],
  sme: [step('Review controls', 'Answer questions about your fictional business.', 'building'), step('Measure gaps', 'Weighted rules identify missing security controls.', 'activity'), step('Prioritize fixes', 'Review the score and suggested remediation.', 'alert'), step('Plan improvements', 'Mark remediation tasks in the local checklist.', 'check')],
  fraudlens: [step('Select a payment', 'Choose a synthetic transaction from the table.', 'grid'), step('Check signals', 'Review amount, device and transaction frequency rules.', 'activity'), step('Understand risk', 'Inspect the illustrative score and warning reasons.', 'alert'), step('Review outcome', 'Record a simulated analyst review.', 'check')],
  securehealth: [step('Select an event', 'Choose a fictional access log without patient data.', 'heart'), step('Check policy', 'Compare role, action and timing against demo rules.', 'lock'), step('Review signals', 'Inspect the potential access-policy violation.', 'alert'), step('Record review', 'Mark the synthetic event as reviewed.', 'check')],
  trustcart: [step('Enter listing', 'Paste a fictional shopping offer and optional URL.', 'cart'), step('Check patterns', 'Inspect configured offer and payment warning signals.', 'activity'), step('Review risk', 'Read the illustrative score and explanations.', 'alert'), step('Shop cautiously', 'Review safety advice or create a private demo report.', 'shield')],
  bankrescue: [step('Explore assets', 'Inspect a fictional bank and its dependency graph.', 'building'), step('Assess risk', 'Review transparent asset risk rules.', 'activity'), step('Simulate incident', 'Choose a scenario and model potential dependency impact.', 'alert'), step('Plan recovery', 'Review backup checks, prerequisite order and human approval.', 'shield'), step('Export report', 'Download a fictional incident summary.', 'check')],
};

export default function Workflow({ go, initial = 'cybershield', compact = false }: { go: (screen: Screen) => void; initial?: ModuleId; compact?: boolean }) {
  const [selected, setSelected] = useState<ModuleId>(initial);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  const steps = flows[selected];
  useEffect(() => {
    if (!playing) return;
    if (reducedMotion) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (current >= steps.length - 1) setPlaying(false);
      else setCurrent(current + 1);
    }, 1650);
    return () => window.clearTimeout(timer);
  }, [playing, current, steps.length, reducedMotion]);
  function choose(id: ModuleId) {
    setSelected(id);
    setPlaying(false);
    setCurrent(0);
  }
  return (
    <section id={compact ? undefined : 'how-it-works'} className={`workflow ${compact ? 'workflow-compact' : ''}`} aria-label="Illustrated solution workflow">
      <div className="workflow-heading">
        <div><div className="eyebrow">GUIDED WALKTHROUGH</div><h2>{compact ? 'How this solution works' : 'From risk to response'}</h2><p className="muted">Follow a sample journey. No actual analysis is running here.</p></div>
        <div className="workflow-controls">
          {!compact && <select aria-label="Choose a workflow" value={selected} onChange={e => choose(e.target.value as ModuleId)}>{modules.map(m => <option value={m.id} key={m.id}>{m.name}</option>)}</select>}
          <button className="secondary" type="button" onClick={() => { if (reducedMotion) { setPlaying(false); setCurrent(i => (i + 1) % steps.length); } else if (playing) setPlaying(false); else { if (current === steps.length - 1) setCurrent(0); setPlaying(true); } }}>{playing ? 'Pause' : current === steps.length - 1 ? 'Replay' : reducedMotion ? 'Next step' : 'Play flow'} <Icon name={playing ? 'clock' : 'arrow'} size={16}/></button>
        </div>
      </div>
      <div className="workflow-track" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => <button key={`${selected}-${i}`} type="button" aria-current={i === current ? 'step' : undefined} className={`workflow-step ${i === current ? 'is-current' : ''} ${i < current ? 'is-past' : ''}`} onClick={() => { setCurrent(i); setPlaying(false); }}><span className="workflow-icon"><Icon name={s.icon} size={24}/></span><span className="workflow-step-number">Step {i + 1}</span><strong>{s.title}</strong><small>{s.text}</small>{i < steps.length - 1 && <span aria-hidden="true" className="workflow-connector"/>}</button>)}
      </div>
      <div className="workflow-bottom"><div className="workflow-progress" role="progressbar" aria-label="Walkthrough progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1}><i style={{ width: `${(current + 1) / steps.length * 100}%` }}/></div><span>Step {current + 1} of {steps.length}</span>{!compact && <button className="textbutton" onClick={() => go(selected)}>Try this solution <Icon name="arrow" size={15}/></button>}</div>
    </section>
  );
}
