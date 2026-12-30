export const github='https://github.com/Staffi13';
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
  '/404/':['404','Sayfa bulunamadı | Staffi Aleria','Bu sayfa bulunamadı. Staffi Aleria’nın projelerine veya ana sayfaya dönün.']
} as const;
export type Route=keyof typeof pages;
export const routes=(Object.keys(pages) as Route[]).filter(p=>p!='/404/');
export function schema(path:Route,origin:URL,crumbs:Route[]) {
 const url=(p:string)=>new URL(p,origin).href;
 const [name,title,description]=pages[path];
 const ref=(id:string)=>({'@id':url(id)});
 const author=ref('/#staffi'),brand=ref('/#norsia'),web=ref('/#website'),software=ref('/projects/norsia-gg/#software');
 const org=ref('/norsia/#organization'),bot=ref('/projects/discord-bot/#software');
 const profile=path==='/staffi-aleria/';
 const graph:unknown[]=[
  {'@type':'Person',...author,mainEntityOfPage:ref('/staffi-aleria/#page'),name:'Staffi Aleria',alternateName:'Staffi13',jobTitle:'Software Developer',url:url('/staffi-aleria/'),sameAs:[github,'https://staffi13.github.io/',url('/')],brand,description:'Norsia markasının kurucusu ve Norsia.GG geliştiricisi.'},
  {'@type':'Brand',...brand,mainEntityOfPage:ref('/norsia/#page'),name:'Norsia',url:url('/norsia/'),logo:url('/icon-512.png'),description:'Staffi Aleria tarafından kurulan yazılım markası.'},
  {'@type':'Organization',...org,name:'Norsia',founder:author,brand,url:url('/norsia/'),logo:url('/icon-512.png'),description:'Staffi Aleria’nın oyun ve otomasyon projelerini geliştirdiği yazılım markası.'},
  {'@type':'WebSite',...web,name:'Staffi Aleria',url:url('/'),inLanguage:['tr','en'],author},
  {'@type':profile?'ProfilePage':path==='/projects/'?'CollectionPage':path==='/contact/'?'ContactPage':'WebPage',...ref(path+'#page'),name:title,description,url:url(path),isPartOf:web,inLanguage:path==='/en/'?'en':'tr',
   ...(crumbs.length>1?{breadcrumb:ref(path+'#breadcrumb')}:{}),
   ...(path==='/norsia/'?{mainEntity:brand,about:org,author}:path==='/projects/norsia-gg/'?{mainEntity:software}:path==='/projects/discord-bot/'?{mainEntity:bot}:profile?{mainEntity:author}:{author})}
 ];
 if (path==='/projects/norsia-gg/') graph.push({'@type':'SoftwareApplication',...software,name,author,creator:author,publisher:org,sameAs:[app],screenshot:url('/norsia-clips.webp'),url:url(path),
   operatingSystem:['Windows','Android'],applicationCategory:'UtilitiesApplication',description,downloadUrl:downloads.map(d=>d.url)});
 if(path==='/projects/discord-bot/') graph.push({'@type':'SoftwareApplication',...bot,name,author,creator:author,url:url(path),description,applicationCategory:'CommunicationApplication'});
 if(crumbs.length>1)graph.push({'@type':'BreadcrumbList',...ref(path+'#breadcrumb'),itemListElement:crumbs.map((p,i)=>({'@type':'ListItem',position:i+1,name:pages[p][0],item:url(p)}))});
 return {'@context':'https://schema.org','@graph':graph};
}
