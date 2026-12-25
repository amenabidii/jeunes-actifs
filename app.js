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
 headline:['Espace Al Madar','Al Madar Space','فضاء المدار'],
 visit:['Explorer l’espace Al Madar','Explore Al Madar','اكتشف فضاء المدار'],
 space:['Le lieu','The space','المكان'],
 meet:['Les débats','Debates','الحوارات'],
 youth:['Parole aux jeunes','Youth voices','صوت الشباب'],
 follow:['Toutes les actualités sur Facebook','More updates on Facebook','كل المستجدات على فيسبوك'],
 show:['Voir tous les logos','Show all logos','عرض كل الشعارات'],
 hide:['Retour au défilement','Back to scrolling','العودة إلى الشريط'],
 prev:['Précédent','Previous','السابق'],
 next:['Suivant','Next','التالي'],
 invite:['Proposer une activité','Suggest an activity','اقترح نشاطًا'],
 post:['Lire la publication','Read the post','اقرأ المنشور'],
 work:['Sur le terrain','In the field','من الميدان'],
 partners:['Au fil de nos projets, nous avons travaillé avec des associations, des collectivités et des programmes des deux rives de la Méditerranée.','Our projects bring together associations, public institutions and programmes from both shores of the Mediterranean.','جمعت مشاريعنا جمعيات ومؤسسات عمومية وبرامج من ضفّتي البحر الأبيض المتوسط.'],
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

const updates=[
 {
  date:'2026-09-21', source:'ISAM × Jeunes Actifs', link:'#contact',
  fr:['Un lieu pour vos idées','À l’Institut supérieur des arts et métiers de Kasserine, les étudiants, les jeunes et les associations ont un lieu commun pour apprendre, créer et préparer leurs projets.','Nous avons ouvert Al Madar avec l’ISAM, grâce au soutien de l’Institut français de Tunisie. Vous avez une idée d’atelier ou de rencontre ? Parlez-nous de votre projet.'],
  en:['A space for your ideas','At the Higher Institute of Arts and Crafts in Kasserine, students, young people and local associations share a space to learn, create and plan projects.','We opened Al Madar with ISAM, with support from the French Institute of Tunisia. Have an idea for a workshop or a meeting? Tell us about it.'],
  ar:['مساحة لأفكاركم','في المعهد العالي للفنون والحرف بالقصرين، يلتقي الطلبة والشباب والجمعيات المحلية في فضاء مشترك للتعلّم والإبداع وإعداد المشاريع.','افتتحنا فضاء المدار بالشراكة مع المعهد وبدعم من المعهد الفرنسي بتونس. هل لديكم فكرة ورشة أو لقاء؟ شاركونا مقترحاتكم.']
 },
 {
  date:'2026-11-28',source:'SWAFY',link:'https://www.facebook.com/jeunes.actifs.kasserine/posts/pfbid02NWJoipbDtGgv4FMRwcNooSfUrdnkRbTnCDbogVyswkwyosmuigAyuUocY9smFwv4l',
  fr:['Débats Jeunesse & Sciences','Comment les sciences peuvent-elles répondre aux besoins des jeunes en milieu rural ? À Al Madar, nous avons réuni des représentants de trois ministères pour en discuter.','Enseignement supérieur et recherche scientifique, jeunesse et sports, éducation… Les participants ont exploré des pistes de coopération pour soutenir les initiatives des jeunes de Kasserine.'],
  en:['Youth & Science Debates','How can science meet the needs of young people in rural communities? At Al Madar we brought together representatives from three ministries to discuss this question.','People working in higher education and research, youth and sports, and education explored ways to support youth initiatives together in Kasserine.'],
  ar:['حوار الشباب والعلوم','كيف يمكن للعلوم أن تستجيب لاحتياجات الشباب في المناطق الريفية؟ جمعنا في فضاء المدار ممثلين عن ثلاث وزارات لبحث هذا السؤال.','ناقش ممثلو التعليم العالي والبحث العلمي والشباب والرياضة والتربية سبل التعاون لدعم مبادرات شباب القصرين وربط البحث العلمي بحاجيات الجهة.']
 },
 {
  date:'2026-11-26',source:'SWAFY',link:'https://www.facebook.com/jeunes.actifs.kasserine/posts/pfbid0263NgUhBtDvLAHPVJ9vPJSn55EVbTJLvyTn8jjTNuTSigNpWHevzqaPKJykc3HrGcl',
  fr:['De Kasserine au débat national','Nous avons invité les jeunes de la région à deux discussions en ligne les 28 et 29 novembre 2026 pour partager leurs idées sur l’avenir des sciences.','Leurs propositions avaient vocation à nourrir les recommandations de Kasserine pour le dialogue national sur la jeunesse et les sciences.'],
  en:['From Kasserine to the national debate','We invited young people across the region to two online discussions on 28 and 29 November 2026 to share their ideas for the future of science.','Their proposals were intended to inform Kasserine’s recommendations for the national dialogue on youth and science.'],
  ar:['من القصرين إلى الحوار الوطني','دعونا شباب الجهة إلى جلستين عن بعد يومي 28 و29 نوفمبر 2026 للتعبير عن آرائهم وتصوراتهم لمستقبل العلوم.','كان الهدف من جمع مقترحاتهم صياغة توصيات جهوية من القصرين تساهم في الحوار الوطني حول الشباب والعلوم.']
 }
]
let selectedNews=0
function renderNews(lang,label){
 const tabs=all('.switches button')
 const change=n=>{
  selectedNews=(n+updates.length)%updates.length
  const item=updates[selectedNews]
  const [heading,lead,body]=item[lang]
  const date=new Intl.DateTimeFormat(lang==='ar'?'ar-TN':lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date(item.date))
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===selectedNews))
  $('#madar').dataset.page=selectedNews
  $('.bulletin').innerHTML=`<small><bdi>${item.source}</bdi> · <time datetime="${item.date}">${date}</time></small>
   <h3>${heading}</h3><p>${lead}</p><p>${body}</p>
   <a class="more" href="${item.link}">${label(selectedNews?'post':'invite')} ↗</a>`
  $('#count').textContent='0'+(selectedNews+1)+' / 03'
 }
 tabs.forEach((b,i)=>b.onclick=()=>change(i))
 $('#backNews').ariaLabel=label('prev')
 $('#nextNews').ariaLabel=label('next')
 $('#backNews').onclick=()=>change(selectedNews-1)
 $('#nextNews').onclick=()=>change(selectedNews+1)
 change(selectedNews)
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let expanded=reduced.matches
function partnerControls(label){
 const rail=$('.marquee'),toggle=$('#allLogos')
 const original=$('.logos')
 const duplicate=original.cloneNode(true)
 duplicate.setAttribute('aria-hidden','true')
 $('.belt').replaceChildren(original,duplicate)
 function sync(){
  rail.classList.toggle('expanded',expanded)
  toggle.textContent=label(expanded?'hide':'show')
  toggle.setAttribute('aria-expanded',expanded)
 }
 toggle.onclick=()=>{expanded=!expanded;sync()}
 reduced.onchange=e=>{expanded=e.matches;sync()}
 sync()
}

