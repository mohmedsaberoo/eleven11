import {memo,useState} from 'react'
import {T} from '../i18n'
import {store} from '../store'

const SK=[
  ['Python','Rust','Go'],
  ['Linux','Operating Systems Analysis','Linux Kernel Analysis'],
  ['AI Model Security','AI Red Teaming','LLM Security','IoT Security','Smart Systems Pentesting','Ethical Hacking','Vulnerability Research']
]
const TABS=[['s1','PROGRAMMING LANGUAGES'],['s2','SYSTEMS & ANALYSIS'],['s3','SECURITY FOCUS']]

function Skills(){
  const [tab,setTab]=useState(0)
  const pick=i=>{setTab(i);store.tab=i}
  return (
    <section id="skills">
      <T as="h2" k="s_h" className="rv">THE TECHNICAL CORE.</T>
      <T as="p" k="s_hint" className="hint mono">SELECT A CATEGORY TO EXPLORE</T>
      <div className="tabs" role="tablist">
        {TABS.map(([k,en],i)=><T key={k} as="button" k={k} className="btn" role="tab" aria-selected={tab===i} onClick={()=>pick(i)}>{en}</T>)}
      </div>
      <div className="chips glass" aria-live="polite">
        {SK[tab].map((c,i)=><span key={tab+c} className="chip" style={{animationDelay:i*60+'ms'}}>{c}</span>)}
      </div>
    </section>
  )
}

export default memo(Skills)
