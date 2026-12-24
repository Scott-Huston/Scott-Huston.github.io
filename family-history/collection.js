// Public selections only. Record ids are also the fragment links used by the viewer.
const gowdyVolume = 'https://archive.org/download/familyhistorycom02gowd/familyhistorycom02gowd.pdf#page='
const kalamazoo = 'https://archive.org/download/bad0947.0001.001.umich.edu/bad0947.0001.001.umich.edu.pdf#page='
const patent = 'https://patentimages.storage.googleapis.com/54/9c/9d/9aabfacea6873d/US3277888.pdf#page='

const directory = 'https://mps.lib.harvard.edu/assets/images/drs:'
const records = {
  huwei: {
    title: 'Class 34 at Huwei', type: 'Pictures', year: 1953,
    source: '空軍官校初訓大隊第三十四期學生結業紀念 · 李祖榮, 雲林縣虎尾鎮建國眷村再造協會, 國家文化記憶庫, 570453. Original scan with resized previews.',
    url: 'https://tcmb.culture.tw/zh-tw/detail?id=570453&indexCode=Culture_Object',
    license: ['CC BY-NC 3.0 TW or later','https://creativecommons.org/licenses/by-nc/3.0/tw/'],
    note: 'The class gave this photograph to flight instructor Li Guo’an in January 1953. An Air Force roster lists a Xu Mingtan in this class. The archive does not identify individuals in the picture.'
  },
  exam: {
    title: 'The military examination list', type: 'Articles', year: 1895,
    source: 'Shen Bao, November 21, no. 8115, p. 2, detail',
    url: 'https://archive.org/details/shenbao-1895.11-321/page/n1/mode/1up',
    note: 'Six columns from the right, third row down, the newspaper gives Xu Yongqi’s name and his home district together. This was the metropolitan examination. His final place in the palace exam is still unknown.'
  },
  imperial: {
    title: 'The imperial guard roster', type: 'Books', year: 1906,
    source: '大清搢紳全書, summer 1906, vol. 1, Harvard scan 161',
    url: directory+'45263517/full/2400,/0/default.jpg',
    note: 'On the left page, white characters on a dark background introduce the imperial guards (御前侍衛). The roster lists several different grades.'
  },
  feather: {
    title: 'The Blue Feather Guards', type: 'Books', year: 1906,
    source: '大清搢紳全書, summer 1906, vol. 1, Harvard scan 163',
    url: directory+'45263519/full/2400,/0/default.jpg',
    note: 'Read from the right page to the left. The small heading 藍翎侍衛 marks the beginning of the Blue Feather Guards. The names continue on the next spread.'
  },
  register: {
    title: 'Xu Yongqi in the imperial register', type: 'Books', year: 1906,
    source: '大清搢紳全書, summer 1906, vol. 1, Harvard scan 164',
    url: directory+'45263520/full/2400,/0/default.jpg',
    note: 'Find 徐永祺 in the upper row of the left page, second column of names from the left. The characters below give his home as Shenzhou in Zhili.'
  },
  house: {
    title: 'Old Gowdy Homestead', type: 'Pictures', year: 1919,
    source: 'Mahlon M. Gowdy, A Family History, vol. II, plate after p. 490', url: gowdyVolume + 298,
    note: 'A brick house under the trees, with a round window in the gable. The date is the publication year. The caption gives neither an address nor a photographer.'
  },
  dewey: {
    title: 'Dewey Huston’s college portrait', type: 'Pictures', year: 1927,
    source: 'Kansas State, Royal Purple, p. 75', url: 'https://archive.org/details/royalpurple1927unse/page/n82/mode/1up',
    note: 'Look four rows down on the right for George Dewey Huston. The entry beside his portrait lists football and veterinary medicine.'
  },
  howard: {
    title: 'Howard Huston’s index card', type: 'Census', year: 1900, source: 'Kansas Soundex, H235, roll 52, first card',
    url: 'https://archive.org/details/soundex1900ks052/page/n1898/mode/1up',
    note: 'The census index groups similar-sounding surnames together. This handwritten card lists Howard, his wife Sarah B. and four of their children.'
  },
  club: {
    title: 'Future Agents Train', type: 'Articles', year: 1949,
    source: 'USDA, Extension Service Review, April, p. 66',
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Extension_service_review_%28IA_CAT10252415211%29.pdf#page=10',
    note: 'The article names Velma Huston as a faculty adviser at the top of the third column. The group gathered around the table is unnamed.'
  },
  guards: {
    title: 'The Kansas State guards', type: 'Pictures', year: 1921,
    source: 'Kansas State, Royal Purple, p. 34', url: 'https://archive.org/details/RoyalPurple_20121207/page/n41/mode/1up',
    note: 'Dewey Huston is second from the left in uniform. The text below the players describes his punting and drop-kicking.'
  },
  kick: {
    title: 'The winning kick in Norman', type: 'Articles', year: 1926,
    source: 'Kansas State Collegian, October 26, p. 1', url: 'https://archive.org/details/KSULKSColl192627V33N131/page/n57/mode/1up',
    note: 'Read down the far right column for the final drive. The paper printed the kicker’s name as Houston.'
  },
  bazel: {
    title: 'Judge Bazel Harrison', type: 'Pictures', year: 1880,
    source: 'Samuel W. Durant, History of Kalamazoo County, portrait following p. 436', url: kalamazoo + 566,
    note: 'This engraved portrait of Bazel Harrison appears alongside a sketch of his life. The account draws on interviews by James H. Stone.'
  },
  line: {
    title: 'Four generations of Gowdys', type: 'Books', year: 1919,
    source: 'Mahlon M. Gowdy, A Family History, vol. II, p. 492', url: gowdyVolume + 300,
    note: 'Find entry 4, then the indented section marked III. It takes the family from James Henry in Cedarville to a hotel proprietor in Oak Park and his son James Allen.'
  },
  fred: {
    title: 'Two Freds in Lake George', type: 'Census', year: 1910,
    source: 'U.S. census, McHenry County, North Dakota, district 68, sheet 2B', url: 'https://archive.org/details/13thcensus1910po1143unit/page/n934/mode/1up',
    note: 'Look at the first two households. Fred on line 57 is a seven-year-old boy. Three lines below him, a different Fred is the head of the next family.'
  },
  invention: {
    title: 'Otwell’s orthoptic device', type: 'Drawings', year: 1966,
    source: 'U.S. Patent 3,277,888, sheet 1', url: patent + 1,
    note: 'The patient looks through a pair of lenses into the box. Figures 3 and 4 show the two lamps at opposite ends of their travel.'
  },
  crose: {
    title: 'The Crose household', type: 'Census', year: 1850,
    source: 'U.S. census, Prairie Ronde, Michigan, p. 81a, family 1189', url: 'https://archive.org/details/populationschedu0353unix/page/n161/mode/1up',
    note: 'John and Almira appear on lines 13 and 14. The schedule gives names, ages and birthplaces. The county history supplies their relationship.'
  },
  marquette: {
    title: 'Velma in Marquette', type: 'Books', year: 1956,
    source: 'USDA, Agriculture Handbook 95, March, p. 64', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-A-PURL-gpo19171/pdf/GOVPUB-A-PURL-gpo19171.pdf#page=69',
    note: 'The left column under Extension Supervision places Velma Huston in Marquette, covering the Upper Peninsula of Michigan.'
  },
  theater: {
    title: 'The Marshall Theater crowd', type: 'Books', year: 1927,
    source: 'Kansas State, Royal Purple, p. 163', url: 'https://archive.org/details/royalpurple1927unse/page/n174/mode/1up',
    note: 'In the last paragraph the yearbook describes what happened in Manhattan when the news arrived from Norman.'
  },
  charles: {
    title: 'Charles Kriedeman and his sons', type: 'Census', year: 1920,
    source: 'North Dakota Soundex, K635, roll 24, district 180, sheet 5, line 83', url: 'https://archive.org/details/soundex1920nd024/page/n1366/mode/1up',
    note: 'Fred C., 16, is probably Scott’s great-grandfather on his mother’s side. “Chas.” is Fred’s father Charles. Arthur and Edward are Fred’s brothers.'
  },
  karlsruhe: {
    title: 'Fredrick and Barbara on the farm', type: 'Census', year: 1930,
    source: 'U.S. census, Karlsruhe Township, North Dakota, district 25-24, sheet 3A, lines 27–28 (detail)',
    url: 'https://archive.org/details/15thcensus1737unit/page/n768/mode/1up',
    note: 'This detail shows the couple in household 35. On the full page, Fredrick is 26, born in North Dakota to German-born parents. Those details fit Charles’s son Fred C., but the census gives no names for the parents.'
  },
  farm: {
    title: 'The farm east of Xenia', type: 'Books', year: 1919,
    source: 'Mahlon M. Gowdy, A Family History, vol. II, p. 485', url: gowdyVolume + 291,
    note: 'The account describes the marriage of John and Prudence, the farm they lived on and a family story about the barn.'
  },
  smith: {
    title: 'Eight Hustons in Smith Center', type: 'Census', year: 1900,
    source: 'U.S. census, Smith County, Kansas, district 165, sheet 1A', url: 'https://archive.org/details/12thcensusofpopu501unit/page/n258/mode/1up',
    note: 'On line 40 look for “Peddling Medicine.” The birthplace columns give Maryland for both of Howard’s parents. The earlier censuses give New Jersey for Paul, his likely father.'
  },
  children: {
    title: 'The youngest Hustons', type: 'Census', year: 1900,
    source: 'Kansas Soundex, H235, roll 52, continuation card', url: 'https://archive.org/details/soundex1900ks052/page/n1899/mode/1up',
    note: 'Frank D. and Mary follow their older siblings on the second card. Compare the name Frank with line 46 of the full census sheet.'
  },
  filters: {
    title: 'Filters, timer and portable model', type: 'Drawings', year: 1966,
    source: 'U.S. Patent 3,277,888, sheet 2', url: patent + 2,
    note: 'Harry Otwell’s second drawing sheet shows how the apparatus could alternate the lights. A smaller version was designed for home use.'
  }
}

