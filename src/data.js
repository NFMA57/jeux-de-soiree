// Contenu des jeux : modifiez librement ces listes.
const PAIRS=`Chat/Chien|Café/Thé|Pizza/Quiche|Plage/Piscine|Guitare/Violon|Ski/Snowboard|Train/Métro|Fromage/Beurre|Crêpe/Gaufre|Lune/Soleil|Médecin/Infirmier|Loup/Renard|Moustache/Barbe|Livre/Magazine|Vin/Bière|Champagne/Cidre|Avion/Hélicoptère|Tennis/Badminton|Football/Rugby|Vampire/Zombie|Sorcière/Fée|Pirate/Viking|Roi/Président|Mariage/Anniversaire|Croissant/Pain au chocolat|Ketchup/Mayonnaise|Couteau/Ciseaux|Lit/Canapé|Douche/Bain|Neige/Glace|Volcan/Montagne|Désert/Savane|Requin/Dauphin|Abeille/Guêpe|Papillon/Coccinelle|Hibou/Chauve-souris|Lion/Tigre|Cheval/Âne|Lapin/Lièvre|Grenouille/Crapaud|Pomme/Poire|Fraise/Framboise|Citron/Orange|Carotte/Navet|Frites/Chips|Burger/Kebab|Sushi/Raviolis|Chocolat/Caramel|Miel/Confiture|Noël/Nouvel An|Halloween/Carnaval|Cirque/Zoo|Théâtre/Cinéma|Musée/Bibliothèque|Hôtel/Camping|Valise/Sac à dos|Parapluie/Imperméable|Écharpe/Bonnet|Baskets/Chaussons|Cravate/Nœud papillon|Bague/Collier|Montre/Horloge|Lunettes/Loupe|Miroir/Fenêtre|Bougie/Lampe|Allumette/Briquet|Aspirateur/Balai|Four/Micro-ondes|Assiette/Bol|Fourchette/Cuillère|Stylo/Crayon|Professeur/Entraîneur|Policier/Détective|Pompier/Secouriste|Boulanger/Pâtissier|Coiffeur/Maquilleur|Avocat/Juge|Acteur/Chanteur|Magicien/Clown|Astronaute/Pilote|Robot/Ordinateur|Téléphone/Tablette|Télévision/Radio|Facteur/Livreur|Vélo/Trottinette|Moto/Scooter|Taxi/Ambulance|Bateau/Sous-marin|Rivière/Lac|Forêt/Jungle|Château/Palais|Prison/École|Hôpital/Pharmacie|Boîte de nuit/Bar|Karaoké/Concert|Yoga/Danse|Boxe/Judo|Échecs/Dames|Poker/Loto|Rêve/Cauchemar|Fantôme/Ange|Tatouage/Piercing|Parfum/Savon|Dentifrice/Shampoing|Ronflement/Bâillement|Secret/Mensonge|Jalousie/Colère|Ex/Meilleur ami|Raclette/Fondue|Paris/Londres|Tour Eiffel/Arc de Triomphe`.split('|').map(p=>p.split('/'));

