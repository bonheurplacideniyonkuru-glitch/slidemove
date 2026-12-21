import TransitApp from "./TransitApp";
import routes from "../lib/routes.json";
export default function Home(){return <><TransitApp/><nav aria-label="Inzira za bisi" style={{maxWidth:760,margin:"auto",padding:20}}><h2>Inzira za bisi muri Kigali</h2><ul>{routes.map(r=><li key={r.id}><a href={"/routes/"+r.id}>{r.name}</a></li>)}</ul></nav></>}