const stories = {
  velma: {
    person: 'velma',
    title: 'Velma Huston’s classroom without walls', place: 'Manhattan, Kansas', years: '1930–1982', cover: 'club',
    intro: 'A summer school roster, a college radio broadcast and a report filed in Michigan trace Velma Good Huston’s path from Kansas to Israel.',
    body: [
      'Near the bottom of a column in the June 1930 student paper there’s a name that looks like “Velma Good Hustan.” The last vowel is off, but the town and both given names fit. Thirteen years later, Velma earned her bachelor’s degree in home economics at Kansas State. She was about forty.',
      'By 1948 she was advising students who wanted to know what it would be like to work as county extension agents. They had spent the summer as junior assistants in county programs. Thirty-six students got the club started. By October, 86 had joined.',
      'On February 28, 1949, the students introduced the club to listeners on KSAC, the college radio station. The article about the broadcast names Velma as an adviser. It leaves the speakers and the students in the photograph unnamed.',
      'To see Velma herself, open the 1950 yearbook to page 174. In the second photograph, count five people from the left in the back row. She’s standing between N. Bauman and J. Gorton. That year she finished her master’s degree.',
      'The work took her to Michigan’s Upper Peninsula and then to Israel, where Kansas State credits her with establishing an extension program. Michigan State’s archives list her 1962 report in box 6555, folder 481. Only the catalog entry has been checked so far.',
      'In 1982 Kansas State awarded Velma its Alumni Medallion for humanitarian service. The judges had read a Jerusalem Post feature in which she described the work of an educator among families as “learning from them as she teaches them.”'
    ],
    images: ['club','marquette'],
    links: [
      ['Sunset Cemetery · Velma G. Huston, 1903–1995','https://manhattancemeteries-aftercare.allfuneral.com/velma-huston-1903-1995-xnudk/'],
      ['Kansas State Collegian · June 13, 1930, p. 3, second column','https://archive.org/details/KSULKSColl192930V36N3672/page/n138/mode/1up'],
      ['Royal Purple · 1950, p. 174, second group photograph','https://archive.org/details/royalpurple1950unse/page/n177/mode/1up'],
      ['Michigan State University · Helen Strow Collection, UA.17.443, p. 34','https://archive.lib.msu.edu/uahc/FindingAids/ua17-443.pdf#page=34'],
      ['Kansas State Alumni Association · Medallion award, July 1, 1982','https://www.k-state.com/news/070182medallionaward.php']
    ]
  },
  feather: {
    title: 'The man with the blue feather', place: 'Beijing, China', years: '1895–1910', cover: 'register',
    person:'yongqi',
    intro: 'Xu Chun remembered a saber, a court tablet and a certificate. A single detail about his great-uncle’s hat helped locate a name in the imperial register.',
    body: [
      'As a boy, Xu Chun saw the objects in the home of his grandfather’s brother. Writing in 1990, he recalled that Xu Yongqi had served in the imperial guard. He remembered a blue feather.',
      'In November 1895, the Shanghai newspaper Shen Bao printed a list of men who had passed the military metropolitan exam. Count six columns from the right and three entries down. There is 徐永祺, Xu Yongqi, of Shenzhou. The family uses two spellings of his name. This is one of them.',
      'The court directory for the summer of 1906 takes three openings to read. The first announces the imperial guards. Two leaves later comes the heading for the Blue Feather Guards, a specific grade. Turn the page again and the same name and district appear together.',
      'The feather, the place and the name make a strong case. The roster does not name his relatives. A record naming his brother Xu Yongtu would help confirm the match, and his reported later post in Yanzhou remains an open question.'
    ],
    images:['exam','imperial','feather','register'],
    links:[
      ['Shen Bao · November 13, 1895, first examination list','https://archive.org/details/shenbao-1895.11-313/page/n1/mode/1up'],
      ['Harvard Library · Imperial directory, summer 1906','https://commons.wikimedia.org/wiki/File:Harvard_drs_45263347_大清搢紳全書_v.1.pdf'],
      ['Winter 1909 register · top row of the right page',directory+'45283270/full/2400,/0/default.jpg'],
      ['Summer 1910 register · top row of the right page',directory+'45284388/full/2450,/0/default.jpg']
    ]
  },
  huwei: {
    title: 'A name in the last column', place: 'Huwei, Taiwan', years: '1953–1984', cover: 'huwei', person:'mingtan',
    intro: 'An academy photograph came with a date and a class number. A roster of fighter pilots supplied a familiar name.',
    body: [
      'The inscription runs from right to left along the grass. It marks the end of initial flight training for Class 34 of the Air Force Academy. At the far left is the place and time, Huwei, January 1953.',
      'In a history of the F-104 Starfighter, three authors collected names from unit museums and interviews with pilots. Look at the last entry in row 34 of their table. The three characters 徐銘譚 match the name of Caitlin’s maternal grandfather, Xu Mingtan.',
      'Years later, the same name appears in a recollection of Hualien Air Base. In 1984, Yang Xiongfei needed quarters for a team of fifteen people. He remembered two officers who helped the group move in. One was the wing commander, Major General Xu Mingtan.',
      'Neither account identifies relatives, so the link to Caitlin’s grandfather remains likely but unconfirmed. The academy photograph has no key to individual faces.'
    ],
    images:['huwei'],
    links:[
      ['Air Force journal · June 2020, p. 154, table 3, row 34','https://www.mnd.gov.tw/File/33444#page=9'],
      ['Yang Xiongfei · Recollections of Hualien, section three','https://blog.udn.com/rose2132006/183062287']
    ]
  },
  kick: {
    person: 'dewey',
    title: 'The kick that cost twelve seats', place: 'Norman, Oklahoma', years: '1926', cover: 'guards',
    intro: 'Dewey Huston won the game in Oklahoma. Back in Kansas, the Marshall Theater paid for the celebration.',
    body: [
      'On October 23, 1926, Oklahoma led Kansas State 12–0. Two touchdowns brought Kansas State level, but both attempts at the extra point failed. The score was tied at twelve.',
      'George Dewey Huston went into the game. Two plays later, with about a minute left, he drop-kicked a field goal from the 25-yard line. The student paper put him on the front page and spelled his name Houston.',
      'In Manhattan, fans were following the game on a display the yearbook called a “grid-graph.” When news of the kick reached the Marshall Theater, the crowd tore out twelve seats, or so the 1927 yearbook says. The newspaper confirms the 15–12 final score. The seat count comes from the yearbook alone.',
      'Dewey was studying veterinary medicine. In 1928 his name turned up on the front page again, this time in a list of candidates for the veterinary degree. He went on to practice in Meriden, Kansas.'
    ],
    images: ['guards','kick','theater','dewey'],
    links: [
      ['Sunset Cemetery · George Dewey Huston, 1898–1929','https://manhattancemeteries-aftercare.allfuneral.com/george-huston-1898-1929-eyrnq/'],
      ['Royal Purple · 1927, p. 169, the last minute of play','https://archive.org/details/royalpurple1927unse/page/n180/mode/1up'],
      ['Kansas State Collegian · May 15, 1928, degree candidates','https://archive.org/details/KSULKSColl192728V34N3364/page/n134/mode/1up'],
      ['Kansas State Collegian · 1929, p. 7, Dr. George Dewey Huston','https://archive.org/details/KSULKSColl192930V36N135/page/n6/mode/1up']
    ]
  },
  gowdy: {
    title: 'One photograph, two Gowdy farms', place: 'Xenia, Ohio', years: '1919', cover: 'house',
    intro: 'The caption is just three words long. Which side of Xenia was the “Old Gowdy Homestead” on?',
    body: [
      'The brick house has a round attic window, tall shutters and a lawn shaded by trees. The family history slips the picture between pages 490 and 491. For directions you have to turn back eight pages.',
      'A note on page 482 places the old homestead on the upper Bellbrook turnpike. A county history puts that farm west of Xenia. It’s the most likely location for the photograph.',
      'The Reverend John Gowdy and Prudence Foglesong lived east of town on land her father had owned. According to a family account published in 1919, people escaping slavery sheltered in their barn by day and continued their journey at night. Independent testimony about the barn has yet to surface.',
      'A few pages on, the book follows their son James Henry to a grocery business in Cedarville. His son Carl Albert went into hotels as a teenager. By 1919 he was running one in Oak Park, Illinois.',
      'In 1928 a new residential hotel opened in Oak Park with radios in the rooms. Its first manager was a Carl Gowdy, very likely the same man. Today it’s the Carleton of Oak Park. Its first name was Hotel Gowdy.'
    ],
    images: ['house','farm','line'],
    links: [
      ['A Family History · vol. II, p. 482, final note',gowdyVolume + 288],
      ['G. F. Robinson · History of Greene County, Ohio, p. 502','https://archive.org/download/historyofgreenec00robi/historyofgreenec00robi.pdf#page=504'],
      ['Wednesday Journal · “Golden gala,” November 13, 2018, hotel photographs','https://www.oakpark.com/2018/11/13/golden-gala/'],
      ['Carleton of Oak Park · history of the hotel','https://www.carletonhotel.com/about-us']
    ]
  },
  fred: {
    title: 'Two Freds, three lines apart', place: 'Lake George, North Dakota', years: '1910–1930', cover: 'charles',
    intro: 'Two neighboring households shared a surname. Both had a Fred and both seem to have had an Annie.',
    body: [
      'On April 27, 1910, a census taker in Lake George Township wrote down the names of two German-born farmers and their families. The handwriting is hard to make out. The line numbers help.',
      'On line 57, Fred is seven, born in North Dakota, and a son of Charley. Up a few lines is Annie, nineteen. On line 60, Fred is thirty-five, married to Martha, and raising three daughters. One looks to be another Annie, only six.',
      'Ten years later the census index puts a sixteen-year-old Fred C. with Charles Kriedeman and two other sons. The older Fred appears on a separate card with Martha. The age of the younger boy is off by a year across the two records, but the names of his brothers help identify him.',
      'The family traces this branch through Fredrick Kriedeman and Barbara Bachmeier. Their 1929 marriage entry spells her surname Backmeier. Is the groom the boy on Charles’s card?',
      'In 1930 Fredrick and Barbara lived on a rented farm in Karlsruhe Township. He was 26, born in North Dakota, and both his parents were born in Germany. That fits the sixteen-year-old on Charles’s card ten years earlier. A record naming the groom’s parents would settle the question.'
    ],
    images: ['fred','charles','karlsruhe'],
    links: [
      ['North Dakota Soundex · Fred W. and Martha’s household, 1920','https://archive.org/details/soundex1920nd024/page/n1372/mode/1up'],
      ['North Dakota State Archives · Kriedeman and Backmeier, September 24, 1929','https://statemuseum.nd.gov/marriages/details?UNIQUE%20ID=8571a3fdfd2f11f19bbb00224843a3b6'],
      ['Germans from Russia Heritage Society · Barbara Bachmeier Kriedeman Mack, index p. 16','https://www.grhs.org/Documents/Uploads/obit_m_28_feb_2024.pdf#page=16']
    ]
  },
  almira: {
    person:'almira',
    title: 'Almira rode west with her mother', place: 'Prairie Ronde, Michigan', years: '1828', cover: 'bazel',
    intro: 'A one-horse wagon carried Martha Harrison and her daughters. The boys had to keep the hogs out of the mud.',
    body: [
      'Decades after the journey, James H. Stone spoke with Judge Bazel Harrison. His account puts twenty-one people on the road together, including Bazel, Martha, their daughter Almira and seven more of their children.',
      'The party reached Prairie Ronde on the evening of November 5, 1828. Stone says Sagamaw and other Potawatomi guided members of the party to the lake that came to bear Harrison’s name. The Kalamazoo Valley Museum describes a Potawatomi village of about 250 people a little over a mile west.',
      'By 1850 Almira appears in Prairie Ronde as Almira Crose. The census lists her just below John Crose. The clearest link back to the girl in the wagon comes in an account of her father’s funeral in 1874. The county history names Almira as both Bazel’s daughter and John’s wife.',
      'How does this family fit in? An early outline of the Greig family suggested that Minnie Crose was Maude Pursel’s mother. That relationship is unverified, and we haven’t established how Minnie was related to John and Almira. The Harrisons remain a research lead.'
    ],
    images: ['bazel','crose'],
    links: [
      ['History of Kalamazoo County · pp. 438–439, journey and family',kalamazoo + 569],
      ['Kalamazoo Valley Museum · “Prairie Ronde Township,” Winter 2007, p. 19','https://kalamazoomuseum.org/images/museon/2007-Winter_MuseON.pdf#page=21']
    ]
  },
  otwell: {
    title: 'The office above Woolworth’s', place: 'Fayetteville, Arkansas', years: '1937–1966', cover: 'invention',
    intro: 'A three-digit telephone number and a notice in the college paper lead to nine drawings in the U.S. Patent Office.',
    body: [
      'On December 17, 1937, Dr. Harry C. Otwell invited students to a free eye clinic. The notice ran between a political science prize and an advertisement for Yellow Cab. To find the doctor, students had only to look upstairs at Woolworth’s.',
      'Nearly thirty years later the Patent Office issued a patent to Harry C. Otwell of Fayetteville. The name, place and line of work all point to the eye specialist in the ad.',
      'The first sheet shows the device from a patient’s perspective. A pair of lenses faces two lamps inside a box. Turning a knob moves them closer together or farther apart. A second drawing sheet shows a smaller version for use at home.',
      'The patent explains what Otwell hoped his device would do. Whether anyone actually put it into production remains an open question.'
    ],
    images: ['invention','filters'],
    links: [
      ['The Arkansas Traveler · December 17, 1937, p. 3, third column','https://digitalcollections.uark.edu/digital/api/collection/Traveler/id/1541/download#page=3'],
      ['U.S. Patent 3,277,888 · October 11, 1966, text and drawings','https://patents.google.com/patent/US3277888A/en']
    ]
  },
  smith: {
    title: 'The medicine seller’s household', place: 'Smith Center, Kansas', years: '1900', cover: 'howard',
    intro: 'Howard Huston made his living “Peddling Medicine.” A census taker wrote those two words on the first day of June.',
    body: [
      'In the eighth dwelling on his route, the enumerator found Howard and Sarah B. Huston with six children. Four of them had spent nine months at school. The youngest, Mary, was three months old.',
      'The whole family fit on eight lines of the schedule. It took two index cards to list them all. The first card helps with the oldest daughter’s name, which looks like Margie A. The continuation card gives the youngest boy’s name as Frank D.',
      'It is tempting to see the future football player George Dewey Huston in that entry. The ages are close. But the schedule and the index both say Frank, and Dewey’s obituary identifies his mother only as Mrs. S. B. Huston. Until a record explains the discrepancy, the two names stay separate.'
    ],
    images: ['howard','children','smith'],
    links: [['Kansas State Collegian · Dr. George Dewey Huston, 1929, p. 7','https://archive.org/details/KSULKSColl192930V36N135/page/n6/mode/1up']]
  }
}

