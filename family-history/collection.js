// Public selections only. Record ids are also the fragment links used by the viewer.
const gowdyVolume = 'https://archive.org/download/familyhistorycom02gowd/familyhistorycom02gowd.pdf#page='
const kalamazoo = 'https://archive.org/download/bad0947.0001.001.umich.edu/bad0947.0001.001.umich.edu.pdf#page='
const patent = 'https://patentimages.storage.googleapis.com/54/9c/9d/9aabfacea6873d/US3277888.pdf#page='

const records = {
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
    title: 'Charles and his sons', type: 'Census', year: 1920,
    source: 'North Dakota Soundex, K635, roll 24, district 180, sheet 5, line 83', url: 'https://archive.org/details/soundex1920nd024/page/n1366/mode/1up',
    note: 'This index card lists Fred C., Edward L. and Arthur as sons of Chas. Kriedeman. Fred is sixteen here.'
  },
  farm: {
    title: 'The farm east of Xenia', type: 'Books', year: 1919,
    source: 'Mahlon M. Gowdy, A Family History, vol. II, p. 485', url: gowdyVolume + 291,
    note: 'The account describes the marriage of John and Prudence, the farm they lived on and a family story about the barn.'
  },
  smith: {
    title: 'Eight Hustons in Smith Center', type: 'Census', year: 1900,
    source: 'U.S. census, Smith County, Kansas, district 165, sheet 1A', url: 'https://archive.org/details/12thcensusofpopu501unit/page/n258/mode/1up',
    note: 'Start on line 40 and read through line 47. The occupation column describes Howard’s work in two words, “Peddling Medicine.”'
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
    title: 'Two Freds, three lines apart', place: 'Lake George, North Dakota', years: '1910–1920', cover: 'charles',
    intro: 'Two neighboring households shared a surname. Both had a Fred and both seem to have had an Annie.',
    body: [
      'On April 27, 1910, a census taker in Lake George Township wrote down the names of two German-born farmers and their families. The handwriting is hard to make out. The line numbers help.',
      'On line 57, Fred is seven, born in North Dakota, and a son of Charley. Up a few lines is Annie, nineteen. On line 60, Fred is thirty-five, married to Martha, and raising three daughters. One looks to be another Annie, only six.',
      'Ten years later the census index puts a sixteen-year-old Fred C. with Charles Kriedeman and two other sons. The older Fred appears on a separate card with Martha. The age of the younger boy is off by a year across the two records, but the names of his brothers help identify him.',
      'The evidence points to the younger Fred as the man who married Barbara Backmeier in 1929. The marriage index alone cannot tell us who his parents were.'
    ],
    images: ['fred','charles'],
    links: [
      ['North Dakota Soundex · Fred W. and Martha’s household, 1920','https://archive.org/details/soundex1920nd024/page/n1372/mode/1up'],
      ['North Dakota State Archives · Kriedeman and Backmeier, September 24, 1929','https://statemuseum.nd.gov/marriages/details?UNIQUE%20ID=8571a3fdfd2f11f19bbb00224843a3b6']
    ]
  },
  almira: {
    title: 'Almira rode west with her mother', place: 'Prairie Ronde, Michigan', years: '1828', cover: 'bazel',
    intro: 'A one-horse wagon carried Martha Harrison and her daughters. The boys had to keep the hogs out of the mud.',
    body: [
      'Decades after the journey, James H. Stone spoke with Judge Bazel Harrison. His account puts twenty-one people on the road together, including Bazel, Martha, their daughter Almira and seven more of their children.',
      'The party reached Prairie Ronde on the evening of November 5, 1828. Stone says Sagamaw and other Potawatomi guided members of the party to the lake that came to bear Harrison’s name. The Kalamazoo Valley Museum describes a Potawatomi village of about 250 people a little over a mile west.',
      'By 1850 Almira appears in Prairie Ronde as Almira Crose. The census lists her just below John Crose. The clearest link back to the girl in the wagon comes in an account of her father’s funeral in 1874. The county history names Almira as both Bazel’s daughter and John’s wife.'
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

// Each row follows the first person in the row above. Spouses appear alongside one another.
// A final group of siblings represents children listed in a household, not an exhaustive list.
const branches = {
  gowdy: {
    name: 'Gowdy', place: 'Ohio and Illinois', story: 'gowdy',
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
    separate: [
      ['velma','Velma Good Huston','1903–1995','Velma advised the Extension Club at Kansas State. She and George Dewey Huston are listed in the same plot at Sunset Cemetery. The records here leave their connection to the Smith Center household open.','club','velma'],
      ['dewey','George Dewey Huston','1898–1929','Dewey played football at Kansas State and became a veterinarian. The city lists him in the same cemetery plot as Velma G. Huston. His obituary gives his mother’s initials as S. B.','dewey','kick']
    ],
    note: 'The 1900 census lists these six children of Howard. The relationship column describes each person in relation to the head of the household.',
    rows: [
      {pair: [
        ['howard','Howard Huston','Born 1857','Howard was born in Ohio. At age 43, he sold medicine in Kansas. He and Sarah told the census taker they had been married sixteen years.','smith'],
        ['sarah','Sarah B. Huston','Born 1861','Sarah was born in Illinois. She reported that both her parents were born in North Carolina. The census gives no maiden name.','howard']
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
    note: 'The 1920 index names three sons of Charles. Minnie was his wife in 1910. The census does not say whether she was the mother of each child.',
    rows: [
      {pair: [
        ['charles','Charles Kriedeman','Household 16','The 1910 sheet calls him Charley. Ten years later the index shortens his name to Chas. Both records put a son named Fred in his household.','fred'],
        ['minnie','Minnie Kriedeman','Household 16','Minnie and Charley reported nineteen years of marriage in April 1910. On the same sheet the next household is headed by a different Fred.','fred']
      ]},
      {siblings: [
        ['fred','Fred C. Kriedeman','Age 16 in 1920','Fred appears as a son on the index card. The connection to the Fred who married Barbara Backmeier in 1929 is probable.','charles'],
        ['edward','Edward L. Kriedeman','Age 12 in 1920','Edward appears on the same card as Fred and Arthur. The index gives North Dakota as the birthplace of all three boys.','charles'],
        ['arthur','Arthur Kriedeman','Age 18 in 1920','Arthur is the oldest of the three sons listed with Charles on the 1920 card.','charles']
      ]}
    ]
  },
  harrison: {
    name: 'Harrison', place: 'Prairie Ronde, Michigan', story: 'almira',
    note: 'The 1880 county history names Almira as Bazel’s daughter and John Crose’s wife. The census places John and Almira in Prairie Ronde.',
    rows: [
      {pair: [
        ['bazel','Bazel Harrison','Died 1874','Bazel described his family’s journey to Michigan in interviews with James H. Stone. The county history reproduced much of Stone’s account.','bazel'],
        ['martha','Martha Stillwell','Died 1857','Stone’s account dates Martha’s wedding to March 17, 1790. She and her daughters rode together in a light wagon on the way to Michigan.','bazel']
      ]},
      {pair: [
        ['almira','Almira Harrison','Age 25 in 1850','Almira appears with her husband in 1850 as Almira Crose. The account of her father’s funeral brings her two surnames together.','crose'],
        ['john-crose','John Crose','Age 41 in 1850','John, born in New Jersey, appears on line 13. A county history identifies him as Almira’s husband.','crose']
      ]}
    ]
  }
}