const PLACES=`Restaurant:Serveur,Chef,Client pressé,Plongeur,Critique culinaire,Sommelier,Livreur
Avion:Pilote,Hôtesse,Passager malade,Copilote,Bébé qui pleure,Touriste,Agent de sécurité
École:Professeur,Élève modèle,Cancre,Directeur,Surveillant,Cantinier,Parent d’élève
Hôpital:Chirurgien,Infirmier,Patient,Ambulancier,Visiteur,Interne,Agent d’accueil
Plage:Sauveteur,Vendeur de glaces,Surfeur,Enfant au château de sable,Vacancier brûlé,Joueur de volley,Plongeur
Casino:Croupier,Joueur ruiné,Vigile,Barman,Tricheur,Millionnaire,Réceptionniste
Supermarché:Caissier,Client,Boucher,Vigile,Chef de rayon,Enfant perdu,Livreur
Banque:Guichetier,Braqueur,Conseiller,Client,Vigile,Directeur,Convoyeur de fonds
Cirque:Clown,Dompteur,Acrobate,Jongleur,Spectateur,Magicien,Vendeur de pop-corn
Station de ski:Moniteur,Débutant,Pisteur,Snowboardeur,Loueur de skis,Serveur de fondue,Conducteur de dameuse
Commissariat:Commissaire,Suspect,Avocat,Témoin,Enquêteur,Plaignant,Stagiaire
Navire de croisière:Capitaine,Animateur,Vacancier,Cuisinier,Mécanicien,Musicien,Passager clandestin
Station spatiale:Commandant,Scientifique,Touriste spatial,Mécanicien,Médecin,Pilote,Extraterrestre caché
Théâtre:Acteur,Metteur en scène,Souffleur,Spectateur endormi,Ouvreuse,Costumière,Technicien lumière
Mariage:Marié,Témoin,Traiteur,DJ,Photographe,Ex jaloux,Grand-tante
Cimetière:Fossoyeur,Veuve,Prêtre,Fleuriste,Gardien,Promeneur,Fantôme
Zoo:Soigneur,Visiteur,Vétérinaire,Directeur,Enfant,Guide,Photographe
Parc d’attractions:Mascotte,Visiteur terrifié,Vendeur de barbe à papa,Opérateur de manège,Mécanicien,Enfant,Caissier
Musée:Guide,Gardien,Touriste,Voleur d’art,Conservateur,Étudiant,Restaurateur de tableaux
Boîte de nuit:DJ,Videur,Barman,Danseur,Client refoulé,Star,Responsable du vestiaire
Camping:Campeur,Gérant,Randonneur,Animateur,Ado qui s’ennuie,Voisin bruyant,Maître-nageur
Château fort:Roi,Chevalier,Bouffon,Forgeron,Prisonnier,Reine,Cuisinier
Bateau pirate:Capitaine,Mousse,Canonnier,Cuisinier,Prisonnier,Vigie,Perroquet
Salle de sport:Coach,Débutant,Culturiste,Agent d’accueil,Yogi,Influenceur,Agent d’entretien
Gare:Contrôleur,Voyageur en retard,Conducteur,Musicien,Pickpocket,Kiosquier,Agent d’information
Tribunal:Juge,Accusé,Avocat,Juré,Témoin,Greffier,Journaliste
Prison:Détenu,Gardien,Directeur,Visiteur,Cuisinier,Avocat,Évadé
Studio de télé:Présentateur,Invité,Caméraman,Maquilleur,Réalisateur,Public,Candidat
Salon de coiffure:Coiffeur,Cliente bavarde,Apprenti,Barbier,Coloriste,Client mécontent,Fournisseur
Fête foraine:Forain,Enfant,Tireur à la carabine,Voyante,Vendeur de churros,Amoureux,Vigile
Sous-marin:Commandant,Cuisinier,Radio,Mécanicien,Marin,Médecin,Espion infiltré
Ferme:Fermier,Vétérinaire,Vacher,Citadin perdu,Conducteur de tracteur,Fromager,Inspecteur`.split('\n').map(l=>{const[a,b]=l.split(':');return{n:a,r:b.split(',')}});

const TRAP=`Combien de fois par semaine manges-tu des pâtes ?/Combien de fois par semaine te laves-tu les cheveux ?
Combien de temps peux-tu tenir sans téléphone, en heures ?/Combien d’heures dors-tu le week-end ?
À quel âge devrait-on se marier ?/À quel âge devrait-on avoir un premier enfant ?
Combien coûte un bon restaurant pour deux, en euros ?/Combien mettrais-tu dans une paire de chaussures, en euros ?
Quel animal aimerais-tu avoir chez toi ?/Quel animal te fait peur ?
Quelle célébrité inviterais-tu à dîner ?/Quelle célébrité t’agace le plus ?
Quel plat pourrais-tu manger tous les jours ?/Quel plat ne supportes-tu pas ?
Quel pays rêves-tu de visiter ?/Dans quel pays ne voudrais-tu jamais vivre ?
Combien d’ex est-ce trop ?/Combien d’enfants est-ce trop ?
Quel objet emporterais-tu sur une île déserte ?/Quel objet sauverais-tu d’un incendie ?
Quel super-pouvoir choisirais-tu ?/Quel super-pouvoir serait le plus nul ?
Note ta conduite sur 10./Note ta cuisine sur 10.
Note ta patience sur 10./Note ton sens de l’humour sur 10.
Combien de cafés par jour, c’est raisonnable ?/Combien de douches par semaine, c’est raisonnable ?
Quel métier ne ferais-tu jamais ?/Quel métier rêvais-tu de faire enfant ?
Quelle chanson mets-tu en soirée ?/Quelle chanson as-tu honte d’aimer ?
Quel film peux-tu revoir dix fois ?/Quel film est surcoté ?
À quelle heure te couches-tu en semaine ?/À quelle heure une soirée devient-elle intéressante ?
Combien de minutes de retard sont acceptables ?/Combien de minutes passes-tu dans la salle de bains ?
Que fais-tu en premier le matin ?/Que fais-tu en dernier avant de dormir ?
Quel cadeau ferait plaisir à tout le monde ?/Quel est le pire cadeau possible ?
Quelle qualité cherches-tu chez un ami ?/Quelle qualité penses-tu avoir ?
Quel défaut est impardonnable ?/Quel est ton plus gros défaut ?
Avec quel personnage de fiction partirais-tu en vacances ?/Quel personnage de fiction te ressemble ?
Combien d’amis proches a-t-on vraiment ?/Combien de personnes inviterais-tu à ton anniversaire ?
Que commandes-tu dans un bar ?/Que bois-tu au petit-déjeuner ?
Quel sport est le plus ennuyeux à regarder ?/Quel sport es-tu capable de pratiquer une heure ?
Combien de temps tiendrais-tu face à un zombie, en minutes ?/Combien de temps tiendrais-tu en courant sans t’arrêter, en minutes ?
Quelle appli utilises-tu le plus ?/Quelle appli devrais-tu supprimer ?
Quel prénom ne donnerais-tu jamais à ton enfant ?/Quel prénom donnerais-tu à un hamster ?
Qu’achèterais-tu en premier si tu gagnais au loto ?/Qu’as-tu acheté de plus inutile ?
Quelle odeur adores-tu ?/Quelle odeur te rappelle l’enfance ?
Où irais-tu pour un premier rendez-vous ?/Où irais-tu pour être tranquille ?
Quelle matière aimais-tu à l’école ?/Quelle matière ne sert à rien ?
Combien de messages non lus as-tu en ce moment ?/Combien de photos prends-tu par semaine ?
Que trouve-t-on toujours dans ton frigo ?/Que trouve-t-on toujours dans ton sac ?`.split('\n').map(p=>p.split('/'));

