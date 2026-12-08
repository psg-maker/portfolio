import {notFound} from "next/navigation";
const files = [
  ["bhbu","BHBU 연구 논문","research","media"],
  ["bhid","BHID 연구 논문","research","media"],
  ["resume","이력서","resume","documents"],
  ["introduction","공용 자기소개서","resume","documents"],
  ["experience","경력·경험기술서","resume","documents"]
];
export function generateStaticParams(){return files.map(([id])=>({id}))}
export default async function Reader({params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const entry=files.find(([slug])=>slug===id);
  if(!entry)notFound();
  const [,title,section,folder]=entry;
  const pdf="/"+folder+"/"+id+".pdf";
  return <main id="main"><div className="row"><a href={"/#"+section}>← 포트폴리오로 돌아가기</a><a href={pdf} target="_blank" rel="noopener">PDF 새 탭에서 열기 ↗</a></div><h1 className="text-2xl my-4">{title}</h1><iframe title={title+" PDF 원문"} src={pdf} style={{width:"100%",height:"72dvh",border:0}}/></main>
}