const extras={
 startYear:['Bilel Mansouri fonde Jeunes Actifs à Kasserine.','Bilel Mansouri founds Jeunes Actifs in Kasserine.','بلال المنصوري يؤسس جمعية شباب فاعل بالقصرين.'],
 registered:['L’association est officiellement enregistrée.','The association is officially registered.','التسجيل الرسمي للجمعية.'],
 climate:['Les enfants dessinent le futur de leur environnement.','Children draw the future of their environment.','أطفال يرسمون مستقبل بيئتهم.'],
 madarYear:['Al Madar ouvre ses portes à l’ISAM de Kasserine.','Al Madar opens at ISAM Kasserine.','افتتاح فضاء المدار بالمعهد العالي للفنون والحرف.'],
 top:['Retour en haut','Back to top','أعلى الصفحة'],
 training:['Formation des associations au complexe de jeunesse de Kasserine','Training at the Kasserine youth complex','تكوين الجمعيات بالمركب الشبابي بالقصرين'],
 history:['Notre histoire commence à Kasserine, où les jeunes ont besoin d’un endroit pour se retrouver et concrétiser leurs idées. Aujourd’hui, nous les accompagnons à l’école, à l’université et dans la vie associative.','Our story starts in Kasserine, where young people need a place to meet and put their ideas into practice. Today we work alongside them in schools, at university and in community organisations.','بدأت قصتنا في القصرين من حاجة الشباب إلى مكان يجمعهم ويساعدهم على تحقيق أفكارهم. نرافقهم اليوم في المدارس والجامعة والعمل الجمعياتي.'],

 opening:['Inauguration · 21 septembre 2026','Opening · 21 September 2026','الافتتاح · 21 سبتمبر 2026'],
 enlarge:['Agrandir la photo','Enlarge photo','تكبير الصورة'],
 dismiss:['Fermer','Close','إغلاق'],
 outside:['Devant l’entrée de l’espace Al Madar','Outside the entrance to Al Madar','أمام مدخل فضاء المدار'],
 stage:['Présentation du projet à l’ISAM','Project presentation at ISAM','تقديم المشروع في المعهد'],
 audience:['Le public de la rencontre inaugurale','Guests at the opening event','الحاضرون في لقاء الافتتاح'],
 speaker:['Intervention à la tribune','A speaker at the podium','مداخلة على المنصة'],
 join:['À vous de jouer !','Get involved','دوركم الآن!'],
 question:['Comment souhaitez-vous participer ?','How would you like to take part?','كيف تودّون المشاركة؟'],
 workshop:['Participer à un atelier','Attend a workshop','أشارك في ورشة'],
 volunteer:['Devenir bénévole','Volunteer','أتطوّع'],
 propose:['Proposer une activité','Propose an activity','أقترح نشاطًا'],
 workInfo:['Quel sujet vous intéresse ? Indiquez votre commune et vos disponibilités pour que l’équipe puisse vous orienter vers un prochain atelier.','Tell us which subject interests you, your town and when you are available so we can suggest a future workshop.','اذكروا الموضوع الذي يهمكم وبلديتكم وأوقات فراغكم حتى نتمكن من اقتراح ورشة مناسبة.'],
 helpInfo:['Animation, photo, accueil ou informatique… Dites-nous ce que vous aimez faire et le temps que vous pouvez consacrer à une action.','From photography to coding or welcoming participants, tell us what you enjoy and how much time you can give.','من التصوير إلى البرمجة واستقبال المشاركين، أخبرونا بما تحبّون فعله والوقت الذي يمكنكم تخصيصه للتطوّع.'],
 ideaInfo:['Vous imaginez une rencontre à Al Madar ? Décrivez le public, le format et le matériel nécessaire. L’équipe pourra étudier votre idée avec vous.','Thinking of a session at Al Madar? Describe the audience, format and equipment needed so the team can explore the idea with you.','تفكّرون في لقاء بفضاء المدار؟ صفوا الفئة المستهدفة وطريقة العمل والتجهيزات اللازمة حتى ندرس الفكرة معكم.'],
 write:['Écrire à l’équipe','Write to the team','راسلوا الفريق'],
 team:['Échange en petit groupe au sein de l’association','Small group discussion at the association','جلسة حوار ضمن مجموعة صغيرة بالجمعية'],
 certificate:['Remise d’attestation avec Solidarité Laïque','Certificate presentation with Solidarité Laïque','تسليم شهادة مع التضامن العلماني'],
 group:['Rencontre de jeunes avec Jeunes Actifs','Jeunes Actifs group meeting','لقاء شبابي مع جمعية شباب فاعل'],
 closeUp:['En pratique','In practice','على الميدان'],
 facts0:['Trois territoires réunis autour du numérique. Haïdra, Khamouda et Kasserine ville. Le projet a aussi permis de créer une académie pilote de robotique.','Three areas took part in the digital project. Haïdra, Khamouda and Kasserine city. The project also established a pilot robotics academy.','جمع المشروع حيدرة وخمودة ومدينة القصرين حول التكنولوجيا الرقمية وأثمر بعث أكاديمية نموذجية للروبوتات.'],
 facts1:['Les kits restent dans les clubs des deux collèges. Les élèves peuvent ainsi poursuivre leurs essais en équipe, au-delà d’une seule séance de découverte.','The kits equip both school clubs so pupils can keep testing ideas in teams beyond a single introductory session.','تتيح التجهيزات المتوفرة في ناديي المدرستين للتلاميذ مواصلة التجربة والعمل الجماعي بعد الحصة التعريفية.'],
 facts2:['La consigne de l’atelier tenait en deux dessins. Que voyez-vous autour de vous aujourd’hui ? Que deviendra ce même paysage si la pollution continue ?','The workshop invited two drawings. What do you see around you today? What might this same landscape look like if pollution continues?','طُلب من الأطفال إنجاز رسمين. ماذا ترون حولكم اليوم؟ وكيف سيبدو المشهد نفسه إذا استمرّ التلوّث؟'],
 facts3:['Le programme 2026–2027 relie les associations du territoire autour de trois priorités. La participation citoyenne, l’innovation sociale et la coopération locale.','The 2026–2027 programme brings local organisations together around civic participation, social innovation and cooperation across the region.','يجمع برنامج 2026–2027 جمعيات الجهة حول المشاركة المواطنة والابتكار الاجتماعي والتعاون المحلي.']
}
Object.assign(labels,extras)
let photoIndex=0,interest=0
const captions=['outside','stage','audience','speaker']
const interests=['workshop','volunteer','propose']
function interactions(lang,label){
 const viewer=$('#viewer')
 const photo=i=>{
  photoIndex=(i+captions.length)%captions.length
  const caption=label(captions[photoIndex])
  $('#big').src='madar/'+captions[photoIndex]+'.jpg'
  $('#big').alt=caption
  $('#caption').textContent=(photoIndex+1)+' / 4 · '+caption
 }
 all('.opening button').forEach((btn,i)=>{
  btn.ariaLabel=label('enlarge')+' · '+label(captions[i])
  btn.querySelector('img').alt=label(captions[i])
  btn.onclick=()=>{photo(i);viewer.showModal()}
 })
 $('#exitPhoto').ariaLabel=label('dismiss')
 $('#exitPhoto').onclick=()=>viewer.close()
 $('#earlier').ariaLabel=label('prev')
 $('#later').ariaLabel=label('next')
 $('#earlier').onclick=()=>photo(photoIndex-1)
 $('#later').onclick=()=>photo(photoIndex+1)
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft')photo(photoIndex-1)
  if(e.key==='ArrowRight')photo(photoIndex+1)
 }
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 let start
 $('#big').ontouchstart=e=>start=e.touches[0].clientX
 $('#big').ontouchend=e=>{const d=start-e.changedTouches[0].clientX;if(Math.abs(d)>45)photo(photoIndex+Math.sign(d))}
 function choose(i){
  interest=i
  all('.choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('#advice').textContent=label(['workInfo','helpInfo','ideaInfo'][i])
  $('#involve img').src=['meeting.png','certificate.jpg','group-day.jpg'][i]
  $('#involve img').alt=label(['team','certificate','group'][i])
 }
 all('.choices button').forEach((b,i)=>b.onclick=()=>choose(i))
 choose(interest)
 const draft=$('textarea')
 if(draft.dataset.seed && draft.value===draft.dataset.seed){
  draft.dataset.seed=label(interests[interest])+' — '
  draft.value=draft.dataset.seed
 }
 $('#write').onclick=()=>{
  const box=$('textarea')
  if(!box.value.trim()||box.value===box.dataset.seed){
   box.dataset.seed=label(interests[interest])+' — '
   box.value=box.dataset.seed
  }
 }
}