const TABOO=`Plage:sable,mer,vacances,serviette|Pizza:Italie,fromage,four,tomate|Réveil:matin,sonner,dormir,heure|Parapluie:pluie,mouillé,ouvrir,Bretagne|Dentiste:dents,bouche,carie,docteur|Football:ballon,but,équipe,Mbappé|Neige:blanc,hiver,froid,ski|Mariage:bague,robe,église,amour|Requin:mer,dents,poisson,film|Vampire:sang,nuit,dents,Dracula|Chocolat:cacao,noir,tablette,Pâques|Ascenseur:monter,étage,immeuble,bouton|Bébé:petit,naissance,couche,pleurer|Pompier:feu,camion,rouge,échelle|Tour Eiffel:Paris,monument,fer,France|Lunettes:yeux,voir,verres,nez|Piscine:nager,eau,maillot,chlore|Moustique:piquer,insecte,été,bouton|Facteur:courrier,lettre,La Poste,vélo|Karaoké:chanter,micro,paroles,musique|Astronaute:espace,fusée,Lune,Pesquet|Escargot:lent,coquille,jardin,manger|Embouteillage:voiture,route,attendre,klaxon|Valise:voyage,vêtements,avion,roulettes|Pirate:bateau,trésor,jambe,mer|Fromage:lait,vache,camembert,manger|Hibou:nuit,oiseau,yeux,chouette|Selfie:photo,téléphone,visage,perche|Loto:argent,numéros,gagner,chance|Coiffeur:cheveux,couper,ciseaux,salon|Fantôme:mort,drap,peur,maison|Bus:transport,chauffeur,arrêt,ticket|Crêpe:Bretagne,poêle,sucre,Chandeleur|Barbecue:viande,été,charbon,griller|Prison:cellule,voleur,barreaux,police|Miroir:reflet,verre,regarder,salle de bains|Cactus:désert,piquer,plante,épines|Noël:sapin,cadeaux,décembre,père|Robot:machine,métal,humain,programmer|Volcan:lave,éruption,montagne,feu|Tatouage:peau,encre,aiguille,dessin|Ronfler:dormir,nez,bruit,nuit|Croissant:boulangerie,beurre,matin,lune|Élection:vote,président,urne,politique|Wifi:Internet,mot de passe,connexion,box|Bowling:quilles,boule,piste,strike|Grenouille:verte,sauter,mare,cuisses|Magicien:tour,lapin,chapeau,baguette|Sieste:dormir,après-midi,repos,lit|Raclette:fromage,hiver,pomme de terre,appareil|Girafe:cou,long,Afrique,animal|Camping:tente,vacances,dormir,nature|Examen:école,note,réviser,bac|Aspirateur:poussière,ménage,sol,bruit|Moustache:poils,lèvre,barbe,homme|Zombie:mort,cerveau,marcher,film|Château:roi,Moyen Âge,tour,sable|Licorne:cheval,corne,magique,arc-en-ciel|Métro:train,souterrain,Paris,station|Sorcière:balai,magie,chaudron,chapeau|Trampoline:sauter,rebondir,jardin,haut|Chewing-gum:mâcher,bulle,menthe,coller|Avocat:tribunal,fruit,vert,défendre|Jumeaux:deux,pareil,frère,naissance|Orage:éclair,tonnerre,pluie,foudre|Pyramide:Égypte,pharaon,triangle,désert|Popcorn:cinéma,maïs,manger,salé|Régime:maigrir,manger,poids,salade|Skateboard:planche,roulettes,rampe,figure|Allergie:éternuer,pollen,nez,médicament|Bouchon:bouteille,liège,vin,route|Ninja:Japon,noir,discret,épée|Boomerang:revenir,lancer,Australie,bois|Marathon:courir,42,sport,long|Discothèque:danser,musique,nuit,boîte|Ketchup:tomate,rouge,sauce,frites|Mamie:grand-mère,vieille,famille,tricot|Clavier:touches,ordinateur,taper,piano|Hérisson:piquants,animal,boule,jardin|Poubelle:déchets,jeter,sac,ordures`.split('|').map(c=>{const[a,b]=c.split(':');return{w:a,f:b.split(',')}});

