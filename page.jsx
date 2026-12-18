import { createClient } from "@supabase/supabase-js";
import { categories } from "../../../lib/questions";
import Link from "next/link";

export default async function PublicProfile({params}){
 const {slug}=await params;
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)return <main className="publicPage"><h1>ABOUT ME ♡</h1><p>El sitio todavía no está configurado.</p></main>;
 const db=createClient(url,key);
 const {data,error}=await db.from("profiles").select("slug,display_name,bio,answers,theme,is_public").eq("slug",slug).eq("is_public",true).single();
 if(error||!data)return <main className="publicPage"><h1>ABOUT ME ♡</h1><h2>Perfil no encontrado</h2><p>Puede que el enlace esté mal escrito o que el perfil no sea público.</p><Link href="/">Crear mi propio ABOUT ME</Link></main>;
 const theme=data.theme||{};
 return <main className="publicPage" style={{"--accent":theme.accent||"#d98eae","--bg":theme.background||"#fff8fb","--ink":theme.ink||"#463640",fontFamily:theme.font||"Georgia"}}>
  <header className="publicHero"><p>YOUR PERSONAL SPACE ON THE INTERNET</p><h1>ABOUT ME ♡</h1><h2>{data.display_name}</h2>{data.bio&&<p className="bio">{data.bio}</p>}</header>
  {categories.map((cat,i)=>{const filled=cat.items.filter(label=>{const v=data.answers?.[label];return (typeof v==="string"?v:v?.text)?.trim()||v?.image});if(!filled.length)return null;return <section className="publicCategory" key={cat.title}><h2>{i+1}. {cat.title}</h2><div className="publicGrid">{filled.map(label=>{const v=data.answers[label],val=typeof v==="string"?v:v?.text;return <article className="publicAnswer" key={label}><h3>{label}</h3>{val&&<p>{val}</p>}{v?.image&&<img src={v.image} alt={label}/>}</article>})}</div></section>})}
  <footer>Creado con ABOUT ME ♡ · <Link href="/">Crea el tuyo</Link></footer>
 </main>;
}
