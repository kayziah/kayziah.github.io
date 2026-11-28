// Données pédagogiques. Item : [id, créole, français].
// TOUT ce contenu est à faire vérifier par un locuteur guadeloupéen (verified:false).
const UNITS=[
{id:1,title:"Niveau 1 · Les bases",lessons:[
 {id:"u1l1",title:"Salutations",verified:false,rule:"« Bonjou » se dit le matin, « bonswè » le soir.",items:[["bonjou","Bonjou","Bonjour"],["bonswe","Bonswè","Bonsoir"],["sakafet","Sa ka fèt ?","Comment ça va ?"],["mwenbyen","Mwen byen","Je vais bien"],["orevwa","Orevwa","Au revoir"]]},
 {id:"u1l2",title:"Politesse",verified:false,items:[["mesi","Mèsi","Merci"],["soupleu","Souplé","S'il vous plaît"],["wi","Wi","Oui"],["non","Non","Non"]]},
 {id:"u1l3",title:"Dialogue : se saluer",verified:false,rule:"Dans un dialogue simple, on enchaîne salutation, question et réponse.",dialogue:[["A","Bonjou ! Sa ka fèt ?","Bonjour ! Comment ça va ?"],["B","Mwen byen, mèsi.","Je vais bien, merci."]],items:[["dlg1","Sa ka fèt","Comment ça va"],["dlg2","Mwen byen mèsi","Je vais bien, merci"]]}]},
{id:2,title:"Niveau 2 · Le vocabulaire",lessons:[
 {id:"u2l1",title:"Nombres 1 à 5",verified:false,items:[["yonn","Yonn","Un"],["de","Dé","Deux"],["twa","Twa","Trois"],["kat","Kat","Quatre"],["senk","Senk","Cinq"]]},
 {id:"u2l2",title:"Couleurs",verified:false,items:[["wouj","Wouj","Rouge"],["ble","Ble","Bleu"],["jon","Jòn","Jaune"],["ve","Vè","Vert"],["blan","Blan","Blanc"]]},
 {id:"u2l3",title:"Nombres 6 à 10",verified:false,items:[["sis","Sis","Six"],["set","Sèt","Sept"],["wit","Wit","Huit"],["nef","Nèf","Neuf"],["dis","Dis","Dix"]]},
 {id:"u2l4",title:"Nourriture",verified:false,items:[["diri","Diri","Le riz"],["pwason","Pwason","Le poisson"],["pen2","Pen","Le pain"],["dlo2","Dlo","L'eau"]]},
 {id:"u2l5",title:"Les jours",verified:false,intro:"Les sept jours de la semaine.",items:[["lendi","Lendi","Lundi"],["madi","Madi","Mardi"],["mekredi","Mèkrèdi","Mercredi"],["jedi","Jèdi","Jeudi"],["vandredi","Vandrèdi","Vendredi"],["samdi","Samdi","Samedi"],["dimanch","Dimanch","Dimanche"]]},
 {id:"u2l6",title:"Le temps",verified:false,items:[["jodi","Jodi","Aujourd'hui"],["demen","Demen","Demain"],["ye","Yè","Hier"],["maten","Maten","Le matin"]]},
 {id:"u2l7",title:"Fruits",verified:false,items:[["bannann","Bannann","Banane"],["zanana","Zanana","Ananas"],["mango","Mango","Mangue"],["fwi","Fwi","Fruit"]]},
 {id:"u2l8",title:"Décrire : adjectifs",verified:false,rule:"En créole, l'adjectif ne s'accorde pas en genre : « bèl » peut se traduire par beau ou belle.",items:[["gran","Gran","Grand"],["piti","Piti","Petit"],["bel","Bèl","Beau / belle"],["bon","Bon","Bon"]]},
 {id:"u2l9",title:"Lieux",verified:false,items:[["lanme","Lanmè","La mer"],["lekol","Lékol","L'école"],["jaden","Jaden","Le jardin"],["wout","Wout","La route"]]}]},
{id:3,title:"Niveau 3 · La grammaire",lessons:[
 {id:"u3l1",title:"Pronoms",verified:false,rule:"Les pronoms ne changent pas de forme : « mwen » = je / moi.",items:[["mwen","Mwen","Je / moi"],["ou","Ou","Tu / toi"],["li","Li","Il / elle"],["yo","Yo","Ils / elles"]]},
 {id:"u3l2",title:"Présent, passé, futur",verified:false,rule:"Le verbe ne se conjugue pas : on ajoute « ka » (en cours), « ti » (passé), « ké » (futur).",items:[["s1","Mwen ka manjé","Je mange"],["s2","Mwen ti manjé","J'ai mangé"],["s3","Mwen ké manjé","Je mangerai"],["s4","Mwen pa ka manjé","Je ne mange pas"]]},
 {id:"u3l3",title:"La négation",verified:false,rule:"« pa » se place juste devant le verbe (ou devant ka / ké / ti).",items:[["ng1","Mwen pa vlé dlo","Je ne veux pas d'eau"],["ng2","Mwen pa ka dòmi","Je ne dors pas"],["ng3","Li pa ka manjé","Il / elle ne mange pas"]]},
 {id:"u3l4",title:"Verbes courants",verified:false,intro:"Des verbes très utiles, avec un exemple chacun.",rule:"Le verbe ne change jamais de forme : ce sont « ka », « ti » et « ké » qui indiquent le temps.",items:[["vmanje","Manjé","Manger","Mwen ka manjé","Je mange"],["vbwe","Bwè","Boire","Mwen ka bwè dlo","Je bois de l'eau"],["vdomi","Dòmi","Dormir","Mwen pa ka dòmi","Je ne dors pas"],["vale","Alé","Aller","Li ka alé lékol","Il / elle va à l'école"],["vvini","Vini","Venir","Mwen ké vini demen","Je viendrai demain"],["vtravay","Travay","Travailler","Nou ka travay","Nous travaillons"],["vjwe","Jwé","Jouer","Yo ka jwé","Ils / elles jouent"]]},
 {id:"u3l5",title:"Construire des phrases",verified:false,rule:"Ordre de la phrase : sujet + (pa) + marqueur + verbe + complément.",items:[["vb1","Mwen ka bwè dlo","Je bois de l'eau"],["vb2","Li ka alé lékol","Il / elle va à l'école"],["vb3","Nou ka travay","Nous travaillons"],["vb4","Yo ka jwé","Ils / elles jouent"],["vb5","Mwen ké vini demen","Je viendrai demain"]]}]},
{id:4,title:"Niveau 4 · Vie quotidienne",lessons:[
 {id:"u4l1",title:"Manger et boire",verified:false,items:[["dlo","Dlo","L'eau"],["pen","Pen","Le pain"],["s5","Mwen vlé dlo","Je veux de l'eau"]]},
 {id:"u4l2",title:"Famille",verified:false,items:[["manman","Manman","Maman"],["papa","Papa","Papa"],["fre","Frè","Frère"],["se","Sè","Sœur"],["zanmi","Zanmi","Ami(e)"]]},
 {id:"u4l3",title:"Dialogue : au marché",verified:false,rule:"« konbyen » sert à demander une quantité ou un prix.",dialogue:[["Client","Konbyen sa ka koute ?","Combien ça coûte ?"],["Client","Mwen vlé pen.","Je veux du pain."]],items:[["mrc1","Konbyen sa ka koute","Combien ça coûte"],["mrc2","Mwen vlé pen","Je veux du pain"]]},
 {id:"u4l4",title:"Famille (suite)",verified:false,items:[["tonton","Tonton","Oncle"],["tantine","Tantine","Tante"],["pitit","Pitit","Enfant"]]}]},
{id:5,title:"Niveau 5 · Approfondissement",lessons:[
 {id:"u5l1",title:"Animaux et maison",verified:false,items:[["chyen","Chyen","Chien"],["chat","Chat","Chat"],["poul","Poul","Poule"],["kay","Kay","Maison"]]},
 {id:"u5l2",title:"Culture : le gwoka",verified:false,rule:"Le gwoka est la musique traditionnelle de Guadeloupe, jouée au tambour ka.",items:[["gwoka","Gwoka","Musique et danse traditionnelles de Guadeloupe"],["ka","Ka","Tambour du gwoka"]]}]}
];
