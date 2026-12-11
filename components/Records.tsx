import story from "../content/story.json";
import session from "../content/aleph.json";
import data from "../content/profile.json";
export function Story(){return <article className="prose">{story.map((s,i)=>s.startsWith("### ")?<h4 key={i}>{s.slice(4)}</h4>:s.startsWith("# ")?<h3 key={i}>{s.slice(2)}</h3>:<p key={i} className="reveal">{s}</p>)}</article>}
export function Journey(){return <div className="timeline"><i className="trace"/>{data.journey.map(([date,title,body])=><div className="step" key={title}><h4><span>{date}</span>{title}</h4><p>{body}</p></div>)}</div>}
export function Metrics(){return [session].map(s=><article key={s.name}><h3>{s.name}</h3><p className="record-note">{s.lead}</p><div className="metrics">{s.metrics.map(m=><div key={m.label}><b>{m.label}</b><strong data-value={m.value??undefined}>{m.value??"—"}<small className="unit">{m.unit}</small></strong><small>{m.value===null?"제출 목록 확인 전":"출처: "+m.source}</small></div>)}</div>{(s.approved as {id:string;text:string}[]).map(c=><p key={c.id}>{c.text}</p>)}</article>)}