const TIMES=`Napoléon|Cléopâtre|Harry Potter|Dark Vador|Le Père Noël|Astérix|Obélix|Mario|Pikachu|Spider-Man|Batman|La Joconde|Einstein|Charlie Chaplin|Michael Jackson|Zinédine Zidane|Louis XIV|Jeanne d’Arc|Shrek|Blanche-Neige|Pinocchio|Tarzan|King Kong|Godzilla|Sherlock Holmes|James Bond|Elvis Presley|Marilyn Monroe|Tintin|Les Schtroumpfs|Dracula|Zorro|Robin des Bois|Peter Pan|La Petite Sirène|Aladdin|Le Petit Prince|Jules César|Christophe Colomb|Mozart|Picasso|Bob l’éponge|Un pingouin|Un koala|Un flamant rose|Un kangourou|Un caméléon|Une autruche|Un crabe|Un gorille|Un paresseux|Une machine à laver|Un grille-pain|Une tronçonneuse|Un trampoline|Un extincteur|Un tire-bouchon|Une brosse à dents|Un sac de couchage|Un GPS|Un drone|Faire la vaisselle|Rater son train|Changer une couche|Passer le permis|Monter un meuble|Faire du stop|Pêcher à la ligne|Promener le chien|Éplucher des oignons|Demander en mariage|Se brosser les dents|Perdre ses clés|Faire un selfie|Tomber en panne|Marcher sur un Lego|Arroser les plantes|Un moine|Un hypnotiseur|Un arbitre|Un chef d’orchestre|Un sumo|Un torero|Un mannequin|Un plombier|Un parachutiste|Un maître-nageur|La tour de Pise|La statue de la Liberté|La muraille de Chine|Le mont Blanc|Venise|Un igloo|Des sables mouvants|Une cascade|Un arc-en-ciel|Un tremblement de terre|Une baguette|Une fondue|Des spaghettis|Une pastèque|Une barbe à papa`.split('|');

const WHO=`oublierait son propre anniversaire|survivrait le plus longtemps aux zombies|se perdrait avec un GPS|deviendrait célèbre par accident|pleurerait devant un dessin animé|dépenserait tout son argent en une nuit|raterait son propre mariage|adopterait dix chats|parlerait à son ex ce soir|s’endormirait en boîte de nuit|gagnerait une émission de télé-réalité|rirait à un enterrement|enverrait un message à la mauvaise personne|mangerait le dernier morceau sans demander|deviendrait président|se ferait arrêter pour une bêtise|partirait vivre à l’autre bout du monde|mentirait le mieux à la police|ferait un discours gênant|croirait à une fausse info|stalkerait quelqu’un pendant trois heures|commanderait un repas à 3 h du matin|se battrait pour une place de parking|garderait le mieux un secret|raconterait le secret dans l’heure|tomberait amoureux en vacances|mettrait feu à la cuisine|serait en retard de deux heures|ferait semblant d’être malade|lancerait une secte|gagnerait un concours de danse|parlerait le plus fort au cinéma|négocierait un prix au supermarché|se vexerait en perdant à un jeu|tricherait à un jeu|trouverait un trésor et ne dirait rien|ferait le tour du monde à vélo|oublierait un enfant à l’école|se ferait un tatouage regrettable|serait le meilleur espion|survivrait une semaine sans téléphone|épouserait une star|ouvrirait un bar sur la plage|apprendrait une langue en trois mois|finirait la soirée sur la table|appellerait sa mère en cas de problème|porterait la même tenue une semaine|se cacherait pour ne pas payer l’addition|serait un parent trop strict|serait un parent trop cool`.split('|');

const IDEAS=`Un chat qui conduit un bus|Une grand-mère qui fait du skate|Un pingouin au restaurant|Un vampire chez le dentiste|Une vache dans un ascenseur|Le Père Noël en panne d’essence|Un requin qui prend un bain|Une pizza qui fait du sport|Un dinosaure à la plage|Un escargot qui gagne une course|Un fantôme qui a peur du noir|Une girafe dans une voiture trop petite|Un robot amoureux d’un grille-pain|Un chien qui promène son maître|Un pirate qui a le mal de mer|Une licorne au bureau|Un poulpe qui joue de la batterie|Un ours qui vole un pique-nique|Un cactus qui veut un câlin|Un ninja qui rate son saut|La tour Eiffel en vacances|Un bébé président|Un extraterrestre qui fait ses courses|Une sorcière dont le balai est en panne|Un croissant qui se bat avec une baguette|Un mouton chez le coiffeur|Un hamster qui soulève des haltères|Un roi coincé aux toilettes|Un mariage sous la pluie|Un éléphant sur un trampoline|Une souris qui effraie un lion|Un cuisinier poursuivi par un homard|Un zombie qui a raté son bus|Un astronaute qui étend son linge|Une tortue avec une fusée sur le dos|Un pigeon qui vole un sandwich|Un bonhomme de neige à la piscine|Un crocodile chez le pédicure|Un magicien qui perd son lapin|Un koala trop fatigué pour travailler|Une banane qui glisse sur un humain|Un détective qui cherche ses lunettes|Une abeille allergique aux fleurs|Un cheval qui monte un cavalier|Un loup-garou chez le toiletteur|Un volcan qui éternue|Un poisson qui apprend à voler|Un dragon qui allume un barbecue|Un singe qui passe le permis|Une statue qui a envie de se gratter|Un hibou insomniaque|Un kangourou qui livre des colis|Des frites qui fuient le ketchup|Un arbitre attaqué par des poules|Un sumo qui fait de la danse classique|Un chat qui passe un entretien d’embauche|Une momie qui n’a plus de papier toilette|Un surfeur sur une vague de fromage|Un hérisson dans un magasin de ballons|Un touriste perdu sur la Lune`.split('|');

