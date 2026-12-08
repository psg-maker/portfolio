import "./style.css";
import "pretendard/dist/web/variable/pretendardvariable.css";
import {GeistSans} from "geist/font/sans";
import Motion from "../components/Motion";
export const metadata={title:"박성근 Product Builder 인턴 지원",description:"박성근의 프로젝트와 성장 기록"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="ko" className={GeistSans.variable}><body><a className="skip" href="#main">본문으로 이동</a><header><a href="/" className="brand"><b>✳</b> 박성근</a><nav>{[["story","자기소개"],["projects","프로젝트"],["resume","이력서"]].map(([id,label])=><a key={id} href={"/#"+id}>{label}</a>)}</nav></header>{children}<Motion/></body></html>}