// The starting generations come from the family. Keep living entries to names and relationships.
const generations = {
  scott: ['Scott Huston','Son','Ron Huston and Dorinda Kriedeman are Scott’s parents. His grandparents are Dan and Harriette on his father’s side, and Carl and Terry on his mother’s side.'],
  ron: ['Ron Huston','Father','Ron is Scott’s father and the son of Dan E. Huston and Harriette Otwell.'],
  'terry-huston': ['Terry Huston','Paternal uncle','Terry was Ron Huston’s brother and a son of Dan E. Huston and Harriette Otwell. The family remembers him living near Missoula, Montana.'],
  dorinda: ['Dorinda Kriedeman','Mother','Dorinda is Scott’s mother and the daughter of Carl and Theresa “Terry” Kriedeman.'],
  dan: ['Dan E. Huston','Paternal grandfather','Dan is Ron’s father. The family identifies George Dewey Huston and Velma Good Huston as Dan’s parents.'],
  harriette: ['Harriette “Ree” Otwell','Paternal grandmother','Harriette Irene Otwell was Ron’s mother. She and Dan sit side by side in the 1949 Kansas State yearbook, tenth and eleventh from the left in the front row of the lower photo. She later published a children’s book as Harriette Ree Huston.'],
  'carl-k': ['Carl Kriedeman','Maternal grandfather','Carl is Dorinda’s father. The family identifies Fredrick Kriedeman and Barbara Bachmeier as Carl’s parents. The Fred C. on the 1920 card is a probable match for Fredrick.'],
  terry: ['Theresa “Terry” Kriedeman','Maternal grandmother','Terry is Dorinda’s mother. Her marriage to Carl Kriedeman appears in the North Dakota index under the name Theresa Dosch.']
}
const collegeGroup = ['Dan and Harriette · 1949 yearbook, p. 220','https://archive.org/details/royalpurple1949unse/page/n223/mode/1up']
const marriageIndex = ['Carl and Terry · North Dakota marriage index','https://statemuseum.nd.gov/marriages/details?UNIQUE%20ID=7ef6186bfd2f11f19bbb00224843a3b6']
const grandparentsSources = {
  dan:collegeGroup, harriette:collegeGroup, 'carl-k':marriageIndex, terry:marriageIndex
}

