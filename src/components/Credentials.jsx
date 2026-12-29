import {memo} from 'react'
import {T} from '../i18n'

const CERTIFICATES=[
  {title:'CISCO CERTIFIED SUPPORT TECHNICIAN — CYBERSECURITY',infoKey:'cert1',info:'Cisco • Certified 28 December 2026',href:'/WhatsApp_Image_2026-12-28_at_10.01.13_AM.jpeg'},
  {title:'SECURITY AND CONNECTIVITY SUPPORT',infoKey:'cert2',info:'Cisco Networking Academy / Ministry of Education-Giza (SP) • 12 October 2026 • Cert ID bdb9668a-0fd3-4f70-9f89-7184a1e1076e',href:'/Security_and_Connectivity_Support_certificate_mohmedsaberooou-gmail-com_bdb9668a.pdf'},
  {title:'OPERATING SYSTEMS SUPPORT',infoKey:'cert3',info:'Cisco Networking Academy / Ministry of Education-Giza (SP) • 12 October 2026 • Cert ID 5da6cc20-0fca-469f-b15c-1f85da42e21e',href:'/Operating_Systems_Support_certificate_mohmedsaberooou-gmail-com_5da6cc20-0fca-46.pdf'},
  {title:'ENDPOINT SECURITY',infoKey:'cert4',info:'Cisco Networking Academy / Ministry of Education-Giza (SP) • 12 October 2026 • Cert ID 78f46d76-d532-481e-8659-aa136c0a231d',href:'/Endpoint_Security_certificate_mohmedsaberooou-gmail-com_78f46d76-d532-481e-8659-aa136c0a231d.pdf'},
  {title:'CS50X — INTRODUCTION TO COMPUTER SCIENCE',infoKey:'cert5',info:'Harvard University / CS50 • Completed 2026',href:'/CS50x.pdf'}
]

function Credentials(){
  return (
    <section id="credentials" className="cr">
      <T as="h2" k="c_h" className="rv">DOCUMENTED CERTIFICATIONS.</T>
      {CERTIFICATES.map(cert=><div className="row glass rv" key={cert.title}><h3>{cert.title}</h3><T as="p" k={cert.infoKey}>{cert.info}</T><T as="a" k="view" className="bd ok" href={cert.href} target="_blank" rel="noopener">VIEW CERTIFICATE</T></div>)}
    </section>
  )
}

export default memo(Credentials)
