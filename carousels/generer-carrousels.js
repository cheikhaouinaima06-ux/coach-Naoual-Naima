const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = __dirname;

const C = {
 '01-cv-invisible-des-mamans': [
  {t:'cover', k:'14 ans de « pause »', h:'On m’a demandé ce que j’avais fait pendant 14 ans.', s:'Voici mon <em>vrai</em> CV.'},
  {t:'vs', k:'Ce que la société voit', a:'« Mère au foyer »', b:'Ce que je faisais vraiment, 24h/24 :', list:['Direction des opérations','Gestion financière','Négociation','Responsable bien-être']},
  {t:'skill', n:'01', k:'Directrice des opérations', h:'3 emplois du temps, 0 retard à l’école, et des imprévus chaque jour.', tag:'Gestion de projet'},
  {t:'skill', n:'02', k:'Responsable financière', h:'Un budget familial tenu au dirham près, chaque mois.', tag:'Gestion budgétaire'},
  {t:'skill', n:'03', k:'Négociatrice en chef', h:'Légumes, devoirs, écrans : tu négocies 20 fois par jour.', tag:'Communication & négociation'},
  {t:'skill', n:'04', k:'Responsable du bien-être', h:'La santé, les repas et le moral de toute la maison.', tag:'Empathie & leadership'},
  {t:'quote', h:'Les compétences ne s’effacent pas.<br><em>Elles s’accumulent.</em>'},
  {t:'cta', h:'Et toi, quelle compétence as-tu développée sans t’en rendre compte ?', lines:['💬 Écris-la en commentaire','🔖 Enregistre ce post pour les jours de doute','📩 Envoie-le à une maman qui doit le lire']},
 ],
 '02-rituels-bien-etre-express': [
  {t:'cover', k:'Bien-être · Lifestyle', h:'Pas une minute pour toi ?', s:'5 rituels qui tiennent <em>dans</em> ta journée de femme occupée.'},
  {t:'skill', n:'01', k:'Le verre d’eau avant le café', h:'Le soir, pose un verre près de l’évier. Le matin, il t’attend.', tag:'Astuce : accroche l’habitude à un geste existant'},
  {t:'skill', n:'02', k:'2 minutes de lumière', h:'Dès le réveil, ouvre la fenêtre ou sors sur le balcon.', tag:'La lumière du matin aide à caler ton horloge interne'},
  {t:'skill', n:'03', k:'L’assiette en 3 parts', h:'½&nbsp;légumes<br>¼&nbsp;protéines<br>¼&nbsp;féculents.', tag:'Pas de calcul, juste un repère visuel'},
  {t:'skill', n:'04', k:'Bouge pendant que ça chauffe', h:'Le thé infuse, les pâtes cuisent : 10 squats, 10 montées sur pointes.', tag:'Le sport qui ne demande pas de créneau'},
  {t:'skill', n:'05', k:'Le carnet des 3 victoires', h:'Chaque soir, note 3 choses réussies. Même minuscules.', tag:'Ton cerveau apprend à voir ce qui avance'},
  {t:'quote', h:'Le bien-être n’est pas un luxe.<br><em>C’est une organisation.</em>'},
  {t:'cta', h:'Lequel tu commences demain ?', lines:['💬 Réponds 1, 2, 3, 4 ou 5 en commentaire','🔖 Enregistre pour ne pas oublier','📩 Partage à une amie qui court partout']},
 ],
 '03-plan-b-5-questions': [
  {t:'cover', k:'Indépendance · Plan B', h:'Tu rêves de liberté financière ?', s:'Avant de te lancer, réponds à ces <em>5 questions</em>.'},
  {t:'skill', n:'Q1', k:'Combien d’heures puis-je vraiment donner ?', h:'5 heures régulières valent mieux que 20 heures rêvées.', tag:'Sois honnête avec ton agenda'},
  {t:'skill', n:'Q2', k:'Qu’est-ce que je sais déjà faire ?', h:'Organiser, conseiller, rassurer, convaincre…', tag:'Ton expérience est ton capital de départ'},
  {t:'skill', n:'Q3', k:'Suis-je prête à apprendre en public ?', h:'Les réseaux récompensent celles qui partagent leur chemin, pas celles qui attendent d’être parfaites.', tag:'Commence imparfaite, mais commence'},
  {t:'skill', n:'Q4', k:'Est-ce que je crois au projet ?', h:'On ne recommande bien que ce qu’on utilise soi-même.', tag:'La sincérité, ça se voit'},
  {t:'skill', n:'Q5', k:'Qui va m’accompagner ?', h:'Seule, on va vite. Accompagnée, on tient dans la durée.', tag:'Une équipe · une méthode · une mentor'},
  {t:'quote', h:'Un Plan B n’est pas un pari.<br><em>C’est un projet organisé.</em>'},
  {t:'cta', h:'Tu veux savoir comment j’ai commencé après 14 ans de pause ?', lines:['📩 Écris « PLAN B » en message privé','🤍 Je te réponds personnellement','🔖 Enregistre ce post pour y revenir']},
 ],
 '04-relax-take-it-easy': [
  {t:'cover', k:'Relax · Take it easy', h:'Tu en fais trop. Et personne ne te l’a jamais dit.', s:'Voici <em>7 permissions</em> que je te signe aujourd’hui.'},
  {t:'skill', n:'01', k:'Le droit de ne pas répondre tout de suite', h:'Ton téléphone n’est pas une urgence. Les messages peuvent attendre.', tag:'Astuce : 30 min en mode avion chaque jour'},
  {t:'skill', n:'02', k:'Le droit au dîner simple', h:'Une omelette et une salade, c’est un vrai repas.', tag:'Le soir, on vise le simple, pas le parfait'},
  {t:'skill', n:'03', k:'Le droit de dire non', h:'« Non, je ne peux pas. »<br>La phrase est complète.', tag:'Pas besoin de te justifier'},
  {t:'skill', n:'04', k:'Le droit de te reposer avant d’être épuisée', h:'Le repos n’est pas une récompense. C’est ton carburant.', tag:'15 min allongée, les jambes contre le mur'},
  {t:'skill', n:'05', k:'Le droit à une maison pas parfaite', h:'Des jouets au sol, c’est une maison où l’on vit.', tag:'Règle des 10 min de rangement, pas plus'},
  {t:'skill', n:'06', k:'Le droit de demander de l’aide', h:'Déléguer, ce n’est pas échouer. C’est s’organiser.', tag:'Une petite tâche par personne, chaque soir'},
  {t:'skill', n:'07', k:'Le droit à un moment rien qu’à toi', h:'Pas pour la maison, pas pour les enfants. Pour toi.', tag:'Note-le dans ton agenda comme un rendez-vous'},
  {t:'quote', h:'Une femme reposée n’est pas une femme paresseuse.<br><em>C’est une femme qui dure.</em>'},
  {t:'cta', h:'Laquelle tu t’accordes cette semaine ?', lines:['💬 Écris son numéro en commentaire','📩 Envoie ce post à une femme qui en fait trop','🔖 Enregistre-le pour les jours de rush']},
 ],
};
const css = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#000}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background:radial-gradient(120% 80% at 85% 0%,#F3EBDA 0%,#E6D8BC 60%);color:#3B4426;font-family:'Jost',sans-serif;font-weight:300;padding:110px 96px}
.s:after{content:'';position:absolute;inset:40px;border:1px solid rgba(85,98,50,.35);pointer-events:none}
.top{position:absolute;top:72px;left:96px;right:96px;display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:22px;letter-spacing:.18em;text-transform:uppercase;color:rgba(59,68,38,.6)}
.bot{position:absolute;bottom:72px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center;font-size:24px;letter-spacing:.12em;text-transform:uppercase;color:rgba(59,68,38,.65)}
.bot b{color:#556B2F;font-weight:400}
.k{font-family:'JetBrains Mono',monospace;color:#556B2F;font-size:28px;letter-spacing:.16em;text-transform:uppercase;margin-bottom:44px}
.serif{font-family:'Cormorant Garamond',serif;font-weight:400;line-height:1.08}
em{font-style:italic;color:#6B7A3C}
.center{height:100%;display:flex;flex-direction:column;justify-content:center}
.cover h1{font-size:104px;margin-bottom:48px}
.cover p{font-size:58px;line-height:1.2;color:rgba(59,68,38,.85)}
.rule{width:120px;height:2px;background:#556B2F;margin:56px 0}
.num{font-family:'Cormorant Garamond',serif;font-size:260px;line-height:.9;color:#556B2F;opacity:.9}
.skill h2{font-size:52px;font-family:'Jost';font-weight:400;color:#3B4426;margin:28px 0 40px}
.skill p{font-family:'Cormorant Garamond',serif;font-size:80px;line-height:1.12}
.tag{display:inline-block;background:#556B2F;color:#F3EBDA !important;margin-top:64px;padding:22px 34px;border:1px solid #556B2F;color:#6B7A3C;font-size:32px;letter-spacing:.04em}
.vs .a{font-family:'Cormorant Garamond',serif;font-size:110px;color:rgba(59,68,38,.4);text-decoration:line-through;text-decoration-color:#556B2F;text-decoration-thickness:4px}
.vs .b{font-size:40px;margin:60px 0 36px;color:rgba(59,68,38,.8)}
.vs li{list-style:none;font-family:'Cormorant Garamond',serif;font-size:70px;padding:14px 0;border-bottom:1px solid rgba(59,68,38,.18)}
.vs li:before{content:'— ';color:#556B2F}
.quote h1{font-size:112px;text-align:center}
.quote .mark{font-family:'Cormorant Garamond',serif;font-size:300px;color:#556B2F;text-align:center;line-height:.5;height:150px}
.cta h1{font-size:84px;margin-bottom:70px}
.cta li{list-style:none;font-size:42px;padding:26px 0;border-top:1px solid rgba(59,68,38,.18)}
.sig{margin-top:70px;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:56px;color:#556B2F}
`;
function slide(d,i,n){
 const top=`<div class="top"><span>Naoual Naima</span><span>${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}</span></div>`;
 const bot=i<n-1?`<div class="bot"><span>Liberté · Bien-être · Organisation</span><b>Glisse →</b></div>`:`<div class="bot"><span>Liberté · Bien-être · Organisation</span><b>♡</b></div>`;
 let b='';
 if(d.t==='cover') b=`<div class="center cover"><div class="k">${d.k}</div><h1 class="serif">${d.h}</h1><div class="rule"></div><p class="serif">${d.s}</p></div>`;
 if(d.t==='vs') b=`<div class="center vs"><div class="k">${d.k}</div><div class="a">${d.a}</div><div class="b">${d.b}</div><ul>${d.list.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
 if(d.t==='skill') b=`<div class="center skill"><div class="num">${d.n}</div><h2>${d.k}</h2><p>${d.h}</p><div><span class="tag">${d.tag}</span></div></div>`;
 if(d.t==='quote') b=`<div class="center quote"><div class="mark">“</div><h1 class="serif">${d.h}</h1></div>`;
 if(d.t==='cta') b=`<div class="center cta"><div class="k">À toi</div><h1 class="serif">${d.h}</h1><ul>${d.lines.map(x=>`<li>${x}</li>`).join('')}</ul><div class="sig">— Naoual Naima</div></div>`;
 return `<section class="s ${d.t}">${top}${b}${bot}</section>`;
}
(async()=>{
 const br=await chromium.launch(); const pg=await br.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
 for(const [name,sl] of Object.entries(C)){
  const dir=path.join(OUT,name); fs.mkdirSync(dir,{recursive:true});
  const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=JetBrains+Mono&family=Jost:wght@300;400&display=swap" rel="stylesheet"><style>${css}</style></head><body>${sl.map((d,i)=>slide(d,i,sl.length)).join('')}</body></html>`;
  fs.writeFileSync(path.join(dir,'source.html'),html);
  await pg.setContent(html,{waitUntil:'networkidle'}); await pg.evaluate(()=>document.fonts.ready);
  const els=await pg.$$('section.s');
  for(let i=0;i<els.length;i++) await els[i].screenshot({path:path.join(dir,`slide-${String(i+1).padStart(2,'0')}.png`)});
 }
 await br.close();
})();
