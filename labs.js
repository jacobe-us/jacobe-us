/* All scenarios use fictional local state. No requests or identity integrations. */
window.initLab = function initLab(id) {
  const root=document.getElementById('lab');
  if(!root) return;
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const btn=(key,label,on=null)=>`<button type="button" data-key="${key}" ${on===null?'':`aria-pressed="${on}"`}>${label}${on===null?'':key.startsWith('file')?(on?' · selected':''):on?': on':': off'}</button>`;
  const pick=(key,label,items,current)=>`<label>${label}<select data-key="${key}">${items.map(i=>`<option ${i===current?'selected':''}>${esc(i)}</option>`).join('')}</select></label>`;
  const details=(title,body)=>`<details><summary>${title}</summary>${body}</details>`;
  const note=(txt,bad=false)=>`<div class="flag ${bad?'warn':''}" role="status">${txt}</div>`;
  const events=items=>items.map((item,i)=>`<div class="event"><span>${String(i+1).padStart(2,'0')}</span>${item}</div>`).join('');
  const steps=items=>`<div class="steps">${items.map(i=>`<b>${i}</b>`).join(' → ')}</div>`;
  const table=(head,rows,active=-1)=>`<div class="scroll" tabindex="0" role="region" aria-label="Scroll table horizontally"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((row,i)=>`<tr class="${active===i?'active':''}">${row.map((v,j)=>j?`<td class="${v==='Allow'?'yes':''}">${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  let s={};
  // A logical topology. User-selected paths include a policy stage for internet traffic.
  const nodes=[
    ['Internet',2,0,'External services beyond the school.'],
    ['Firewall',2,1,'Routes traffic between zones and checks policy.'],
    ['Core switch',2,2,'Aggregates wired and wireless traffic.'],
    ['Access',1,3,'Connects classrooms and provides power to the access point.'],
    ['Wi-Fi AP',1,4,'Bridges managed wireless clients to their assigned segments.'],
    ['Staff laptop',0,5,'A teacher opens a web lesson.'],
    ['Chromebook',1,5,'A student signs into a class website.'],
    ['iPad',2,5,'A managed tablet downloads a lesson.'],
    ['Printer',0,2,'The monitoring service polls supply levels over SNMP.'],
    ['Display',0,4,'A wired classroom display loads an online resource.'],
    ['VM host',3,3,'Runs the directory and monitoring virtual machines in this simplified model.'],
    ['AD / DNS',3,4,'Answers internal name lookups and provides directory services.'],
    ['Monitor',3,2,'Collects device status and sends incident notifications.'],
    ['Web filter',1,1,'Checks outbound web requests against school policy.']
  ];
  const names=nodes.map(n=>n[0]);
  const web=[2,1,13,0], paths=[[0],[1,13,0],web,[3,...web],[4,3,...web],[5,4,3,...web],[6,4,3,...web],[7,4,3,...web],[12,10,2,1,2,3,8],[9,3,...web],[10,2,1,13,0],[5,4,3,2,1,2,10,11],[12,10,2,1,13,0],[13,0]];
  const segments={'Student':6,'Staff':5,'Tablets':7,'Print':8,'Servers':11,'Classroom':9,'Management':12};
  function school(key,value){
    s.node??=6; s.down??=-1;
    if(key==='segment'&&segments[value]!=null)s.node=segments[value];
    if(key==='device')s.node=names.indexOf(value);
    if(key?.startsWith('node'))s.node=Number(key.slice(4));
    if(key==='outage') s.down=names.indexOf(value);
    if(key==='repair')s.down=-1;
    if(key==='fail')s.down=s.down===s.node?-1:s.node;
    const p=paths[s.node], stop=p.indexOf(s.down), live=stop<0?p:p.slice(0,stop+1);
    const impacts=['Cloud lessons lose their uplink.','Cross-zone traffic and web access stop.','Access switches lose their upstream link.','Connected classrooms lose wired and wireless access.','Wireless clients disconnect. Wired links remain.','One teacher loses access.','One student loses access.','One tablet loses access.','Supply readings go stale.','One classroom loses its display.','Directory and monitoring VMs stop together.','Fresh directory lookups fail. Cached sessions may continue.','New outages can go unnoticed.','Web access stops under the assumed fail-closed rule.'];
    const xy=i=>[75+nodes[i][1]*151,38+nodes[i][2]*81];
    const edges=[[0,13],[13,1],[1,2],[2,3],[2,10],[3,4],[3,9],[3,8],[4,5],[4,6],[4,7],[10,11],[10,12]];
    const map=`<div><div class="scroll" tabindex="0" role="region" aria-label="School topology. Scroll horizontally to view all nodes."><svg class="chart map" viewBox="0 0 603 480" aria-label="School service paths. Select a device below or use the component list." role="group">
      ${edges.map(([i,j])=>{const hot=live.some((v,k)=>v===i&&live[k+1]===j||v===j&&live[k+1]===i);return `<line x1="${xy(i)[0]}" y1="${xy(i)[1]}" x2="${xy(j)[0]}" y2="${xy(j)[1]}" class="${hot?'signal':''}" stroke="${hot?'#007a69':'#94aaa9'}" stroke-width="${hot?5:2}" />`}).join('')}
      ${nodes.map(([name],i)=>`<g tabindex="0" role="button" data-key="node${i}" aria-label="${name}${i===s.down?', offline':''}" aria-pressed="${i===s.node}" transform="translate(${xy(i).join(' ')})"><rect x="-69" y="-24" width="138" height="48" rx="6" stroke="${i===s.node?'#102638':'#6d9292'}" stroke-width="${i===s.node?4:1}" fill="${s.down===i?'#9d410b':live.includes(i)?'#006c62':'white'}"/><text font-size="17" font-weight="600" fill="${live.includes(i)||s.down===i?'white':'#102638'}" y="6" text-anchor="middle">${s.down===i?'× ':''}${name}</text></g>`).join('')}</svg></div><div class="mapkey"><span>Selected route</span><span>Other devices</span></div></div>`;
    const outage=s.down;
    const failures=paths.filter(path=>path.includes(outage)).length;
    const blind=[2,10,12].includes(outage);
    const incident=outage<0?'':`<div class="stack well"><div class="lab-tag">Incident replay · ${names[outage]}</div><h3>${failures} of ${paths.length} test paths interrupted</h3>
      ${events(blind?['00:00 · Monitoring loses connectivity or compute.','00:01 · Local alerts are unreliable. Check from an independent location.','00:05 · Verify the alert channel before closing the incident.']:['00:00 · Synthetic service check fails.','00:01 · A second failed check opens an incident.','00:02 · '+([0,1,13].includes(outage)?'Off-site notification may fail. Check the local console.':'The support queue receives one incident. Downstream duplicates are grouped.')])}
      ${btn('repair','Restore and run checks')}</div>`;
    // Test fresh requests separately from the path drawn for cached sessions.
    const up=(...ids)=>!ids.includes(outage);
    const local=up(s.node)&&(![5,6,7].includes(s.node)||up(4,3))&&(![8,9,4].includes(s.node)||up(3))&&(![11,12].includes(s.node)||up(10));
    const address=local; // Existing lease or static address
    const dns=address&&up(2,1,10,11);
    const checks={'Local link':local,'Address':address,'Name lookup':dns,'New sign-in':dns,'Web':dns&&up(13,0),'Monitoring':up(12,10,2,1,3,8)};
    const results=`<div role="status"><dl class="checks">${Object.entries(checks).map(([name,ok])=>`<dt>${name}</dt><dd class="${ok?'':'warn'}">${ok?'Pass':'Fail'}</dd>`).join('')}</dl></div><p class="muted">Address assumes an existing lease or static setting. New sign-ins and fresh web requests require internal DNS. An existing session may continue. Monitoring checks the copier independently.</p>`;
    return `<h2>Trace a school day</h2><p>Select a segment to follow one approved request. Take a component offline to see where it stops.</p>
      <div class="lab-row">${pick('segment','Example segment',Object.keys(segments).some(k=>segments[k]===s.node)?Object.keys(segments):['Custom',...Object.keys(segments)],Object.keys(segments).find(k=>segments[k]===s.node)||'Custom')}${pick('device','Component',names,names[s.node])}${pick('outage','Offline component',['None',...names],names[s.down]||'None')}</div>
      <div class="lab-grid school-grid"><div class="well stack"><h3>${names[s.node]}</h3><p>${nodes[s.node][3]}</p>${btn('fail','Selected component offline',s.down===s.node)}<div class="lab-tag">Expected path</div><ol class="trace route">${p.map(i=>`<li>${names[i]}${i===s.down?' · offline':''}</li>`).join('')}</ol>${results}${s.down<0?'':`<p><b>${names[s.down]} offline.</b> ${impacts[s.down]}</p>`}</div>${map}</div>
      ${incident}${key==='repair'?note('Component restored. Review the refreshed path checks. Simulated incident closed.'):''}
      ${details('How to read the diagram','Teal shows the request up to the first failure. The gateway sends approved inter-zone traffic back through the core. The filter is a logical web policy stage. The VM host represents the virtual switch and compute dependency. The drawn route assumes resolved names and an existing session. The six checks also test service dependencies. Test the monitoring path separately when investigating a missing alert.')}`;
  }
  function monitor(key,value){
    s.level??=34; s.history??=[81,70,61,51,45,39,34]; s.logs??=['First poll · Copier A reachable']; s.threshold??=15;
    if(key==='low')s.level=Math.max(0,s.level===34?30:s.level-5);
    if(key==='replace')s.level=100;
    if(key==='link')s.off=!s.off;
    if(key==='maint')s.maint=!s.maint;

    if(!s.off){s.sample=s.level;if(['low','replace','link'].includes(key))s.history=[...s.history.slice(-6),s.level]}
    const status=s.off?'Unreachable':s.level<=s.threshold?'Critical':s.level<=30?'Warning':'Healthy';
    const message=`Copier A · ${status} · ${s.off?'last reading ':''}${s.sample}% black`;
    if(key==='report')s.report='Friday 3:45 PM · '+message+(s.maint?' · maintenance':'')+' · four other copiers reachable.';
    if(key)s.logs.push(({report:s.report,maint:s.maint?'Maintenance started':'Maintenance ended',low:'Print run',replace:'New cartridge installed',link:'Connectivity changed'})[key]+(key==='report'?'':' — '+message));
    return `<h2>Catch a missed supply order</h2><div class="lab-row">${btn('low','Run print job')}${btn('replace','Replace toner')}${btn('link','Printer link',!s.off)}${btn('maint','Maintenance',!!s.maint)}${btn('report','Run weekday report')}</div>
      <div class="lab-grid"><div class="stack"><div class="num">${s.sample}%</div><p>Copier A · black toner · last seven successful polls</p>
      <svg viewBox="0 0 400 140" class="chart" role="img" aria-label="Levels in percent, ${s.history.join(', ')}. Critical at or below ${s.threshold} percent."><path d="M8 15H390 M8 65H390 M8 115H390" stroke="#bbcfcd"/><path d="M8 ${115-s.threshold}H390" stroke="#ac4800" stroke-dasharray="5 4"/><polyline fill="none" stroke="#006c62" stroke-width="3" points="${s.history.map((v,i)=>[15+61*i,115-v].join(',')).join(' ')}"/>${s.history.map((v,i)=>`<circle cx="${15+61*i}" cy="${115-v}" r="4" fill="#006c62"/><text x="${15+61*i}" y="135" text-anchor="middle" fill="#102638" font-size="13">${v}%</text>`).join('')}</svg>
      ${table(['Device','State','Black'],[['Copier A',status,s.off?'Stale':s.level+'%'],...['B','C','D','E'].map((k,i)=>['Copier '+k,'Healthy',[72,44,59,89][i]+'%']),['Directory VM','Online','—'],['Monitor VM','Online','—']])}</div>
      <div class="well stack"><p>15% and below is critical. Above 15% through 30% is a warning.</p>${note(s.maint?'Maintenance · incident notifications paused':status==='Healthy'?'No active alert':'Notify support · '+message,status!=='Healthy')}<h3>Monday–Friday · 3:45 PM</h3><p>${s.report||'Run the report to capture the current state.'}</p><h3>Recent events</h3><div>${events(s.logs.slice(-4))}</div></div></div>${details('What changes during an outage?','The printer can still make local copies. A failed poll leaves the previous supply reading in place. Reconnect to refresh it. Maintenance suppresses simulated incident notices while scheduled reports continue. No email leaves this page.')}`;
  }
  function users(key,value){
    const people=['Avery Lake','Robin Reed','Sam 20','A. Lake'], roles=['Student','Staff'];
    s.person??=people[0];s.role??=roles[0];s.error??=true;
    if(['person','role'].includes(key)){s[key]=value;s.staged=s.active=s.ad=s.google=false;s.logs=[]}
    if(key==='error')s.error=!s.error;
    const login=(s.person[0]+s.person.split(' ')[1]).toLowerCase(),group=s.role==='Staff'?'Faculty':'Learners', valid=/^[A-Za-z.]+ [A-Za-z]+$/.test(s.person);
    if(key==='gap')s.gap=!s.gap;
    if(key==='run'){
      s.logs??=[];
      if(!valid)s.logs=['Invalid characters · names cannot include digits. No writes.'];
      else if(s.person===people[3])s.logs=['Username already in use · alake. Verify the roster ID before choosing another username.'];
      else{
        if(!s.ad){s.logs.push('Validated '+login,'AD created (disabled)','Groups checked · '+group);s.ad=true}
        else s.logs.push('Retry · matched existing roster ID and checked groups');
        if(!s.staged&&s.error)s.logs.push('Google create failed · AD remains disabled.');
        else{
          if(!s.staged){s.staged=true;s.logs.push('Google created (suspended)')}
          if(!s.active){s.active=true;s.logs.push('AD on')}
          if(s.google)s.logs.push('Both accounts already active · no writes');
          else if(s.gap)s.logs.push('Interrupted · AD on, Google still suspended. Clear interruption and retry.');
          else{s.google=true;s.logs.push('Google on','Verified both IDs and groups')}
        }
      }
      s.logs=s.logs.slice(-10);
    }
    return `<h2>One roster row, two directories</h2><p>Run an import, clear the simulated error and retry. Changing the person or role starts a fresh scenario.</p>
      <div class="lab-row">${pick('person','Fictional name',people,s.person)}${pick('role','Role',roles,s.role)}${btn('error','Google create error',s.error)}${btn('gap','Interrupt after AD activation',!!s.gap)}${btn('run',s.ad?'Run again':'Run import')}</div>
      ${steps(['AD created (disabled)','Groups checked','Google created (suspended)','AD on','Google on'])}
      <div class="lab-grid"><div class="stack">${note(s.google?'Complete · both accounts verified':s.active?'Interrupted · Google suspended':s.ad?'Partial · AD disabled':s.logs?.length?s.logs[0]:'Waiting for import',!s.google&&!!s.logs?.length)}<h3>Run journal</h3><div>${events(s.logs||[])}</div></div>
      <div class="well stack"><h3>Proposed identity</h3><p>${valid?login+'@example.org':'Invalid row'}<br>OU=${s.role} · ${group}</p><p>Active Directory · ${s.active?'On':s.ad?'Disabled':'Absent'}<br>Google Workspace · ${s.google?'On':s.staged?'Suspended':'Absent'}</p><p class="muted">Try Sam 20 for validation or A. Lake for a naming conflict.</p></div></div>
      ${details('Recovery logic','<p>Illustrative pseudocode</p><pre>if invalid or conflicting: stop\nfor directory in [AD, Google]:\n  if same immutable ID: skip\n  else: stage disabled and journal outcome\nverify groups and identities, then enable AD and Google in order</pre><p>Reconcile by stable roster ID before retrying. Never infer a match from the username alone. Production operators would also check licensing, replication delays and access controls. This model describes a recovery strategy, independent of any deployed script.</p>')}`;
  }
  function policy(key,value){
    const people=['Mira · faculty','Jo · office','Leo · student'],machines=['Office PC','Student kiosk','Lab PC'];
    s.person??=people[0];s.pc??=machines[0];s.link??=true;s.filter??=true;
    if(['person','pc'].includes(key))s[key]=value;
    if(['link','filter','block'].includes(key))s[key]=!s[key];
    const staff=s.person!==people[2],inGroup=s.person===people[1],print=staff&&s.link&&(!s.filter||inGroup),locked=s.pc===machines[1];
    return `<h2>Who gets the office printer?</h2><div class="lab-row">${pick('person','User',people,s.person)}${pick('pc','Computer',machines,s.pc)}</div>
      <div class="lab-row">${btn('link','Printer link',s.link)}${btn('filter','Office group only',s.filter)}${btn('block','Block user inheritance',!!s.block)}</div>
      ${note(print?'Office printer assigned at sign-in.':!staff?'Student users are outside the Staff OU.':!s.link?'The Staff printer link is disabled.':'The user lacks the Office group permission.',!print)}
      <div class="lab-grid"><div class="stack">${table(['Setting','Link','Result'],[['User desktop','Domain',s.block?'Blocked':'Inherited'],['User printer','Staff OU',print?'Assigned':'Skipped'],['Computer lock','Devices OU',locked?'Overridden':'15 minutes'],['Computer lock','Kiosk OU',locked?'5 minutes':'Out of scope']])}<p>The printer depends on the user. Changing computers only affects lock time in this example.</p></div>
      <div class="well stack"><div class="lab-tag">User tree</div>${steps(['Domain',staff?'Staff':'Students',s.person])}<p>Office group · ${inGroup?'Member':'Nonmember'}</p><div class="lab-tag">Computer tree</div>${steps(['Domain','Devices',locked?'Kiosk':'General',s.pc])}</div></div>
      ${details('Inheritance and filtering','The selected user OU can block an inherited domain desktop setting. A GPO linked directly to Staff remains in scope. The Office group filter models Read and Apply Group Policy permissions while computer read access is assumed. A child kiosk policy wins over its parent for the same computer setting. No enforced links, WMI filters, explicit denies or loopback processing are modeled.')}`;
  }
  function zones(key,value){
    const z=['Staff','Student','Guest','Server','Management','Printer'];
    s.src??='Student';s.dest??='Printer';s.exceptions??={};
    if(['src','dest'].includes(key))s[key]=value;
    const a=z.indexOf(s.src),b=z.indexOf(s.dest),pair=a+'-'+b;
    const allow=(i,j)=>s.exceptions[i+'-'+j]??(['0-3','0-5','3-5','4-3','4-5'].includes(i+'-'+j));
    if(key==='flip')s.exceptions[pair]=!allow(a,b);
    return `<h2>Which connections should cross zones?</h2>
      <p>A lab web service listens on TCP 443 in each segment. Change one direction, then compare the reverse path.</p>
      <div class="lab-row">${pick('src','From',z,s.src)}${pick('dest','To',z,s.dest)}${a===b?'':btn('flip','Allow this path',allow(a,b))}</div>
      ${note(s.src+' → '+s.dest+' · '+(a===b?'Local traffic may bypass the gateway.':allow(a,b)?'Allowed. Return traffic belongs to this connection.':'Blocked at the zone boundary.'),a!==b&&!allow(a,b))}
      ${table(['From ↓ / To →',...z],z.map((src,i)=>[src,...z.map((dest,j)=>i===j?'Local':allow(i,j)?'Allow':'Deny')]),a)}
      <p class="muted">Rows initiate connections. Columns receive them. Green cells allow new sessions.</p>
      ${details('Why direction matters','An established reply is different from a new session in reverse. Allowing Staff to reach Printer does not allow Printer to initiate a Staff connection. The baseline denies lateral guest and student traffic. It omits internet access, DNS, DHCP, application proxies and device isolation. An allowed web request alone cannot demonstrate successful printing.')}`;
  }
  function cloud(key,value){
    const requests=['Client → Service · 443','Client → Service · 80','Service → Client · 443','North → South · 443'];
    s.path??=requests[0];if(key==='path')s.path=value;
    if(['south','extension','reader','deny'].includes(key))s[key]=!s[key];
    const i=requests.indexOf(s.path);
    const msg=i===3?(s.south?'No peering or alternate route.':'South VNet omitted.'):i!==0?'New flow denied at priority 4000.':s.deny?'Client egress matches 100. Service ingress falls through to deny at 4000.':'Both rules match at priority 100. '+(s.extension?'A hypothetical VM could receive the connection if listening.':'No workload exists to answer.');
    return `<h2>Would the packet get through?</h2><p>Proposed Azure lab · Terraform plan illustrated with local logic. No resources are provisioned.</p>
      <div class="lab-row">${pick('path','New TCP flow',requests,s.path)}${btn('south','South VNet',!!s.south)}${btn('deny','Inbound allow removed',!!s.deny)}</div>
      <div class="lab-grid"><div class="stack well"><div class="lab-tag">Disposable resource group / North VNet</div>
      ${steps(['Client subnet','Client NSG · outbound','Service NSG · inbound','Service subnet'])}
      ${s.south?'<div class="lab-tag">South VNet · isolated</div>'+steps(['Client subnet + NSG','Service subnet + NSG']):''}
      ${note(msg,i!==0||s.deny)}</div>
      <div class="stack">${btn('reader','Reader role',!!s.reader)}<p>${s.reader?'Reader can inspect resources at group scope. It grants no write permission or access to stored data.':'No optional role assignment in this plan.'}</p>
      ${btn('extension','Paid extensions',!!s.extension)}<p>${s.extension?'Hypothetical only · VM runtime, persistent disks, storage operations and monitoring ingestion can add costs. Delete the group and check residual resources and billing.':'Baseline excludes compute, disks, storage accounts and monitoring workspaces.'}</p></div></div>
      ${details('Rule evaluation','For this scenario, both NSGs must permit a new connection. Lower numbers evaluate first. Priority 100 permits client egress and service ingress for TCP 443. Priority 4000 blocks other new flows in the modeled paths. Return packets are stateful. Identity permissions on the resource group cannot override a network deny. A plan review does not verify runtime reachability.')}`;
  }
  const files=[
    ['Preview-Roster.ps1','users','Generates candidate logins from fictional rows. Restrict the input to a training set. A duplicate stops the run before any output is returned.','Roster → name check → collision check → preview',`# Local training example. No directory writes.
param(
    [string[]]$Rows = @('Alex North','Robin Lake'),
    [string]$Log = (Join-Path $PWD 'roster-preview.log')
)
$ErrorActionPreference = 'Stop'
try {
    Add-Content -LiteralPath $Log -Value "$(Get-Date -Format o) START"
    $seen = @{}
    $result = foreach ($row in $Rows) {
        if ($row -notmatch '^([A-Za-z])[A-Za-z]* ([A-Za-z]+)$') {
            throw 'Invalid synthetic name'
        }
        $id = ($Matches[1] + $Matches[2]).ToLowerInvariant()
        if ($seen.ContainsKey($id)) { throw 'Duplicate candidate' }
        $seen[$id] = $true
        [pscustomobject]@{ Candidate = $id }
    }
    Add-Content -LiteralPath $Log -Value "$(Get-Date -Format o) OK $($seen.Count)"
    $result
} catch {
    Add-Content -LiteralPath $Log -Value "$(Get-Date -Format o) FAILED"
    throw
}`,'OK 2 · anorth and rlake are displayed. Only the count goes into the log.'],
    ['Preview-Queues.ps1','print','Compares two local lists. Only missing queues appear in the output. An empty desired name stops the preview.','Desired list → validate → compare → preview',`# No printer connections or installation.
param(
    [string[]]$Desired = @('Office','Library'),
    [string[]]$Current = @('Office'),
    [string]$Log = (Join-Path $PWD 'queue-preview.log')
)
$ErrorActionPreference = 'Stop'
try {
    Add-Content -LiteralPath $Log -Value "$(Get-Date -Format o) START"
    $missing = @(foreach ($queue in ($Desired | Sort-Object -Unique)) {
        if ([string]::IsNullOrWhiteSpace($queue)) {
            throw 'Missing queue name'
        }
        if ($queue -notin $Current) { $queue }
    })
    Add-Content -LiteralPath $Log -Value "$(Get-Date -Format o) MISSING $($missing.Count)"
    $missing
} catch {
    Add-Content -LiteralPath $Log -Value "$(Get-Date -Format o) FAILED"
    throw
}`,'MISSING 1 · Library appears in the preview.']
  ];
  function code(key){
    s.index??=0;
    if(key?.startsWith('file'))s.index=Number(key.slice(4));
    const [name,repo,description,flow,source,log]=files[s.index];
    const highlighted=esc(source).replace(/\$\w+|\b(param|foreach|throw|try|if|catch|Add-Content|Sort-Object|Get-Date)\b/g,m=>`<span class="${m.startsWith('$')?'var':'kw'}">${m}</span>`);
    return `<h2>Inspect a PowerShell preview</h2><p>New teaching templates with fictional inputs. The browser displays source only.</p>
      <div class="lab-row">${files.map(([n],i)=>btn('file'+i,n,s.index===i)).join('')}</div>
      ${steps(flow.split(' → '))}<p>${description}</p>
      <pre tabindex="0" aria-label="PowerShell source">${highlighted}</pre>
      <div class="lab-row">${btn('copy','Copy source')}<a download="${name}" href="data:text/plain;charset=utf-8,${encodeURIComponent(source)}">Download .ps1</a><a href="repo-${repo}.html">Project notes</a><a href="https://github.com/jacobe-us/${repo==='users'?'hybrid-school-user-provisioning-template':'gpo-printer-deploy-template'}">GitHub ↗</a><span role="status" data-feedback></span></div>
      ${details('What happens when I run this locally?',`<p>From a writable training directory, run <b>./${name}</b> in PowerShell. The parameters supply sample data and a log path. Each invocation appends a timestamp and START. Expected example with defaults:</p><p><b>${log}</b></p><p>Stop turns nonterminating errors into exceptions. The catch block attempts to append FAILED and rethrows. If the log is unwritable, logging itself can fail. Inspect the console before retrying. No real accounts or queues are modified.</p>`)}`;
  }
  const views={school,monitor,users,policy,zones,cloud,code};
  function render(key,value){
    const opened=root.querySelector('details[open]')&&key!=='reset';
    if(key==='reset')s={};
    root.innerHTML=`<div class="lab-bar"><span class="lab-tag">Northwind Academy · Simulation</span>${btn('reset','Reset')}</div><div class="stage stack">${views[id](key==='reset'?null:key,value)}</div>`;
    if(opened&&root.querySelector('details'))root.querySelector('details').open=true;
    if(key==='repair') root.querySelector('[data-key="fail"]').focus();
    else if(key) (root.querySelector('[data-key="'+key+'"]')||root.querySelector('button')).focus({preventScroll:true});
  }
  root.onclick=async e=>{
    const control=e.target.closest('button, g[role="button"]');
    if(!control)return;
    const key=control.dataset.key;
    if(key==='copy'){
      const out=root.querySelector('[data-feedback]');
      try{await navigator.clipboard.writeText(files[s.index][4]);out.textContent='Copied'}
      catch{
        const range=document.createRange(); range.selectNodeContents(root.querySelector('pre'));
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
        out.textContent='Selected. Use your device’s Copy command.';
      }
    }else if(key)render(key);
  };
  root.onkeydown=e=>{
    if(e.target.matches('g[role="button"]')&&['Enter',' '].includes(e.key)){
      e.preventDefault();render(e.target.dataset.key);
    }
  };
  root.onchange=e=>{if(e.target.matches('select[data-key]'))render(e.target.dataset.key,e.target.value)};
  render();
};

