import routes from "../lib/routes.json";
export default function sitemap(){
 const base=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,"");
 if(!base)return [];
 return [{url:base+"/"},...routes.map(r=>({url:base+"/routes/"+r.id}))];
}
