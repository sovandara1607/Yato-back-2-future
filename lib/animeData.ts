export interface AnimeSeries {
    name: string;
    characters: string[];
}

export const animeData: { [key: string]: AnimeSeries } = {
  attackOnTitan: {
    name: 'Attack on Titan',
    characters: [
      'Eren Yeager', 'Mikasa Ackerman', 'Armin Arlert', 'Levi Ackerman', 'Erwin Smith',
      'Hange Zoë', 'Zeke Yeager', 'Reiner Braun', 'Historia Reiss', 'Jean Kirstein',
      'Sasha Blouse', 'Connie Springer', 'Annie Leonhart', 'Bertholdt Hoover', 'Gabi Braun',
      'Falco Grice', 'Pieck Finger', 'Porco Galliard', 'Dot Pyxis', 'Kenny Ackerman',
      'Ymir', 'Grisha Yeager', 'Floch Forster', 'Marco Bott', 'Darius Zackly',
    ],
  },
  berserk: {
    name: 'Berserk',
    characters: [
      'Guts', 'Griffith', 'Casca', 'Puck', 'Farnese', 'Serpico', 'Schierke',
      'Skull Knight', 'Zodd', 'Void', 'Judeau', 'Pippin', 'Corkus', 'Rickert',
      'Slan', 'Ubik', 'Conrad', 'Gambino', 'Silat', 'Isidro',
      'Charlotte', 'Godo', 'Adon Coborlwitz', 'Emperor Ganishka', 'Locus',
    ],
  },
  blackClover: {
    name: 'Black Clover',
    characters: [
      'Asta', 'Yuno', 'Noelle Silva', 'Yami Sukehiro', 'Julius Novachrono', 'Nacht Faust',
      'Mereoleona Vermillion', 'Fuegoleon Vermillion', 'William Vangeance', 'Zenon Zogratis',
      'Dante Zogratis', 'Vanica Zogratis', 'Liebe', 'Finral Roulacase', 'Charmy Pappitson',
      'Luck Voltia', 'Magna Swing', 'Vanessa Enoteca', 'Licht', 'Patolli',
      'Gordon Agrippa', 'Grey', 'Henry Legolant', 'Sekke Bronzazza', 'Charlotte Roselei',
    ],
  },
  bleach: {
    name: 'Bleach',
    characters: [
      'Ichigo Kurosaki', 'Rukia Kuchiki', 'Orihime Inoue', 'Uryū Ishida', 'Yasutora Sado (Chad)',
      'Byakuya Kuchiki', 'Kenpachi Zaraki', 'Tōshirō Hitsugaya', 'Sōsuke Aizen', 'Yhwach',
      'Renji Abarai', 'Kisuke Urahara', 'Yoruichi Shihōin', 'Genryūsai Shigekuni Yamamoto',
      'Shunsui Kyōraku', 'Jūshirō Ukitake', 'Grimmjow Jaegerjaquez', 'Ulquiorra Cifer',
      'Gin Ichimaru', 'Rangiku Matsumoto', 'Isshin Kurosaki', 'Kon', 'Mayuri Kurotsuchi',
      'Nelliel Tu Odelschwanck', 'Szayelaporro Granz',
    ],
  },
  blueExorcist: {
    name: 'Blue Exorcist',
    characters: [
      'Rin Okumura', 'Yukio Okumura', 'Shiro Fujimoto', 'Mephisto Pheles', 'Amaimon',
      'Ryuji Suguro (Bon)', 'Shiemi Moriyama', 'Izumo Kamiki', 'Arthur Auguste Angel', 'Satan',
      'Konekomaru Miwa', 'Renzo Shima', 'Shura Kirigakure', 'Igor Neuhaus', 'Lucifer',
      'Lewin Light', 'Ernst Frederik Egin', 'Yuri Egin', 'Kuro', 'Nemu Takara',
      'Saburota Todo', 'Reiji Shiratori', 'Osceola Redarm', 'Homare Todo', 'Gedoin',
    ],
  },
  castlevania: {
    name: 'Castlevania',
    characters: [
      'Trevor Belmont', 'Alucard', 'Sypha Belnades', 'Dracula', 'Lisa Tepes',
      'Isaac', 'Hector', 'Carmilla', 'Lenore', 'Saint Germain',
      'Striga', 'Morana', 'The Judge', 'Sala', 'Zead', 'Ratko', 'Godbrand',
      'Dragan', 'Sumi', 'Taka', 'Varney', 'Death', 'The Captain', 'Greta of Danesti', 'Zamfir',
    ],
  },
  chainsawMan: {
    name: 'Chainsaw Man',
    characters: [
      'Denji', 'Power', 'Aki Hayakawa', 'Makima', 'Pochita', 'Himeno',
      'Kobeni Higashiyama', 'Kishibe', 'Reze', 'Quanxi', 'Angel Devil', 'Beam',
      'GalGali (Violence Fiend)', 'Princi (Spider Devil)', 'Asa Mitaka', 'Yoru (War Devil)',
      'Hirofumi Yoshida', 'Santa Claus', 'Katana Man', 'Bomb Devil',
      'Fami (Famine Devil)', 'Falling Devil', 'Barem Bridge', 'Miri Sugo', 'Haruka Iseumi',
    ],
  },
  cyberpunkEdgerunners: {
    name: 'Cyberpunk: Edgerunners',
    characters: [
      'David Martinez', 'Lucy', 'Rebecca', 'Maine', 'Dorio', 'Kiwi', 'Faraday',
      'Gloria Martinez', 'Adam Smasher', 'Falco', 'Pilar', 'Julio', 'Jimmy Kurosaki (JK)',
      'Tanaka', 'Katsuo', 'Douglas', 'Rosalind Myers', 'Delamain', 'Doc', 'Kate',
    ],

  },
  dandadan: {
    name: 'Dandadan',
    characters: [
      'Okarun (Ken Takakura)', 'Momo Ayase', 'Seiko Ayase', 'Turbo Granny', 'Aira Shiratori',
      'Jiji', 'Evil Eye', 'Kinta Sakata', 'Kouki Yukishiro', 'Reiko Kashima',
      'Dover Demon', 'Serpo', 'Flatwoods Monster', 'Naki', 'Bamora', 'Vamola',
      'Shrimp', 'Acrobatic Silky', 'Manji', 'Taro',
    ],
  },
  deathNote: {
    name: 'Death Note',
    characters: [
      'Light Yagami', 'L (L Lawliet)', 'Ryuk', 'Misa Amane', 'Near (Nate River)'
    ],
  },
  devilMayCry: {
    name: 'Devil May Cry',
    characters: [
      'Dante', 'Vergil', 'Nero', 'Trish', 'Lady', 'Lucia', 'V', 'Mundus', 'Sparda', 'Arkham',
      'Credo', 'Kyrie', 'Sanctus', 'Agnus', 'Nico', 'J.D. Morrison', 'Patty Lowell',
      'Griffon', 'Shadow', 'Nightmare',
    ],
  },
  jujutsuKaisen: {
    name: 'Jujutsu Kaisen',
    characters: [
      'Yuji Itadori', 'Satoru Gojo', 'Megumi Fushiguro', 'Nobara Kugisaki', 'Sukuna',
      'Yuta Okkotsu', 'Maki Zenin', 'Kento Nanami', 'Suguru Geto', 'Kenjaku',
      'Toji Fushiguro', 'Panda', 'Toge Inumaki', 'Aoi Todo', 'Mahito',
      'Jogo', 'Hanami', 'Choso', 'Mei Mei', 'Naobito Zenin',
      'Shoko Ieiri', 'Kasumi Miwa', 'Mai Zenin', 'Masamichi Yaga', 'Utahime Iori',
    ],
  },
  monsterNo8: {
    name: 'Monster No. 8',
    characters: [
      'Kafka Hibino', 'Mina Ashiro', 'Reno Ichikawa', 'Kikoru Shinomiya', 'Soshiro Hoshina',
      'Gen Narumi', 'Isao Shinomiya', 'Kaiju No. 8', 'Kaiju No. 9', 'Kaiju No. 10',
      'Iharu Furuhashi', 'Haruichi Izumo', 'Aoi Kaguragi', 'Jura Igarashi', 'Rin Hoshino',
      'Akari Minase', 'Takeo Kojima', 'Hakua Igarashi', 'Kaiju No. 11', 'Kaiju No. 12',
    ],
  },
  myHeroAcademia: {
    name: 'My Hero Academia',
    characters: [
      'Izuku Midoriya', 'Katsuki Bakugo', 'Shoto Todoroki', 'Ochaco Uraraka', 'Tenya Ida',
      'All Might', 'Endeavor', 'Hawks', 'Tomura Shigaraki', 'Dabi',
      'Eijiro Kirishima', 'Tsuyu Asui', 'Momo Yaoyorozu', 'All For One', 'Himiko Toga',
      'Twice', 'Shota Aizawa', 'Mirio Togata', 'Tamaki Amajiki', 'Nejire Hado',
      'Denki Kaminari', 'Kyoka Jiro', 'Fumikage Tokoyami', 'Stain', 'Mirko',
    ],
  },
  naruto: {
    name: 'Naruto',
    characters: [
      'Naruto Uzumaki', 'Sasuke Uchiha', 'Sakura Haruno', 'Kakashi Hatake',
      'Jiraiya', 'Iruka Umino', 'Shikamaru Nara', 'Gaara', 'Itachi Uchiha',
      'Obito Uchiha', 'Madara Uchiha', 'Orochimaru', 'Hinata Hyuga',
      'Neji Hyuga', 'Rock Lee', 'Minato Namikaze', 'Tsunade', 'Pain (Nagato)',
      'Konan', 'Might Guy', 'Killer B', 'Hiruzen Sarutobi', 'Kiba Inuzuka',
      'Shino Aburame', 'Kurenai Yuhi', 'Deidara', 'Sasori', 'Kisame Hoshigaki', 'Hidan',
      'Kakuzu', 'Zabuza Momochi', 'Haku', 'Tenten', 'Choji Akimichi', 'Ino Yamanaka',
    ],
  },
  noragami: {
    name: 'Noragami',
    characters: [
      'Yato', 'Hiyori Iki', 'Yukine', 'Kofuku', 'Daikoku', 'Bishamon',
      'Kazuma', 'Ebisu', 'Father', 'Nora', 'Tenjin', 'Rabo', 'Tsuyu',
      'Mayu', 'Kuguha', 'Aiha', 'Nana', 'Takemikazuchi', 'Kiun', 'Izanami',
      'Kinuha', 'Kuraha', 'Fujisaki Kouto', 'Yugiha', 'Ami-chan & Yama-chan',
    ],
  },
  onePiece: {
    name: 'One Piece',
    characters: [
      'Monkey D. Luffy', 'Roronoa Zoro', 'Nami', 'Usopp', 'Sanji',
      'Tony Tony Chopper', 'Nico Robin', 'Franky', 'Brook', 'Jinbe',
      'Shanks', 'Portgas D. Ace', 'Sabo', 'Trafalgar D. Water Law',
      'Gol D. Roger', 'Silvers Rayleigh', 'Monkey D. Garp',
      'Marshall D. Teach (Blackbeard)', 'Akainu (Sakazuki)',
      'Donquixote Doflamingo', 'Kaido', 'Big Mom (Charlotte Linlin)',
      'Dracule Mihawk', 'Sir Crocodile', 'Boa Hancock', 'Eustass Kid',
      'Kizaru (Borsalino)', 'Aokiji (Kuzan)', 'Marco', 'Edward Newgate (Whitebeard)',
      'Bartholomew Kuma', 'Gecko Moria', 'Sengoku', 'Rob Lucci',
      'Buggy', 'Smoker', 'Tashigi', 'Monkey D. Dragon', 'Vegapunk', 'Jewelry Bonney',
      'Koby', 'Helmeppo', 'Vinsmoke Judge', 'Charlotte Katakuri',
    ],
  },
  rurouniKenshin: {
    name: 'Rurouni Kenshin',
    characters: [
      'Himura Kenshin', 'Kamiya Kaoru', 'Sagara Sanosuke', 'Myōjin Yahiko', 'Shinomori Aoshi',
      'Hajime Saitō', 'Makimachi Misao', 'Takani Megumi', 'Shishio Makoto', 'Seta Sōjirō',
      'Hiko Seijūrō XIII', 'Yukishiro Tomoe', 'Yukishiro Enishi', 'Sanjō Tsubame',
      'Udo Jin-e', 'Okina (Kashiwazaki Nenji)', 'Sawagejō Chō', 'Honjō Kamatari',
      'Yūkyūzan Anji', 'Usui Uonuma', 'Isurugi Raijūta', 'Tsukioka Tsunan', 'Sekihara Tae', 'Oguni Genzai',
    ],
  },
  sakamotoDays: {
    name: 'Sakamoto Days',
    characters: [
      'Taro Sakamoto', 'Shin Asakura', 'Lu Xiaotang', 'Heisuke Mashimo', 'Nagumo',
      'Shishiba', 'Osaragi', 'Gaku', 'Kanaguri', 'Slur (Kei Uzuki)',
      'Aoi Sakamoto', 'Hana Sakamoto', 'Kindaka', 'Rion Akao', 'Yohtsumura',
      'Apart', 'Kashima', 'Toramaru', 'Mafuyu', 'Club Jam',
    ],
  },
  soloLeveling: {
    name: 'Solo Leveling',
    characters: [
      'Sung Jinwoo', 'Cha Hae-In', 'Go Gunhee', 'Thomas Andre', 'Liu Zhigang',
      'Beru', 'Igris', 'Ashborn (Shadow Monarch)', 'Antares (Monarch of Destruction)', 'Yoo Jinho',
      'Sung Il-Hwan', 'Baek Yoonho', 'Choi Jong-In', 'Woo Jinchul', 'Lennart Niermann',
      'Christopher Reed', 'Kamish', 'Bellion', 'Tusk', 'Esil Radiru',
    ],
  },
  theApothecaryDiaries: {
    name: 'The Apothecary Diaries',
    characters: [
      'Maomao', 'Jinshi', 'Gaoshun', 'Gyokuyou', 'Lihua', 'Ah-Duo', 'Lishu', 'Loulan', 'Xiaolan', 'Suirei',
      'Lakan', 'Fengming', 'Meimei', 'Pairin', 'Joka', 'Luomen', "Lady Gyoku'en", 'Basen', 'Rikuson', 'Chue'
    ],
  },
  tokyoGhoul: {
    name: 'Tokyo Ghoul',
    characters: [
      'Ken Kaneki', 'Touka Kirishima', 'Rize Kamishiro', 'Yoshimura', 'Koutarou Amon',
      'Juuzou Suzuya', 'Kishou Arima', 'Eto Yoshimura', 'Hideyoshi Nagachika (Hide)', 'Uta',
      'Shuu Tsukiyama', 'Nishiki Nishio', 'Renji Yomo', 'Ayato Kirishima', 'Kuki Urie',
      'Tooru Mutsuki', 'Saiko Yonebayashi', 'Seidou Takizawa', 'Tatara', 'Noro',
      'Hinami Fueguchi', 'Kureo Mado', 'Akira Mado', 'Yakumo Oomori (Jason)', 'Naki',
    ],
  },
  vinlandSaga: {
    name: 'Vinland Saga',
    characters: [
      'Thorfinn', 'Askeladd', 'Thors', 'Thorkell', 'Canute', 'Leif Ericson',
      'Einar', 'Snake', 'Gudrid', 'Hild', 'Floki', 'Bjorn', 'Ragnar', 'Willibald',
      'Garm', 'Sigurd', 'Arnheid', 'Ketil', 'Thorgil', 'Olmar',
      'Ylva', 'Helga', 'King Sweyn', 'Gunnar', 'Pater Willibald',
    ],
  },
};

