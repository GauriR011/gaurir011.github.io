// Pre-renders the content from data/*.js into index.html so crawlers, AI tools and
// link previews can read it without running JavaScript. Run: node build.js
const fs=require("fs"),vm=require("vm"),path=require("path");
const rd=f=>fs.readFileSync(path.join(__dirname,f),"utf8");
const els={};
const mk=id=>els[id]||(els[id]={handlers:{},html:"",text:"",classList:{add(){},remove(){},toggle(){return false}},setAttribute(){},appendChild(){},showModal(){},close(){},
  addEventListener(t,f){this.handlers[t]=f},set innerHTML(v){this.html=v},get innerHTML(){return this.html},set textContent(v){this.text=v},get textContent(){return this.text}});
const document={body:{appendChild(){}},querySelector:s=>mk(s),querySelectorAll:()=>[],createElement:()=>mk("_"+Math.random()),addEventListener(){}};
const ctx={window:{},document,navigator:{},location:{}};
vm.runInNewContext([rd("data/site.js"),rd("data/projects.js"),rd("js/main.js")].join("\n;"),ctx);
const S=ctx.window.SITE,P=ctx.window.PROJECTS.filter(p=>p.visible!==false);
let html=rd("index.html");
const put=(k,v)=>{const re=new RegExp(`(<!--S:${k}-->)[\\s\\S]*?(<!--E:${k}-->)`);if(!re.test(html))throw new Error("Missing marker: "+k);html=html.replace(re,(_,a,b)=>a+v+b)};
put("brand",S.name);
["hero","lenses","experience-list","education-list","project-grid","skills-list","recognition-list","contact-inner","footer"].forEach(id=>put(id,mk("#"+id).html));
// project details (normally in the pop-up) as a no-JavaScript fallback
const grid=mk("#project-grid"),body=mk("#modal-body");
const det=P.map((_,i)=>{grid.handlers.click({target:{closest:s=>s==="a"?null:{dataset:{i}}}});return body.html.replace(/<button class="close".*?<\/button>/,"").replace(/class="m"/,'class="m-static"')});
put("details",`<noscript><section aria-label="Project details"><h2>Project details</h2>${det.join("\n")}</section></noscript>`);
const ld={"@context":"https://schema.org","@type":"Person",name:S.name,jobTitle:"Data Scientist, Data Analyst",url:"https://gaurir011.github.io/",sameAs:[S.linkedin,S.github],alumniOf:S.education.map(e=>({"@type":"CollegeOrUniversity",name:e.school}))};
put("jsonld",`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`);
fs.writeFileSync(path.join(__dirname,"index.html"),html);
console.log("index.html pre-rendered ("+P.length+" projects)");
