/* Traduction anglaise de l'interface (Réglages → Langue → English).
   Seuls les textes d'interface sont traduits : la Bible, les prières, les vies des saints,
   les lectures, les hymnes, les citations et les titres de vidéos restent en français.
   EN.t : texte exact (tel qu'affiché) → anglais ; EN.r : règles pour les textes qui contiennent des nombres ou des dates. */
window.EN = { t: {
  /* barre du haut, menu, navigation */
  'Accueil': 'Home', 'Carte': 'Map', 'Bible': 'Bible', 'Calendrier': 'Calendar', 'Prières': 'Prayers', 'Aujourd’hui': 'Today',
  'Rechercher': 'Search', 'Menu': 'Menu', 'Paramètres': 'Settings', 'Fermer le menu': 'Close menu', 'Fermer': 'Close', 'Retour': 'Back',
  'Notifications': 'Notifications', 'Doxologie, accueil': 'Doxologie, home', 'Navigation de l’application': 'App navigation',
  'Signaler un bug ou une erreur': 'Report a bug or an error', 'En haut': 'Back to top', 'Remonter en haut': 'Back to top',

  /* accueil */
  'Lire la vie': 'Read the life', 'Reprendre la lecture': 'Continue reading', 'Évangile selon saint Jean': 'Gospel according to Saint John',
  'Reprendre': 'Continue', 'Chapitres': 'Chapters', 'Jour précédent': 'Previous day', 'Jour suivant': 'Next day',
  'Bonjour Séraphim,': 'Hello Séraphim,', 'Bonsoir Séraphim,': 'Good evening Séraphim,', 'Bonne nuit Séraphim,': 'Good night Séraphim,',
  'Joyeux Noël Séraphim,': 'Merry Christmas Séraphim,', 'Christ est ressuscité !': 'Christ is risen!',
  'Jeûne de la Nativité': 'Nativity Fast', 'Votre paroisse': 'Your parish', 'Direct': 'Live', 'Choisir un chant': 'Choose a chant',
  'Paroles du chant': 'Lyrics', 'Écouter le direct': 'Listen live', 'Mettre en pause': 'Pause',
  'Fêtés ce jour': 'Celebrated today', 'Tous les saints': 'All saints', 'À cette heure': 'At this hour',
  'Prières du soir': 'Evening prayers', 'Prières du matin': 'Morning prayers', 'Lectures du jour': 'Today’s readings',
  'Saintes Écritures': 'Holy Scriptures', 'du jour': 'of the day', 'L’Apôtre et l’Évangile': 'The Epistle and the Gospel',
  'Hymnographie': 'Hymnography', 'Hymnographie du jour': 'Today’s hymnography', 'Tropaires et kondakia': 'Troparia and kontakia',
  'Nos vidéos': 'Our videos', 'Voir tout': 'See all', 'Chants liturgiques, en continu': 'Liturgical chants, non-stop',
  'Radio Doxologie': 'Doxologie Radio', 'À la': 'On', 'demande': 'demand', 'À la demande': 'On demand', 'Revenir au direct': 'Back to live',
  'Byzantins': 'Byzantine', 'Polyphoniques': 'Polyphonic', 'Latins': 'Latin',
  'Chants byzantins': 'Byzantine chants', 'Chants polyphoniques': 'Polyphonic chants', 'Chants latins': 'Latin chants',

  /* ton et jeûne */
  '· cette semaine': '· this week', 'Le ton de la semaine': 'Tone of the week', 'Cycle des huit tons': 'Cycle of the eight tones',
  'Le chant de l’Église suit un cycle de huit tons, un par semaine.': 'The Church’s chant follows a cycle of eight tones, one per week.',
  'Huit tons (l’Octoéchos) se succèdent, un par semaine : chacun donne leur mélodie aux hymnes des offices.': 'Eight tones (the Octoechos) follow one another, one per week: each gives its melody to the hymns of the services.',
  'Saint Jean Damascène,': 'Saint John of Damascus,', 'Octoèque': 'Octoechos',
  '· vin et huile permis': '· wine and oil allowed', 'Permis :': 'Allowed:', 'vin et huile': 'wine and oil', 'Abstinence :': 'Abstain from:',
  'viande, laitages, œufs, poisson': 'meat, dairy, eggs, fish', 'Jeûne strict': 'Strict fast', 'Jeûne strict :': 'Strict fast:', 'ni vin ni huile': 'no wine, no oil',
  '· jeûne strict': '· strict fast', 'Règles': 'Rules', 'du jeûne': 'of the fast', 'Vin': 'Wine', 'Huile': 'Oil', 'Poisson': 'Fish', 'Laitages': 'Dairy', 'Œufs': 'Eggs', 'Viande': 'Meat',
  'Règles données à titre indicatif. Toute adaptation à votre situation se fait sous la supervision d’une autorité spirituelle.': 'Rules given for guidance only. Any adaptation to your situation should be made under the guidance of a spiritual father.',

  /* vies des saints */
  'Vies': 'Lives', 'des saints': 'of the saints', 'Vies des saints': 'Lives of the saints', 'Synaxaire': 'Synaxarion', 'Saints Gaulois': 'Saints of Gaul',
  'Synaxaire du père Macaire de Simonos-Pétra': 'Synaxarion of Father Macarius of Simonopetra', 'Les Petits Bollandistes': 'The Petits Bollandistes',
  'Vie complète': 'Full life', 'Moine': 'Monk', 'Moine ·': 'Monk ·', 'Moines': 'Monks', 'Moniale': 'Nun', 'Martyr': 'Martyr', 'Martyre': 'Martyr', 'Hiérarque': 'Hierarch',
  'Juste': 'Righteous', 'Évêque': 'Bishop', 'Évêques': 'Bishops', 'Évêque et confesseur': 'Bishop and confessor', 'Prophète': 'Prophet', 'Apôtre': 'Apostle',
  'Vénérable Père': 'Venerable Father', 'Favori': 'Favourite', 'Dans vos favoris': 'In your favourites', 'Partager': 'Share', 'Taille du texte': 'Text size',
  'Extrait du': 'Excerpt from the', 'du hiéromoine Macaire de Simonos Pétra': 'by Hieromonk Macarius of Simonopetra', 'Tome 2 · Novembre – Décembre': 'Volume 2 · November – December',
  'Fêtés le même jour': 'Celebrated the same day', 'Collection': 'Collection', 'des Gaules': 'of Gaul', 'Vies des saints des Gaules': 'Lives of the saints of Gaul',
  'D’après les Petits Bollandistes': 'From the Petits Bollandistes', 'saints': 'saints', 'mois': 'months', 'lus': 'read', 'Saint du jour': 'Saint of the day', 'Aléatoire': 'Random',
  'Les vies des saints d’Occident, des premiers siècles jusqu’au schisme : évêques des Gaules, moines, martyrs et vierges que l’Église orthodoxe vénère aussi. Une sélection de 491 vies, à lire jour après jour.': 'The lives of the saints of the West, from the first centuries to the schism: bishops of Gaul, monks, martyrs and virgins also venerated by the Orthodox Church. A selection of 491 lives, to read day after day.',
  'Au fil de l’année': 'Through the year', 'Par catégorie': 'By category', 'Aucun saint des Gaules ce jour dans la démo.': 'No saint of Gaul on this day in the demo.',
  'La vie de ce saint sera bientôt disponible dans l’app.': 'The life of this saint will soon be available in the app.',
  'Janv.': 'Jan.', 'Févr.': 'Feb.', 'Mars': 'Mar.', 'Avr.': 'Apr.', 'Mai': 'May', 'Juin': 'June', 'Juil.': 'July', 'Août': 'Aug.', 'Sept.': 'Sept.', 'Oct.': 'Oct.', 'Nov.': 'Nov.', 'Déc.': 'Dec.',
  'Vies des saints du jour': 'Lives of the saints of the day', 'L’Évangile du jour': 'Gospel of the day', 'L’Apôtre du jour': 'Epistle of the day',
  'Lieu de vénération': 'Place of veneration', 'Lieu lié à la vie du saint': 'Place linked to the saint’s life',

  /* lectures et hymnes */
  'L’Évangile': 'The Gospel', 'Évangile': 'Gospel', 'L’Apôtre': 'The Epistle', 'Saint Évangile': 'Holy Gospel', 'Saint Évangile · Divine Liturgie': 'Holy Gospel · Divine Liturgy',
  'Lire': 'Read', 'Comprendre les lectures': 'Understanding the readings', 'Usage slave': 'Slavonic usage', 'Usage grec': 'Greek usage', 'Fin de la lecture': 'End of the reading', 'Lire ensuite': 'Read next',
  'Les lectures du jour': 'Today’s readings', 'L’Apôtre :': 'The Epistle:', 'un passage des Épîtres ou des Actes': 'a passage from the Epistles or the Acts',
  'L’Évangile :': 'The Gospel:', 'un passage des quatre Évangiles': 'a passage from the four Gospels',
  'Ils suivent le cycle de l’année liturgique, qui commence à Pâques.': 'They follow the cycle of the liturgical year, which begins at Pascha.',
  'Tropaires et kondakia du jour': 'Today’s troparia and kontakia', 'Tropaire': 'Troparion', 'Kondakion': 'Kontakion', 'Du saint du jour': 'Of the saint of the day', 'Copier': 'Copy',

  /* vidéos */
  'Publication': 'New', 'Conférence': 'Talk', 'Regarder': 'Watch', 'Vidéo': 'Video', 'Entrevue': 'Interview', 'Toutes': 'All', 'Conférences': 'Talks', 'Catéchèses': 'Catechesis',
  'Entrevues': 'Interviews', 'Apologétiques': 'Apologetics', 'Les plus regardées': 'Most watched', 'Sur toute la chaîne': 'Across the channel', 'Voir la playlist': 'See the playlist',
  'Vidéos': 'Videos', 'Conférences, entrevues, catéchèses': 'Talks, interviews, catechesis', 'Découvrez Notre Application !': 'Discover Our App!',

  /* bible */
  'Jean': 'John', 'Fin du chapitre 1': 'End of chapter 1', 'Chapitres de Jean': 'Chapters of John', 'Tous les livres': 'All books', 'Versets sauvegardés': 'Saved verses',
  'Rechercher dans la Bible': 'Search the Bible', 'Affichage du texte': 'Text display', 'Chapitre précédent': 'Previous chapter', 'Chapitre suivant': 'Next chapter',
  'Continuer': 'Continue', 'Tout': 'All', 'Ancien Testament': 'Old Testament', 'Nouveau Testament': 'New Testament', 'Livres mosaïques': 'Books of Moses',
  'Livres historiques': 'Historical books', 'Livres poétiques': 'Poetic books', 'Livres prophétiques': 'Prophetic books', 'Évangiles et Actes': 'Gospels and Acts',
  'Épîtres et Apocalypse': 'Epistles and Revelation', 'Paracanoniques': 'Deuterocanonical', 'Verset du jour': 'Verse of the day',
  'Pas encore commencé': 'Not started yet', 'Lu': 'Read', 'En cours': 'In progress', 'À lire': 'To read',
  'Dans ce prototype, seul le chapitre 1 de saint Jean contient le texte.': 'In this prototype, only chapter 1 of Saint John contains the text.',
  'Dans ce prototype, seul le chapitre 1 est disponible.': 'In this prototype, only chapter 1 is available.',
  'Affichage': 'Display', 'du texte': 'of the text', 'Langue du texte': 'Text language', 'Seule traduction disponible pour l’instant': 'Only translation available for now',
  'Une langue': 'One language', 'Bilingue': 'Bilingual', 'Lecture': 'Reading', 'Lecture continue': 'Continuous reading', 'Enchaîner tout le livre sans s’arrêter': 'Read the whole book without stopping',
  'Langue secondaire uniquement': 'Second language only', 'Lire le latin seul ; le français au toucher d’un verset': 'Read the Latin alone; the French when you tap a verse',
  'Surlignages, notes et favoris': 'Highlights, notes and favourites', 'Versets': 'Verses', 'sauvegardés': 'saved', 'Notes': 'Notes', 'Favoris': 'Favourites',
  'jaune': 'yellow', 'vert': 'green', 'rose': 'pink', 'bleu': 'blue', 'Un mot, une expression': 'A word, a phrase', 'dans la Bible': 'the Bible', 'Chercher': 'Search',
  'Toute la Bible': 'The whole Bible', 'Miséricorde, lumière…': 'Mercy, light…', 'Aucun verset trouvé': 'No verse found', 'Essayez un autre mot, ou vérifiez l’orthographe.': 'Try another word, or check the spelling.',
  'Commentaires': 'Commentaries', 'Latin': 'Latin', 'Fr': 'Fr', 'Surligner en jaune': 'Highlight in yellow', 'Surligner en vert': 'Highlight in green', 'Surligner en rose': 'Highlight in pink',
  'Surligner en bleu': 'Highlight in blue', 'Ajouter un signet': 'Add a bookmark', 'Ajouter une note': 'Add a note', 'Ma': 'My', 'note': 'note', 'Note': 'Note',
  'Écrire une note sur ce verset…': 'Write a note on this verse…', 'Enregistrer': 'Save', 'Effacer': 'Clear', 'Reprendre au ch. 1': 'Continue at ch. 1',
  'Les': 'The', 'chapitres': 'chapters', 'Rien ici pour l’instant.': 'Nothing here yet.', 'Seuls quelques textes sont chargés dans cette démo.': 'Only a few texts are loaded in this demo.',

  /* calendrier */
  'Calendrier révisé': 'Revised calendar', 'Calendrier julien': 'Julian calendar', 'Fête': 'Feast', 'Jeûne': 'Fast',
  'Touchez un jour pour voir son ton, son jeûne, ses saints et ses lectures. Règles de jeûne indicatives — voir votre père spirituel.': 'Tap a day to see its tone, fast, saints and readings. Fasting rules for guidance only — ask your spiritual father.',
  'Fêtes majeures du mois': 'Great feasts of the month', 'Carêmes à venir': 'Upcoming fasts', 'Carême de la Nativité': 'Nativity Fast', 'Grand Carême': 'Great Lent',
  'Jeûne des Apôtres': 'Apostles’ Fast', 'Jeûne de la Dormition': 'Dormition Fast', 'Mois précédent': 'Previous month', 'Mois suivant': 'Next month',
  'Entrée au Temple de la Très Sainte Mère de Dieu': 'Entry of the Most Holy Theotokos into the Temple', 'Exaltation de la Sainte Croix': 'Exaltation of the Holy Cross',
  'Nativité de la Très Sainte Mère de Dieu': 'Nativity of the Most Holy Theotokos', 'Nativité de notre Seigneur Jésus-Christ': 'Nativity of our Lord Jesus Christ',
  'Sainte Rencontre du Seigneur': 'Meeting of the Lord', 'Théophanie de notre Seigneur': 'Theophany of our Lord',
  'Dans cette démo, seul le mois de novembre est rempli.': 'In this demo, only November is filled in.',

  /* prières */
  'Commencer': 'Start', 'En un clic': 'In one tap', 'Prières initiales': 'Opening prayers', 'Psaume 50': 'Psalm 50', 'Credo': 'Creed', 'Notre Père': 'Our Father',
  'Il est digne': 'It is truly meet', 'Prière pour la route': 'Prayer for the journey', 'Au fil de la journée': 'Through the day', 'À table': 'At table',
  'Avant le repas': 'Before meals', 'Bénédiction de la table': 'Blessing of the table', 'Après le repas': 'After meals', 'Action de grâce': 'Thanksgiving',
  'Avant le repos': 'Before sleep', 'Au lever': 'On waking', 'Revenir aux prières': 'Back to prayers', 'Prière': 'Prayer', 'Prière du soir': 'Evening prayer',

  /* carte et listes */
  'Paroisses': 'Parishes', 'Saints': 'Saints', 'Reliques': 'Relics', 'Juridiction': 'Jurisdiction', 'Liste': 'List', 'Ma position': 'My location', 'Fonds de carte': 'Map layers',
  'Autour de vous': 'Around you', 'orthodoxes': 'Orthodox', 'Slavon': 'Slavonic', 'Ancien calendrier': 'Old calendar', 'Nouveau calendrier': 'New calendar',
  'Choisir': 'Choose', 'Appeler': 'Call', 'E-mail': 'Email', 'Itinéraire': 'Directions', 'Rechercher une ville, une paroisse': 'Search a town, a parish', 'Autour de moi': 'Around me',
  'En France': 'In France', 'gaulois': 'of Gaul', 'Siècle': 'Century', 'Catégorie': 'Category', 'Les plus connus': 'Best known', 'Rechercher un saint, une ville': 'Search a saint, a town',
  'à vénérer': 'to venerate', 'Nature': 'Type', 'Région': 'Region', 'Un saint, une relique, une ville': 'A saint, a relic, a town', 'Filtrer les paroisses': 'Filter parishes',
  'Toutes les juridictions': 'All jurisdictions', 'Paroisse orthodoxe': 'Orthodox parish', 'Paroisse choisie': 'Parish chosen', 'Paroisse retirée': 'Parish removed',
  'Fleuves affichés': 'Rivers shown', 'Fleuves masqués': 'Rivers hidden', 'Méditerranée': 'Mediterranean', 'Golfe de Gascogne': 'Bay of Biscay',
  'Vous êtes ici (position de démonstration)': 'You are here (demo location)', 'Paroisses et reliques': 'Parishes and relics',

  /* recherche */
  'Paroisse, saint, relique, ville…': 'Parish, saint, relic, town…', 'Rechercher sur la carte': 'Search the map', 'Aucun résultat': 'No results',
  'Légende et fond de carte': 'Legend and map style', 'Légende': 'Legend', 'Fond de carte': 'Map style', 'Plan': 'Map', 'Satellite': 'Satellite', 'Juridictions': 'Jurisdictions', 'Autres repères': 'Other markers', 'Votre position': 'Your location',
  'Patriarcat de Moscou': 'Patriarchate of Moscow', 'Patriarcat de Roumanie': 'Patriarchate of Romania', 'Patriarcat œcuménique': 'Ecumenical Patriarchate', 'Archevêché de tradition russe': 'Archdiocese of Russian tradition', 'Patriarcat de Serbie': 'Patriarchate of Serbia', 'Patriarcat de Géorgie': 'Patriarchate of Georgia',
  'Fond': 'Style', 'Fond et légende': 'Style and legend', 'Lieux liés à la vie des saints': 'Places linked to the saints’ lives', 'Lieux de vénération des reliques': 'Places where relics are venerated', 'Une paroisse, une ville…': 'A parish, a town…', 'Un saint, une ville…': 'A saint, a town…', 'Une relique, un saint, une ville…': 'A relic, a saint, a town…',
  "Créer un compte": "Create an account", "Retrouvez notes et réglages sur tous vos appareils": "Keep your notes and settings on all your devices", "Créer votre": "Create your", "compte": "account", "Gratuit. Garde tout ce qui compte pour vous, d’un appareil à l’autre.": "Free. Keeps what matters to you, from one device to another.", "Vos notes et surlignages": "Your notes and highlights", "Sur l’iPhone, l’iPad et le site": "On iPhone, iPad and the website", "Votre saint patron": "Your patron saint", "Sa vie et un rappel le jour de sa fête": "His or her life, and a reminder on the feast day", "Vos rappels": "Your reminders", "Prière du matin, du soir, jeûnes et fêtes": "Morning and evening prayer, fasts and feasts", "Continuer avec Apple": "Continue with Apple", "Continuer avec Google": "Continue with Google", "Continuer avec un e-mail": "Continue with email", "Déjà un compte ?": "Already have an account?", "Se connecter": "Sign in", "En continuant, vous acceptez les conditions d’utilisation et la politique de confidentialité de Doxologie.": "By continuing, you agree to Doxologie’s terms of use and privacy policy.", "informations": "details", "Bon": "Welcome", "retour": "back", "Prénom": "First name", "Mot de passe": "Password", "8 caractères minimum": "At least 8 characters", "Mot de passe oublié ?": "Forgot password?", "Démo : aucune donnée n’est envoyée, le mot de passe n’est pas gardé.": "Demo: no data is sent, the password is not kept.", "Votre saint": "Your patron", "patron": "saint", "Nous vous rappellerons sa fête et vous proposerons sa vie.": "We will remind you of the feast day and suggest the saint’s life.", "Rechercher un saint": "Search for a saint", "Terminer": "Finish", "Plus tard": "Later", "Aucun saint trouvé. Vous pourrez le choisir plus tard.": "No saint found. You can choose later.", "Bienvenue,": "Welcome,", "Votre compte est prêt. Vos notes, réglages et rappels vous suivront désormais partout.": "Your account is ready. Your notes, settings and reminders will now follow you everywhere.", "Compte Doxologie": "Doxologie account", "Connexion": "Sign-in", "Avec Apple": "With Apple", "Avec Google": "With Google", "E-mail et mot de passe": "Email and password", "Saint patron": "Patron saint", "Pas encore choisi": "Not chosen yet", "Synchronisation": "Sync", "Notes, surlignages et réglages · à jour": "Notes, highlights and settings · up to date", "Se déconnecter": "Sign out", "Supprimer le compte": "Delete account", "Vous êtes déconnecté": "You are signed out", "Vos réglages sont enregistrés sur votre compte.": "Your settings are saved to your account.", "Gratuite, avec ou sans compte. Sans compte, vos réglages restent sur cet appareil.": "Free, with or without an account. Without one, your settings stay on this device.", "Indiquez votre prénom.": "Enter your first name.", "Cette adresse e-mail ne semble pas valide.": "This email address does not look valid.", "Le mot de passe doit faire au moins 8 caractères.": "The password must be at least 8 characters.", "Indiquez votre mot de passe.": "Enter your password.", "Masqué par Apple": "Hidden by Apple", "Compte Google": "Google account",
  'Gardez vos favoris': 'Keep your favourites', 'Chants': 'Chants', 'Versets': 'Verses', 'Commentaires patristiques': 'Patristic commentaries', 'Reliques': 'Relics', 'et bien d’autres, sur tous vos appareils': 'and much more, on all your devices',
  'Leurs vies et leurs fêtes': 'Their lives and feast days', 'Vos hymnes préférées de la radio': 'Your favourite hymns from the radio', 'Surlignés et annotés': 'Highlighted and annotated', 'Les Pères sur l’Écriture': 'The Fathers on Scripture', 'Près de chez vous ou en voyage': 'Near home or while travelling', 'Les lieux où les vénérer': 'Where to venerate them',
  'En continuant, vous acceptez les': 'By continuing, you agree to the', 'conditions d’utilisation': 'terms of use', 'et la': 'and the', 'politique de confidentialité': 'privacy policy',
  "Revoir la visite guidée": "Replay the guided tour", "Bienvenue dans": "Welcome to", "Une courte visite des principales fonctions de l’app. Une minute à peine.": "A short tour of the app’s main features. It only takes a minute.", "Le saint du jour": "The saint of the day", "Lisez sa vie en un toucher. Glissez l’image pour découvrir les autres saints fêtés.": "Read the saint’s life in one tap. Swipe the picture to see the other saints of the day.", "Changer de jour": "Change day", "Les flèches parcourent le calendrier liturgique : saints, lectures et jeûnes de chaque jour.": "The arrows move through the liturgical calendar: saints, readings and fasts for each day.", "Ton et jeûne": "Tone and fast", "Le ton de la semaine et le jeûne en cours. Touchez-les pour en savoir plus.": "The tone of the week and the current fast. Tap them to learn more.", "La radio": "The radio", "Chants liturgiques en direct ou à la demande, avec les paroles et leur traduction.": "Liturgical chants live or on demand, with the lyrics and their translation.", "La prière qui convient au moment : le matin, le soir, avant et après le repas.": "The right prayer for the moment: morning, evening, before and after meals.", "La carte": "The map", "Paroisses, lieux de la vie des saints et reliques à vénérer, près de chez vous.": "Parishes, places from the saints’ lives and relics to venerate, near you.", "La Bible": "The Bible", "Lisez, surlignez, annotez, et ouvrez les commentaires des Pères sur chaque verset.": "Read, highlight, take notes, and open the Fathers’ commentaries on each verse.", "Le calendrier": "The calendar", "Fêtes, jeûnes et lectures de toute l’année, selon votre calendrier.": "Feasts, fasts and readings for the whole year, following your calendar.", "Les prières": "Prayers", "Prières du matin et du soir, et pour chaque circonstance de la vie.": "Morning and evening prayers, and prayers for every moment of life.", "Un saint, une prière, un verset, une paroisse : tout se trouve ici.": "A saint, a prayer, a verse, a parish: everything is here.", "Menu et réglages": "Menu and settings", "Votre compte, votre saint patron, les rappels et le thème de l’app.": "Your account, your patron saint, reminders and the app theme.", "À vous de": "Over", "jouer": "to you", "Vous pourrez revoir cette visite à tout moment dans les réglages.": "You can replay this tour at any time in the settings.", "Faire la visite": "Take the tour", "Suivant": "Next", "Passer": "Skip", "Précédent": "Previous", "Passer la visite": "Skip the tour",
  'Paroisses, lieux de la vie des saints et reliques à vénérer. Changez de catégorie en haut de la carte.': 'Parishes, places from the saints’ lives and relics to venerate. Switch category at the top of the map.', 'Touchez un verset pour le surligner, l’annoter ou lire les commentaires des Pères.': 'Tap a verse to highlight it, add a note or read the Fathers’ commentaries.', 'Fêtes, jeûnes et lectures de toute l’année. Touchez un jour pour l’ouvrir.': 'Feasts, fasts and readings for the whole year. Tap a day to open it.',
  'Le': 'The', 'calendrier': 'calendar', 'Pas de jeûne': 'No fast', 'Jour de jeûne': 'Fast day', 'Fête': 'Feast', 'Jeûne': 'Fast', 'Saint du jour': 'Saint of the day', 'Ouvrir': 'Open', 'Saints et lectures de ce jour : disponibles dans l’app iPhone.': 'Saints and readings for this day: available in the iPhone app.', 'Grandes fêtes du mois': 'Great feasts this month', 'Carêmes': 'Fasting seasons', 'En cours': 'Ongoing', 'Règles de jeûne indicatives : demandez conseil à votre père spirituel.': 'Fasting rules are indicative: ask your spiritual father for advice.',
  'Règles de jeûne indicatives : demandez conseil à votre autorité spirituelle.': 'Fasting rules are indicative: ask your spiritual authority for advice.', 'À venir': 'Upcoming',
  'Fêtes du mois': 'Feasts this month', 'Prochaine fête': 'Next feast',
  'En carême': 'In a fast', 'Fête en temps de carême': 'Feast during a fast', 'Démo : les saints et les lectures de ce jour ne sont pas encore chargés (seuls le 26 et le 27 novembre le sont).': 'Demo: the saints and readings for this day are not loaded yet (only 26 and 27 November are).',
  'Annuler': 'Cancel', 'Écritures': 'Scriptures', 'Pages': 'Pages', 'Raccourcis': 'Shortcuts', 'À découvrir': 'Discover', 'Rechercher dans Doxologie': 'Search Doxologie',
  'Saints, prières, Écritures…': 'Saints, prayers, Scriptures…',

  /* réglages */
  'Vos': 'Your', 'réglages': 'settings', 'Réglages': 'Settings', 'Saint patron · Séraphim de Sarov': 'Patron saint · Seraphim of Sarov', 'Liturgie': 'Liturgy',
  'Révisé': 'Revised', 'Julien': 'Julian', 'Usage des lectures': 'Readings usage', 'Grec': 'Greek', 'Slave': 'Slavonic',
  'De septembre à la mi-janvier, l’usage grec passe à saint Luc après l’Exaltation de la Croix. Dans le doute, demandez à votre paroisse.': 'From September to mid-January, the Greek usage moves to Saint Luke after the Exaltation of the Cross. If in doubt, ask your parish.',
  'Apparence': 'Appearance', 'Thème': 'Theme', 'Auto': 'Auto', 'Clair': 'Light', 'Sombre': 'Dark', 'Noir': 'Black',
  '« Noir » éteint complètement le fond, pour la lecture de nuit.': '“Black” turns the background fully off, for reading at night.',
  'Le matin': 'Morning', 'Saint et lectures du jour': 'Saint and readings of the day', 'Le soir': 'Evening', 'Jeûnes et fêtes': 'Fasts and feasts', 'Nouvelles vidéos': 'New videos',
  'Général': 'General', 'Ma paroisse': 'My parish', 'À choisir': 'Not set', 'Langue': 'Language', 'Aide': 'Help', 'Revoir les guides': 'Show the guides again',
  'Signaler un problème': 'Report a problem', 'Remerciements': 'Acknowledgements', 'Remettre à zéro la progression de lecture': 'Reset reading progress',
  'Gratuite, sans compte. Vos réglages restent sur cet appareil.': 'Free, no account. Your settings stay on this device.', 'Site doxologie.fr': 'doxologie.fr website',
  'Calendrier, usage, apparence': 'Calendar, usage, appearance',
  'Merci !': 'Thank you!', 'Merci aux traducteurs, aux paroisses et à tous ceux qui font vivre Doxologie par leurs prières et leurs dons.': 'Thanks to the translators, the parishes and everyone who keeps Doxologie alive through their prayers and gifts.',

  /* signaler */
  'Signaler': 'Report', '· aidez-nous à améliorer l’app': '· help us improve the app', 'Aidez-nous à améliorer l’app': 'Help us improve the app', 'un problème': 'a problem',
  'Un bug': 'A bug', 'Une erreur': 'An error', 'Une idée': 'An idea', 'Capture': 'Screenshot', 'Envoyer': 'Send', 'Description': 'Description', 'Que s’est-il passé ?': 'What happened?',
  'De quoi s’agit-il ?': 'What is it about?', 'Une erreur dans un texte': 'An error in a text', 'Une suggestion': 'A suggestion', 'Où ?': 'Where?', 'Vie d’un saint': 'Life of a saint',
  'Carte et paroisses': 'Map and parishes', 'Autre': 'Other', 'Décrivez le problème': 'Describe the problem', 'Captures d’écran': 'Screenshots', '(facultatif, 3 au maximum)': '(optional, up to 3)',
  'Ajouter': 'Add', 'Votre e-mail': 'Your email', '(facultatif, pour vous répondre)': '(optional, so we can reply)', 'Joindre les infos de l’appareil': 'Attach device info',
  '(modèle, version de l’app)': '(model, app version)', 'Écran concerné': 'Screen concerned', 'Description du problème': 'Problem description',
  'Ce qui s’est passé, ce que vous attendiez…': 'What happened, what you expected…', 'Ajouter une capture d’écran': 'Add a screenshot', 'nom@exemple.fr': 'name@example.com',
  'Votre signalement a bien été transmis à l’équipe Doxologie. Nous le regardons au plus vite.': 'Your report has been sent to the Doxologie team. We will look at it as soon as possible.',

  /* messages brefs */
  'Appel : disponible dans l’app iPhone': 'Calling: available in the iPhone app', 'Bientôt dans l’app': 'Coming soon to the app', 'Ce chant ne peut pas être lu ici': 'This chant cannot be played here',
  'Copie impossible ici': 'Copying is not possible here', 'Démo : seul Jean 1 est disponible': 'Demo: only John 1 is available',
  'Démo : seuls le 26 et le 27 novembre sont remplis': 'Demo: only 26 and 27 November are filled in', 'E-mail : disponible dans l’app iPhone': 'Email: available in the iPhone app',
  'Favoris : bientôt': 'Favourites: coming soon', 'La radio ne répond pas pour le moment': 'The radio is not responding right now', 'Lien copié': 'Link copied',
  'Paroles pas encore disponibles pour ce chant': 'Lyrics not yet available for this chant', 'Progression remise à zéro': 'Progress reset', 'Texte copié': 'Text copied',
  'Verset copié': 'Verse copied', 'Ajouté à vos favoris': 'Added to your favourites', 'Retiré de vos favoris': 'Removed from your favourites', 'Note enregistrée': 'Note saved',
  'Note supprimée': 'Note deleted', 'Verset surligné': 'Verse highlighted', 'Surlignage retiré': 'Highlight removed'
},
/* règles : [motif, remplacement], appliquées dans l'ordre aux textes absents de la liste ci-dessus */
r: [
  [/^(\d+) saints fêtés ce jour$/, '$1 saints celebrated today'],
  [/^(\d+) min de lecture$/, '$1 min read'],
  [/^Fêté le /, 'Feast day: '], [/ · Fêté le /, ' · Feast day: '],
  [/^Saints de (novembre|.+)$/, 'Saints of $1'], [/^Saints d’(.+)$/, 'Saints of $1'],
  [/^(\d+) vies dans cette sélection$/, '$1 lives in this selection'],
  [/^Chapitre (\d+) · verset (\d+)$/, 'Chapter $1 · verse $2'], [/^(\d+) chapitre sur (\d+)$/, 'Chapter $1 of $2'],
  [/^(\d+) chapitres?$/, (m, n) => n + (n === '1' ? ' chapter' : ' chapters')], [/^(\d+) psaumes$/, '$1 psalms'], [/ · (\d+) livres$/, ' · $1 books'],
  [/^Pentateuque/, 'Pentateuch'], [/^De Josué à Esther/, 'Joshua to Esther'], [/^Psautier et Sagesse/, 'Psalter and Wisdom'], [/^Grands et petits prophètes/, 'Major and minor prophets'],
  [/^Saint Paul, épîtres catholiques, Apocalypse/, 'Saint Paul, catholic epistles, Revelation'], [/^Livres lus dans l’Église/, 'Books read in the Church'],
  [/^Jean (\d+), verset (\d+)$/, 'John $1, verse $2'], [/^Ch\. (\d+)$/, 'Ch. $1'],
  [/^Chapitre (\d+) : disponible dans l’app iPhone$/, 'Chapter $1: available in the iPhone app'], [/^Signet ajouté à (.+)$/, 'Bookmark added to $1'],
  [/^(\d+) vidéos$/, '$1 videos'], [/(\d+),(\d) k vues/, '$1.$2K views'], [/(\d+) k vues/, '$1K views'], [/(\d+) vues/, '$1 views'], [/^Avec /, 'With '],
  [/^Diapo (\d+)$/, 'Slide $1'], [/^Vidéo (\d+)$/, 'Video $1'],
  [/^(\d+) paroisses en France · les cathédrales d’abord$/, '$1 parishes in France · cathedrals first'],
  [/^(\d+) saints · les plus connus d’abord$/, '$1 saints · best known first'], [/^(\d+) reliques · les plus vénérées d’abord$/, '$1 relics · most venerated first'],
  /* catégorie et siècle dans la liste des saints de France (« Confesseur / Moine · 4e s. ») */
  [/^(.+) · (\d+)e s\.$/, (m, c, n) => c.replace(/Confesseur/g, 'Confessor').replace(/Moine/g, 'Monk').replace(/Martyr\(e\)/g, 'Martyr').replace(/Royal\(e\)/g, 'Royal').replace(/Évêque/g, 'Bishop').replace(/Vierge/g, 'Virgin').replace(/Ermite/g, 'Hermit') + ' · ' + n + (n === '1' ? 'st' : n === '2' ? 'nd' : n === '3' ? 'rd' : 'th') + ' c.'],
  /* langues des offices (« Roumain / Français ») */
  [/^[A-Za-zÀ-ÿ]+( \/ [A-Za-zÀ-ÿ]+)+$/, m => m.split(' / ').map(l => ({ Roumain: 'Romanian', Français: 'French', Francais: 'French', Slavon: 'Slavonic', Moldave: 'Moldovan', Grec: 'Greek', Géorgien: 'Georgian', Arabe: 'Arabic', Serbe: 'Serbian', Bulgare: 'Bulgarian', Russe: 'Russian', Anglais: 'English', Ukrainien: 'Ukrainian' })[l] || l).join(' / ')],
  [/^L’Apôtre · /, 'The Epistle · '], [/^L’Évangile · /, 'The Gospel · '],
  [/^Paroles · grec$/, 'Lyrics · Greek'], [/^Paroles · (.+)$/, 'Lyrics · $1'], [/^Ton (\d+)$/, 'Tone $1'], [/^· Ton (\d+)$/, '· Tone $1'],
  [/^du (.+) au (.+)$/, 'from $1 to $2'], [/1ᵉʳ/g, '1'],
  [/^Saintes Écritures · /, 'Holy Scriptures · '], [/^Moine · /, 'Monk · '], [/^Juste · /, 'Righteous · '], [/^Martyr · /, 'Martyr · '], [/^Hiérarque · /, 'Hierarch · '],
  [/^Monk ·$/, 'Monk ·'],
  /* jours et mois (dates) */
  [/\b[Ll]undi\b/g, 'Monday'], [/\b[Mm]ardi\b/g, 'Tuesday'], [/\b[Mm]ercredi\b/g, 'Wednesday'], [/\b[Jj]eudi\b/g, 'Thursday'], [/\b[Vv]endredi\b/g, 'Friday'],
  [/\b[Ss]amedi\b/g, 'Saturday'], [/\b[Dd]imanche\b/g, 'Sunday'],
  [/\b[Jj]anvier\b|\bjanv\./g, 'January'], [/[Ff]évrier|févr\./g, 'February'], [/\bmars\b/g, 'March'], [/\b[Aa]vril\b|\bavr\./g, 'April'], [/\bmai\b/g, 'May'], [/\bjuin\b/g, 'June'],
  [/\b[Jj]uillet\b|\bjuil\./g, 'July'], [/\baoût\b|\bAoût\b/g, 'August'], [/\b[Ss]eptembre\b|\bsept\./g, 'September'], [/\b[Oo]ctobre\b|\boct\./g, 'October'],
  [/\b[Nn]ovembre\b|\bnov\./g, 'November'], [/[Dd]écembre|déc\./g, 'December']
] };