export const heroData: { [key: string]: AnimeSeries } = {
  invincible: {
    name: 'Invincible',
    characters: [
      'Mark Grayson (Invincible)', 'Nolan Grayson (Omni-Man)', 'Debbie Grayson', 'Atom Eve',
      'Allen the Alien', 'Cecil Stedman', 'Robot', 'Rex Splode', 'Dupli-Kate', 'The Immortal',
      'Oliver Grayson', 'Thragg', 'Battle Beast', 'Angstrom Levy', 'Monster Girl', 'Black Samson',
      'Mauler Twins', 'Titan', 'Damien Darkblood', 'Donald Ferguson', 'Conquest', 'Anissa'
    ],
  },
  theBoys: {
    name: 'The Boys',
    characters: [
      'Billy Butcher', 'Hughie Campbell', 'Homelander', 'Starlight (Annie January)', 'Queen Maeve',
      'A-Train', 'The Deep', "Mother's Milk (M.M.)", 'Frenchie', 'Kimiko Miyashiro', 'Stormfront', 'Soldier Boy',
      'Grace Mallory', 'Stan Edgar', 'Ashley Barrett', 'Black Noir', 'Translucent', 'Victoria Neuman',
      'Ryan Butcher', 'Lamplighter', 'Sister Sage', 'Firecracker'
    ],
  },
  marvel: {
    name: 'Marvel Super Heroes',
    characters: [
      'Iron Man', 'Spider-Man (Peter Parker)', 'Captain America', 'Thor', 'Hulk', 'Black Widow',
      'Hawkeye', 'Doctor Strange', 'Scarlet Witch', 'Vision', 'Black Panther', 'Ant-Man (Scott Lang)',
      'Wasp (Hope Van Dyne)', 'Captain Marvel', 'Falcon (Sam Wilson)', 'Winter Soldier (Bucky Barnes)',
      'Wolverine', 'Storm', 'Cyclops', 'Jean Grey', 'Deadpool', 'Daredevil', 'Luke Cage', 'Jessica Jones',
      'Silver Surfer', 'Star-Lord', 'Gamora', 'Groot', 'Rocket Raccoon', 'Shang-Chi', 'Thanos',
      'Loki', 'Doctor Doom', 'Magneto', 'Professor X', 'Rogue', 'Gambit', 'Thing', 'Human Torch',
      'Invisible Woman', 'Mr. Fantastic', 'Punisher', 'Moon Knight', 'Ghost Rider', 'Blade', 'Nick Fury',
      'She-Hulk', 'War Machine', 'Ms. Marvel (Kamala Khan)', 'Miles Morales (Spider-Man)'
    ],
  },
  dc: {
    name: 'DC Super Heroes',
    characters: [
      'Superman', 'Batman', 'Wonder Woman', 'The Flash (Barry Allen)', 'Aquaman', 'Green Lantern (Hal Jordan)',
      'Cyborg', 'Martian Manhunter', 'Shazam', 'Green Arrow', 'Batgirl (Barbara Gordon)', 'Supergirl',
      'Nightwing', 'Robin (Damian Wayne)', 'Red Hood', 'Starfire', 'Raven', 'Beast Boy',
      'Blue Beetle (Jaime Reyes)', 'Zatanna', 'Black Canary', 'Hawkgirl', 'Constantine', 'Booster Gold',
      'Vixen', 'Plastic Man', 'Huntress', 'Batwoman', 'Firestorm', 'Atom (Ray Palmer)', 'Joker',
      'Lex Luthor', 'Darkseid', 'Harley Quinn', 'Green Lantern (John Stewart)', 'The Flash (Wally West)',
      'Catwoman', 'Poison Ivy', 'Deathstroke', 'Black Adam', 'Dr. Fate', 'Swamp Thing', 'Static Shock',
      'Superboy (Conner Kent)', 'Red Tornado', 'Captain Atom', 'Hawkman', 'Rorschach', 'Doctor Manhattan', 'Reverse-Flash'
    ],
  },
};

