// Family-supplied relationships. Only first names were given for the cousins.
// These IDs and URLs contain no dates or private archive identifiers.
const cousinGroups = {
  'terry-huston': [['tassie','Tassie','daughter'], ['tarra','Tarra','daughter']],
  randy: [['brett','Brett','son'], ['kayla','Kayla','daughter']],
  dale: [['josh','Josh','son'], ['jenna','Jenna','daughter']],
  deborah: [['selina','Selina','daughter']],
  delila: [['jeff','Jeff','son'], ['casey','Casey','son']]
}
const cousinParents = {}
Object.assign(generations,{
  randy:['Randy Huston','Scott’s uncle','Randy is Ron’s twin brother and a son of Dan and Harriette.'],
  dale:['Dale Huston','Scott’s uncle','Dale is Ron’s brother and a son of Dan and Harriette.'],
  deborah:['Deborah Kriedeman','Scott’s aunt','Deborah is Dorinda’s sister and a daughter of Carl and Terry.'],
  delila:['Delila Kriedeman','Scott’s aunt','Delila is Dorinda’s sister and a daughter of Carl and Terry.'],
  delight:['Delight Kriedeman','Scott’s aunt','Delight is Dorinda’s sister and a daughter of Carl and Terry.'],
  robert:['Robert Mack','Carl’s half-brother','Robert is the son of Barbara Bachmeier and George Mack. He and Carl share a mother.'],
  georgeMack:['George Mack','Robert’s father','George is Robert’s father and Barbara’s second husband.']
})
for(const [parent,children] of Object.entries(cousinGroups)){
  for(const [id,name,role] of children) {
    cousinParents[id]=parent
    generations[id]=[name,'Scott’s cousin',name+' is '+generations[parent][0]+'’s '+role+' and Scott’s cousin.'+
      (id==='tarra'?' The spelling of Tarra’s name is unconfirmed.':'')]
  }
}
branches.gowdy.recent.jim=['James R. “Jim” Gowdy','Caitlin’s uncle','Jim is Pete’s brother and the son of Greig and Cathy Gowdy.']
branches.gowdy.recent.lutes=['Margaret Lutes','Cathy’s mother','Margaret is Cathy’s mother and Caitlin’s great-grandmother.']
const namesOnly = new Set(['scott','ron','dorinda','randy','dale','deborah','delila','delight',
  'robert','georgeMack','caitlin','pete','jim','cathy','lutes','adelina','wei',...Object.keys(cousinParents)])