// VA Nationwide Gravesite Locator, Tahoma National Cemetery. The named
// maps show the plots. The search entries supply dates, service and spouses.
const tahoma = {
  dan:{name:'Dan E. Huston',birth:'1928-07-28',death:'2013-04-05',map:8883679,plot:'Section A, row A, site 94',
    note:'The VA lists Dan as a U.S. Army private first class during the World War II period. He shares a site with his wife, Ree.'},
  'carl-k':{name:'Carl Kriedeman',birth:'1930-07-11',death:'2017-11-09',map:9600774,plot:'Section 3A, row A, site 40',
    note:'The VA lists Carl as a U.S. Army corporal during the Korean War period. He shares a site with his wife, Terry.'},
  harriette:{name:'Harriette Ree Huston',birth:'1929-10-13',death:'2024-04-01',map:10893919,plot:'Section A, row A, site 94',
    note:'The VA names Dan E. Huston as Ree’s husband. Their records give the same site. Her college records list her as Harriette Irene Otwell.'},
  terry:{name:'Theresa Kriedeman',birth:'1933-07-24',death:'2024-10-19',map:11008858,plot:'Section 3A, row A, site 40',
    note:'The VA names Carl Kriedeman as Terry’s husband. They share a site here. Their 1953 marriage record in Ward County, North Dakota, lists her as Theresa Dosch.'}
}
const vaMap=entry=>'https://www.gravelocator.cem.va.gov/ngl/NGLMap?ID='+entry.map
function lifeDates(entry,short=false) {
  return [entry.birth,entry.death].map(date=>short?date.slice(0,4):
    new Date(date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})).join(short?'–':' – ')
}

