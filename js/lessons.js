// Contenu pédagogique d'après l'ouvrage de référence cité dans la page Stats. À faire relire par un locuteur guadeloupéen.
// Format : "créole=français" ou "créole=français=exemple créole=exemple français".
const mk=(id,title,s,o)=>Object.assign({id,title,verified:false,items:s.split("|").map((x,i)=>{const a=x.split("=");return[id+"_"+i,a[0],a[1],a[2],a[3]]})},o||{});
const UNITS=[
{id:1,title:"Niveau 1 · Les bases",lessons:[
 mk("u1l1","Salutations","Bonjou=Bonjour|Bonswa=Bonsoir|Ka ou fè=Comment vas-tu|Sa kay=Ça va|Ovwa=Au revoir"),
 mk("u1l2","Politesse","Mèsi=Merci|Mèsi onpil=Merci beaucoup|Souplè=S'il vous plaît|Tanpri-souplè=Je vous en prie|Èskizé=Excusez-moi"),
 mk("u1l3","Oui, non, peut-être","Wi=Oui|Awa=Non|Dakò=D'accord|Pétèt=Peut-être|Janmé=Jamais"),
 mk("u1l4","À bientôt","A dèmen=À demain|A plita=À plus tard|A talè=À tout à l'heure|Annou alé=Allons-y|Mi=Tiens"),
 mk("u1l5","Dialogue : se saluer","Ka ou fè=Comment vas-tu|Sa kay=Ça va|Mèsi=Merci|A dèmen=À demain",{dialogue:[["A","Bonjou ! Ka ou fè ?","Bonjour ! Comment vas-tu ?"],["B","Sa kay. Mèsi !","Ça va. Merci !"],["A","A dèmen !","À demain !"]]})]},
{id:2,title:"Niveau 2 · Le vocabulaire",lessons:[
 mk("u2l1","Nombres de 0 à 5","Zéro=Zéro (0)|Yonn=Un (1)|Dé=Deux (2)|Twa=Trois (3)|Kat=Quatre (4)|Senk=Cinq (5)"),
 mk("u2l2","Nombres de 6 à 10","Sis=Six (6)|Sèt=Sept (7)|Uit=Huit (8)|Nèf=Neuf (9)|Dis=Dix (10)"),
 mk("u2l3","Nombres de 11 à 20","Onz=Onze (11)|Douz=Douze (12)|Trèz=Treize (13)|Katòz=Quatorze (14)|Kenz=Quinze (15)|Sèz=Seize (16)|Disèt=Dix-sept (17)|Dizuit=Dix-huit (18)|Disnèf=Dix-neuf (19)|Ven=Vingt (20)"),
 mk("u2l4","Dizaines et centaines","Trant=Trente (30)|Karant=Quarante (40)|Senkant=Cinquante (50)|Swasant=Soixante (60)|Swasanndis=Soixante-dix (70)|Katrèven=Quatre-vingts (80)|San=Cent (100)|Désan=Deux cents (200)|Mil=Mille (1000)"),
 mk("u2l5","Les personnes","Manman=Maman|Papa=Papa|Timoun=Enfant|Fanm=Femme|Nonm=Homme|Zanmi=Ami|Fanmi=Famille|Vwazin=Voisine|Tigason=Petit garçon"),
 mk("u2l6","Le corps : la tête","Chivé=Cheveu|Zyé=Œil, yeux|Né=Nez|Bouch=Bouche|Zorèy=Oreilles|Dan=Dent|Lang=Langue|Kou=Cou"),
 mk("u2l7","Le corps : membres","Men=Main|Dwèt=Doigts|Bwa=Bras|Pyé=Pied|Janm=Jambe|Jounou=Genou|Vant=Ventre|Zong=Ongle"),
 mk("u2l8","Nourriture","Diri=Du riz|Sèl=Sel|Pwav=Poivre|Sik=Sucre|Dlo=De l'eau|Vyann=Viande|Mori=Morue|Farin=Farine|Piman=Piment|Wonm=Rhum"),
 mk("u2l9","Légumes et racines","Ziyanm=Igname|Patat=Patate|Konkonm=Concombre|Bélanjè=Aubergine|Pwa-wouj=Haricot rouge|Siv=Cive|Pèsi=Persil"),
 mk("u2l10","Fruits de chez nous (1)","Zaboka=Avocat|Zannanna=Ananas|Bannann=Banane|Mango=Mangue|Gouyav=Goyave|Sitwon=Citron|Zoranj=Orange|Koko=Noix de coco"),
 mk("u2l11","Fruits de chez nous (2)","Papay=Papaye|Mandarin=Mandarine|Zabriko=Abricot|Kòwòsòl=Corossol|Sapoti=Sapotille|Karanbòl=Carambole|Fouyapen=Fruit-à-pain|Tanmaren=Tamarin"),
 mk("u2l12","Animaux de la ferme","Poul=Poule|Kok=Coq|Kabrit=Chèvre|Bèf=Bœuf|Kochon=Cochon|Mouton=Mouton|Kanna=Canard|Chat=Chat|Chyen=Chien|Lapen=Lapin"),
 mk("u2l13","Animaux de la nature","Zozyo=Oiseau|Krab=Crabe|Krapo=Crapaud|Sèwpan=Serpent|Tòti=Tortue|Manglous=Mangouste|Rat=Rat|Mabouya=Margouillat|Gounouj=Grenouille"),
 mk("u2l14","Insectes","Moustik=Moustique|Foumi=Fourmi|Mouch=Mouche|Papiyon=Papillon|Ravèt=Cafard|Myèl=Abeille|Gyèp=Guêpe|Pis=Puce"),
 mk("u2l15","Dans la maison","Tab=Table|Chèz=Chaise|Fotèy=Fauteuil|Pòt=Porte|Founèt=Fenêtre|Chanm=Chambre|Kuizin=Cuisine|Kabann=Lit|Lasal=Séjour|Lèskalyé=Escalier"),
 mk("u2l16","À l'école","Lékòl=L'école|Liv=Livre|Kayé=Cahier|Kréyon=Crayon|Tablo=Tableau|Lakré=La craie|Lèkti=Lecture|Kalkil=Calcul"),
 mk("u2l17","Vêtements","Wòb=Robe|Jip=Jupe|Chimiz=Chemise|Chòt=Short|Pantalon=Pantalon|Chapo=Chapeau|Soulyé=Soulier|Sokèt=Chaussette")]},
{id:3,title:"Niveau 3 · La grammaire",lessons:[
 mk("u3l1","Les pronoms sujets","An=Je=An ka maché=Je marche|Mwen=Moi, je (pour insister)|Ou=Tu=Ou fen=Tu as faim|I=Il, elle=I ka kouri=Il court|Nou=Nous=Nou kay dòmi=Nous allons dormir|Zòt=Vous=Zòt ka ri=Vous riez|Yo=Ils, elles=Yo ka pati=Ils partent",{rule:"Un seul mot pour il et elle : « i ». « yo » peut aussi signifier « on »."}),
 mk("u3l2","Les pronoms compléments","An ka vwè-y=Je le vois|An di-y=Je lui ai dit|Yo vwé-nou=Ils nous ont vus|An konnèt-zòt=Je vous connais|Mèt-la ka gadé-mwen=Le maître me regarde",{rule:"Ils se placent après le verbe, avec un tiret : -y (le, lui), -w (te), -nou, -zòt, -yo."}),
 mk("u3l3","Les articles","On chat=Un chat|An kabrit=Une chèvre|Kochon-la=Le cochon|Chyen-la=Le chien|Poul-la=La poule|Sé vòlè-la chapé=Les voleurs se sont évadés",{rule:"« on » = un ou une. L'article défini « la » se place après le nom. Au pluriel, il encadre le nom : sé ... la."}),
 mk("u3l4","Le présent avec ka","I ka dòmi=Il dort|An ka manjé=Je mange|I ka gadé=Il regarde|Ou ka atann=Tu attends|An malad=Je suis malade|I enmé-w=Il t'aime",{rule:"« ka » indique une action en train de se dérouler ou une habitude. Il disparaît devant un adjectif ou une action accomplie."}),
 mk("u3l5","Passé et imparfait","Nou manjé=Nous avons mangé|An dòmi=J'ai dormi|I pati=Il est parti|Yo rivé=Ils sont arrivés|An té malad=J'étais malade|An té ka manjé=Je mangeais|Yo té ka travay=Ils travaillaient",{rule:"Passé composé : pas d'auxiliaire. Imparfait : « té » pour un état, « té ka » pour une action qui a duré."}),
 mk("u3l6","Le futur","An ké vin=Je viendrai|Nou ké vwè=Nous verrons|Zòt ké manjé=Vous mangerez|An kay dòmi=Je vais dormir|Sa kay tonbé=Ça va tomber",{rule:"« ké » = futur simple. « kay » = futur proche."}),
 mk("u3l7","La négation","An pa ka vwè-y=Je ne le vois pas|An pa sonjé sa=Je n'y ai pas pensé|An pé ké vin=Je ne viendrai pas|Yo pa té la=Ils n'étaient pas là|I pa té ka manjé=Il ne mangeait pas|An pòkò fen=Je n'ai pas encore faim|An pa vlé hak=Je ne veux rien",{rule:"Présent : pa ka. Passé : pa. Futur : pé ké. Imparfait : pa té. « pòkò » = pas encore."}),
 mk("u3l8","Verbes courants","Palé=Parler|Manjé=Manger|Maché=Marcher|Pati=Partir|Sòti=Sortir|Rivé=Arriver|Vini=Venir|Bwè=Boire|Dòmi=Dormir|Gadé=Regarder|Atann=Attendre|Kouté=Écouter"),
 mk("u3l9","Avoir et être","An tin dé mango=J'ai deux mangues|I tini twa timoun=Elle a trois enfants|I té tini on bèl loto=Il avait une belle voiture|An sé on nonm=Je suis un homme|Ou sé on mizisyen=Tu es un musicien|Nou fen=Nous avons faim|I pè=Elle a peur",{rule:"Posséder : ni, tini ou tin. Devant un nom, être se dit « sé ». Devant un état (faim, peur), le verbe disparaît."}),
 mk("u3l10","Mon, ton, son","Chèz an-mwen=Ma chaise|Vwati a-w=Ta voiture|Sak a-y=Son sac|Kaz an-nou=Notre maison|Lenj a-zòt=Votre linge|Zafè a-yo=Leurs affaires",{rule:"an-mwen, a-w, a-y, an-nou, a-zòt, a-yo se placent après le nom."}),
 mk("u3l11","Prépositions","Anba=Sous=Mèt pyé a-w anba tab-la=Mets tes pieds sous la table|Douvan=Devant|Dèyè=Derrière=An vwè on gwo chyen dèyè kaz-la=J'ai vu un gros chien derrière la maison|Apré=Après|Avan=Avant|Kont=Contre|San=Sans|Épi=Avec=I vini épi papa-y=Il est venu avec son père|Pou=Pour|Ant=Entre"),
 mk("u3l12","Mots de liaison","Mé=Mais|É=Et=Pòl é Pyè=Paul et Pierre|Oben=Ou bien|Pas=Car=I gannyé pas i pli fò=Il a gagné car il est le plus fort|Ni=Ni")]},
{id:4,title:"Niveau 4 · Vie quotidienne",lessons:[
 mk("u4l1","Poser une question","Ès ou ja manjé=As-tu déjà mangé|Ki lè i yé=Quelle heure est-il|Ka ou ka fè=Que fais-tu|Kimoun ou yé=Qui es-tu|Ès ou dakò=Es-tu d'accord",{rule:"Trois marqueurs : ki, ès, ou simplement l'intonation."}),
 mk("u4l2","Mots interrogatifs","Kimoun=Qui|Kisa=Quoi, qu'est-ce que|Kijan=Comment|Kikoté=Où=Kikoté yo kay=Où vont-ils|Kitan=Quand=Kitan yo ka pati=Quand partent-ils|Poukisa=Pourquoi=Poukisa ou ka poupoulé-y=Pourquoi le taquines-tu|Konmen=Combien=Konmen timoun ou tini=Combien d'enfants avez-vous"),
 mk("u4l3","Les quantités","Tibwen=Un peu=Tibwen dlo=Un peu d'eau|Tigout=Une goutte=Tigout wonm=Une goutte de rhum|On tizong=Une pincée=On tizong sèl=Une pincée de sel|Onlo=Beaucoup|Onpil=Énormément|Enpé=Pas mal de|Toubòlman=Vraiment beaucoup"),
 mk("u4l4","Tôt le matin","Bonnè=Tôt, en avance|Granbonnè=Très tôt=Dèmen nou ké pati granbonnè=Demain, nous partirons à la première heure|Opipirit chantan=À l'aube|Avan kòk chanté=Avant le chant du coq"),
 mk("u4l5","Donner un ordre","Gadé=Regarde !|Sòti=Sors !|Annou alé=Allons !|Annou kouté=Écoutons !|Penga zòt mannyé sa=Ne touchez pas à cela|Fo ou ni pasyans=Aie de la patience",{rule:"L'impératif est le verbe seul. « annou » = nous (allons...). « penga » = ne ... pas."}),
 mk("u4l6","Expressions utiles","Pa ni pwoblèm=Il n'y a pas de problème|Pa ni ayen=Il n'y a rien|Annou ay=Allons-y|Sa bon=C'est bon|I ni=Il y a"),
 mk("u4l7","Dialogue : as-tu mangé ?","Ès ou ja manjé=As-tu déjà mangé|An pòkò fen=Je n'ai pas encore faim|Awa=Non",{dialogue:[["A","Ès ou ja manjé ?","As-tu déjà mangé ?"],["B","Awa, an pòkò fen.","Non, je n'ai pas encore faim."]]})]},
{id:5,title:"Niveau 5 · Approfondissement",lessons:[
 mk("u5l1","Écrire les sons","Mizik=Musique|Ji=Jus|Pè=Peur|Koulè=Couleur|Dé=Deux|Zyé=Yeux|Pati=Partir|Palé=Parler|Pòt=Porte|Sik=Sucre|Nèg=Nègre|Tèt=Tête",{rule:"Les sons français u, eu, eur deviennent i, é, è. Le r final disparaît souvent : partir → pati."}),
 mk("u5l2","W ou R ?","Wouj=Rouge|Wòch=Roche|Woz=Rose|Diri=Riz|Radyo=Radio|Kriyé=Crier",{rule:"On écrit w quand la bouche s'arrondit (wouj), r quand on montre les dents (diri)."}),
 mk("u5l3","Culture et patrimoine","Karukéra=Nom amérindien de la Guadeloupe (l'île aux belles eaux)|Gwadloupéyen=Guadeloupéen|Péyi=Pays|Ka=Tambour|Kasav=Galette de manioc|Kwi=Moitié de calebasse"),
 mk("u5l4","Proverbes","Hay chyen mé ba-y zo a-y=Hais ton chien, mais donne-lui son os|Chodyè ka di kannari fès a-y nwè=L'hôpital se moque de la charité|Avan chyen manjé zo i ka miziré lajè a gòj a-y=Avant d'avaler un os, le chien tient compte de la largeur de sa gorge",{rule:"L'impératif se place souvent au début des proverbes."})]}
];
