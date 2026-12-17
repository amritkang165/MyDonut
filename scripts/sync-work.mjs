import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const api = (args) => JSON.parse(execFileSync('gh', ['api', ...args], {encoding:'utf8'}));
const repos = api(['--paginate', '--slurp', 'users/amritkang165/repos?per_page=100&sort=updated']).flat();
let prs = [], total = 0;
for(let page=1; ; page++) {
  const result = api(['-X','GET','search/issues','-f','q=is:pr is:merged author:amritkang165','-f','per_page=100','-f',`page=${page}`]);
  if(result.incomplete_results) throw new Error('GitHub returned incomplete results');
  total=result.total_count; prs.push(...result.items);
  if(prs.length>=total) break;
  if(!result.items.length || page>=10) throw new Error('Could not retrieve all merged PRs');
}
const snapshot={updatedAt:new Date().toISOString().slice(0,10), mergedPullRequests:prs.map(p=>({title:p.title,url:p.html_url,number:p.number,repository:p.repository_url.split('/repos/')[1],mergedAt:p.pull_request.merged_at})), repositories:repos.filter(r=>!r.fork).map(r=>({name:r.name,description:r.description,url:r.html_url,language:r.language,archived:r.archived}))};
writeFileSync(new URL('../src/data/github-work.json',import.meta.url),JSON.stringify(snapshot,null,2)+'\n');
console.log(`${snapshot.repositories.length} repositories; ${prs.length} merged pull requests`);