/* Silence, ça tourne ! Cartes écrites pour ce site. */
const rows=s=>s.trim().split('\n').map(l=>l.split('/'));
const CINE={
// question / bonne réponse / fausse / fausse
quiz:rows(`Qui joue Jack dans Titanic ?/Leonardo DiCaprio/Brad Pitt/Matt Damon
Qui réalise Jurassic Park ?/Steven Spielberg/James Cameron/George Lucas
Qui joue Driss dans Intouchables ?/Omar Sy/Jamel Debbouze/Jean-Pascal Zadi
Quel animal est Nemo ?/Un poisson-clown/Un hippocampe/Un poisson-lune
Qui joue le Joker dans The Dark Knight ?/Heath Ledger/Jared Leto/Joaquin Phoenix
Qui joue Néo dans Matrix ?/Keanu Reeves/Tom Cruise/Will Smith
De quelle couleur est la pilule que prend Néo ?/Rouge/Bleue/Verte
Qui joue Amélie Poulain ?/Audrey Tautou/Marion Cotillard/Mélanie Laurent
Qui joue Obélix au cinéma dans Mission Cléopâtre ?/Gérard Depardieu/Christian Clavier/Alain Chabat
Qui réalise Astérix et Obélix : Mission Cléopâtre ?/Alain Chabat/Claude Zidi/Dany Boon
Qui joue Jack Sparrow dans Pirates des Caraïbes ?/Johnny Depp/Orlando Bloom/Javier Bardem
Quel est le métier de Rémy dans Ratatouille ?/Cuisinier/Goûteur du roi/Facteur
Qui joue Harry Potter au cinéma ?/Daniel Radcliffe/Rupert Grint/Tom Felton
Qui joue Hermione Granger ?/Emma Watson/Emma Stone/Emma Roberts
Dans quelle ville se passe La La Land ?/Los Angeles/New York/Chicago
Qui joue Barbie dans le film de 2023 ?/Margot Robbie/Scarlett Johansson/Sydney Sweeney
Qui joue Ken dans le film Barbie de 2023 ?/Ryan Gosling/Ryan Reynolds/Chris Evans
Qui joue Forrest Gump ?/Tom Hanks/Robin Williams/Jim Carrey
Quel objet Frodon doit-il détruire ?/Un anneau/Une épée/Une couronne
Quel sport pratique Rocky Balboa ?/La boxe/Le judo/Le catch
Qui joue Iron Man ?/Robert Downey Jr./Chris Hemsworth/Mark Ruffalo
Quelle voiture sert de machine dans Retour vers le futur ?/Une DeLorean/Une Mustang/Une Cadillac
Qui joue Maximus dans Gladiator ?/Russell Crowe/Mel Gibson/Gerard Butler
Dans quelle région se passe Bienvenue chez les Ch’tis ?/Le Nord/La Bretagne/L’Alsace
Qui réalise Pulp Fiction ?/Quentin Tarantino/Martin Scorsese/David Fincher
Comment s’appelle le cow-boy de Toy Story ?/Woody/Buzz/Andy
Comment s’appelle le lion héros du Roi lion ?/Simba/Scar/Timon
Quel animal est Baloo ?/Un ours/Une panthère/Un tigre
Qui joue Edward aux mains d’argent ?/Johnny Depp/Tim Burton/Winona Ryder
Qui joue Monsieur Brochant dans Le Dîner de cons ?/Thierry Lhermitte/Jacques Villeret/Daniel Prévost
Qui réalise Avatar ?/James Cameron/Ridley Scott/Peter Jackson
Quelle est la couleur des Na’vi dans Avatar ?/Bleue/Verte/Violette
Qui joue Edith Piaf dans La Môme ?/Marion Cotillard/Isabelle Adjani/Sophie Marceau
Qui joue James Bond dans Skyfall ?/Daniel Craig/Pierce Brosnan/Sean Connery
Comment s’appelle l’ogre vert de DreamWorks ?/Shrek/Hulk/Le Grinch
Quel film coréen reçoit l’Oscar du meilleur film en 2020 ?/Parasite/Old Boy/Dernier train pour Busan
Qui joue l’artiste vedette du muet dans The Artist ?/Jean Dujardin/Gilles Lellouche/Vincent Cassel
Comment s’appelle la poupée tueuse de Jeu d’enfant ?/Chucky/Annabelle/Billy
Qui joue Oppenheimer dans le film de 2023 ?/Cillian Murphy/Matt Damon/Christian Bale
Quel âge a Kevin dans Maman, j’ai raté l’avion ?/8 ans/6 ans/11 ans`),
// film / scène à mimer
mime:rows(`Titanic/Les bras ouverts à l’avant du bateau
Les Dents de la mer/La baignade tourne mal
King Kong/Au sommet d’un gratte-ciel
Matrix/Éviter les balles au ralenti
Le Roi lion/Présenter le bébé à la savane
E.T., l’extra-terrestre/Le vélo devant la Lune
Rocky/L’entraînement sur les marches
Ghost/L’atelier de poterie
Psychose/La douche
Ratatouille/Le rat cuisinier caché sous la toque
Harry Potter/Traverser le mur de la gare
Spider-Man/Tisser et se balancer entre les immeubles
Jurassic Park/Se cacher du tyrannosaure
Star Wars/Le duel au sabre laser
Mission : Impossible/Suspendu à un câble sans toucher le sol
Forrest Gump/La boîte de chocolats sur le banc
Dirty Dancing/Le grand porté
Edward aux mains d’argent/Tailler une haie
Pirates des Caraïbes/La démarche du capitaine
Indiana Jones/Fuir devant une énorme boule
Kung Fu Panda/L’entraînement pour des raviolis
La Reine des neiges/Construire un palais de glace
Terminator/Le robot qui ne s’arrête jamais
Mary Poppins/S’envoler avec un parapluie
Les Temps modernes/Serrer des boulons à la chaîne
L’Exorciste/La tête qui tourne
Bienvenue chez les Ch’tis/La tournée du facteur
Maman, j’ai raté l’avion/L’après-rasage qui pique
La Belle et la Bête/Le bal en robe
Top Gun/Piloter un avion de chasse
Pinocchio/Le nez qui s’allonge
Karaté Kid/Lustrer la voiture pour apprendre à se battre
Le Seigneur des anneaux/Barrer la route au démon
Vice-Versa/Des émotions aux commandes
Alien/Le repas gâché par un ventre douloureux
Gladiator/Le pouce levé ou baissé
Black Swan/La danseuse qui se transforme
Sister Act/La chorale de religieuses déchaînée
Le Grand Bleu/Descendre en apnée
Madagascar/Le lion qui danse`),
// film / trois mots interdits
mots:rows(`Titanic/bateau/iceberg/amour
Avatar/bleu/planète/Pandora
Shrek/ogre/vert/âne
Intouchables/fauteuil/ami/banlieue
Le Monde de Nemo/poisson/mer/père
Batman/chauve-souris/Joker/masque
Joker/clown/rire/Batman
Barbie/poupée/rose/Ken
Inception/rêve/toupie/dormir
Interstellar/espace/temps/fille
Astérix et Obélix : Mission Cléopâtre/Gaulois/Égypte/nez
Le Dîner de cons/idiot/allumettes/invité
Les Visiteurs/Moyen Âge/chevalier/futur
Taxi/voiture/Marseille/police
Le Père Noël est une ordure/décembre/cadeau/téléphone
La Grande Vadrouille/guerre/Allemands/planeur
OSS 117 : Le Caire, nid d’espions/agent/Égypte/secret
Camping/tente/vacances/Patrick
Cendrillon/chaussure/minuit/citrouille
Blanche-Neige/nains/pomme/miroir
Aladdin/lampe/génie/tapis
Toy Story/jouets/cow-boy/astronaute
Là-haut/ballons/maison/vieux
Cars/voiture/course/rouge
Jurassic World/dinosaure/parc/île
Hunger Games/arc/survie/arène
Twilight/vampire/loup/amour
Fast and Furious/voiture/vitesse/famille
Men in Black/extraterrestre/costume/noir
SOS Fantômes/chasser/aspirateur/New York
Scream/masque/couteau/téléphone
Le Cinquième Élément/orange/taxi/futur
Léon/tueur/plante/fille
Le Fabuleux Destin d’Amélie Poulain/Montmartre/nain/bonheur
Les Choristes/chant/école/professeur
Un indien dans la ville/Paris/jungle/fils
Le Silence des agneaux/cannibale/FBI/masque
Seul au monde/île/ballon/avion
Charlie et la Chocolaterie/usine/ticket/bonbon
Oppenheimer/bombe/guerre/physique`),
// film / résumé volontairement mauvais
resume:rows(`Titanic/Une croisière gâchée par un glaçon et une planche trop petite pour deux.
Le Seigneur des anneaux/Des amis marchent pendant neuf heures pour rapporter un bijou.
Le Monde de Nemo/Un père trop inquiet traverse l’océan parce que son fils n’a pas écouté.
Ratatouille/Un problème d’hygiène devient le meilleur restaurant de Paris.
Maman, j’ai raté l’avion/Un enfant oublié transforme sa maison en piège mortel pour deux bricoleurs.
Cendrillon/Un homme cherche une femme uniquement grâce à sa pointure.
La Belle et la Bête/Une lectrice tombe amoureuse de son propriétaire, qui perd ses poils.
King Kong/Un célibataire géant grimpe trop haut pour impressionner une blonde.
Jurassic Park/Un grand-père ouvre un zoo sans tester les clôtures.
Harry Potter à l’école des sorciers/Un orphelin change d’école et se fait un ennemi sans nez.
Pinocchio/Un menuisier solitaire se fabrique un fils qui ment mal.
Les Dents de la mer/Un maire refuse de fermer la plage. Il aurait dû.
E.T., l’extra-terrestre/Un touriste fripé veut juste téléphoner chez lui.
Matrix/Un informaticien accepte un comprimé d’un inconnu à lunettes noires.
Spider-Man/Une piqûre d’insecte ruine la vie sociale d’un lycéen.
La Reine des neiges/Une jeune femme quitte sa famille et règle ses problèmes en chantant dans le froid.
Bienvenue chez les Ch’tis/Un postier muté découvre qu’il pleut, mais que les gens sont gentils.
Intouchables/Un entretien d’embauche raté finit en parapente.
Le Dîner de cons/Un mal de dos et un invité trop serviable détruisent une vie entière.
Astérix et Obélix : Mission Cléopâtre/Un architecte en retard triche avec une boisson énergisante.
Forrest Gump/Un homme raconte toute sa vie à des gens qui attendent le bus.
Shrek/Un propriétaire mal luné se marie pour récupérer son marécage.
Toy Story/Un cow-boy jaloux pousse son nouveau collègue par la fenêtre.
Retour vers le futur/Un ado doit empêcher sa mère de tomber amoureuse de lui.
Le Roi lion/Un héritier part vivre avec deux marginaux et mange des insectes.
Avatar/Un militaire préfère son corps bleu et change de camp.
Blanche-Neige/Une fugueuse s’installe chez sept mineurs et accepte un fruit douteux.
Seul au monde/Un livreur se fait un ami rond et gonflable.
Edward aux mains d’argent/Un jardinier timide coiffe tout le quartier, mais serre mal les mains.
Barbie/Une poupée découvre la cellulite et part en voyage.
Le Diable s’habille en Prada/Une stagiaire apporte des cafés à une patronne qui ne dit pas merci.
Very Bad Trip/Trois amis perdent un marié et trouvent un tigre.
Sixième Sens/Un enfant explique très tard à son psy ce qui ne va pas.
Là-haut/Un retraité évite la maison de repos en déménageant sans camion.
Inception/Des cambrioleurs dorment très profondément au travail.
Gladiator/Un général perd son emploi et se reconvertit dans le spectacle.
Les Visiteurs/Deux hommes du passé découvrent les toilettes et la sonnette.
Pirates des Caraïbes/Un capitaine sans bateau court partout avec du maquillage qui coule.
Terminator/Un robot nu arrive du futur et réclame des vêtements.
Wall-E/Un éboueur solitaire tombe amoureux d’une clé USB volante.`),
// film dont on fredonne la musique
bo:rows(`Star Wars
Titanic
Harry Potter
Le Roi lion
Les Dents de la mer
Rocky
Mission : Impossible
James Bond
Indiana Jones
Jurassic Park
Pirates des Caraïbes
SOS Fantômes
La Reine des neiges
Grease
Dirty Dancing
Pulp Fiction
Kill Bill
Le Parrain
La Panthère rose
Le Bon, la Brute et le Truand
Le Fabuleux Destin d’Amélie Poulain
Les Choristes
Taxi
Le Livre de la jungle
Aladdin
Retour vers le futur
La Boum
Bodyguard
Top Gun
Ghost
Fame
Flashdance
Mary Poppins
La La Land
Gladiator
Le Seigneur des anneaux
Batman
Superman
Sister Act
Vaiana`),
// thème du duel
duel:rows(`Un film avec un animal comme héros
Un film avec un bateau
Un film qui se passe dans l’espace
Un film avec Louis de Funès
Un film de super-héros
Un film qui fait pleurer
Un film de Noël
Un film d’horreur
Un film avec un mariage
Un film qui se passe à Paris
Un film qui se passe à New York
Un film avec un seul mot dans le titre
Un film avec un prénom dans le titre
Un film avec un chiffre ou un nombre dans le titre
Un film avec une couleur dans le titre
Un film avec un animal dans le titre
Un film d’animation Disney
Un film Pixar
Un film avec un vampire ou un zombie
Un film avec un robot
Un film avec une course-poursuite
Un film qui a au moins trois épisodes
Un film avec Tom Cruise
Un film avec Leonardo DiCaprio
Un film avec Omar Sy
Un film avec Jean Dujardin
Un film de Steven Spielberg
Un film tiré d’un livre
Une comédie française
Une comédie musicale
Un film de guerre
Un film qui se passe à l’école
Un film avec un braquage
Un film avec un avion
Un film qui se passe à la mer
Un film avec des enfants comme héros
Un film avec un méchant célèbre
Un film que tout le monde a vu sauf toi
Un film sorti avant ta naissance
Un film avec un voyage dans le temps
Un film de sport
Un film avec Christian Clavier`)};