// Sibling groups show the children in a particular source. A "match" row compares
// identities across records, so it never gets a parent-child connector.
// Follow the line back from Caitlin. A break in the chart separates the two
// groups. The family account counts from Xizeng, so the numbers run backwards.
const hsuLine = [
  ['caitlin', 'Caitlin Gowdy', 'Daughter', 'Caitlin’s parents are Pete Gowdy and Adelina Gowdy.'],
  ['adelina', 'Adelina Gowdy', 'Caitlin’s mother', 'Adelina is Caitlin’s mother and the daughter of Xu Mingtan and Wei.'],
  ['mingtan', 'Xu Mingtan', 'Caitlin’s grandfather', 'Xu Mingtan was Adelina’s father. An Air Force training roster and a memoir both give his exact name. Neither identifies his family.', '徐銘譚'],
  ['wei', 'Wei', 'Caitlin’s grandmother', 'Wei is Adelina’s mother and Caitlin’s maternal grandmother.', '魏'],
  ['guangqin', 'Xu Guangqin', 'Generation 13', 'Xu Guangqin is the last person in the surviving line. He may have been Caitlin’s great-grandfather. The surviving family account does not identify his children.', '徐广勤'],
  ['hongbin', 'Xu Hongbin', 'Generation 12', 'Xu Hongbin follows Xu Yongtu in the family line. His brother was Xu Hongjun (徐鸿均). Xu Guangqin comes next.', '徐鸿斌'],
  ['yongtu', 'Xu Yongtu', 'Generation 11', 'Xu Yongtu was Xu Hongbin’s father. The family history spells his brother Xu Yongqi’s name two ways, 徐永琪 and 徐永祺.', '徐永图'],
  ['qingjie', 'Xu Qingjie', 'Generation 10', 'Xu Zhenhai adopted Xu Qingjie as his heir. The next generation in the family line is Xu Yongtu.', '徐清洁'],
  ['zhenhai', 'Xu Zhenhai', 'Generation 9', 'Xu Zhenhai took Xu Qingjie as his adopted heir. The account leaves Qingjie’s birth parents unnamed.', '徐振海'],
  ['qiying', 'Xu Qiying', 'Generation 8', 'Xu Qiying is one generation before Xu Zhenhai, who adopted Xu Qingjie as his heir.', '徐其英'],
  ['pengnian', 'Xu Pengnian', 'Generation 7', 'Xu Pengnian is halfway along the surviving line, six generations after Xu Xizeng and six before Xu Guangqin.', '徐彭年'],
  ['zhijing', 'Xu Zhijing', 'Generation 6', 'Xu Zhijing follows Xu Wanxing and precedes Xu Pengnian in the family line.', '徐之敬'],
  ['wanxing', 'Xu Wanxing', 'Generation 5', 'The family places Xu Wanxing four generations after the founder, Xu Xizeng. Xu Zhijing follows him.', '徐万兴'],
  ['mingyu', 'Xu Mingyu', 'Generation 4', 'The family line places Xu Mingyu between Xu Zhenghui and Xu Wanxing.', '徐名雨'],
  ['zhenghui', 'Xu Zhenghui', 'Generation 3', 'Xu Zhenghui comes two generations after Xu Xizeng and ten before Xu Guangqin.', '徐正会'],
  ['dacong', 'Xu Dacong', 'Generation 2', 'Xu Dacong is the second name in the line, after Xu Xizeng and before Xu Zhenghui.', '徐大從'],
  ['xizeng', 'Xu Xizeng', 'Generation 1', 'The family identifies Xu Xizeng as the founder of this branch. The next name in the line is Xu Dacong.', '徐希增']
]

