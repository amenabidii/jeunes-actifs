const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const copy={
fr:[
'Accueil','L’association','Nos actions','Partenaires','Nous contacter','Kasserine, Tunisie','Jeunes','Actifs.',
'À Kasserine, on construit des robots au collège, on débat de sciences et on imagine des solutions pour sa commune.',
'Nos actions','Nous rejoindre','Tout a commencé à Kasserine.',
'En 2013, Bilel Mansouri fonde Jeunes Actifs. En 2017, le collectif devient une association officiellement enregistrée, à but non lucratif.',
'Notre point de départ, c’est ce que vivent les jeunes. En atelier, chacun peut poser une question, proposer une idée et trouver des personnes avec qui la réaliser.',
'Envie de participer à un atelier, de devenir bénévole ou de proposer un partenariat ? Écrivez-nous.',
'Votre nom','Adresse e-mail','Votre message','Préparer mon e-mail','Votre messagerie s’ouvrira pour relire et envoyer votre message.',
['Jeunesse','Citoyenneté','Créativité','Solidarité','Engagement','Éducation']],
en:[
'Home','About us','Our work','Partners','Contact us','Kasserine, Tunisia','Jeunes','Actifs.',
'In Kasserine, young people build robots at school, debate science and design solutions for their towns.',
'Our work','Join us','It started in Kasserine.',
'Bilel Mansouri founded Jeunes Actifs in 2013. The group officially registered as a nonprofit association in 2017.',
'We start with young people’s everyday experiences. Our workshops give everyone a place to ask questions, suggest an idea and find people to make it happen with.',
'Want to join a workshop, volunteer or partner with us? Get in touch.',
'Your name','Email address','Your message','Prepare email','Your email app will open so you can review and send your message.',
['Youth','Citizenship','Creativity','Solidarity','Commitment','Education']],
ar:[
'الرئيسية','من نحن','أنشطتنا','شركاؤنا','تواصل معنا','القصرين، تونس','شباب','فاعل',
'في القصرين، نصنع الروبوتات في المدارس الإعدادية ونناقش دور العلوم ونبتكر حلولًا لبلدياتنا.',
'أنشطتنا','انضم إلينا','البداية من القصرين',
'أسّس بلال المنصوري جمعية شباب فاعل سنة 2013، وسُجّلت رسميًا كجمعية غير ربحية سنة 2017.',
'ننطلق من تجارب الشباب اليومية. في ورشاتنا مساحة لكل شخص ليطرح أسئلته ويقترح فكرة ويلتقي بمن يشاركه في تنفيذها.',
'هل ترغب في المشاركة في ورشة أو التطوّع أو اقتراح شراكة؟ راسلنا.',
'الاسم','البريد الإلكتروني','رسالتك','إعداد الرسالة','سيفتح تطبيق البريد الإلكتروني لمراجعة رسالتك وإرسالها.',
['الشباب','المواطنة','الإبداع','التضامن','الالتزام','التعليم']],
}
const labels={
 news:['Actualités','Latest','المستجدات'],
 since:['Depuis 2013 ↗','Since 2013 ↗','منذ 2013 ↗'],
 latest:['À la une à Kasserine','Kasserine news','أخبار القصرين'],
 headline:['La science en débat','Science up for debate','العلوم موضوع نقاش'],
 debate:['Débats Jeunesse & Sciences','Youth & Science Debates','حوار الشباب والعلوم'],
 intro:['Comment les sciences peuvent-elles répondre aux besoins des jeunes en milieu rural ? À Kasserine, nous posons cette question aux acteurs de l’éducation, de la jeunesse et de la recherche.','How can science meet the needs of young people in rural communities? In Kasserine we brought this question to people working in education, youth services and research.','كيف يمكن للعلوم أن تستجيب لاحتياجات الشباب في المناطق الريفية؟ في القصرين طرحنا هذا السؤال على ممثلي قطاعات التربية والشباب والبحث العلمي.'],
 report:['À l’espace El Madar de l’Institut supérieur des arts et métiers de Kasserine, des représentants de trois ministères ont échangé sur les moyens de soutenir les initiatives des jeunes. Cette rencontre fait partie de notre projet sur les sciences, l’entrepreneuriat et le développement rural.','At El Madar, a meeting space at the Higher Institute of Arts and Crafts in Kasserine, representatives of three ministries discussed ways to support youth initiatives. The session was part of our project on science, entrepreneurship and rural development.','احتضن فضاء المدار بالمعهد العالي للفنون والحرف بالقصرين لقاءً جمع ممثلين عن ثلاث وزارات لمناقشة سبل دعم مبادرات الشباب. يندرج اللقاء ضمن مشروعنا لتوظيف العلوم والتكنولوجيا في خدمة ريادة الأعمال والتنمية بالمناطق الريفية.'],
 post:['Lire la publication','Read the post','اقرأ المنشور'],
 work:['Sur le terrain','In the field','من الميدان'],
 partners:['Des organisations et des programmes qui ont accompagné nos activités, de la recherche participative aux échanges entre jeunes.','Organisations and programmes behind our participatory research and youth exchanges.','منظمات وبرامج رافقت أنشطتنا في مجالات البحث التشاركي والتبادل الشبابي.'],
 unicef:['UNICEF Tunisie','UNICEF Tunisia','يونيسف تونس'],
 ypar:['Recherche participative des jeunes','Youth participatory action research','البحث التشاركي بقيادة الشباب'],
 network:['À Kasserine, nous travaillons aussi avec Green Kasserine et La Septième Dimension (7D) dans le cadre de Dynamique 3M.','We also work with Green Kasserine and La Septième Dimension (7D) through Dynamique 3M.','نتعاون أيضًا مع جمعية القصرين الخضراء وجمعية البعد السابع ضمن برنامج ديناميكية 3M بالقصرين.'],
 address:['Rue Rchid Jabbari, Kasserine, Tunisie','Rue Rchid Jabbari, Kasserine, Tunisia','نهج رشيد الجباري، القصرين، تونس'],
 more:['En savoir plus','Learn more','المزيد'],
 cover:['Selfie de groupe en plein air à Jeunes Actifs','Jeunes Actifs members taking a group selfie outdoors','صورة جماعية لشباب الجمعية في الهواء الطلق']
}
const stories=[
{code:'CILG · EU4Youth',photo:'atelier',url:'https://www.cilg-international.org/wp-content/uploads/2026/11/book_numerique_leger.pdf#page=196',
fr:['Numérique','Jeunes développeurs','À Haïdra, Khamouda et Kasserine ville, le projet invite élèves et étudiants à partir d’un besoin de leur commune pour imaginer une solution numérique.','Clubs de robotique, développement web et hackathons permettent aux équipes de passer d’une idée à un prototype. Un kit pédagogique aide à transmettre ces compétences.','Travail collectif autour d’une table de création.'],
en:['Digital skills','Young developers','In Haïdra, Khamouda and Kasserine city, pupils and university students start with a need in their municipality and design a digital response.','Robotics clubs, web development and hackathons help teams build prototypes. A teaching kit helps others learn the same skills.','Young people working together at a workshop.'],
ar:['البرمجة','مطوّرون شباب','ينطلق التلاميذ والطلبة في حيدرة وخمودة ومدينة القصرين من احتياجات بلدياتهم لتصميم حلول رقمية.','تساعد نوادي الروبوتات وتطوير الويب ومسابقات البرمجة الفرق على تحويل الفكرة إلى نموذج أولي. وتتيح الحقيبة البيداغوجية نقل المعارف إلى الآخرين.','عمل جماعي في ورشة.']},
{code:'SWAFY',icon:'⚙',url:'https://www.eumedbridge.eu/fr/news/la-technologie-et-la-science-au-service-des-jeunes-en-tunisie/',
fr:['Robotique','Des robots au collège','Aux collèges Hay Fateh et Hay El Manar, les clubs de robotique ont reçu des kits et du matériel informatique. Les élèves disposent ainsi de composants pour construire et programmer leurs propres prototypes.','Ce projet de Jeunes Actifs fait partie de SWAFY, financé par l’Union européenne et géré par l’Agence nationale de la promotion de la recherche scientifique.'],
en:['Robotics','Robots in the classroom','Robotics clubs at Hay Fateh and Hay El Manar middle schools received kits and computers so pupils can build and program their own prototypes.','This Jeunes Actifs project is part of SWAFY, funded by the EU and managed by Tunisia’s national agency for the promotion of scientific research.'],
ar:['الروبوتات','الروبوتات في المدارس الإعدادية','تسلّم ناديا الروبوتات بإعداديتي حي الفتح وحي المنار تجهيزات إعلامية ومجموعات لتركيب الروبوتات تتيح للتلاميذ بناء نماذجهم وبرمجتها.','تنفذ جمعية شباب فاعل المشروع ضمن برنامج سوافي بتمويل من الاتحاد الأوروبي وإدارة الوكالة الوطنية للنهوض بالبحث العلمي.']},
{code:'YPAR · UNICEF',photo:'unicef',
fr:['Environnement','Dessiner le climat de demain','Le 25 janvier 2023, des enfants ont dessiné leur environnement au présent puis imaginé son avenir. Dans un dessin, des poissons nagent près des maisons tandis qu’un arbre brûle à quelques pas.','En comparant les scènes, les enfants ont expliqué leurs inquiétudes face à la pollution et aux incendies. Cette démarche de recherche participative donne une place à leur propre lecture du changement climatique.','Rencontre autour de la recherche participative avec UNICEF Tunisie.'],
en:['Environment','Drawing tomorrow’s climate','On 25 January 2023, children drew their surroundings and imagined their future. One picture showed fish swimming near homes while a tree burned close by.','Comparing the drawings let children explain their worries about pollution and fires. Participatory research puts their own understanding of climate change at the centre of the conversation.','Participatory research meeting with UNICEF Tunisia.'],
ar:['البيئة','المناخ بريشة الأطفال','في 25 جانفي 2023 رسم الأطفال بيئتهم كما يرونها اليوم ثم تخيّلوا مستقبلها. في إحدى الرسومات تسبح الأسماك قرب المنازل وعلى بُعد خطوات تحترق شجرة.','من خلال مقارنة الرسومات شرح الأطفال مخاوفهم من التلوث والحرائق. ويمنحهم البحث التشاركي فرصة التعبير عن فهمهم للتغير المناخي بكلماتهم.','لقاء للبحث التشاركي مع يونيسف تونس.']},
{code:'2026 — 2027',icon:'3M',url:'https://jsfkasserine.org/projet-3m-renforcement-des-capacites-de-la-societe-civile-a-kasserine/',
fr:['Vie associative','Dynamique 3M','Avec Green Kasserine et La Septième Dimension, nous accompagnons les associations locales dans la gestion de leurs projets.','Au complexe de jeunesse de Kasserine, une journée de formation a réuni les associations autour de leurs pratiques administratives et financières. Les participants ont comparé leurs méthodes de gestion et partagé leurs expériences.'],
en:['Civil society','Dynamique 3M','With Green Kasserine and La Septième Dimension, we support local associations in running their projects.','At the Kasserine youth complex, a training day brought associations together to compare administrative and financial practices and share what works for their teams.'],
ar:['المجتمع المدني','ديناميكية 3M','نعمل مع جمعيتي القصرين الخضراء والبعد السابع على مرافقة الجمعيات المحلية في إدارة مشاريعها.','جمع يوم تكويني بالمركب الشبابي بالقصرين ممثلين عن جمعيات المنطقة لتبادل التجارب ومقارنة طرق التصرف الإداري والمالي.']}]

