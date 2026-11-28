"use client";

import { useEffect, useState } from "react";
import IslamicLibrary from "./islamic-library";

const cards = [
  { href: "/bibliotheque", icon: "▤", fr: "Bibliothèque numérique", ar: "المكتبة الرقمية", desc: "Accéder aux ressources documentaires et aux sciences islamiques.", descAr: "الوصول إلى المصادر والعلوم الإسلامية." },
  { href: "/tafsir", icon: "۞", fr: "Tafsir", ar: "التفسير", desc: "Étudier les commentaires du Coran.", descAr: "دراسة تفاسير القرآن الكريم." },
  { href: "/apprentissage", icon: "✧", fr: "Académie d’apprentissage", ar: "أكاديمية التعلم", desc: "Apprendre les lettres arabes, la lecture, le tajwid et les sciences islamiques avec des exercices.", descAr: "تعلم الحروف العربية والقراءة والتجويد والعلوم الإسلامية من خلال التمارين." },
  { href: "/coran", icon: "۞", fr: "Le Saint Coran", ar: "القرآن الكريم", desc: "Découvrir les sourates, les versets, les traductions et les ressources d’étude.", descAr: "اكتشف السور والآيات وترجمات المعاني وموارد الدراسة." },
  { href: "/hadiths", icon: "❖", fr: "Hadiths authentiques", ar: "الأحاديث النبوية", desc: "Étudier les paroles et actes prophétiques avec leurs références.", descAr: "ادرس أقوال النبي ﷺ وأفعاله مع توثيق مصادرها." },
  { href: "/sira", icon: "☾", fr: "La vie du Prophète ﷺ", ar: "السيرة النبوية", desc: "Parcourir les grandes étapes de la Sîra et son contexte historique.", descAr: "تعرّف على مراحل السيرة النبوية وسياقها التاريخي." },
  { href: "/encyclopedie-savants", icon: "۞", fr: "Encyclopédie des savants", ar: "موسوعة العلماء", desc: "Consulter les biographies des savants et les références des ouvrages classiques.", descAr: "تصفح تراجم العلماء ومراجع كتب التراث." },
  { href: "/sciences-islamiques", icon: "✧", fr: "Sciences islamiques", ar: "العلوم الإسلامية", desc: "Explorer le tafsir, le fiqh, la croyance, la langue arabe et le tajwid.", descAr: "استكشف التفسير والفقه والعقيدة واللغة العربية والتجويد." },
  { href: "/lieux-merveilles", icon: "⌖", fr: "Lieux et merveilles", ar: "الأماكن والعجائب", desc: "Découvrir les lieux sacrés, les mosquées historiques et le patrimoine islamique.", descAr: "اكتشف الأماكن المقدسة والمساجد التاريخية والتراث الإسلامي." },
  { href: "/a-propos", icon: "✦", fr: "À propos", ar: "من نحن", desc: "Comprendre la mission du projet et contacter son équipe.", descAr: "تعرّف على رسالة المشروع وتواصل مع فريقه." }
];

export default function HomePage(){
 const [ar,setAr]=useState(false);const [q,setQ]=useState("");const [date,setDate]=useState("");
 useEffect(()=>{const sync=()=>{const a=document.documentElement.lang==="ar";setAr(a);setDate(new Intl.DateTimeFormat(a?"ar":"fr",{calendar:"islamic-civil",day:"numeric",month:"long",year:"numeric"}).format(new Date()))};sync();window.addEventListener("site-language-change",sync);return()=>window.removeEventListener("site-language-change",sync)},[]);
 const normalize=(s:string)=>s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
 const results=cards.filter(c=>normalize([c.fr,c.ar,c.desc,c.descAr].join(" ")).includes(normalize(q.trim())));
 return <main className="v3-home container" id="main-content">
 <div className="v3-search"><label htmlFor="v3-search">{ar?"البحث في الأقسام":"Rechercher dans les rubriques"}</label><input id="v3-search" type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder={ar?"القرآن، الحديث، التفسير…":"Coran, hadiths, tafsir…"}/></div>
 <section className="v3-welcome"><div><p className="v3-kicker">{ar?"منصة المعرفة الإسلامية":"Votre espace de connaissance"}</p><h1 lang="ar">السلام عليكم</h1><p>{ar?"العودة إلى المصادر والتعلم بأمانة":"Revenir aux sources, apprendre chaque jour."}</p><small>{date} {ar?"· تاريخ حسابي":"· date calculée"}</small></div><img src="/logo-mark.svg" alt="" width="110" height="110"/></section>
 {!q&&<div className="v3-quick"><a href="/coran"><strong>{ar?"القرآن الكريم":"Lire le Coran"}</strong><span>{ar?"قراءة واستماع":"Lecture et récitations"}</span></a><a href="/assistant"><strong>Islam IA</strong><span>{ar?"البحث في المصادر":"Assistant documentaire"}</span></a></div>}
 <section><div className="v3-title"><h2>{ar?"أقسام المعرفة":"Explorer"}</h2><span role="status">{results.length}</span></div><div className="v3-grid">{results.map(c=><a key={c.href} href={c.href}><span className="v3-symbol" aria-hidden="true">{c.icon}</span><strong>{ar?c.ar:c.fr}</strong><small>{ar?c.descAr:c.desc}</small></a>)}</div>{!results.length&&<p>{ar?"لا نتائج":"Aucune rubrique trouvée."}</p>}</section>
 <section className="iao-panel"><h2>{ar?"المنشورات":"Publications et ressources"}</h2><p>{ar?"اكتشف المصادر المتاحة":"Retrouvez les ressources éditoriales et les parcours de lecture."}</p><a href="/publications">{ar?"عرض الموارد":"Voir les ressources"}</a></section>
 <section className="v3-study"><div><h2>{ar?"أكاديمية التعلم":"Votre parcours d’apprentissage"}</h2><p>{ar?"الحروف والقراءة والتجويد":"Alphabet arabe, lecture, tajwid et grammaire."}</p></div><a href="/apprentissage">{ar?"ابدأ":"Ouvrir l’académie"}</a></section>
 <section><h2>{ar?"البحث في المصادر":"Recherche documentaire"}</h2><IslamicLibrary mode="search"/></section>
 <p className="v3-credit">Abdourahamane Mohamed Bickri · {ar?"المؤسس":"Fondateur"}</p>
 </main>
}