// These households belong to the Smith Center research sheet. No descent to
// Dewey is assumed. Preserve the older public IDs for Howard’s children.
const earlier = {
  'paul-ohio':['Paul Huston','Howard’s likely father','In 1860 Paul lived in San Francisco with Margaret, Frank, Howard and Horace. In 1870 the three boys appear with Paul in Indiana under Houston. Paul’s birthplace is New Jersey in both entries. Howard’s 1900 census gives Maryland for his father.','pacific','west'],
  margaret:['Margaret A. Jones','Howard’s likely mother','A marriage index pairs Margaret Jones with Paul Heuston. The 1860 household gives her birthplace as Maryland, like Howard’s entry for his mother in 1900. Margaret died in San Francisco on July 28, 1861.','boarding','west'],
  daniel:['Daniel Bruner','Sarah’s possible father','Daniel married Mary Ann Houser in Indiana. The West Salem schedules give North Carolina as his birthplace. The Daniel Bruner who served in the 63rd Illinois Infantry may have been a different man.','bruner','salem'],
  'mary-ann':['Mary Ann Paulina Hauser','Sarah’s possible mother','The Salem diary names Mary Ann with her parents, Martin and Susanna. An Indiana marriage index calls the bride Mary Ann Houser. A girl named Sarah lived in Daniel and Mary’s household in 1870.','west-salem','salem'],
  'paul-sr':['Paul Huston Sr.','Paul’s reported father','John Huston’s will names a son Paul. Family accounts identify him with the man who married Naomi Cox at Mount Holly and became the father of the Paul who lived in San Francisco.','','license'],
  naomi:['Naomi Cox','Paul’s reported mother','Family records give October 6, 1814 for her marriage to Paul Huston Sr. at Mount Holly, New Jersey. They name Richard Cox and Rachel Bradshaw as her parents.','','license'],
  aquilla:['Aquilla Jones','Margaret’s possible father','Aquilla was a produce dealer in Cincinnati. Margaret A. Jones appears in his household in 1850. By 1870 Aquilla and Ann were living near Milton, Indiana.','milton','boardinghouse'],
  ann:['Ann Howard Perine','Margaret’s possible mother','Ann kept a boarding house in Cincinnati. The Perine genealogy gives her marriage to Aquilla Jones on August 11, 1825. It lists four daughters and leaves out Margaret.','perrine','boardinghouse'],
  martin:['Martin Hauser','Mary Ann’s father','In 1829 Martin and Susanna prepared to take their four children from North Carolina to Indiana. Federal registers later list Martin as postmaster at Hope under the spelling Houser.','hope','salem'],
  susanna:['Susanna Hauser','Mary Ann’s mother','A Salem congregation prayed for Susanna, Martin and their four children on the eve of their planned departure for Indiana. The diary names Mary Ann Paulina among them.','','salem'],
  brunner:['John Brunner','Possible father of Daniel','John and Anna Catharina set out from Hope, North Carolina, for Hope, Indiana, in 1839. The account of their departure does not name Daniel.','','salem'],
  rominger:['Anna Catharina Rominger','Possible mother of Daniel','The Moravian records give her maiden name as Rominger. A baptism or entry in the Hope church register could help identify Daniel’s parents.','','salem'],
  waterford:['John Huston','Paul Sr.’s father','John’s will names Jane and eight children, including Paul. The will dates from 1808 and was proved in January 1811. His exact death date and his parents remain unknown.','','license'],
  jane:['Jane Huston','John’s wife','John named Jane as his wife and co-executor. The will leaves open whether she was the mother of all eight children.','','license'],
  perine:['Peter Perine','Ann’s father','The Perine genealogy describes Peter as a Baltimore potter and a War of 1812 veteran. He married Mary Howard in 1797.','perrine','boardinghouse'],
  'mary-howard':['Mary Howard','Ann’s mother','A four-year-old Mary appears in Benjamin Howard’s household in 1776. Her age fits the woman who later married Peter Perine. The return gives no relationships.','harford','boardinghouse'],
  benjamin:['Benjamin Howard','Mary’s possible father','The 1776 return puts Benjamin’s age at 44. A later genealogy reads it as 36. The original image helps settle the age, but leaves Mary’s identity open.','harford','boardinghouse'],
  dutton:['Mary Dutton','Mary’s possible mother','Newman identifies Mary Dutton as Benjamin’s wife. In 1776 the household includes two people named Mary Howard, one 29 and the other four.','harford','boardinghouse'],
  lemuel:['Lemuel Howard','Benjamin’s father','An abstract of Lemuel’s Baltimore County will names his wife Anne and sons Benjamin and Lemuel. The will was proved in 1759.','','boardinghouse'],
  hughston:['John Hughston','Possible father of John Huston','The 1740 license pairs John of Gloucester County with Martha Austin of Burlington County. A search of thirteen published volumes turned up no matching estate for either of them.','hughston-license','license'],
  austin:['Martha Austin','Possible mother of John Huston','The 1740 license names Martha Austin. A will proved seventeen years earlier names a child Martha in the same county. Their identities remain to be linked.','austin-license','license'],
  francis:['Francis Austin','Martha’s possible father','Indexed as Frances Oosten / Austin, he named wife Mary and nine children. The list ends with Martha. The abstract says nothing about birth order or Mary’s maiden name.','austin-will','license']
}
const earlierYears={
  'paul-ohio':'About 1820',margaret:'Died 1861',daniel:'Age 49 in 1870','mary-ann':'Age 45 in 1870',
  'paul-sr':'1788–1850',naomi:'Married 1814',aquilla:'Age 54 in 1850',ann:'1803–1877',
  martin:'Postmaster in 1835',susanna:'Salem diary · 1829',brunner:'Left Hope in 1839',rominger:'Left Hope in 1839',
  waterford:'Will proved 1811',jane:'Died 1827',perine:'1773–1819','mary-howard':'1772–1834',
  benjamin:'1731–1781',dutton:'Age 29 in 1776',lemuel:'Will proved 1759',
  hughston:'License · 1740',austin:'License · 1740',francis:'Will proved 1723'
}
const earlierParents = {
  howard:[['paul-ohio','possible'],['margaret','possible']],
  sarah:[['daniel','possible'],['mary-ann','possible']],
  'paul-ohio':[['paul-sr','reported'],['naomi','reported']],
  'paul-sr':[['waterford','recorded'],['jane','possible']],
  margaret:[['aquilla','possible'],['ann','possible']],
  ann:[['perine','reported'],['mary-howard','reported']],
  'mary-howard':[['benjamin','possible'],['dutton','possible']],
  benjamin:[['lemuel','recorded']],
  'mary-ann':[['martin','recorded'],['susanna','recorded']],
  austin:[['francis','possible']]
}
// Each gap is a question for further research, with no parent connector.
const openLinks={waterford:['hughston','austin'],daniel:['brunner','rominger']}
const smithWarning='The link from this household to Dewey and Scott is still open. The 1900 census names Frank D., and Dewey’s obituary gives only his mother’s initials.'
branches.huston.note=smithWarning
const historicLinks={
  marriage:['Hamilton County · 1854 license index, p. 261','https://hcgsohio.org/upload/files/Local%20Records/Marriages%20and%20Divorces/HCGS-Marriages1808-1884-Brides-AbbreviatedIndex-H-K.pdf#page=261'],
  death:['Daily Evening Bulletin · July 29, 1861, p. 305','https://archive.org/details/vitalrecordsfrom1861daug/page/n618/mode/1up'],
  diary:['Salem diary · September 1829, p. 3873','https://archive.org/details/recordsofthemora08righ/page/3873/mode/1up'],
  migration:['Moravian records · March 1839, pp. 4509–4510','https://archive.org/details/recordsofthemora09smit/page/n165/mode/1up'],
  journey:['Martin’s letter · June 1844, p. 5126','https://archive.org/details/recordsofthemora10hami/page/5126/mode/1up'],
  indiana:['Indiana State Library · 1844 marriage index','https://digital.statelib.lib.in.us/legacy/search.aspx?index=3&search=Daniel+Bruner&type=7&results=1'],
  waterford:['John Huston’s will · File 2807 H, p. 200','https://archive.org/details/calendarofnewjer00unse_6/page/n205/mode/1up'],
  family:['Heuston family group sheets','https://www.heustonfamily.org'],
  newman:['Anne Arundel Gentry · pp. 295–302','https://archive.org/details/annearundelgentr00newm_0/page/n318/mode/1up']
}

