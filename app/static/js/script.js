/* ---------- project data (move to Flask/Jinja later if you like) ---------- */
const DATA = {
  "Cybersecurity": [
    {t:"ScholarHub User Activity Review",s:"In progress",d:"Splunk project that collects and analyzes user activity logs from Student Scholarship Hub to review logins, access patterns and suspicious behavior.",g:"Splunk · Log analysis · Monitoring · Audit logging",l:[["GitHub","https://github.com/javeriazia26/Splunk_Labs/tree/main/ScholarHub%20User%20Activity%20Review"]]},
    {t:"Inter VLAN Routing",d:"Configuration of a VLAN-based network using Cisco Packet Tracer.",g:"Cisco Packet Tracer · Routing · Network security",l:[["GitHub","https://github.com/javeriazia26/Networking_Labs/tree/main/Inter%20VLAN%20Routing"]]},
    {t:"Enterprise Network",d:"Simulation of a small enterprise network with wired and wireless clients.",g:"Cisco Packet Tracer · Routing · Network security",l:[["GitHub","https://github.com/javeriazia26/Networking_Labs/tree/main/Enterprise%20Network"]]},
    {t:"Network Security",d:"VLAN segmentation, inter-VLAN routing, DHCP, SSH administration, port security, unused-port hardening and basic ACL filtering.",g:"Cisco Packet Tracer · ACLs · SSH",l:[["GitHub","https://github.com/javeriazia26/Networking_Labs/tree/main/Network%20Security"]]}
  ],
  "Applications": [
    {t:"Jirzo",d:"An agent that investigates user login behavior and flags unusual login attempts using supervised learning.",g:"Agent · Access control · Rate limiting · Anomaly detection",l:[["GitHub","https://github.com/javeriazia26/AI_Labs/tree/main/JIRZO"],["Demo","https://jirzo.vercel.app/"]]},
    {t:"JirFlux",d:"Plan projects, break them into work items, assign people, discuss and attach files, with access controlled per project instead of one global admin/user split.",g:"Flask · RBAC · OAuth · 2FA · Encryption · SQLAlchemy",l:[["GitHub","https://github.com/javeriazia26/Flask_Applications/tree/main/JirFlux%20App"],["Demo","https://jirflux.vercel.app/"]]},
    {t:"Student Scholarship Hub",d:"Flask web application for managing student scholarships, academic records and administrative operations.",g:"Flask · RBAC · REST API · Audit logging · PostgreSQL",l:[["GitHub","https://github.com/javeriazia26/Flask_Applications/tree/main/Student%20Scholaship%20Hub%20App"],["Demo","https://scholarship-hub-nu.vercel.app/"]]}
  ],
  "Course work": [
    {t:"Compiler Design",s:"In progress",d:"Compiler front end for a tiny language using Flex for lexical analysis and Bison for parsing.",g:"C · Flex · Bison",l:[["GitHub","https://github.com/javeriazia26/CC_Labs"]]},
    {t:"Leclerc’s Podium Predictor",d:"Decision tree that predicts whether Charles Leclerc finishes on the podium. 75% accuracy, 71.78% precision, 82.14% recall.",g:"Supervised learning · Decision tree",l:[["GitHub","https://github.com/javeriazia26/AI_Labs/tree/main/Podium%20Predictor"]]},
    {t:"Scholarship Funding Management System",d:"Normalized relational database for scholarship funding, deployed across systems with Oracle Data Pump and schema migration.",g:"Oracle · SQL · 3NF · Data Pump",l:[["GitHub","https://github.com/javeriazia26/DBS_Labs/tree/main/SFMS"]]},
    {t:"Bank Account Management",d:"Create accounts, deposit, withdraw and check balances in a simple banking GUI.",g:"Python · OOP · Tkinter",l:[["GitHub","https://github.com/javeriazia26/PyGUI_Labs/tree/main/Bank%20Account%20Management"]]},
    {t:"Library Management System",d:"Manage books, members and borrowing, demonstrating object-oriented design.",g:"Python · OOP · Tkinter",l:[["GitHub","https://github.com/javeriazia26/PyGUI_Labs/tree/main/Liabrary_Management_System"]]},
    {t:"FUUAST Student GPA System",d:"GUI to enter and display student records: name, roll number, program, semester and GPA.",g:"C · GTK",l:[["GitHub","https://github.com/javeriazia26/CGUI_Labs/tree/main/Student_GPA_System"]]},
    {t:"Tic Tac Toe",d:"Two-player 3×3 board with turns as X and O.",g:"C · GTK",l:[["GitHub","https://github.com/javeriazia26/CGUI_Labs/tree/main/tic_tac_toe_game"]]}
  ]
};
const tabs = document.getElementById('tabs'), plist = document.getElementById('plist');
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function show(k){
  [...tabs.children].forEach(b => b.setAttribute('aria-selected', b.textContent === k));
  plist.innerHTML = DATA[k].map(p => `<li class="proj"><div><h3>${esc(p.t)}</h3>${p.s?`<span class="st">${p.s}</span>`:''}</div><div><p>${esc(p.d)}</p><p class="tags">${esc(p.g)}</p></div><div class="links">${p.l.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</div></li>`).join('');
}
Object.keys(DATA).forEach(k => { const b = document.createElement('button'); b.className='chip'; b.setAttribute('role','tab'); b.textContent=k; b.onclick=()=>show(k); tabs.appendChild(b); });
show('Cybersecurity');

