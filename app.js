const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const photos=['ensemble','sortie','ballons','atelier','unicef','sport']
const copy={
fr:[
'Accueil','L’association','Nos actions','Galerie','Nous contacter','Kasserine, Tunisie','Jeunes','Actifs.',
'À Kasserine, nous donnons aux jeunes les moyens de faire entendre leur voix et de transformer leurs idées en projets pour leur communauté.',
'Nos actions','Nous rejoindre','Tout a commencé à Kasserine.',
'En 2013, Bilel Mansouri fonde Jeunes Actifs. En 2017, le collectif devient une association officiellement enregistrée, à but non lucratif.',
'Notre point de départ, c’est ce que vivent les jeunes. En atelier, chacun peut poser une question, proposer une idée et trouver des personnes avec qui la réaliser.',
'Envie de participer à un atelier, de devenir bénévole ou de proposer un partenariat ? Écrivez-nous.',
'Votre nom','Adresse e-mail','Votre message','Préparer mon e-mail','Votre messagerie s’ouvrira pour relire et envoyer votre message.',
['Jeunesse','Citoyenneté','Créativité','Solidarité','Engagement','Éducation'],
['Participation citoyenne','Avec le projet YPAR de recherche participative avec UNICEF Tunisie, les jeunes prennent part à la recherche sur les questions qui les concernent.'],
['Ateliers créatifs','Autour d’une table, les participants dessinent, confrontent leurs idées et construisent ensemble une réponse à un défi commun.'],
['Sport et solidarité','Les rencontres sportives et les sorties créent des liens entre jeunes de Kasserine. Chacun y trouve sa place dans l’équipe.'],
['Atelier de groupe','Autoportrait collectif en plein air','Rencontre de l’association','Création en équipe','Recherche participative avec UNICEF Tunisie','L’équipe sportive'],'Photo précédente','Photo suivante'],
en:[
'Home','About us','Our work','Gallery','Contact us','Kasserine, Tunisia','Jeunes','Actifs.',
'In Kasserine, we help young people speak up and turn their ideas into projects for their community.',
'Our work','Join us','It started in Kasserine.',
'Bilel Mansouri founded Jeunes Actifs in 2013. The group officially registered as a nonprofit association in 2017.',
'We start with young people’s everyday experiences. Our workshops give everyone a place to ask questions, suggest an idea and find people to make it happen with.',
'Want to join a workshop, volunteer or partner with us? Get in touch.',
'Your name','Email address','Your message','Prepare email','Your email app will open so you can review and send your message.',
['Youth','Citizenship','Creativity','Solidarity','Commitment','Education'],
['Civic participation','Through the YPAR project with UNICEF Tunisia, young people take part in research on issues that affect them.'],
['Creative workshops','Around a shared table, participants sketch, compare ideas and work together on a common challenge.'],
['Sport and solidarity','Sports and outings bring young people in Kasserine together and help everyone find their place on the team.'],
['Group workshop','Outdoor group selfie','Association gathering','Creative teamwork','Participatory research with UNICEF Tunisia','Sports team'],'Previous photo','Next photo'],
ar:[
'الرئيسية','من نحن','أنشطتنا','الصور','تواصل معنا','القصرين، تونس','شباب','فاعل',
'في القصرين، نساعد الشباب على إيصال أصواتهم وتحويل أفكارهم إلى مشاريع تخدم مجتمعهم.',
'أنشطتنا','انضم إلينا','البداية من القصرين',
'أسّس بلال المنصوري جمعية شباب فاعل سنة 2013، وسُجّلت رسميًا كجمعية غير ربحية سنة 2017.',
'ننطلق من تجارب الشباب اليومية. في ورشاتنا مساحة لكل شخص ليطرح أسئلته ويقترح فكرة ويلتقي بمن يشاركه في تنفيذها.',
'هل ترغب في المشاركة في ورشة أو التطوّع أو اقتراح شراكة؟ راسلنا.',
'الاسم','البريد الإلكتروني','رسالتك','إعداد الرسالة','سيفتح تطبيق البريد الإلكتروني لمراجعة رسالتك وإرسالها.',
['الشباب','المواطنة','الإبداع','التضامن','الالتزام','التعليم'],
['المشاركة المدنية','من خلال مشروع البحث التشاركي مع اليونيسف في تونس، يساهم الشباب في دراسة القضايا التي تهمّهم.'],
['ورشات إبداعية','حول طاولة واحدة، يرسم المشاركون أفكارهم ويناقشونها ويعملون معًا لإيجاد حلول لتحديات مشتركة.'],
['الرياضة والتضامن','تجمع الأنشطة الرياضية والرحلات بين شباب القصرين وتتيح لكل مشارك أن يجد مكانه في الفريق.'],
['ورشة جماعية','صورة جماعية في الهواء الطلق','لقاء الجمعية','عمل إبداعي جماعي','البحث التشاركي مع اليونيسف في تونس','الفريق الرياضي'],'الصورة السابقة','الصورة التالية']}
let t,index=0
function slide(i){
 index=(i+3)%3
 $('#cover').src=photos[index]+'.jpg'
 $('#cover').alt=t[24][index]
 all('#dots button').forEach((b,j)=>{b.classList.toggle('on',j===index);b.setAttribute('aria-pressed',j===index)})
}
function render(lang){
 t=copy[lang]
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 $('select').value=lang
 all('[data-i]').forEach(e=>e.textContent=t[e.dataset.i])
 $('.strip').innerHTML=[...t[20],...t[20]].map(s=>'<b>✳</b>'+s).join('')
 $('#actions .grid').innerHTML=t.slice(21,24).map(([title,body])=>'<details><summary>'+title+'</summary><p>'+body+'</p></details>').join('')
 $('#gallery .grid').innerHTML=photos.map((p,i)=>'<button><img loading="lazy" src="'+p+'.jpg" alt="'+t[24][i]+'"></button>').join('')
 $('#dots').innerHTML=t[24].slice(0,3).map(s=>'<button aria-label="'+s+'"></button>').join('')
 all('#dots button').forEach((b,i)=>b.onclick=()=>slide(i))
 $('#prev').ariaLabel=t[25]
 $('#next').ariaLabel=t[26]
 $('#close').ariaLabel=({ar:'إغلاق',fr:'Fermer',en:'Close'})[lang]
 slide(index)
}
$('select').onchange=e=>{render(e.target.value);localStorage.setItem('ja-lang',e.target.value)}
render(localStorage.getItem('ja-lang')||'fr')
$('#prev').onclick=()=>slide(index-1)
$('#next').onclick=()=>slide(index+1)
let x
$('#cover').ontouchstart=e=>x=e.touches[0].clientX
$('#cover').ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>45)slide(index+Math.sign(dx))}
$('#gallery').onclick=e=>{
 const img=e.target.closest('button')?.querySelector('img')
 if(!img)return
 $('dialog img').src=img.src
 $('dialog img').alt=$('dialog p').textContent=img.alt
 $('dialog').showModal()
}
$('#close').onclick=()=>$('dialog').close()
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.addEventListener('click',e=>{if(e.target!==$('#menu')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}})
function highlight(){
 let active=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<160).pop()
 all('nav a').forEach(a=>a.classList.toggle('active',a===active&&$('#contact').getBoundingClientRect().top>200))
}
onscroll=highlight
highlight()
$('form').onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.target)
 const body=[f.get('msg'),'',f.get('person'),f.get('email')].join('\n')
 location.href=$('[href^="mailto"]').href+'?subject=Jeunes%20Actifs&body='+encodeURIComponent(body)
}
