import github from './data/github-work.json';
import { achievements, winterRoles, identity } from './storyProfile.js';
export { github };
export function allWork(projects) {
  const featured = projects.map(p=>({...p, live:'/projects/'+p.slug.toLowerCase()+'/'}));
  const known = new Set(projects.map(p=>p.slug.toLowerCase()));
  const repos = github.repositories.filter(r=>!known.has(r.name.toLowerCase())).map(r=>({
    slug:'repo-'+r.name, name:r.name, tags:['Repositories'],
    description:r.description || `Public ${r.language || 'source'} repository on my GitHub.`,
    spotlight:(r.description || `Explore the source and development history of ${r.name} on GitHub.`)+(r.archived?' This repository is archived.':''),
    repository:r.url, live:null,
  }));
  const prs = github.mergedPullRequests.map(p=>({
    slug:'pr-'+p.repository+'-'+p.number, name:`${p.repository} #${p.number}`,
    tags:['Merged PRs',p.repository.startsWith('amritkang165/')?'Own repositories':'Upstream'],
    description:p.title, spotlight:`${p.title}. Merged ${p.mergedAt?.slice(0,10) || ''} in ${p.repository}.`,
    repository:p.url, codeLabel:'view merged PR', live:null,
  }));
  const roles = [
    {name:'Software engineering · Grabware',description:'Software development and forward deployed engineering internship. Managed hosting and deployment for 15+ production PHP websites, helped migrate services to MERN, and worked on data flows and integration tests.',tags:['Engineering'],live:'/experience/'},
    {name:'Events Lead · Ignite Room',description:'Helped organize three back-to-back TinyFish hackathons in Bengaluru, coordinating venues, volunteers, speakers, and partners.',tags:['Events'],live:'/experience/',image:'/images/events/tinyfish-amrit.jpeg'},
    {name:'Bengaluru organizer · Sunbeam',description:'Led the Bengaluru edition of Hack Club’s all-girls hackathon at Scaler, working on planning, outreach, logistics, and the learning experience.',tags:['Events'],live:'/experience/',image:'/images/events/sunbeam-community.jpeg'},
    {name:'Hospitality coordinator · Meta AI hackathon',description:'Helped with participant check-ins, queries, schedules, and on-ground coordination at Scaler.',tags:['Events'],live:identity.linkedin},
    {name:'Content developer · Yugaantar ’25',description:'Contributed as a content developer for Yugaantar ’25 at Scaler School of Technology.',tags:['Events'],live:identity.linkedin},
    ...achievements.filter(a=>a.title.includes('Core member')||a.title.includes('Winter of Code Social')).map(a=>({name:a.title,description:a.line,image:a.image,imageAlt:a.caption,tags:['Community'],live:'/achievements/'})),
    ...winterRoles.map(a=>({name:a.title,description:a.line,image:a.image,imageAlt:a.caption,tags:['Community'],live:'/achievements/'})),
    ...achievements.filter(a=>a.title.startsWith('Top ')||a.title.startsWith('First Commit')).map(a=>({name:a.title,description:a.line,image:a.image,imageAlt:a.caption,tags:['Hackathons'],live:a.url})),
  ].map((r,i)=>({...r,slug:'role-'+i,imageAlt:r.imageAlt||r.name}));
  return [...featured,...repos,...prs,...roles];
}