// Dates for published facsimiles and abstracts refer to the original event.
// The source line identifies the edition. All scans retain the full page.
const studyPages = {
  'boarding':{
    place:'cincinnati', type:'Census', year:1850, title:'Margaret in a boarding house',
    source:'Cincinnati Ward 2, p. 286, lines 1–10',
    url:'https://archive.org/details/populationschedu0687unix/page/n296/mode/1up',
    note:'Margaret A. Jones, 16, appears on line 5. Aquilla is a produce dealer and Ann H. keeps the boarding house. Farther down the list, George C. Ferber’s occupation column reads “Gone to California.”',
    members:{"margaret":"Possible match · line 5","aquilla":"Line 1","ann":"Line 2"}
  },
  'pacific':{
    place:'sf', type:'Census', year:1860, title:'Three boys in San Francisco',
    source:'San Francisco, district 12, p. 200, lines 10–14',
    url:'https://archive.org/details/populationschedu067unit/page/n366/mode/1up',
    note:'Dwelling 1698 starts with Paul and Margaret A. Frank is five, Howard three and Horace one. Look down to line 29 for Hugh Hatton, a reporter for the Bulletin.',
    members:{"paul-ohio":"Line 10","margaret":"Line 11","howard":"Age 3 · likely match"}
  },
  'wayne':{
    place:'wayne', type:'Census', year:1870, title:'The boys turn up in Indiana',
    source:'Wayne Township, Wayne County, Indiana, p. 25, lines 33–40',
    url:'https://archive.org/details/populationschedu0371unit/page/n416/mode/1up',
    note:'Here the surname is Houston. Frank, Howard and Horace are each ten years older. The schedule also lists Anna, Paul, Mary and Grace. It gives no relationships.',
    members:{"howard":"Age 13 · likely match","paul-ohio":"Line 33"}
  },
  'milton':{
    place:'milton', type:'Census', year:1870, title:'The Jones household near Milton',
    source:'Washington Township, Wayne County, Indiana, p. 11, lines 32–34',
    url:'https://archive.org/details/populationschedu0371unit/page/n350/mode/1up',
    note:'Aquilla, Ann H. and Hannah appear together. The post office was Milton. Paul Houston’s household was in a different township in this same county.',
    members:{"aquilla":"Age 73","ann":"Age 67"}
  },
  'west-salem':{
    place:'westSalem', type:'Census', year:1860, title:'Daniel and Mary in West Salem',
    source:'Edwards County, Illinois, p. 94, dwelling 699',
    url:'https://archive.org/details/populationschedu176unit/page/n525/mode/1up',
    note:'Near the bottom of the page, Daniel is listed as a farmer, 38, and Mary as 33. Both were born in North Carolina. The household continues over the page.',
    members:{"daniel":"Farmer","mary-ann":"Listed as Mary"}
  },
  'west-children':{
    place:'westSalem', type:'Census', year:1860, title:'The Bruners across the page break',
    source:'Edwards County, Illinois, p. 95, continuation',
    url:'https://archive.org/details/populationschedu176unit/page/n526/mode/1up',
    note:'Keep reading at the top of the page. The family begun at dwelling 699 on page 94 continues here. These entries let us compare the same household ten years later.',
    focus:'daniel'
  },
  'bruner':{
    place:'westSalem', type:'Census', year:1870, title:'A farmer on the last line',
    source:'Salem Precinct, Edwards County, Illinois, p. 2, line 40',
    url:'https://archive.org/details/populationschedu0219unit/page/n119/mode/1up',
    note:'Daniel Bruner appears on the final line of the sheet, aged 49. To see who else lived in dwelling 14, turn to the next page.',
    members:{"daniel":"Line 40"}
  },
  'sarah-bruner':{
    place:'westSalem', type:'Census', year:1870, title:'Sarah, nine years old',
    source:'Salem Precinct, Edwards County, Illinois, p. 3, lines 1–8',
    url:'https://archive.org/details/populationschedu0219unit/page/n120/mode/1up',
    note:'Line 7 gives Sarah’s age and Illinois birthplace. Her middle initial looks like B or E. Compare it with Charlotte’s E on line 2. The sheet does not name Sarah’s parents.',
    members:{"sarah":"Possible match · line 7","mary-ann":"Line 1"}
  },
  'harford':{
    place:'harford', type:'Census', year:1776, title:'Two Mary Howards',
    source:'G. M. Brumbaugh, Maryland Records, vol. II (1915), p. 124. Facsimile of the 1776 return.',
    url:'https://archive.org/details/marylandrecordsc02brum/page/n145/mode/1up',
    note:'In the lower part of the right column, Benjamin Howard appears with Mary, 29, and another Mary, four. The younger Mary’s age fits the future Mrs. Perine. The return gives no relationships.',
    members:{"mary-howard":"Possible match · age 4","benjamin":"Age 44","dutton":"Listed as Mary · age 29"}
  },
  'austin-will':{
    place:'evesham', type:'Books', year:1723, title:'Nine children in an Evesham will',
    source:'New Jersey Archives, XXIII (1901), Calendar of Wills I, p. 347',
    url:'https://archive.org/details/calendarofnewjer00newj/page/n446/mode/1up',
    note:'Look for Oosten, Austin, Frances. The abstract names his wife Mary and lists nine children. Martha comes last. The list gives no birth order and does not identify Martha’s mother.',
    members:{"francis":"Will proved July 30","austin":"Possible match"}
  },
  'austin-license':{
    place:'burlington', type:'Books', year:1740, title:'The license under Austin',
    source:'New Jersey Archives, XXII (1900), Marriage Records, p. 16',
    url:'https://archive.org/details/marriagerecords00nelsgoog/page/n154/mode/1up',
    note:'The entry under Austin pairs Martha of Burlington County with John Hughston of Gloucester County. November 1 is the license date. The county pin represents Martha’s reported home.',
    members:{"austin":"Burlington County","hughston":"Gloucester County"}
  },
  'hughston-license':{
    place:'gloucester', type:'Books', year:1740, title:'The same license under Hughston',
    source:'New Jersey Archives, XXII (1900), Marriage Records, p. 188',
    url:'https://archive.org/details/marriagerecords00nelsgoog/page/n336/mode/1up',
    note:'Look under Hughston for the groom’s side of the same index entry. Both pages refer to one license. This pin represents John’s county.',
    members:{"hughston":"Gloucester County","austin":"Burlington County"}
  },
  'pacific-directory':{
    place:'sf', type:'Books', year:1860, title:'A carpenter on Pacific Street',
    source:'Langley, The San Francisco Directory (1860), p. 173',
    url:'https://archive.org/details/sanfranciscodire1860lang/page/173/mode/1up',
    note:'Find Paul Huston halfway down the right column. The directory calls him a carpenter. The census taker wrote laborer.',
    members:{"paul-ohio":"Carpenter"}
  },
  'leroy':{
    place:'sf', type:'Books', year:1861, title:'A new entry on Le Roy Place',
    source:'Langley, The San Francisco Directory (1861), p. 187',
    url:'https://archive.org/details/sanfranciscodire1861lang/page/187/mode/1up',
    note:'In the third entry on the left the name and trade are the same as in 1860. The address has changed.',
    members:{"paul-ohio":"Carpenter"}
  },
  'perrine':{
    place:'baltimore', type:'Books', year:1910, title:'The four daughters in the family book',
    source:'H. D. Perrine, Daniel Perrin and His Descendants (1910), p. 422',
    url:'https://archive.org/details/danielperrintheh1910perr/page/422/mode/1up',
    note:'Entry 4821 names Peter Perine and Mary Howard. Entry 4824 lists Ann’s marriage to Aquilla and four daughters. Margaret is missing. The map marks the Baltimore family described in the book, not a residence in 1910.',
    members:{"ann":"Entry 4824","aquilla":"Entry 4824","perine":"Entry 4821","mary-howard":"Entry 4821"}
  },
  'hope':{
    place:'hope', type:'Books', year:1835, title:'Postmaster at Hope',
    source:'U.S. Register, Post Office Department, Indiana, p. 256*',
    url:'https://www.govinfo.gov/content/pkg/GOVPUB-CS1-4582df0b6271fa68cb3e772aa19f3c24/pdf/GOVPUB-CS1-4582df0b6271fa68cb3e772aa19f3c24-2.pdf#page=256',
    note:'Look at the first row. Hope’s postmaster appears as Martin Houser, with compensation of $6.57.',
    members:{"martin":"Postmaster"}
  },
  'postmaster':{
    place:'hope', type:'Books', year:1843, title:'Hope, one row below Home',
    source:'U.S. Register, Post Office Department, Indiana, p. 516*',
    url:'https://www.govinfo.gov/content/pkg/GOVPUB-CS1-8d380dea383005f5e9ca98602a54a3e5/pdf/GOVPUB-CS1-8d380dea383005f5e9ca98602a54a3e5-2.pdf#page=516',
    note:'Near the bottom, look for Hope just below Home. Martin Houser’s row shows $65.04 in compensation.',
    members:{"martin":"Postmaster"}
  }
}
for(const [key,{place,members,focus,...r}] of Object.entries(studyPages)){
  records[key]=r
  recordFamilies[key]={branch:'huston',members,focus,context:focus?'Continuation of Daniel Bruner’s entry on the preceding page.':''}
}

