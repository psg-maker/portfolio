import {Story,Journey,Metrics} from "../components/Records";
import Signal from "../components/Signal";
import projects from "../content/projects.json";
function Title({en,ko}:{en:string,ko:string}){return <div className="sectiontitle"><small>{en}</small><h2>{ko}</h2></div>}
export default function Home(){return <main id="main">
<section className="hero"><div className="intro"><small className="role">Product Builder 인턴 지원</small><h1>박성근<span>.</span></h1><p>"영수증도 일종의 데이터가 아닌가?"<br className="wide"/> 모든 것은 이 질문에서 시작됐습니다.</p><a className="cta" href="#projects">프로젝트 보기 <span>↗</span></a></div><div className="plate"><i>+</i><i>+</i><Signal/><i>+</i><i>+</i></div></section>
<section id="story" className="split"><Title en="My Story" ko="자기소개"/><Story/></section>
<section id="journey" className="split"><Title en="Journey" ko="성장 과정"/><Journey/></section>
<section id="metrics"><Title en="Growth in Numbers" ko="SKT ALEPH"/><Metrics/></section>
<section id="projects"><Title en="Selected Projects" ko="프로젝트"/><div className="cards">{projects.filter(p=>(p as {group?:string}).group!=="etc").map((p,i)=><a className="card" key={p.slug} href={"/projects/"+p.slug+"/"}><div className={"art tone"+i}><Signal variant={i+1}/>{p.image&&<img src={"/media/"+p.image+".png"} alt={p.name+" 실제 화면"}/>}</div><small>{String(i+1).padStart(2,"0")} | {p.status}</small><h3>{p.name} <span>↗</span></h3><p>{p.summary}</p></a>)}</div>{projects.filter(p=>(p as {group?:string}).group==="etc").map(p=><div className="row" key={p.slug}><b>기타 개인 프로젝트 | {p.name}</b><a href={"/projects/"+p.slug+"/"}>{p.status} ↗</a></div>)}</section>

<section id="resume" className="split"><Title en="Resume & Contact" ko="지원 문서와 연락처"/><div>{[["이력서","resume"],["공용 자기소개서","introduction"],["경력 및 경험기술서","experience"]].map(([label,file])=><div className="row" key={file}><b>{label}</b><a aria-label={label+" PDF 원문 열람"} href={"/read/"+file+"/"}>PDF 원문 열람 ↗</a></div>)}<div className="row"><b>이메일</b><a href="mailto:qkrtjdrms1@gmail.com">qkrtjdrms1@gmail.com</a></div><div className="row"><b>GitHub</b><a href="https://github.com/psg-maker">psg-maker ↗</a></div></div></section>
<section className="closing"><Signal/><h2>그 질문은 지금도 다음 버전을 만들고 있습니다.</h2><a href="#main">처음으로 ↑</a></section></main>}