export const kamenRiderData: { [key: string]: AnimeSeries } = {
    kamenRider1971: { name: "(1971)", characters: ["Kamen Rider Ichigo", "Kamen Rider Nigo"] },
    v3_1973: { name: "V3 (1973)", characters: ["Kamen Rider V3", "Riderman"] },
    x_1974: { name: "X (1974)", characters: ["Kamen Rider X"] },
    amazon_1974: { name: "Amazon (1974)", characters: ["Kamen Rider Amazon"] },
    stronger_1975: { name: "Stronger (1975)", characters: ["Kamen Rider Stronger", "Electro Wave Human Tackle"] },
    skyrider_1979: { name: "Skyrider (1979)", characters: ["Skyrider"] },
    super1_1980: { name: "Super-1 (1980)", characters: ["Kamen Rider Super-1"] },
    black_1987: { name: "Black (1987)", characters: ["Kamen Rider Black"] },
    blackRX_1988: { name: "Black RX (1988)", characters: ["Kamen Rider Black RX"] },
    shin_1992: { name: "Shin (1992)", characters: ["Kamen Rider Shin (Kazamatsuri Shin)"] },
    zo_1993: { name: "ZO (1993)", characters: ["Kamen Rider ZO"] },
    j_1994: { name: "J (1994)", characters: ["Kamen Rider J"] },
    kuuga_2000: { name: "Kuuga (2000)", characters: ["Kamen Rider Kuuga"] },
    agito_2001: { name: "Agito (2001)", characters: ["Kamen Rider Agito", "G3", "G3-X", "Gills", "Exceed Gills"] },
    ryuki_2002: { name: "Ryuki (2002)", characters: ["Ryuki", "Knight", "Zolda", "Ouja", "Raia", "Gai", "Scissors", "Tiger", "Imperer", "Femme", "Verde", "Ryuga", "Odin", "Alternative", "Alternative Zero", "Abyss"] },
    faiz_2003: { name: "555 (Faiz) (2003)", characters: ["Faiz", "Kaixa", "Delta", "Orga", "Psyga"] },
    blade_2004: { name: "Blade (2004)", characters: ["Blade", "Garren", "Chalice", "Leangle"] },
    hibiki_2005: { name: "Hibiki (2005)", characters: ["Hibiki", "Ibuki", "Todoroki", "Zanki", "Danki", "Shuki", "Eiki", "Sabaki", "Kyoki"] },
    kabuto_2006: { name: "Kabuto (2006)", characters: ["Kabuto", "Gatack", "TheBee", "Drake", "Sasword", "Dark Kabuto"] },
    denO_2007: { name: "Den-O (2007)", characters: ["Den-O (Sword, Rod, Ax, Gun Forms)", "Zeronos", "New Den-O"] },
    kiva_2008: { name: "Kiva (2008)", characters: ["Kiva", "Ixa", "Dark Kiva", "Saga", "Arc", "Rey"] },
    decade_2009: { name: "Decade (2009)", characters: ["Decade", "Diend", "Kuuga (Rising Ultimate)", "Kiva-la"] },
    w_2009: { name: "W (Double) (2009)", characters: ["W (CycloneJoker and other forms)", "Accel", "Skull", "Eternal", "Joker"] },
    ooo_2010: { name: "OOO (2010)", characters: ["OOO", "Birth", "Birth Prototype"] },
    fourze_2011: { name: "Fourze (2011)", characters: ["Fourze", "Meteor", "Nadeshiko"] },
    wizard_2012: { name: "Wizard (2012)", characters: ["Wizard", "Beast", "Mage"] },
    gaim_2013: { name: "Gaim (2013)", characters: ["Gaim", "Baron", "Ryugen", "Zangetsu", "Gridon", "Bravo", "Knuckle", "Kurokage", "Duke", "Sigurd", "Marika", "Black Baron", "Jam", "Saver", "Mars", "Idunn", "Fifteen", "Sylphi", "Kamuro", "Maja", "Proto Gaim", "Proto Baron", "Proto Gridon", "Proto Bravo", "Proto Ryugen"] },
    drive_2014: { name: "Drive (2014)", characters: ["Drive", "Mach", "Chaser", "Lupin", "Dark Drive"] },
    ghost_2015: { name: "Ghost (2015)", characters: ["Ghost", "Specter", "Necrom", "Dark Ghost", "Zero Specter"] },
    amazons_2016: { name: "Amazons (2016)", characters: ["Amazon Omega", "Amazon Alpha", "Amazon Sigma", "Amazon Neo", "Amazon New Omega", "Amazon Neo Alpha", "Sanshouo Amazon"] },
    exAid_2016: { name: "Ex-Aid (2016)", characters: ["Ex-Aid", "Brave", "Snipe", "Lazer", "Genm", "Poppy", "Cronus", "Para-DX"] },
    build_2017: { name: "Build (2017)", characters: ["Build", "Cross-Z", "Grease", "Rogue", "Mad Rogue", "Blood"] },
    ziO_2018: { name: "Zi-O (2018)", characters: ["Zi-O", "Geiz", "Woz", "Tsukuyomi", "Another Riders"] },
    zeroOne_2019: { name: "Zero-One (2019)", characters: ["Zero-One", "Vulcan", "Valkyrie", "Jin", "Horobi", "Ark-Zero", "Eden"] },
    saber_2020: { name: "Saber (2020)", characters: ["Saber", "Blades", "Espada", "Calibur", "Buster", "Kenzan", "Slash", "Saikou", "Durendal", "Sabela", "Falchion", "Solomon", "Storious", "Desast"] },
    revice_2021: { name: "Revice (2021)", characters: ["Revi", "Vice", "Live", "Evil", "Jeanne", "Demons", "Vail", "Destream"] },
    geats_2022: { name: "Geats (2022)", characters: ["Geats", "Tycoon", "Na-Go", "Buffa", "PunkJack", "Nadge-Sparrow", "Shirowe", "Ginpen", "Mary", "Da·Paan", "Togetchi", "Keilow", "Letter", "Lopo", "Lancer", "Garun", "Groovy", "Hakubi", "Turbon", "Brali", "Gya-Go", "Seeker", "Glare", "Glare2", "Gazer", "Regad", "Regad Omega", "Ziin", "Beroba", "Kekera", "Kyuun"] },
    blackSun_2022: { name: "Black Sun (2022)", characters: ["Kamen Rider Black Sun", "Kamen Rider Shadowmoon", "Aoi Izumi", "Darom", "Bishium", "Baraom", "Bilgenia", "Whale Mutant"] },
    shin_2023: { name: "Shin (2023)", characters: ["Kamen Rider No.1 (Takeshi Hongo)", "Kamen Rider No.2 (Hayato Ichimonji)", "Kamen Rider No.0 (Ichiro Midorikawa)", "Kamen Rider No.2+1 (Hayato Ichimonji & Takeshi Hongo)", "Phase Variation Batta Augments"] },
    gotchard_2023: { name: "Gotchard (2023)", characters: ["Gotchard", "Valvarad"] },
    gavv_2025: { name: "Gavv (2025)", characters: ["Gavv"] },
};