import {Story,Journey,Metrics} from "../components/Records";
import Signal from "../components/Signal";
import projects from "../content/projects.json";
function Title({en,ko}:{en:string,ko:string}){return <div className="sectiontitle"><small>{en}</small><h2>{ko}</h2></div>}
export default function Home(){return <main id="main">
<section className="hero"><div className="intro"><small className="role">FDE / AI Engineer</small><h1>박성근<span>.</span></h1><p>현장에서 본 불편을 데이터로 다시 보고,<br className="wide"/> 막힌 지점을 직접 재서 끝내 굴러가게 만드는 사람.</p><a className="cta" href="#projects">프로젝트 보기 <span>↗</span></a></div><div className="plate"><i>+</i><i>+</i><Signal/><i>+</i><i>+</i></div></section>
<section id="story" className="split"><Title en="My Story" ko="자기소개"/><Story/></section>
<section id="journey" className="split"><Title en="Journey" ko="성장 과정"/><Journey/></section>
<section id="metrics"><Title en="Growth in Numbers" ko="13주간의 기록"/><Metrics/></section>
<section id="projects"><Title en="Selected Projects" ko="프로젝트"/><div className="cards">{projects.map((p,i)=><a className="card" key={p.slug} href={"/projects/"+p.slug+"/"}><div className={"art tone"+i}><Signal variant={i+1}/>{p.image&&<img src={"/media/"+p.image+".png"} alt={p.name+" 실제 화면"}/>}</div><small>{i<2?"핵심 프로젝트":"추가 프로젝트"} · {p.status}</small><h3>{p.name} <span>↗</span></h3><p>{p.summary}</p></a>)}</div></section>
<section id="research" className="split"><Title en="Research & Featured Works" ko="연구와 대표작"/><div className="prose"><h3>BHBU에서 BHID로</h3><h4>Sign classification of the bilinear area response to two-sided scalar data inside a Reissner–Nordström black hole</h4><p>BHBU의 한계를 인정하고, BHID에서는 전하를 띤 블랙홀 내부의 한정된 정칙 영역으로 질문을 좁혔습니다. 두 경계의 스칼라장 상대 부호에 따른 면적 반응을 분류하고, 사전 등록 실험 18개에서 두 해법의 부호 판정 36개를 예측과 대조했습니다.</p><div className="row"><a href="/read/bhbu/">BHBU 원문 PDF ↗</a><a href="/read/bhid/">BHID 원문 PDF ↗</a></div><div className="row"><a href="https://bhid-explorer.vercel.app/">BHID Explorer ↗</a><span>배포 완료 · 과제 승인 및 동료 수강생 피드백 대기</span></div></div></section>
<section id="resume" className="split"><Title en="Resume & Contact" ko="지원 문서와 연락처"/><div>{[["이력서","resume"],["공용 자기소개서","introduction"],["경력·경험기술서","experience"]].map(([label,file])=><div className="row" key={file}><b>{label}</b><a aria-label={label+" PDF 원문 열람"} href={"/read/"+file+"/"}>PDF 원문 열람 ↗</a></div>)}<div className="row"><b>이메일</b><a href="mailto:qkrtjdrms1@gmail.com">qkrtjdrms1@gmail.com</a></div><div className="row"><b>GitHub</b><a href="https://github.com/psg-maker">psg-maker ↗</a></div></div></section>
<section className="closing"><Signal/><h2>끝내 굴러가게 만드는 사람.</h2><a href="#main">처음으로 ↑</a></section></main>}







