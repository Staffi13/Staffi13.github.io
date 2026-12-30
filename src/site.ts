export const github='https://github.com/Staffi13';
export const youtube='https://www.youtube.com/@staffi474';
export const app=github+'/Norsia-GG';
export const release=app+'/releases/latest';
export const downloads=[['Windows','EXE'],['Android','APK']].map(([os,format])=>({
  os,format,url:release+'/download/Norsia.GG.'+format.toLowerCase()
}));
export const bio="Merhaba, ben Staffi Aleria. Staffi13 kullanıcı adıyla da bilinen bir yazılım geliştiricisiyim. Norsia markasını kurdum. Masaüstü, mobil, oyun teknolojileri ve otomasyon alanlarında projeler geliştiriyorum.";
export const pages = {
  '/':['Ana sayfa','Staffi Aleria | Norsia Kurucusu ve Yazılım Geliştirici',"Staffi Aleria, Norsia markasının kurucusu ve Norsia.GG'nin geliştiricisidir. Yazılım projelerini, oyun teknolojilerini ve mobil uygulamalarını keşfedin."],
  '/staffi-aleria/':['Hakkımda','Staffi Aleria kimdir? | Staffi13','Norsia kurucusu Staffi Aleria’nın yazılım çalışmalarını, masaüstü ve mobil geliştirme yaklaşımını ve GitHub profilini tanıyın.'],
  '/projects/':['Projeler','Staffi Aleria projeleri | Norsia.GG ve Discord Bot','Staffi13’ün oyun ve otomasyon projelerini inceleyin. Norsia.GG indirmelerine ve Discord bot projesiyle ilgili bilgilere ulaşın.'],
  '/projects/norsia-gg/':['Norsia.GG','Norsia.GG | League of Legends için Windows ve Android','Norsia.GG ile telefondan maç kabul edin, şampiyon seçin ve takım analiziyle rün ve eşyalarınızı planlayın. Windows ve Android için indirin.'],
  '/projects/discord-bot/':['Discord Bot','Discord Bot projesi | Staffi Aleria','Staffi Aleria’nın Discord sunucuları için geliştirdiği bot projesi, paylaşım durumu ve diğer otomasyon çalışmaları.'],
  '/norsia/':['Norsia','Norsia ve kurucusu Staffi Aleria | Marka hakkında','Norsia nedir ve Norsia kurucusu kimdir? Staffi Aleria’nın oyun deneyimini masaüstünden telefona taşıyan Norsia.GG projesini keşfedin.'],
  '/contact/':['İletişim','Staffi Aleria GitHub ve iletişim | Staffi13','Staffi Aleria’nın GitHub profiline gidin, Norsia.GG için bir öneri paylaşın veya karşılaştığınız bir sorunu bildirin.'],
  '/en/':['Home','Staffi Aleria | Founder of Norsia & Software Developer','Meet Staffi Aleria, also known as Staffi13. Explore Norsia.GG for Windows and Android, gaming technology, desktop software and automation projects.'],
  '/en/staffi-aleria/':['About','Staffi Aleria | Software developer and founder of Norsia','Meet Staffi Aleria, the developer known as Staffi13 on GitHub. Learn how his Windows and Android projects connect a gaming PC to a phone.'],
  '/en/norsia/':['Norsia','Norsia | Software projects by Staffi Aleria','What is Norsia? Explore the software brand founded by Staffi Aleria and see how Norsia.GG connects League of Legends on Windows with Android.'],
  '/en/projects/':['Projects','Staffi Aleria projects | Norsia.GG and Discord Bot','Browse projects by Staffi13. Find the Norsia.GG desktop and mobile releases, the Discord automation project and details about public access.'],
  '/en/projects/norsia-gg/':['Norsia.GG','Norsia.GG | LoL match tracker and Android companion','Pair your Android phone with the Windows app, accept League of Legends matches and review KDA, items and recorded clips after a game.'],
  '/en/projects/discord-bot/':['Discord Bot','Discord Bot | Server automation by Staffi Aleria','Learn what Staffi13 shares about the Discord Bot project, how access works and where to find his public software releases.'],
  '/en/contact/':['Contact','Contact Staffi Aleria | Staffi13 on GitHub','Find the official Staffi13 GitHub profile and learn how to report a Norsia.GG problem without sharing sensitive account or network details.'],
  '/404/':['404','Sayfa bulunamadı | Staffi Aleria','Bu sayfa bulunamadı. Staffi Aleria’nın projelerine veya ana sayfaya dönün.']
} as const;
export type Route=keyof typeof pages;
export const routes=(Object.keys(pages) as Route[]).filter(p=>p!='/404/');
export function translations(path:Route){
 const tr=(path.startsWith('/en/')?path.slice(3):path) as Route;
 return {tr,en:('/en'+tr) as Route};
}
export function schema(path:Route,origin:URL,crumbs:Route[]) {
 const url=(p:string)=>new URL(p,origin).href;
 const [name,title,description]=pages[path];
 const ref=(id:string)=>({'@id':url(id)});
 const author=ref('/#staffi'),brand=ref('/#norsia'),web=ref('/#website'),software=ref('/projects/norsia-gg/#software');
 const org=ref('/norsia/#organization'),bot=ref('/projects/discord-bot/#software');
 const tr=translations(path).tr;
 const english=path.startsWith('/en/');
 const profile=tr==='/staffi-aleria/';
 const graph:unknown[]=[
  {'@type':'Person',...author,mainEntityOfPage:profile?ref(path+'#page'):ref('/staffi-aleria/#page'),name:'Staffi Aleria',alternateName:'Staffi13',jobTitle:'Software Developer',url:url('/staffi-aleria/'),sameAs:[github,youtube,'https://staffi13.github.io/'],brand,affiliation:org,description:english?'Software developer, founder of Norsia and creator of Norsia.GG.':'Norsia markasının kurucusu ve Norsia.GG geliştiricisi.'},
  {'@type':'Brand',...brand,mainEntityOfPage:tr==='/norsia/'?ref(path+'#page'):ref('/norsia/#page'),name:'Norsia',url:url('/norsia/'),logo:url('/icon-512.png'),description:english?'Software brand founded by Staffi Aleria.':'Staffi Aleria tarafından kurulan yazılım markası.'},
  {'@type':'Organization',...org,name:'Norsia',founder:author,brand,url:url('/norsia/'),logo:url('/icon-512.png'),description:english?'Norsia develops gaming software for Windows and Android.':'Staffi Aleria’nın oyun ve otomasyon projelerini geliştirdiği yazılım markası.'},
  {'@type':'WebSite',...web,name:'Staffi Aleria',url:url('/'),inLanguage:['tr','en'],author,about:author,publisher:author},
  {'@type':profile?'ProfilePage':tr==='/projects/'?'CollectionPage':tr==='/contact/'?'ContactPage':'WebPage',...ref(path+'#page'),author,name:title,description,url:url(path),isPartOf:web,inLanguage:english?'en':'tr',
   ...(crumbs.length>1?{breadcrumb:ref(path+'#breadcrumb')}:{}),
   ...(tr==='/norsia/'?{mainEntity:brand,about:org}:tr==='/projects/norsia-gg/'?{mainEntity:software}:tr==='/projects/discord-bot/'?{mainEntity:bot}:profile||tr==='/'?{mainEntity:author}:tr==='/projects/'?{about:[software,bot]}:{})}
 ];
 if (tr==='/projects/') graph.push({...software,'@type':'SoftwareApplication',name:'Norsia.GG',url:url('/projects/norsia-gg/'),author},{...bot,'@type':'SoftwareApplication',name:'Discord Bot',url:url('/projects/discord-bot/'),author});
 if (tr==='/projects/norsia-gg/') graph.push({'@type':'SoftwareApplication',...software,name,author,creator:author,publisher:org,sameAs:[app],screenshot:url('/norsia-clips.webp'),url:url(tr),
   operatingSystem:['Windows','Android'],applicationCategory:'UtilitiesApplication',description,downloadUrl:downloads.map(d=>d.url)});
 if(tr==='/projects/discord-bot/') graph.push({'@type':'SoftwareApplication',...bot,name,author,creator:author,url:url(tr),description,applicationCategory:'CommunicationApplication'});
 if(crumbs.length>1)graph.push({'@type':'BreadcrumbList',...ref(path+'#breadcrumb'),itemListElement:crumbs.map((p,i)=>({'@type':'ListItem',position:i+1,name:pages[p][0],item:url(p)}))});
 return {'@context':'https://schema.org','@graph':graph};
}