Object.assign(stories,{
  west:{
    title:'Three boys, ten years apart',place:'San Francisco, California',years:'1860–1870',cover:'pacific',person:'howard',
    intro:'Frank was five, Howard three and Horace one. Ten years later the same three names appear in Indiana, each boy exactly ten years older.',
    body:[
      'The trail began with a neighbor. An 1860 directory put a carpenter named Paul Huston on Pacific Street. Three census pages past Peter Scully, another man from that street, the search reached dwelling 1698. Paul, Margaret and the three boys were there.',
      'The two older boys were born in Ohio. The youngest was born in California. Just four doors away, Hugh Hatton gave his occupation as “Reporter of Bulletin.” The next summer the Daily Evening Bulletin printed Margaret’s death notice.',
      'In Wayne Township in 1870, the enumerator spelled the name Houston. Anna, a younger Paul, Mary and Grace appear alongside the three boys. Both girls were born after Margaret died. Anna could be their mother, though this census records no relationships.',
      'In 1900 a medicine seller named Howard Huston in Smith Center gave Ohio as his birthplace. That fits the boy in both earlier households. One thing doesn’t fit. The form gives Maryland for both his parents. Margaret came from Maryland, but Paul’s earlier entries both say New Jersey.'
    ],
    images:['pacific','wayne','pacific-directory','leroy','smith'],links:[historicLinks.death,historicLinks.marriage]
  },
  salem:{
    title:'The girl on the next page',place:'West Salem, Illinois',years:'1829–1900',cover:'sarah-bruner',person:'sarah',
    intro:'Daniel Bruner was the last person on the census page. His household carried on over the page break. Seven lines down, there was Sarah.',
    body:[
      'In 1829 the congregation in Salem, North Carolina, prayed for Martin and Susanna Hauser and the four children they planned to take to Indiana. The diary names one of them Mary Ann Paulina. Martin later appears twice in the federal register as the postmaster of Hope.',
      'In 1839 another family made the journey to Hope, Indiana. The Moravian account names John Brunner and Anna Catharina Rominger but does not say whether Daniel went with them. A church register could settle that question.',
      'In May 1844 Martin traveled to Illinois with a man the church called Danl. Brunner. In August the Bartholomew County marriage index pairs Daniel Bruner and Mary Ann Houser. By 1860 a Daniel and Mary born in North Carolina were farming near West Salem, Illinois.',
      'In 1870 Sarah was nine. Try comparing the letter after her name with the E after Charlotte’s, five lines above. It might be E or B. Her age and Illinois birthplace fit Sarah B. Huston of Smith Center. So do the North Carolina birthplaces she gave for both parents in 1900.',
      'The 1870 sheet never says who Sarah’s parents were. A search of all 41 populated pages in that district in 1880 found no clear match. When the family left and where they went are still open questions.'
    ],
    images:['sarah-bruner','bruner','west-salem','west-children','hope','postmaster','smith'],
    links:[historicLinks.diary,historicLinks.migration,historicLinks.journey,historicLinks.indiana,
      ['1880 Salem Precinct · district 9','https://archive.org/details/10thcensus0204unit/page/n500/mode/1up']]
  },
  boardinghouse:{
    title:'A name missing from the family book',place:'Cincinnati, Ohio',years:'1776–1910',cover:'boarding',person:'margaret',
    intro:'The 1910 Perine genealogy gives Aquilla and Ann Jones four daughters. The 1850 census puts another young woman named Jones in their boarding house.',
    body:[
      'In the 1850 census Ann ran a boarding house and Aquilla dealt in produce. There on line five is Margaret A. Jones, sixteen and born in Maryland. Farther down the page, someone wrote “Gone to California” beside George C. Ferber’s name.',
      'In 1854 an Ohio marriage index pairs Margaret Jones with Paul Heuston. By 1860 a Maryland-born Margaret A. Huston was living with Paul in San Francisco. She was listed as thirty, four years older than the Cincinnati entry would suggest. The two Margarets could be the same woman. We still need a record naming her parents.',
      'The genealogy traces Ann to Baltimore potter Peter Perine and Mary Howard. Another book places Mary in the family of Benjamin Howard and Mary Dutton. A 1776 return for Harford County lists two Mary Howards, one twenty-nine and the other four.',
      'The younger Mary’s age fits Peter’s future wife. Two of their sons bore the names Benjamin Howard and Lemuel, names that also appear in the Howard family. The return itself gives no relationships.'
    ],
    images:['boarding','milton','perrine','harford'],links:[historicLinks.marriage,historicLinks.newman,historicLinks.death]
  },
  license:{
    title:'Two Marthas, seventeen years apart',place:'Evesham, New Jersey',years:'1723–1811',cover:'austin-will',person:'austin',
    intro:'A will names a child called Martha. Seventeen years later, a marriage license names a Martha Austin from the same county. Are they the same person?',
    body:[
      'The will is filed under “Oosten, Austin, Frances.” It names a wife, Mary, then nine children. Martha comes last on the list. That gives us neither her birth order nor the identity of her mother. The proposed connection to Mary Borton and the Bortons of Aynho still needs evidence.',
      'On November 1, 1740, John Hughston of Gloucester County and Martha Austin of Burlington County obtained a license. It appears twice in the printed index, once under each surname. Both entries describe the same event.',
      'Then comes John Huston of Waterford Township. His will names Jane as his wife and eight children, Paul among them. The inventory mentions a school room and a doctor’s room. January 7, 1811 is when the will was proved. His exact death date is unknown.',
      'Were the couple on the license his parents? A search across thirteen volumes of New Jersey will abstracts found no clear entry for either of them. A deed, a meeting record or a paper in John’s estate file could supply the missing link.'
    ],
    images:['austin-will','austin-license','hughston-license'],links:[historicLinks.waterford,historicLinks.family]
  }
})

const studySources={
  'paul-ohio':['marriage'],margaret:['marriage','death'],daniel:['indiana','journey'],
  'mary-ann':['diary','indiana'],martin:['diary','journey'],susanna:['diary'],
  brunner:['migration'],rominger:['migration'],waterford:['waterford'],jane:['waterford','family'],
  'paul-sr':['waterford','family'],naomi:['family'],lemuel:['newman'],benjamin:['newman'],
  dutton:['newman'],'mary-howard':['newman']
}
