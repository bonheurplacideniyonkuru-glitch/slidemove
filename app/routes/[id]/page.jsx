import TransitApp from "../../TransitApp";
import routes from "../../../lib/routes.json";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams(){return routes.map(r=>({id:r.id}));}
export async function generateMetadata({params}){
 const {id}=await params; const r=routes.find(x=>x.id===id);
 if(!r)return {};
 const title=r.name+" | Kigali Bus Route";
 const description="Amakuru y'inzira ya bisi "+r.name+" muri Kigali. Reba amakuru y'urugendo kuri SlideMove.";
 return {title,description,alternates:{canonical:"/routes/"+id},openGraph:{title,description,url:"/routes/"+id,type:"website"}};
}
export default async function RoutePage({params}){
 const {id}=await params; const r=routes.find(x=>x.id===id); if(!r)notFound();
 return <><TransitApp initialRoute={id}/><nav aria-label="Izindi nzira" style={{maxWidth:760,margin:"auto",padding:20}}><h2>Izindi nzira za bisi</h2><ul>{routes.map(x=><li key={x.id}><a href={"/routes/"+x.id}>{x.name}</a></li>)}</ul><a href="/">SlideMove</a></nav></>;
}
