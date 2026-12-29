import {memo} from 'react'
import {T} from '../i18n'

function Training(){
  return (
    <section id="training">
      <T as="h2" k="t_h" className="rv">CURRENTLY LEARNING.</T>
      <T as="p" k="t_d" className="lead rv">CCIP and CCNP are currently in progress, alongside hands-on research into AI model security, Linux analysis, operating systems, and connected devices. These are active learning paths, not earned certifications.</T>
      <div className="tr">
        <div className="glass rv"><span className="mono">01</span><T as="b" k="t1">CCIP — Currently studying</T></div>
        <div className="glass rv"><span className="mono">02</span><T as="b" k="t2">CCNP — Currently studying</T></div>
        <div className="glass rv"><span className="mono">03</span><T as="b" k="t3">AI model security research</T></div>
        <div className="glass rv"><span className="mono">04</span><T as="b" k="t4">Linux and operating-system analysis</T></div>
        <div className="glass rv"><span className="mono">05</span><T as="b" k="t5">IoT and smart systems security</T></div>
        <div className="glass rv"><span className="mono">06</span><T as="b" k="t6">Ethical testing and vulnerability research</T></div>
      </div>
    </section>
  )
}

export default memo(Training)