/* ---------- statement lights word by word ---------- */
const st = document.getElementById('statement');
const words = st.textContent.trim().split(' ');
st.innerHTML = words.map(w => `<span class="w">${w} </span>`).join('');
const ws = [...st.children];

/* ---------- hero: small canvas black hole ---------- */
const cv = document.getElementById('bh'), ctx = cv.getContext('2d'), pin = document.getElementById('pin'), flood = document.getElementById('flood');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W, H, dpr, mx = 0, my = 0, tx = 0, ty = 0, prog = 0;
const stars = Array.from({length:160}, () => ({x:Math.random(), y:Math.random(), r:Math.random()*1.2+.2, a:Math.random()}));
const gas = Array.from({length:1400}, () => ({r:2.6+Math.pow(Math.random(),1.6)*6, a:Math.random()*6.283, s:Math.random(), w:Math.random()}));
function size(){ dpr = Math.min(2, devicePixelRatio||1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; }
size(); addEventListener('resize', size);
addEventListener('pointermove', e => { tx = (e.clientX/innerWidth-.5); ty = (e.clientY/innerHeight-.5); });
let t = 0;
function frame(){
  t += still ? .0008 : .005;
  mx += (tx-mx)*.06; my += (ty-my)*.06;
  const rect = pin.parentElement.getBoundingClientRect();
  prog = Math.min(1, Math.max(0, -rect.top / (rect.height - innerHeight)));
  pin.style.setProperty('--p', prog.toFixed(4));
  flood.style.setProperty('--flood', Math.min(1, Math.max(0, (prog-.82)/.14)).toFixed(3));
  if (rect.bottom > 0){
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#050303'; ctx.fillRect(0,0,W,H);
    stars.forEach(s => { ctx.fillStyle = `rgba(255,225,215,${.25+.5*Math.abs(Math.sin(t*2+s.a*9))*s.a})`; ctx.fillRect(s.x*W, s.y*H, s.r, s.r); });
    const u = Math.min(W, H*1.25) / 22;
    const zoom = 1 + Math.pow(prog,2.2)*9;
    const cx = W/2 + mx*40, cy = H*(W<760?.36:.44) + my*24;
    const R = u*zoom;
    ctx.globalCompositeOperation = 'lighter';
    const tilt = .22 + my*.1;
    gas.forEach(g => {
      const ang = g.a + t * (1/Math.pow(g.r,1.5)) * 9;
      const x = Math.cos(ang)*g.r*R, z = Math.sin(ang)*g.r*R;
      const beam = .55 + .45*Math.cos(ang - 2.2);       // brighter on the approaching side
      const heat = Math.min(1, 2.6/g.r*1.1);
      const al = (.1 + .5*g.s*beam) * (.35 + heat*.9);
      const px = cx + x, py = cy + z*tilt;
      ctx.fillStyle = `rgba(255,${Math.round(90+heat*130)},${Math.round(60+heat*110)},${Math.min(.9,al)})`;
      ctx.fillRect(px, py, 1.3 + g.w*1.4, 1.3);
      // far side of the disk lensed over the top of the shadow
      if (z < 0){
        const k = 1 + 1.1/g.r;
        ctx.fillStyle = `rgba(255,${Math.round(80+heat*120)},70,${al*.45})`;
        ctx.fillRect(cx + x*0.22, cy - Math.abs(Math.sin(ang))*g.r*R*0.35*k - R*1.1, 1.2, 1.2);
      }
    });
    ctx.globalCompositeOperation = 'source-over';
    // shadow + photon ring
    const sr = R*2.35;
    const grd = ctx.createRadialGradient(cx,cy,sr*.9,cx,cy,sr*1.25);
    grd.addColorStop(0,'rgba(255,150,120,.0)'); grd.addColorStop(.35,'rgba(255,170,140,.85)'); grd.addColorStop(1,'rgba(227,67,47,0)');
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx,cy,sr*1.25,0,7); ctx.fill();
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx,cy,sr*.92,0,7); ctx.fill();
    // cursor heat
    const hx = innerWidth/2 + tx*innerWidth, hy = innerHeight/2 + ty*innerHeight;
    const hg = ctx.createRadialGradient(hx,hy,0,hx,hy,140);
    hg.addColorStop(0,'rgba(255,106,82,.14)'); hg.addColorStop(1,'rgba(255,106,82,0)');
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = hg; ctx.fillRect(hx-140,hy-140,280,280);
  }
  // statement scroll
  const sr2 = st.getBoundingClientRect();
  if (sr2.top < innerHeight && sr2.bottom > 0){
    const p = Math.min(1, Math.max(0, (innerHeight - sr2.top) / (innerHeight + sr2.height)));
    const lit = Math.min(1, Math.max(0, (p-.18)/.4)) * ws.length;
    ws.forEach((w,i) => w.style.setProperty('--o', Math.min(1, Math.max(0, lit-i)).toFixed(2)));
  }
  requestAnimationFrame(frame);
}
frame();
