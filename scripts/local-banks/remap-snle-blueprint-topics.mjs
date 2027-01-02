import { readFileSync, writeFileSync } from "node:fs";
const path = "src/data/mock-exams/scfhs-snle-readiness-check.json";
const bank = JSON.parse(readFileSync(path, "utf8"));
const slug = "scfhs-snle-readiness-check";
const byOld = Object.fromEntries(bank.map((q) => [q.id, q]));
const plan = [
  ...["001","002","003","004","005"].map((n)=>({from:`${slug}-nursing-fundamentals-${n}`,topicId:"nursing-fundamentals",id:`${slug}-nursing-fundamentals-${n}`})),
  ...["001","002","003","004","005"].map((n,i)=>({from:`${slug}-adult-health-${n}`,topicId:"adult-health",id:`${slug}-adult-health-${String(i+1).padStart(3,"0")}`})),
  ...["001","002","003","004","005"].map((n,i)=>({from:`${slug}-safe-care-${n}`,topicId:"adult-health",id:`${slug}-adult-health-${String(i+6).padStart(3,"0")}`})),
  ...["001","002","003","004","005"].map((n,i)=>({from:`${slug}-maternal-child-${n}`,topicId:"maternal-child",id:`${slug}-maternal-child-${String(i+1).padStart(3,"0")}`})),
  ...["001","002","003"].map((n,i)=>({from:`${slug}-pharmacology-${n}`,topicId:"maternal-child",id:`${slug}-maternal-child-${String(i+6).padStart(3,"0")}`})),
  ...["004","005"].map((n,i)=>({from:`${slug}-pharmacology-${n}`,topicId:"management-leadership",id:`${slug}-management-leadership-${String(i+1).padStart(3,"0")}`})),
];
const out = plan.map(({from,topicId,id})=>{const row=byOld[from];if(!row)throw new Error(`missing ${from}`);return {...row,id,topicId,examSlug:slug};});
writeFileSync(path, `${JSON.stringify(out,null,2)}\n`);
console.log("remapped", out.length);
