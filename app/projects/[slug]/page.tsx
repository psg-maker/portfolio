import projects from "../../../content/projects.json";
import Signal from "../../../components/Signal";
import {notFound} from "next/navigation";
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
function Verification(){return <article className="prose"><h3>검증 조건별 결과</h3>{[["규칙 경로 | API 미사용","11월 24일 | 요구조건 일치",57,76],["모의 모델 | 오라클","정답 라벨을 제공한 조건에서 일치",71,76],["실제 모델 | 저장된 Voyage 벡터","11월 27일 | 유사도 하한 0.40, 리랭킹 없음",154,171],["실제 리랭킹 | 문장 재현율","12월 3일 | AI 엔지니어 합성 묶음, 상위 6개",66.7,100],["실제 리랭킹 | 경력 재현율","같은 검색에서 정답 문장이 속한 경력이 남은 비율",93.8,100]].map(([title,desc,n,total])=><div className="chart reveal" key={title}><b>{title}</b><small>{desc}</small><meter aria-label={String(title)} max={Number(total)} value={Number(n)}/> {n} / {total}</div>)}<p>경력을 찾아도 그 안의 정답 문장이 누락됐습니다. 경력마다 한 문장만 넘기는 선택 단계가 병목입니다. 12월 실험의 정답은 사용자 검토 전 AI 초안입니다.</p><small>근거 | 11월 24, 26일 작업 일지, 11월 27일 실제 벡터 결과, 12월 3일 재현율 결과, 12월 4일 엔진 현황</small></article>}
export default async function Detail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();
if (p.study) {
  const {intro, heading, rule, decisions, details, references} = p.study;
  return <main id="main" className="detail">
    <a href="/#projects">← 프로젝트 목록</a>
    <small>{p.status}</small>
    <h1>{p.name}</h1>
    <p className="study-intro">{intro}</p>
    <section className="study-decision">
      <h2>{heading}</h2>
      <p>{rule}</p>
      <dl>
        {decisions.map(({title, body}) => <div key={title}>
          <dt>{title}</dt>
          <dd>{body}</dd>
        </div>)}
      </dl>
    </section>
    <dl>
      {details.map(({title, paragraphs}) => <div className="row case" key={title}>
        <dt><b>{title}</b></dt>
        <dd>{paragraphs.map(text => <p key={text}>{text}</p>)}</dd>
      </div>)}
    </dl>
    <div className="row case">
      <b>구현과 검증 기록</b>
      <div className="study-links">
        {references.map(({href, label}) =>
          <a key={href} href={href} target="_blank" rel="noopener">{label} ↗</a>)}
      </div>
    </div>
  </main>
}
return <main id="main" className="detail"><a href="/#projects">← 프로젝트 목록</a><small>{p.status}</small><h1>{p.name}</h1>{p.image?<figure><img src={'/media/'+p.image+'.png'} alt={p.name+' 실제 서비스 화면'}/><figcaption>실제 서비스 화면</figcaption></figure>:<div className="art"><Signal/></div>}{(p as {quote?:{text:string,by:string}}).quote&&(({text,by})=><blockquote className="origin"><p>“{text}”</p><small>{by}</small></blockquote>)((p as unknown as {quote:{text:string,by:string}}).quote)}{[["프로젝트 개요",p.summary],["개발 배경",(p as {background?:string}).background],[p.slug==="ontongplus"?"대회 일자와 팀명":"개발 기간 및 참여 인원",p.period],["담당 역할",p.role],["시스템 아키텍처 및 기술 스택",p.architecture],["문제 발생 상황",p.problem],["원인 분석과 판단",p.cause],["결과",p.slug==="careeros"?p.result+" 실험별 결과는 아래에 표시했습니다.":p.result],["한계와 다음 단계",p.limit]].filter(([,body])=>body).map(([title,body])=><div className="row case" key={title}><b>{title}</b><p>{body}</p></div>)}
{p.example && <figure className="case-example">
  <figcaption>
    <h2>{p.example.title}</h2>
    <p>{p.example.body}</p>
  </figcaption>
  <img loading="lazy" src={`/media/${p.example.image}.png`} alt={p.example.caption}/>
</figure>}
{slug==="careeros"&&<Verification/>}{(({link,repo,repoUrl,site,siteLabel,listing,listingLabel,pdf,pdfLabel}:{listing?:string,listingLabel?:string,link?:string,repo?:string,repoUrl?:string,site?:string,siteLabel?:string,pdf?:string,pdfLabel?:string})=>{const items=[link?<a key="l" href={link} target="_blank" rel="noopener">공개 저장소 ↗</a>:repo&&repoUrl?<a key="r" href={repoUrl} target="_blank" rel="noopener">{repo} ↗</a>:repo,site&&<a key="s" href={site} target="_blank" rel="noopener">{siteLabel||"서비스"} ↗</a>,listing&&<a key="m" href={listing} target="_blank" rel="noopener">{listingLabel||"소개 페이지"} ↗</a>,pdf&&<a key="p" href={pdf} target="_blank" rel="noopener">{pdfLabel||"자료(PDF)"} ↗</a>].filter(Boolean);return items.length>0&&<div className="row"><b>{site&&!repo&&!link&&!pdf?"서비스":"GitHub 및 서비스 URL"}</b><span>{items.map((x,i)=><span key={i}>{i>0&&" | "}{x}</span>)}</span></div>})(p as {listing?:string,listingLabel?:string,link?:string,repo?:string,repoUrl?:string,site?:string,siteLabel?:string,pdf?:string,pdfLabel?:string})}</main>}
