import story from "../content/story.json";
import session from "../content/aleph.json";
import data from "../content/profile.json";
export function Story(){return <article className="prose">{story.map((s,i)=>s.startsWith("### ")?<h4 key={i}>{s.slice(4)}</h4>:s.startsWith("# ")?<h3 key={i}>{s.slice(2)}</h3>:<p key={i} className="reveal">{s}</p>)}</article>}
export function Journey(){return <div className="timeline"><i className="trace"/>{data.journey.map(([date,title,body])=><details key={title}><summary>{date} · {title}</summary><p>{body}</p></details>)}</div>}
export function Metrics(){return [session].map(s=><article key={s.name}><h3>{s.name}</h3><div className="metrics">{s.metrics.map(m=><div key={m.label}><b>{m.label}</b><strong data-value={m.value??undefined}>{m.value??"—"}</strong><small>{m.note}</small><small>{m.value===null?"제출 목록 확인 전":"출처 · "+m.source}</small></div>)}</div><p className="record-note">하루 10분 걷기로 시작한 자기관리 습관은 교육 기간의 아침 기록 {s.metrics.find(m=>m.label==="아침 기록 횟수")?.value}회로 이어졌습니다.</p>{(s.approved as {id:string;text:string}[]).map(c=><p key={c.id}>{c.text}</p>)}</article>)}