let current=0
function render(lang){
 const t=copy[lang]
 const label=key=>labels[key][['fr','en','ar'].indexOf(lang)]
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 $('select').value=lang
 all('[data-i]').forEach(e=>{const key=e.dataset.i;e.textContent=t[key]??label(key)})
 $('.strip').innerHTML=[...t[20],...t[20]].map(s=>'<b>✳</b>'+s).join('')
 $('time').textContent=new Intl.DateTimeFormat(lang==='ar'?'ar-TN':lang,{dateStyle:'long'}).format(new Date(2026,10,28))
 $('#cover').alt=label('cover')
 $('.topics').innerHTML=stories.map(s=>'<button aria-controls="story">'+s[lang][0]+'</button>').join('')
 function show(i){
  current=i
  all('.topics button').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
  const s=stories[i], [,title,first,last,alt]=s[lang]
  const art=s.photo?'<img src="'+s.photo+'.jpg" alt="'+alt+'">':'<div class="symbol" aria-hidden="true">'+s.icon+'</div>'
  const link=s.url?'<a class="more" href="'+s.url+'">'+label('more')+' ↗</a>':''
  $('#story').innerHTML=art+'<article><small dir="ltr">'+s.code+'</small><h3>'+title+'</h3><p>'+first+'</p><p>'+last+'</p>'+link+'</article>'
 }
 all('.topics button').forEach((btn,i)=>btn.onclick=()=>show(i))
 show(current)
}
$('select').onchange=e=>{render(e.target.value);try {localStorage.setItem('ja-lang',e.target.value)} catch {}}
let preferred='fr'
try {preferred=localStorage.getItem('ja-lang')||'fr'} catch {}
render(Object.hasOwn(copy,preferred)?preferred:'fr')

$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.addEventListener('click',e=>{if(e.target!==$('#menu')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('nav').classList.contains('open')){
  $('#menu').click()
  $('#menu').focus()
 }
})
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
