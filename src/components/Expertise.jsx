import {memo,useEffect,useState} from 'react'
import {AnimatePresence,m} from 'framer-motion'
import {T,useT} from '../i18n'
import {store} from '../store'

const X=[
  ['e1t','e1d','AI MODEL SECURITY','Understanding attack surfaces, model behavior, safety boundaries, and risk in intelligent systems.'],
  ['e2t','e2d','AI RED TEAMING','Authorized adversarial testing of AI models and intelligent systems to expose weaknesses.'],
  ['e3t','e3d','LLM SECURITY','Studying LLM risks, output safety, prompt attacks, and secure model-assisted workflows.'],
  ['e4t','e4d','IOT SECURITY','Analyzing connected devices, communication interfaces, and data paths in smart environments.'],
  ['e5t','e5d','SMART SYSTEMS PENTESTING','Exploring the relationship between software and hardware through authorized security testing.'],
  ['e6t','e6d','ETHICAL HACKING & VULNERABILITY RESEARCH','Technical investigation, responsible testing, and vulnerability analysis to improve systems.']
]

function Expertise(){
  const tt=useT(),[sel,setSel]=useState(-1)
  useEffect(()=>{store.onSelect=setSel;return()=>{store.onSelect=null;store.sel=-1;store.hov=-1}},[])
  const pick=i=>{const n=sel===i?-1:i;store.sel=n;setSel(n)}
  const cur=sel>=0?X[sel]:null
  return (
    <section id="expertise">
      <T as="h2" k="e_h" className="rv">SIX FIELDS.<br/>ONE RESEARCH MINDSET.</T>
      <T as="p" k="e_hint" className="hint mono">SELECT A FIELD OR OBJECT TO EXPLORE</T>
      <div id="stage" className="stage" aria-hidden="true"/>
      <div className="xd glass" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.div key={sel} className="xdi" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
            {cur?<><span className="mono n">0{sel+1}</span><h3>{tt(cur[0],cur[2])}</h3><p>{tt(cur[1],cur[3])}</p></>:<T as="p" k="e_idle" className="xidle">Choose a field or an object to see its description.</T>}
          </m.div>
        </AnimatePresence>
      </div>
      <div className="xsel">
        {X.map((x,i)=><button key={i} type="button" className="xb" aria-pressed={sel===i} onClick={()=>pick(i)} onMouseEnter={()=>{store.hov=i}} onFocus={()=>{store.hov=i}} onMouseLeave={()=>{store.hov=-1}} onBlur={()=>{store.hov=-1}}>
          <span className="mono">0{i+1}</span><b>{tt(x[0],x[2])}</b>
        </button>)}
      </div>
    </section>
  )
}

export default memo(Expertise)
