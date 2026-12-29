import {memo} from 'react'
import {T} from '../i18n'

function About(){
  return (
    <section id="about" className="ab">
      <T as="h2" k="a_h" className="rv">BEYOND THE HANDLE.</T>
      <div className="glass rv">
        <T as="p" k="a1">I’m Mohamed Saber, known professionally as Eleven. At 16, I explore how intelligent models, connected devices, and operating systems behave under pressure.</T>
        <T as="p" k="a2">My focus is AI model security, AI red teaming, LLM security, IoT security, smart systems penetration testing, ethical hacking, and vulnerability research.</T>
        <T as="p" k="a3">I approach security with a researcher’s mindset: map the system, question its assumptions, and document what can make it safer.</T>
        <T as="p" k="a4">Alongside security research and Linux analysis, I currently work in Marketing — building communication skills that help technical ideas reach people.</T>
      </div>
    </section>
  )
}

export default memo(About)