function render(lang){
 const t=copy[lang]
 const label=key=>Object.hasOwn(labels,key)?labels[key][['fr','en','ar'].indexOf(lang)]:undefined
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 $('select').value=lang
 all('[data-i]').forEach(e=>{
  const key=e.dataset.i
  const value=/^[0-9]+$/.test(key) ? t[Number(key)] : label(key)
  if(typeof value!=='string'||!value.trim())throw new Error('Missing translation '+lang+'/'+key)
  e.textContent=value
 })
 const ribbon=t[20].map(word=>'<b>✳</b><span>'+word+'</span>').join('')
 $('.strip').innerHTML='<div class="ticker" dir="ltr">'+('<div dir="'+document.documentElement.dir+'">'+ribbon.repeat(2)+'</div>').repeat(2)+'</div>'
 interactions(lang,label)
 renderNews(lang,label)
 partnerControls(label)
 $('#cover').alt=label('cover')
 const expandedProjects=all('.projects details').map(d=>d.open)
 $('.projects').innerHTML=stories.map((story,i)=>{
  const [topic,title,lead,body,alt]=story[lang]
  const photo=story.photo||['','robot','','training'][i]
  const credit=i===3?' · JSF Kasserine':''
  const source=story.url?`<a class="more" href="${story.url}">${label('more')} ↗</a>`:''
  return `<article class="project">
   <div class="visual"><img loading="lazy" src="${photo}.${i===1?'svg':'jpg'}" alt="${alt||(i===3?label('training'):'')}"><span>${topic}</span></div>
   <div class="body"><small dir="ltr">${story.code}${credit}</small><h3>${title}</h3><p>${lead}</p>
   <details ${expandedProjects[i]?'open':''}><summary>${label('closeUp')}</summary><p>${body}</p><p>${label('facts'+i)}</p>${source}</details></div></article>`
 }).join('')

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