const branches = {
  hsu: {
    name: 'Hsu', line: hsuLine,
    sibling: ['yongqi', 'Xu Yongqi', 'Xu Yongtu’s brother', 'The family account describes Yongqi as an imperial guard. The register lists a man of that name from the right district among the Blue Feather Guards.', '徐永祺'],
    context: 'Hsu and Xu are two spellings of 徐. Follow Caitlin’s maternal line back to a gap in the family tree, then explore thirteen earlier generations.',
    note: 'The names follow the family’s account, which counts from Xu Xizeng. The chart does not connect either of Adelina’s parents to Xu Guangqin.'
  },
  gowdy: {
    recent: {
      pete: ['Pete Gowdy','Caitlin’s father','Pete is Caitlin’s father and the son of Greig and Cathy Gowdy.'],
      greig: ['Greig Allen Gowdy','Caitlin’s grandfather','Greig was Pete’s father. A 1938 birth announcement names his parents as James Gowdy and Mary Greig.'],
      cathy: ['Cathy Gowdy','Caitlin’s grandmother','Cathy is Pete’s mother and Caitlin’s paternal grandmother.'],
      'james-g': ['James Gowdy','Greig’s father','James and Mary Greig appear in their son’s birth announcement. James may be the James Allen in the 1919 family history. A record naming his own parents would settle the question.'],
      'mary-g': ['Mary Greig','Greig’s mother','Mary’s family name became her son’s first name. Her sorority reported his birth in October 1938.']
    },
    name: 'Gowdy', place: 'Ohio and Illinois', story: 'gowdy',
    context: 'The 1919 family history ends this line with James Allen. He may be the James who appears in Greig’s birth announcement.',
    note: 'The 1919 family history follows four generations. Carl was James Henry’s son. The name of Carl’s mother needs confirmation.',
    rows: [
      {pair: [
        ['john','Rev. John Gowdy','Married 1828','John married Prudence Foglesong on November 6, 1828. The family history places them on a farm east of Xenia.','farm'],
        ['prudence','Prudence Foglesong','Married 1828','Prudence’s father had owned the farm where she and John lived. Their son James Henry appears in entry 4 on page 492.','farm']
      ]},
      {pair: [['james','James Henry Gowdy','Born 1839','John and Prudence’s third son served in the Civil War and later sold groceries in Cedarville. The book names Maria C. Osborn as his first wife. Carl’s mother still needs confirmation.','line']]},
      {pair: [
        ['carl','Carl Albert Gowdy','Born 1875','James Henry’s son Carl was born in Cedarville, Ohio. He went into the hotel business in his teens and married Nellia in 1898.','line'],
        ['nellia','Nellia G. Maddox','Married 1898','The book calls Nellia a daughter of the Reverend H. D. Maddox. She and Carl married on September 27, 1898.','line']
      ]},
      {pair: [['allen','James Allen Gowdy','Born 1912','Carl and Nellia’s son was only seven when the family history appeared. His entry ends this part of the family’s story in the book.','line']]}
    ]
  },
  huston: {
    name: 'Huston', place: 'Smith Center, Kansas', story: 'smith',
    recent: generations,
    separateLabel: 'Dan’s parents · Family account',
    separatePlace: 'Manhattan, Kansas',
    separate: [
      ['velma','Velma Good Huston','1903–1995','The family identifies Velma as Dan’s mother and Scott’s great-grandmother. She advised the Extension Club at Kansas State and shares a cemetery plot with George Dewey Huston.','club','velma'],
      ['dewey','George Dewey Huston','1898–1929','The family identifies Dewey as Dan’s father and Scott’s great-grandfather. Dewey’s obituary mentions two sons without giving their names. It calls his mother Mrs. S. B. Huston.','dewey','kick']
    ],
    note: 'The 1900 census lists these six children of Howard. The family’s connection to Scott is unconfirmed. The boy closest in age to George Dewey is listed as Frank D. in both the schedule and its index.',
    rows: [
      {pair: [
        ['howard','Howard Huston','Born 1857','Three censuses give Ohio as Howard’s birthplace. In 1900 the Kansas medicine seller’s entry gives Maryland for both parents. Paul, his likely father, appears as New Jersey-born in 1860 and 1870.','smith'],
        ['sarah','Sarah B. Huston','Born 1861','Sarah was born in Illinois. She reported that both her parents were born in North Carolina. A nine-year-old Sarah in the Bruner household in 1870 fits those clues. The Kansas census gives no maiden name.','howard']
      ]},
      {siblings: [
        ['margie','Margie A. Huston','Age 12 in 1900','The oldest daughter’s name is faint on line 42. The index card helps with the reading of Margie A.','howard'],
        ['paul','Paul Huston','Age 8 in 1900','Paul is the first son on the list. The census taker recorded June 1891 and Kansas for his birth.','smith'],
        ['herbert','Herbert Huston','Age 7 in 1900','Herbert appears between Paul and Howard on line 44. Like his siblings, he was born in Kansas.','smith'],
        ['young-howard','Howard Huston','Age 5 in 1900','The younger Howard, born in Kansas in December 1894, is the last child to fit on the first index card.','howard'],
        ['frank','Frank D. Huston','Line 46 in 1900','The recorded age and birth year clash. The schedule and its index both read Frank D. No record here establishes that he was George Dewey Huston.','children'],
        ['mary','Mary Huston','Born 1900','Mary was only three months old when the enumerator visited on June 1. Her name closes the household on line 47.','children']
      ]}
    ]
  },
  kriedeman: {
    name: 'Kriedeman', place: 'McHenry County, North Dakota', story: 'fred',
    context: 'Scott’s maternal grandfather was Carl Kriedeman. Family accounts name Fredrick and Barbara as Carl’s parents. The dashed line marks a probable match between two records of Fred.',
    note: 'The card identifies all three boys as Charles’s sons. Minnie appears as his wife in 1910. Her relationship to the boys is less certain.',
    separateLabel: 'Next household in 1910 · A different Fred',
    separate: [
      ['older-fred','Fred W. Kriedeman','Age 35 in 1910','This is the other Fred. He and his wife Martha appear three lines below Charles’s young son. The census does not say how the two households were related.','fred'],
      ['martha','Martha Kriedeman','Wife of Fred W.','Martha and the older Fred appear in household 17 with three daughters. Their neighbor Charles had a son also named Fred.','fred']
    ],
    rows: [
      {pair: [
        ['charles','Charles Kriedeman','Father of the three boys','Charles was the father of Arthur, Fred and Edward. If Fred C. was Carl’s father, Charles was Scott’s great-great-grandfather. The 1910 census calls him Charley and the 1920 card uses Chas.','charles'],
        ['minnie','Minnie Kriedeman','Charles’s wife in 1910','Minnie and Charles reported nineteen years of marriage in April 1910. The census identifies Fred as Charles’s son. It does not directly name his mother.','fred']
      ]},
      {label: 'Charles’s sons on the 1920 card', siblings: [
        ['arthur','Arthur Kriedeman','Age 18 in 1920','Arthur was Fred’s older brother. If Fred C. was Scott’s great-grandfather, Arthur was an uncle of Scott’s grandfather Carl. Arthur is the last son on the card.','charles'],
        ['fred','Fred C. Kriedeman','Age 16 in 1920','Fred was Charles’s son and the middle brother on this card. He is probably the Fredrick who married Barbara Bachmeier. The family identifies that couple as the parents of Scott’s grandfather Carl.','charles'],
        ['edward','Edward L. Kriedeman','Age 12 in 1920','Edward was Fred’s younger brother. If Fred C. was Scott’s great-grandfather, Edward was an uncle of Scott’s grandfather Carl. He was the youngest son on the card.','charles']
      ]},
      {match: 'Fred C. is probably the Fredrick below', pair: [
        ['fredrick','Fredrick Kriedeman','Barbara’s husband','Family accounts identify Fredrick as Carl’s father and Scott’s great-grandfather. His age and his parents’ birthplaces fit Charles’s son, but we still need a record that names them.','karlsruhe'],
        ['barbara','Barbara Bachmeier','Fredrick’s wife','Family accounts identify Barbara as Carl’s mother and Scott’s great-grandmother. She married Fredrick in 1929. The marriage index spells her surname Backmeier.','karlsruhe']
      ]}
    ]
  },
  otwell: {
    name: 'Otwell', place: 'Fayetteville, Arkansas', story: 'otwell',
    context: 'Research lead · Harry shares a surname with Scott’s grandmother Harriette Otwell. Their relationship is unconfirmed.',
    note: 'The patent identifies Harry by name and town. His relationship to the rest of the tree remains open.',
    rows: [{pair: [
      ['harry','Harry C. Otwell','Inventor','Harry patented an eye training device in 1966. He is very likely the eye specialist who advertised a clinic above Woolworth’s in 1937. Neither record identifies his relatives.','invention']
    ]}]
  },
  harrison: {
    name: 'Harrison', place: 'Prairie Ronde, Michigan', story: 'almira',
    context: 'Research lead · The Harrisons came up in the Gowdy and Greig research. Their connection to that family remains unconfirmed.',
    note: 'The 1880 county history identifies Almira as Bazel’s daughter and John Crose’s wife. We still need records linking this couple to Minnie Crose and showing whether Minnie was Maude Pursel’s mother.',
    rows: [
      {pair: [
        ['bazel','Bazel Harrison','Died 1874','Judge Bazel Harrison and Martha Stillwell brought their family to Prairie Ronde, Michigan, in 1828. Their daughter Almira married John Crose. The Crose name is what led us here.','bazel'],
        ['martha-s','Martha Stillwell','Died 1857','Stone’s account dates Martha’s wedding to March 17, 1790. She and her daughters rode together in a light wagon on the way to Michigan.','bazel']
      ]},
      {pair: [
        ['almira','Almira Harrison','Age 25 in 1850','Almira appears with her husband in 1850 as Almira Crose. The account of her father’s funeral brings her two surnames together.','crose'],
        ['john-crose','John Crose','Age 41 in 1850','John, born in New Jersey, appears on line 13. A county history identifies him as Almira’s husband.','crose']
      ]}
    ]
  }
}