// Message codé : mots courts (9 lettres au plus), de préférence à plusieurs sens.
const MOTS=[...new Set(`Aile|Aimant|Aiguille|Ampoule|Ancre|Ange|Araignée|Arbre|Arc|Argent|Armure|Assiette|Atlas|Avocat|Baguette|Baie|Balai|Baleine|Balle|Ballon|Banane|Banc|Banque|Barbe|Barre|Bateau|Bâton|Batterie|Bec|Berger|Beurre|Bijou|Biscuit|Blé|Boîte|Bombe|Bonnet|Botte|Bouche|Boucle|Bougie|Boulon|Bourse|Bouteille|Bouton|Branche|Bras|Brique|Brosse|Bulle|Bureau|Cabane|Cactus|Cadre|Café|Caisse|Canard|Canal|Canne|Canon|Carotte|Carreau|Carte|Casque|Castor|Cave|Ceinture|Cerise|Cercle|Chaîne|Chaise|Chameau|Champ|Chapeau|Charbon|Chasse|Château|Chaussure|Chef|Cheval|Cheveu|Chou|Cible|Ciel|Cirque|Citron|Clé|Cloche|Clou|Clown|Club|Cochon|Code|Cœur|Colle|Colonne|Comète|Coq|Corde|Corne|Côte|Coton|Couronne|Course|Court|Couteau|Crabe|Crayon|Crème|Crêpe|Croix|Cuisine|Cygne|Dame|Danse|Dent|Désert|Diamant|Dragon|Drapeau|Droit|Échelle|Éclair|École|Écran|Église|Éponge|Étoile|Facteur|Fantôme|Farine|Fer|Ferme|Feu|Feuille|Figure|Fil|Filet|Flèche|Fleur|Flûte|Forêt|Forge|Fourmi|Fraise|Frein|Fusée|Gant|Garage|Gâteau|Géant|Genou|Glace|Gomme|Gorge|Goutte|Grain|Grenade|Griffe|Grille|Grue|Guitare|Herbe|Hibou|Hiver|Horloge|Huile|Île|Jardin|Jeu|Journal|Jumelles|Jungle|Jupe|Lait|Lame|Lampe|Langue|Lentille|Lettre|Ligne|Lion|Lit|Livre|Loup|Loupe|Lune|Lunettes|Machine|Main|Maîtresse|Marche|Marée|Marron|Marteau|Masque|Mémoire|Menthe|Mine|Miroir|Mode|Moteur|Mouche|Moule|Moulin|Mousse|Moustache|Mur|Musée|Nain|Neige|Nid|Noyau|Nuage|Œil|Œuf|Oignon|Ombre|Opéra|Orange|Oreille|Orgue|Ours|Page|Paille|Pain|Palais|Palme|Panier|Papillon|Parapluie|Parc|Patron|Pêche|Peinture|Pelle|Perle|Phare|Piano|Pièce|Pied|Pierre|Pigeon|Pile|Pilote|Piment|Pince|Pinceau|Pirate|Piscine|Piste|Plage|Plan|Planche|Plante|Plat|Plomb|Plume|Poche|Poêle|Poing|Point|Poire|Poison|Pomme|Pompe|Pont|Port|Poudre|Poule|Poulet|Prise|Prison|Puce|Puits|Pyramide|Quille|Racine|Radar|Radio|Raie|Rame|Raquette|Rat|Rayon|Règle|Reine|Renard|Requin|Ressort|Réveil|Rideau|Robe|Robot|Roi|Rose|Roue|Ruban|Sable|Sac|Sapin|Savon|Scène|Scie|Sel|Selle|Serpent|Serre|Serrure|Singe|Sirène|Ski|Soldat|Soleil|Son|Sorcière|Souris|Spirale|Statue|Sucre|Table|Tache|Talon|Tambour|Tapis|Tasse|Taupe|Témoin|Tempête|Tente|Terre|Thé|Ticket|Tigre|Timbre|Toile|Toit|Tonneau|Torche|Tortue|Tour|Train|Trèfle|Trésor|Tronc|Trompette|Trône|Trou|Tuyau|Usine|Vache|Vague|Valise|Vampire|Veine|Vent|Ver|Verre|Veste|Vigne|Violon|Vis|Voile|Voiture|Volant|Volcan|Zèbre`.split('|'))];