// Curate matches by source. A surname alone is never used to infer a link.
// Keys come from the branch above. Order controls the reading order in the viewer.
const recordFamilies = {
  huwei: {branch:'hsu',focus:'mingtan',context:'Possible connection to Caitlin’s grandfather, Xu Mingtan. No individual in the group has been identified.'},
  exam: {branch:'hsu',members:{yongqi:'Exam candidate'}},
  imperial: {branch:'hsu',focus:'yongqi',context:'The heading opens the guard roster. Xu Yongqi’s entry is on scan 164.'},
  feather: {branch:'hsu',focus:'yongqi',context:'The heading gives the guard grade. Xu Yongqi’s entry follows on the next spread.'},
  register: {branch:'hsu',members:{yongqi:'Guard, likely match'}},
  house: {branch:'gowdy', focus:'john', context:'The photograph shows a Gowdy home. The book places John and Prudence on a different farm.'},
  dewey: {branch:'huston', members:{dewey:'Student'}},
  howard: {branch:'huston', members:{howard:'Father', sarah:'Wife', margie:'Daughter', paul:'Son', herbert:'Son', 'young-howard':'Son, age 5'}},
  club: {branch:'huston', members:{velma:'Club adviser'}},
  guards: {branch:'huston', members:{dewey:'Guard'}},
  kick: {branch:'huston', members:{dewey:'Kicker'}},
  bazel: {branch:'harrison', members:{bazel:'Judge'}},
  line: {branch:'gowdy', members:{james:'Father of Carl', carl:'Son of James', nellia:'Carl’s wife', allen:'Carl and Nellia’s son'}},
  fred: {branch:'kriedeman', focus:'fred', members:{charles:'Household 16', minnie:'Charles’s wife', fred:'Son, line 57', 'older-fred':'Neighbor, line 60', martha:'Fred W.’s wife'}},
  invention: {branch:'otwell', members:{harry:'Inventor'}},
  crose: {branch:'harrison', members:{almira:'Bazel’s daughter','john-crose':'Almira’s husband'}},
  marquette: {branch:'huston', members:{velma:'Supervisor'}},
  theater: {branch:'huston', members:{dewey:'Winning kick'}},
  charles: {
    branch:'kriedeman', focus:'fred', parent:'charles',
    members:{charles:'Father, 53', arthur:'18', fred:'16', edward:'12'}
  },
  karlsruhe: {branch:'kriedeman', members:{fredrick:'Husband',barbara:'Wife'}},
  farm: {branch:'gowdy', members:{john:'Husband',prudence:'Wife'}},
  smith: {branch:'huston', members:{howard:'Father',sarah:'Wife',margie:'Daughter',paul:'Son',herbert:'Son','young-howard':'Son, age 5',frank:'Son',mary:'Daughter'}},
  children: {branch:'huston', members:{frank:'Howard’s son',mary:'Howard’s daughter'}},
  filters: {branch:'otwell', members:{harry:'Inventor'}}
}
