const KEY = 'concordia-connect-demo-v4';
const assets = {
  campus: 'assets/campus.svg',
  eventConcert: 'assets/event-concert.svg',
  eventMileEnd: 'assets/event-mile-end.svg',
  eventHike: 'assets/event-hike.svg',
  eventStudy: 'assets/event-study.svg',
  avaEmma: 'assets/ava-emma.svg',
  avaDaniel: 'assets/ava-daniel.svg',
  avaSophie: 'assets/ava-sophie.svg',
  avaChloe: 'assets/ava-chloe.svg',
  avaLucas: 'assets/ava-lucas.svg',
  avaSophien: 'assets/ava-sophie-n.svg',
  avaMaya: 'assets/ava-maya.svg'
};

const TOUR_STEPS = [
  {
    view: 'home',
    selector: '#tourTopbar',
    sectionTag: 'Navigation',
    title: 'Four Streamlined Sections',
    desc: 'Jump effortlessly between Home, Post Board, Newsletter, and Profile from the top bar (or bottom dock on mobile), plus quick-search straight into active plans.'
  },
  {
    view: 'home',
    selector: '#tourHomeHero',
    sectionTag: 'Home',
    title: 'Your Campus Launchpad',
    desc: 'Start on Home to see trending campus posts, grab a random daily side quest, or jump straight into the Post Board and weekly Newsletter.'
  },
  {
    view: 'board',
    selector: '#tourBoardControls',
    sectionTag: 'Post Board',
    title: 'Filter, Search & Post Plans',
    desc: 'Filter student plans by Study, Social, Travel, or Other, search by course or neighborhood, and tap the composer bar to publish your own meetup in seconds.'
  },
  {
    view: 'board',
    selector: '#tourFirstPost',
    sectionTag: 'Post Board',
    title: 'Join Real Student Threads',
    desc: 'Every post card lets you like, share, and open the full comment thread to coordinate meetup times, locations, and group size.'
  },
  {
    view: 'newsletter',
    selector: '#tourFirstArticle',
    sectionTag: 'Newsletter',
    title: 'Full-Sized Newsletter Demos',
    desc: 'Each weekly edition features full-width article showcases with schedules, budgets, transit routes, and an option to expand every full article inline.'
  },
  {
    view: 'article',
    issueId: 'april-12',
    articleId: 'the-dears-concert',
    selector: '#tourArticleInteractive',
    sectionTag: 'Article Reader',
    title: 'Interactive Checklists & One-Click Plans',
    desc: 'Open any article for the complete magazine-style guide. Check off steps as you go, bookmark your favorites, or click “Plan this on the board” to pre-fill a Post Board invite.'
  },
  {
    view: 'profile',
    selector: '#tourProfileCard',
    sectionTag: 'Profile',
    title: 'Your Profile & Saved Reads',
    desc: 'Update your program, year, bio, and interests anytime—and revisit your bookmarked newsletter guides or replay this walkthrough whenever you like.'
  }
];

const seeded = {
  user: {
    name: 'Liam',
    year: '2nd year',
    program: 'Business',
    bio: 'Always planning the next trip. Looking for good people, local food, hikes and spontaneous city missions.',
    interests: ['Travel', 'Hiking', 'Good Food', 'Music'],
    email: 'liam@example.com'
  },
  onboardingStatus: 'unseen', // 'unseen' | 'skipped' | 'completed'
  activeView: 'home',
  activeIssueId: 'april-12',
  activeArticleId: 'the-dears-concert',
  newsletterExpanded: false,
  boardFilter: 'All',
  boardSearch: '',
  savedArticles: [],
  checkedSteps: {},
  posts: [
    {id:1,user:'Emma L.',avatar:'avaEmma',time:'21 min ago',location:'Loyola Campus',tag:'Social',text:'Anyone down to grab food at Mile End tonight? Looking for 2-3 people to tag along!',image:'eventMileEnd',likes:12,liked:false,comments:[{user:'Alex R.',avatar:'avaLucas',text:"I'm in! What time?"},{user:'Emma L.',avatar:'avaEmma',text:'Around 6:30? I’ll drop the exact spot in the comments once we have a few people.'}]},
    {id:2,user:'Daniel K.',avatar:'avaDaniel',time:'34 min ago',location:'Downtown',tag:'Study',text:'Study group for COMM214 this week? Looking for people who actually want to prepare (not just last minute 😅).',likes:8,liked:false,comments:[{user:'Maya',avatar:'avaMaya',text:'Yes please — Tuesday evening works for me.'}]},
    {id:3,user:'Sophie M.',avatar:'avaSophie',time:'48 min ago',location:'McGill/Concordia',tag:'Travel',text:'Heading to Old Montreal this Saturday around 11am. Anyone want to explore and grab coffee?',likes:15,liked:false,comments:[{user:'Lucas',avatar:'avaLucas',text:'I can join around noon!'}]},
    {id:4,user:'Lucas P.',avatar:'avaLucas',time:'1 hr ago',location:'SGW Campus',tag:'Other',text:'Looking for a couple people to try the new board game café after class. Zero experience required.',likes:6,liked:false,comments:[]},
    {id:5,user:'Maya R.',avatar:'avaMaya',time:'2 hrs ago',location:'Downtown',tag:'Social',text:'Anyone heading to the Friday student concert? I have two friends going and we’re happy to have a bigger group.',likes:10,liked:false,comments:[]},
    {id:6,user:'Chloe A.',avatar:'avaChloe',time:'3 hrs ago',location:'Mount Royal',tag:'Travel',text:'Sunrise hike this Sunday. Public transit from downtown. Coffee after. Who is brave?',image:'eventHike',likes:19,liked:false,comments:[{user:'Sophie M.',avatar:'avaSophie',text:'This sounds very on-brand for me 😂'}]}
  ],
  issues: [
    {
      id: 'april-12',
      title: 'This Week at Concordia',
      date: 'Apr 12, 2026',
      hero: 'Newsletter #08',
      intro: 'Your weekly guide to events, food, study tips and more around Concordia — complete with full routes, timelines and plans you can copy straight to the board.',
      articles: [
        {
          id: 'the-dears-concert',
          category: 'Live Music',
          author: 'Maya R. · Campus Culture',
          readTime: '4 min read',
          title: 'Free Concert: The Dears',
          subtitle: 'How to turn a free student-ID show at Place des Arts into an effortless Saturday night with people from campus.',
          meta: 'Sat, Apr 12 · 7:00 PM',
          location: 'Place des Arts · Free with student ID',
          cost: 'Free w/ Concordia ID',
          transit: 'Green Line from Guy-Concordia → Place-des-Arts (10 min)',
          image: 'eventConcert',
          imageCaption: 'Doors open at 6:15 PM at the Place des Arts Esplanade entrance.',
          body: 'A low-cost Saturday night option that still feels like a real night out. Meet friends downtown, grab a quick bite before doors, then walk over together. The student rate makes this an easy group plan without overthinking it.',
          sections: [
            {
              heading: 'Why this show works so well for a student group',
              paragraphs: [
                'Most weekend plans stall for two reasons: the ticket price feels steep, or nobody wants to coordinate three different neighborhoods. This Saturday solves both. Montreal indie staples The Dears are playing a student-access showcase right at Place des Arts, meaning anyone with a valid Concordia card gets in free at the door on a first-come basis.',
                'Because there is zero ticket commitment up front, it is one of the easiest plans to invite newer acquaintances to. You can meet near campus, ride the Green Line together for four stops, and still have a packed Saturday night without spending $50 before the opener even finishes.'
              ]
            },
            {
              heading: 'The pre-show dinner strategy',
              paragraphs: [
                'Doors open at 6:15 PM and student-ID wristbands tend to move quickly once the clock passes 6:30 PM. Instead of sitting down at a slow full-service restaurant, meet around 5:15 PM near Chinatown or Saint-Laurent for fast noodles, dumplings, or a quick banh mi.',
                'That gives your group 45 minutes to eat and talk while it is still quiet, followed by a five-minute walk to the venue with plenty of buffer to clear bag check and claim a spot with good sightlines.'
              ]
            },
            {
              heading: 'Where to stand and what to do after',
              paragraphs: [
                'Aim for the middle-left section just ahead of the soundboard—the acoustics stay crisp and you are not squeezed against the exit corridor. Bring a light layer you can tie around your waist so you can skip the coat-check line when the set wraps around 9:45 PM.',
                'If the group still has energy afterward, Sainte-Catherine and Saint-Laurent have plenty of late-night dessert and café spots within a ten-minute walk where everyone can debrief before catching the metro home.'
              ]
            }
          ],
          pullQuote: 'A free student-ID concert removes the biggest barrier to saying yes—all you need is a clear meetup time and a metro stop.',
          highlights: [
            {label:'5:15 PM · Meet at Guy-Concordia',detail:'Gather by the Saint-Mathieu exit so nobody gets lost in the crowd.'},
            {label:'5:30 PM · Quick bite near Place-des-Arts',detail:'Grab dumplings or sandwiches within a 5-minute walk of the venue.'},
            {label:'6:20 PM · Line up with student ID',detail:'Have your physical Concordia card ready at the student desk.'},
            {label:'7:00 PM · Showtime',detail:'Catch the opener and settle near the soundboard for the best sound.'}
          ],
          cta: 'Plan this concert on the board',
          boardDraft: {
            tag: 'Social',
            location: 'Place des Arts',
            text: 'Heading to the free student-ID concert (The Dears) at Place des Arts this Saturday! Meeting at Guy-Concordia at 5:15 PM for a quick bite before doors—who wants to join?'
          }
        },
        {
          id: 'mile-end-food-crawl',
          category: 'Food Guide',
          author: 'Emma L. · Local Eats',
          readTime: '5 min read',
          title: 'Mile End Food Crawl',
          subtitle: 'Three classic stops, one shared budget, and an easy afternoon loop through Montreal’s best snack neighborhood.',
          meta: 'Sat, Apr 12 · 12:00 PM',
          location: 'Mile End · Saint-Viateur & Fairmount',
          cost: '$14–$18 per person (shared)',
          transit: 'Bus 80 North from Parc / Place-des-Arts (18 min)',
          image: 'eventMileEnd',
          imageCaption: 'Walking loop covers roughly 1.4 km across Saint-Viateur, Fairmount, and Saint-Laurent.',
          body: 'Pick three stops, share everything and keep the afternoon moving. Start with coffee, hit one classic bakery, then finish with a cheap plate or sandwich. Bring a friend and use the board to grow the group.',
          sections: [
            {
              heading: 'The golden rule of a food crawl: split everything',
              paragraphs: [
                'Going to one sit-down spot locks you into one dish and one seat for two hours. A crawl flips the format: with three to five people, everyone chips in a few dollars at each stop, splits fresh items four ways, and gets to try way more without blowing a student grocery budget.',
                'Mile End is built for this. Every stop sits within a few blocks of the next, and there are benches and pocket parks scattered along the route whenever the group wants to pause and eat.'
              ]
            },
            {
              heading: 'Stop 1 & 2: Espresso first, warm bagels second',
              paragraphs: [
                'Kick off around noon on Saint-Viateur with a small espresso or iced cortado at a standing-room Italian café—keeping drinks quick sets a fun, mobile pace for the afternoon. Walk three minutes down the block for a bag of fresh sesame bagels straight out of the wood-fired oven.',
                'Pro tip: grab a small tub of cream cheese from the neighbouring dépanneur or eat them plain while they are still steaming hot. Warm sesame bagels barely need anything else.'
              ]
            },
            {
              heading: 'Stop 3: Savoury anchor & sweet finale',
              paragraphs: [
                'Head toward Fairmount or Saint-Laurent for the main bite—a shared stack of gnocchi in paper tubs, a classic deli sandwich, or falafel plates that are easy to split outdoors. Wrap up with a bakery pastry or a scoop of ice cream depending on the April weather.',
                'By 2:30 PM you have walked nearly two kilometres, tried four local staples, and had an entire afternoon of natural conversation without a single awkward silence.'
              ]
            }
          ],
          pullQuote: 'Bring a tote bag, a few napkins, and cash or tap ready—sharing half a dozen small bites beats one pricey entrée every time.',
          highlights: [
            {label:'Stop 1 · Standing espresso on Saint-Viateur',detail:'Start light at 12:00 PM to wake up and meet the group.'},
            {label:'Stop 2 · Fresh wood-fired bagels',detail:'Split a half-dozen warm sesame bagels right on the sidewalk.'},
            {label:'Stop 3 · Paper-tub gnocchi or sandwiches',detail:'Anchor the crawl with something warm and easy to share.'},
            {label:'Bonus Stop · Local bakery pastry',detail:'Grab cannoli or a tart to finish before heading back downtown.'}
          ],
          cta: 'Start a Mile End crawl post',
          boardDraft: {
            tag: 'Social',
            location: 'Mile End',
            text: 'Doing the 3-stop Mile End food crawl this Saturday at noon (coffee, warm bagels, and shared lunch). Looking for 3-4 people to split plates with!'
          }
        },
        {
          id: 'study-tips-finals',
          category: 'Academics',
          author: 'Daniel K. · JMSB Contributor',
          readTime: '4 min read',
          title: 'Study Tips for Finals',
          subtitle: 'Replace passive rereading with a repeatable two-pass retrieval system built for exam week at Webster Library.',
          meta: 'Tue, Apr 15 · 6:00 PM',
          location: 'Webster Library · Study Workshop',
          cost: 'Free · Open to all faculties',
          transit: 'LB Building · Direct underground access from Guy-Concordia',
          image: 'eventStudy',
          imageCaption: 'Focus blocks work best on the quiet upper floors or in pre-booked group study rooms.',
          body: 'Try a two-pass review: first, build a one-page topic map from memory. Second, quiz yourself with short scenario questions. Put your phone in another room for 30-minute focused blocks.',
          sections: [
            {
              heading: 'Why highlighting feels productive (and why it fails)',
              paragraphs: [
                'When finals hit, the default reflex is to reopen slide decks, highlight key lines, and convince yourself that recognizing a paragraph means you know it. Recognition is not recall. Under exam pressure, you need to pull concepts out of a blank page without prompts.',
                'A two-pass system forces active recall early—while you still have time to fix weak chapters instead of discovering them at midnight the night before the exam.'
              ]
            },
            {
              heading: 'Pass 1: The blank-page topic map (20 minutes)',
              paragraphs: [
                'Close your laptop and flip your notes face down. Take a single sheet of paper and write down every major concept, formula, or framework from one chapter purely from memory. Draw arrows showing how they connect.',
                'Only after you hit a wall do you open your notes—using a different color pen to fill in everything you missed. Those colored gaps immediately become your priority list for the next hour.'
              ]
            },
            {
              heading: 'Pass 2: Short scenario drills with a study partner',
              paragraphs: [
                'Turn your colored gaps into five quick "what happens if..." questions. Trade questions with a classmate for 25 minutes, explaining answers out loud in plain English. If you cannot explain a formula or case without reading a slide, flag it for one more round tomorrow.',
                'Pair this with strict 30-minute phone-away sprints followed by a real 5-minute walk away from your desk so your attention does not collapse by hour three.'
              ]
            }
          ],
          pullQuote: 'Thirty minutes of struggling to recall from a blank page beats three hours of peacefully rereading your own notes.',
          highlights: [
            {label:'Step 1 · Book a study room or quiet desk',detail:'Lock in a 2-hour window so you are not wandering floors looking for plugs.'},
            {label:'Step 2 · Run a 20-min blank-page dump',detail:'Map one entire chapter from memory before touching your slides.'},
            {label:'Step 3 · Highlight only what you forgot',detail:'Use a second ink color to expose exact exam blind spots.'},
            {label:'Step 4 · Teach one concept out loud',detail:'Trade 5 scenario questions with a study buddy before wrapping up.'}
          ],
          cta: 'Find a finals study group',
          boardDraft: {
            tag: 'Study',
            location: 'Webster Library',
            text: 'Running a structured two-pass finals study session (30-min phone-away blocks + practice questions) at Webster Library Tuesday evening. Anyone want to join?'
          }
        },
        {
          id: 'montreal-hiking-meetup',
          category: 'Outdoors',
          author: 'Chloe A. · Outdoors Lead',
          readTime: '4 min read',
          title: 'Montreal Hiking Meetup',
          subtitle: 'A transit-friendly Sunday morning loop up Mount Royal with a conversational pace and coffee waiting at the bottom.',
          meta: 'Sun, Apr 13 · 9:00 AM',
          location: 'Mount Royal Park · Peel Entrance',
          cost: 'Free (+ optional coffee after)',
          transit: '10-minute walk up Peel St from Peel or Guy-Concordia Metro',
          image: 'eventHike',
          imageCaption: 'Morning light at the Kondiaronk Belvedere before the weekend crowds arrive.',
          body: 'Meet at the base and keep the pace friendly. Bring water, a snack and shoes with grip. The route is flexible, and the point is to talk while walking, not race to the top.',
          sections: [
            {
              heading: 'Why walking beats sitting across a table',
              paragraphs: [
                'Meeting new people can feel stiff when you are sitting directly across from each other waiting for the next question. Walking side by side on a trail completely removes that pressure—conversations flow naturally, people rotate between sub-groups, and the scenery gives everyone something easy to react to.',
                'Mount Royal is unbeatable for Concordia students because you do not need a car, specialized gear, or a full day off. You can be back downtown with a coffee in hand before noon.'
              ]
            },
            {
              heading: 'The route: Peel steps to Belvedere and Beaver Lake',
              paragraphs: [
                'We start at the Peel entrance at 9:00 AM sharp, climbing the main gravel switchbacks rather than sprinting straight up the stairs so everyone stays comfortable talking. After a 15-minute water and photo break at the Kondiaronk Belvedere overlook, the group loops past Beaver Lake before descending via the wooded Olmsted Trail.',
                'Total distance sits around 5.5 km at an easy conversational pace—roughly 90 minutes with stops.'
              ]
            },
            {
              heading: 'What to pack for April trail conditions',
              paragraphs: [
                'Spring on Mount Royal can switch from sunny pavement to muddy shaded trails in fifty metres. Wear sneakers or trail shoes with decent grip that you do not mind getting dusty, bring a refillable water bottle, and layer a light windbreaker over a hoodie for the breeze at the lookout.',
                'After we reach the base around 10:45 AM, anyone who wants to stick around walks five minutes down toward Milton-Parc or Peel for hot drinks and pastries.'
              ]
            }
          ],
          pullQuote: 'The pace rule is simple: if you cannot hold a conversation while climbing, we slow down.',
          highlights: [
            {label:'9:00 AM · Meet at Peel Park Entrance',detail:'Wait near the trail map kiosk; group departs at 9:10 AM.'},
            {label:'9:45 AM · Kondiaronk Belvedere break',detail:'Water, snacks, and panoramic downtown views.'},
            {label:'10:15 AM · Olmsted Trail descent',detail:'Wider gravel paths ideal for chatting on the way down.'},
            {label:'10:45 AM · Optional post-hike coffee',detail:'Warm up together at a café near downtown.'}
          ],
          cta: 'Post a Mount Royal hike',
          boardDraft: {
            tag: 'Travel',
            location: 'Mount Royal Park',
            text: 'Organizing a relaxed Sunday 9 AM Mount Royal hike from the Peel entrance—easy pace, Belvedere lookout, and coffee after. Drop a comment if you’re in!'
          }
        }
      ]
    },
    {
      id: 'april-05',
      title: 'Weekend Mode: Montreal Edition',
      date: 'Apr 5, 2026',
      hero: 'Newsletter #07',
      intro: 'A packed but practical weekend playbook for students who want to get out of the house without draining their bank account.',
      articles: [
        {
          id: 'five-dollar-breakfast',
          category: 'Budget Mission',
          author: 'Sophie M. · City Guide',
          readTime: '4 min read',
          title: 'Five-Dollar Breakfast Mission',
          subtitle: 'Start with a tiny-budget breakfast near Atwater and turn a quiet Saturday morning into a scenic canal walk.',
          meta: 'Sat, Apr 5 · 10:00 AM',
          location: 'Atwater Market → Griffintown',
          cost: 'Under $6 total',
          transit: 'Green Line to Lionel-Groulx (6 min from Guy-Concordia)',
          image: 'eventMileEnd',
          imageCaption: 'The Lachine Canal path links Atwater Market straight toward Griffintown and Old Port.',
          body: 'Start with the cheapest breakfast you can find, then walk south and see how far you get before lunch. The goal is to make a full morning out of a tiny budget.',
          sections: [
            {
              heading: 'Turning a tiny budget into a game',
              paragraphs: [
                'Weekend brunch in Montreal can quietly turn into a $32 bill once you add coffee, tax, and tip. Instead of skipping mornings out altogether, set a strict $5–$6 cap and treat the morning like a mini urban exploration challenge.',
                'Atwater Market is the ideal launchpad. Grab a fresh bakery croissant, a Portuguese tart, or a hot market pastry right as the stalls open, and pair it with a thermos coffee from home or a basic drip cup.'
              ]
            },
            {
              heading: 'The Lachine Canal stretch',
              paragraphs: [
                'Walk straight out the south side of the market onto the Lachine Canal bike and pedestrian path heading east toward Griffintown. Even in early spring, the canal bridges, industrial brick lofts, and open water make the route feel like a completely different city from downtown.',
                'Set a relaxed 45-minute timer: see how many bridges you cross, stop to people-watch near the locks, and decide as a group whether to keep going all the way to the Old Port or cut up Peel back toward Concordia.'
              ]
            },
            {
              heading: 'Why low-stakes mornings work best',
              paragraphs: [
                'Because nobody is rushing to make a reservation or splitting a complicated bill, the whole morning stays unhurried. You get fresh air, sunlight, and two hours of real time outside your apartment for less than the price of a single fancy latte.'
              ]
            }
          ],
          pullQuote: 'A $5 cap forces creativity—and somehow the best Saturday mornings are almost always the cheapest ones.',
          highlights: [
            {label:'10:00 AM · Meet at Lionel-Groulx Metro',detail:'Short 5-minute walk straight down to Atwater Market.'},
            {label:'10:15 AM · Pick your under-$5 breakfast',detail:'Bakery pastries, fresh fruit, or warm market buns.'},
            {label:'10:35 AM · Walk east along Lachine Canal',detail:'Flat, scenic path all the way past Griffintown.'},
            {label:'11:45 AM · Optional Old Port finish',detail:'Hop on the Orange Line back or grab lunch nearby.'}
          ],
          cta: 'Launch a budget breakfast walk',
          boardDraft: {
            tag: 'Travel',
            location: 'Atwater → Griffintown',
            text: 'Trying the $5 breakfast mission this Saturday at 10 AM: cheap bakery pick at Atwater Market followed by a Lachine Canal walk toward Griffintown. Who’s down?'
          }
        },
        {
          id: 'campus-club-speed-run',
          category: 'Campus Life',
          author: 'Lucas P. · Student Orgs',
          readTime: '3 min read',
          title: 'Campus Club Speed-Run',
          subtitle: 'How to audit three Concordia student clubs in 45 minutes and actually find one worth showing up to.',
          meta: 'Fri, Apr 4 · 4:00 PM',
          location: 'SGW Campus · Hall & EV Buildings',
          cost: 'Free',
          transit: 'Guy-Concordia Metro · Direct tunnel to Hall Building',
          image: 'eventConcert',
          imageCaption: 'Hall Building mezzanine and student club tables during afternoon tabling hours.',
          body: 'Give yourself 45 minutes to visit three club booths. Ask what they actually do, when they meet and whether they welcome beginners. Then follow up with one person you clicked with.',
          sections: [
            {
              heading: 'Stop signing up for 12 email lists you will mute',
              paragraphs: [
                'Almost every student makes the same mistake at club fairs: writing their email on ten clipboards, getting flooded with newsletters two weeks later, and never attending a single event. A 45-minute speed-run fixes that by focusing on quality over volume.',
                'Pick three very different categories before you walk in—for example, one career or academic society, one hobby or sports group, and one completely random wildcard you would never normally try.'
              ]
            },
            {
              heading: 'Three questions that tell you everything',
              paragraphs: [
                'Skip "so what is your club about?" and ask three sharper questions instead: What is the very next event on your calendar? Do beginners usually show up alone? And how often do members actually hang out outside meetings?',
                'You can tell within ninety seconds whether a club is active and welcoming or mostly running on autopilot.'
              ]
            },
            {
              heading: 'Lock in one event before you leave the building',
              paragraphs: [
                'Before walking out of Hall Building, pick your top one out of the three, put their next meetup straight into your calendar, and bring one friend from the Post Board if going solo feels daunting. Showing up once breaks 90% of the friction.'
              ]
            }
          ],
          pullQuote: 'Joining one active club you genuinely attend beats signing up for ten mailing lists every semester.',
          highlights: [
            {label:'Pick 3 target categories',detail:'1 academic, 1 hobby/active, 1 wildcard club.'},
            {label:'Ask the 3 quick filter questions',detail:'Next event date, beginner-friendliness, and meeting cadence.'},
            {label:'Put one date in your calendar',detail:'Commit to showing up to a single intro session next week.'},
            {label:'Bring a plus-one from the board',detail:'Invite someone else who wants to test a new club too.'}
          ],
          cta: 'Find a club speed-run buddy',
          boardDraft: {
            tag: 'Other',
            location: 'SGW Campus · Hall Building',
            text: 'Doing a 45-minute campus club speed-run at Hall Building Friday at 4 PM to check out 3 student clubs. Want to tag along so neither of us goes solo?'
          }
        },
        {
          id: 'no-cram-study-session',
          category: 'Academics',
          author: 'Daniel K. · JMSB Contributor',
          readTime: '4 min read',
          title: 'The No-Cram Study Session',
          subtitle: 'A three-block Sunday afternoon framework designed to kill exam guilt and still protect your evening.',
          meta: 'Sun, Apr 6 · 2:00 PM',
          location: 'Webster Library · 3 × 30-min blocks',
          cost: 'Free',
          transit: 'LB Building · Guy-Concordia Metro',
          image: 'eventStudy',
          imageCaption: 'Short, timed study blocks consistently outperform open-ended 6-hour library marathons.',
          body: 'Pick the most confusing topic first. Explain it out loud without notes, then fill the gaps. Repeat twice more. The goal is retrieval, not pretty notes.',
          sections: [
            {
              heading: 'Start with the ugliest topic first',
              paragraphs: [
                'When you have an open Sunday afternoon, it is tempting to spend the first hour color-coding easy chapters you already understand. Flip it: put the single hardest lecture or problem set into Block 1 while your brain is freshest.',
                'Even thirty honest minutes on your toughest topic removes the background anxiety that normally ruins the rest of your weekend.'
              ]
            },
            {
              heading: 'The 3 × 30 architecture',
              paragraphs: [
                'Run three strict 30-minute sprints separated by 10-minute breaks where you stand up and walk away from your screen. Block 1 is diagnostic (attempt problems cold). Block 2 is targeted repair (review only the errors). Block 3 is synthesis (summarize the key rules in five bullet points without peeking).',
                'Total elapsed time is just under two hours—short enough to stay intense, long enough to make measurable progress.'
              ]
            },
            {
              heading: 'End on a hard stop',
              paragraphs: [
                'Schedule something real right at 4:00 PM—coffee, groceries, the gym, or a walk. A real deadline keeps you focused during the blocks and ensures you actually recharge afterward instead of half-studying until 11 PM.'
              ]
            }
          ],
          pullQuote: 'A hard stop at 4:00 PM is the secret weapon—knowing you get your evening back makes the three blocks twice as sharp.',
          highlights: [
            {label:'2:00 PM · Block 1 (Hardest topic cold)',detail:'Attempt practice questions without opening notes.'},
            {label:'2:40 PM · Block 2 (Targeted fixes)',detail:'Review only the exact steps where you got stuck.'},
            {label:'3:20 PM · Block 3 (5-bullet summary)',detail:'Write a cheat sheet from memory to lock in retention.'},
            {label:'4:00 PM · Hard stop & reward',detail:'Close the laptop and grab coffee or head out.'}
          ],
          cta: 'Start a Sunday study sprint',
          boardDraft: {
            tag: 'Study',
            location: 'Webster Library',
            text: 'Doing a focused 3 × 30-minute no-cram study sprint Sunday from 2 to 4 PM at Webster Library, then grabbing coffee right after. Join for all 3 blocks!'
          }
        }
      ]
    },
    {
      id: 'march-29',
      title: 'New Friends Without the Awkwardness',
      date: 'Mar 29, 2026',
      hero: 'Newsletter #06',
      intro: 'Three practical playbooks to turn “we should hang out sometime” into real, low-pressure plans around Montreal.',
      articles: [
        {
          id: 'make-the-tiny-plan',
          category: 'Social Guide',
          author: 'Sophie M. · Community',
          readTime: '3 min read',
          title: 'Make the Tiny Plan',
          subtitle: 'Why a 20-minute coffee invite with a real time and place gets five times more yeses than “let’s hang out soon.”',
          meta: 'Any day · 10–30 minutes',
          location: 'Concordia SGW & Loyola',
          cost: 'Free – $5',
          transit: 'Right between classes on campus',
          image: 'eventHike',
          imageCaption: 'Low-commitment daytime plans take the pressure off everyone’s schedule.',
          body: 'Instead of asking someone to hang out “sometime”, pick a place and a window. “Coffee at 3 near Guy?” is much easier to answer than “we should hang out.”',
          sections: [
            {
              heading: 'Vague plans create invisible homework',
              paragraphs: [
                'When someone says "we should totally hang out sometime," both people mean well—and then nobody follows up because turning "sometime" into a date, time, budget, and location feels like scheduling a corporate summit.',
                'A tiny plan removes all the negotiation. By proposing one specific 30-minute window and one easy spot right near campus, the other person only has to answer yes or suggest a different afternoon.'
              ]
            },
            {
              heading: 'The 3-part tiny plan formula',
              paragraphs: [
                'Every great invite has three ingredients: a clear activity, a built-in end time, and a familiar landmark. For example: "Grabbing coffee on Mackay after our 2:30 class—want to join for 20 minutes?"',
                'The built-in end time is magic. Even busy or shy students feel comfortable saying yes when they know it is a quick, zero-pressure stop.'
              ]
            },
            {
              heading: 'Upgrade only after the first hang goes well',
              paragraphs: [
                'Once you have had one easy 20-minute coffee or walk between classes, upgrading to a weekend food crawl, hike, or study group feels completely natural. Start tiny to build momentum.'
              ]
            }
          ],
          pullQuote: 'Specificity is kindness: “Coffee at 3 near Guy?” is effortless to answer; “Let’s hang out sometime” quietly dies in the hallway.',
          highlights: [
            {label:'Pick one concrete window',detail:'Anchor it right before or after a class you already share.'},
            {label:'Keep it under 30 minutes',detail:'Coffee, a campus walk, or grabbing a quick snack.'},
            {label:'Name the exact spot',detail:'Eliminate back-and-forth debating where to meet.'},
            {label:'Give an easy out',detail:'“No worries at all if you’re swamped this week!”'}
          ],
          cta: 'Post a tiny plan on the board',
          boardDraft: {
            tag: 'Social',
            location: 'Near Guy-Concordia',
            text: 'Quick 30-minute coffee break near Mackay St at 3:00 PM today between classes—anyone around SGW want to join?'
          }
        },
        {
          id: 'use-a-shared-activity',
          category: 'Social Guide',
          author: 'Maya R. · Campus Culture',
          readTime: '4 min read',
          title: 'Use a Shared Activity',
          subtitle: 'Give the hangout a built-in focal point so nobody feels like they are stuck in a job interview.',
          meta: 'Weekend idea · 1–2 hours',
          location: 'Across Montreal',
          cost: 'Free – $15',
          transit: 'Accessible via STM Metro',
          image: 'eventConcert',
          imageCaption: 'Board games, markets, concerts, and walks keep conversation relaxed and organic.',
          body: 'A walk, study session, food crawl or pickup game gives the conversation something to do. You do not need a perfect first impression — you just need a shared reason to be there.',
          sections: [
            {
              heading: 'Why activity-first plans beat small talk',
              paragraphs: [
                'Meeting someone new with nothing to do puts 100% of the weight on nonstop conversation. The second a pause hits, both people feel awkward. Put an activity in the middle—a board game café, a thrift-store loop, a pickup game, or a study sprint—and pauses disappear.',
                'You naturally talk about the game, the music, the neighborhood, or the exam, and deeper conversation emerges organically around it.'
              ]
            },
            {
              heading: 'Four fail-safe Montreal activities for new groups',
              paragraphs: [
                '1. Board game cafés near Saint-Denis or downtown: easy rules, lots of laughs, zero awkwardness. 2. Thrift and vinyl browsing on Mont-Royal or Saint-Laurent: everyone reacts to weird finds. 3. A 60-minute pickup basketball or bouldering session: high energy and instant camaraderie. 4. Neighborhood food crawls: shared plates turn strangers into teammates fast.'
              ]
            },
            {
              heading: 'Aim for 3 to 5 people when possible',
              paragraphs: [
                'Small groups of three to five hit the sweet spot—big enough that no single person has to carry the conversation, small enough that everyone actually gets to know each other. Post the activity on the Post Board and cap it once a few people chime in.'
              ]
            }
          ],
          pullQuote: 'You do not need to be the most extroverted person in the room—you just need to pick an activity that gives everyone something fun to react to.',
          highlights: [
            {label:'Choose a focal point',detail:'Games, thrift shops, hiking, live music, or food stops.'},
            {label:'Target 3–5 people',detail:'Removes one-on-one pressure while staying personal.'},
            {label:'State the vibe clearly',detail:'Mention “beginners welcome” or “chill pace” in your post.'},
            {label:'Snap one group moment',detail:'Gives everyone an easy reason to stay in touch afterward.'}
          ],
          cta: 'Browse or post an activity',
          boardDraft: {
            tag: 'Social',
            location: 'Downtown Montreal',
            text: 'Looking for 3-4 people for a chill board game café run after class this Thursday—zero experience needed, just good vibes!'
          }
        },
        {
          id: 'follow-up-while-fresh',
          category: 'Social Guide',
          author: 'Chloe A. · Community',
          readTime: '3 min read',
          title: 'Follow Up While the Moment Is Fresh',
          subtitle: 'The 24-hour habit that keeps great campus conversations from fading out by next semester.',
          meta: 'Best within 24 hours',
          location: 'Post Board & Campus',
          cost: 'Free',
          transit: 'Takes 60 seconds from anywhere',
          image: 'eventStudy',
          imageCaption: 'A quick follow-up while the shared memory is still fresh makes round two effortless.',
          body: 'Follow up with one concrete detail after meeting someone: where, when, and what you are doing next. It turns a good interaction into a real plan before everyone gets busy again.',
          sections: [
            {
              heading: 'Why waiting a week makes things weirdly harder',
              paragraphs: [
                'Right after a great study session, club meetup, or board hangout, the social momentum is at its peak. Wait ten days and suddenly reaching out feels formal or out of the blue. The easiest time to lock in hangout #2 is within 24 hours of hangout #1.',
                'It does not have to be dramatic—just reference one moment you laughed about and float the next concrete idea.'
              ]
            },
            {
              heading: 'Keep your follow-up simple and concrete',
              paragraphs: [
                'Try a two-sentence note or board comment: "That Mile End bagel stop was elite—I’m putting together a Mount Royal walk next Sunday at 9 if you want to join." One callback to what worked, one specific next plan.',
                'Even if they cannot make that exact day, you have signaled genuine interest and kept the door wide open.'
              ]
            },
            {
              heading: 'Build a repeatable campus rhythm',
              paragraphs: [
                'Friendships rarely form from one epic night; they form from showing up to the same kinds of small plans two or three times in a month. Post what you are already doing—studying, grabbing lunch, going to a concert—and let the right people keep opting in.'
              ]
            }
          ],
          pullQuote: 'Friendship is mostly just repetition: one good hangout followed by one concrete invite within 24 hours.',
          highlights: [
            {label:'Send a note within 24 hours',detail:'Strike while the shared context is still fresh.'},
            {label:'Include one specific callback',detail:'Mention a joke, coffee spot, or class topic you bonded over.'},
            {label:'Float one concrete next plan',detail:'Share a real day, time, and activity.'},
            {label:'Post it on the Post Board',detail:'Invite the rest of the group to keep the momentum alive.'}
          ],
          cta: 'Create a follow-up plan on the board',
          boardDraft: {
            tag: 'Social',
            location: 'SGW Campus',
            text: 'Had a great time meeting people from the board last week—anyone up for round two this Friday afternoon? Thinking coffee or a quick walk downtown.'
          }
        }
      ]
    }
  ]
};

const VALID_VIEWS = ['home', 'board', 'newsletter', 'article', 'profile'];
let state = loadState();
const app = document.getElementById('app');
const modalRoot = document.getElementById('modalRoot');
const toastRoot = document.getElementById('toastRoot');

const obBackdrop = document.getElementById('obBackdrop');
const obStepWelcome = document.getElementById('obStepWelcome');
const obStepComplete = document.getElementById('obStepComplete');
const obTourLayer = document.getElementById('obTourLayer');
const obBlurTop = document.getElementById('obBlurTop');
const obBlurBottom = document.getElementById('obBlurBottom');
const obBlurLeft = document.getElementById('obBlurLeft');
const obBlurRight = document.getElementById('obBlurRight');
const obSpotlight = document.getElementById('obSpotlight');
const obTooltip = document.getElementById('obTooltip');

let isTourActive = false;
let activeTourIndex = 0;
let spotlightRafId = null;

function loadState(){
  try{
    const saved = JSON.parse(localStorage.getItem(KEY));
    if(!saved) return structuredClone(seeded);
    const merged = {
      ...structuredClone(seeded),
      ...saved,
      savedArticles: Array.isArray(saved.savedArticles) ? saved.savedArticles : [],
      checkedSteps: saved.checkedSteps && typeof saved.checkedSteps === 'object' ? saved.checkedSteps : {}
    };
    if(!VALID_VIEWS.includes(merged.activeView)) merged.activeView = 'home';
    return merged;
  }catch(e){
    return structuredClone(seeded);
  }
}

function save(){ localStorage.setItem(KEY, JSON.stringify(state)); }
function asset(key){ return assets[key] || assets.campus; }
function esc(s=''){ return String(s).replace(/[&<>'"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
function avatar(key, cls='avatar'){ return `<div class="${cls}"><img src="${asset(key)}" alt=""></div>`; }
function toast(msg){
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastRoot.appendChild(el);
  setTimeout(()=>el.remove(), 2600);
}

function getAllArticles(){
  const list = [];
  state.issues.forEach(issue => {
    issue.articles.forEach(article => list.push({issue, article}));
  });
  return list;
}

function findArticle(articleId, issueId){
  if(issueId){
    const iss = state.issues.find(i => i.id === issueId);
    const art = iss?.articles.find(a => a.id === articleId);
    if(iss && art) return {issue: iss, article: art};
  }
  for(const iss of state.issues){
    const art = iss.articles.find(a => a.id === articleId);
    if(art) return {issue: iss, article: art};
  }
  const fallbackIssue = state.issues[0];
  return {issue: fallbackIssue, article: fallbackIssue.articles[0]};
}

function setView(view, shouldScrollTop = true){
  state.activeView = VALID_VIEWS.includes(view) ? view : 'home';
  save();
  render();
  if(shouldScrollTop) window.scrollTo({top: 0, behavior: 'smooth'});
}

function openFullArticle(issueId, articleId, shouldScrollTop = true){
  state.activeIssueId = issueId;
  state.activeArticleId = articleId;
  state.activeView = 'article';
  save();
  render();
  if(shouldScrollTop) window.scrollTo({top: 0, behavior: 'smooth'});
}

function toggleSaveArticle(articleId){
  const exists = state.savedArticles.includes(articleId);
  if(exists){
    state.savedArticles = state.savedArticles.filter(id => id !== articleId);
    toast('Removed from saved articles');
  }else{
    state.savedArticles.push(articleId);
    toast('Article saved to your profile');
  }
  save();
  render();
}

function toggleChecklistStep(articleId, idx){
  const key = `${articleId}::${idx}`;
  state.checkedSteps[key] = !state.checkedSteps[key];
  save();
  render();
}

/* ==========================================================================
   Dynamic Blurry Spotlight Walkthrough Engine
   ========================================================================== */
function openOnboardingModal(screen = 'welcome'){
  stopWalkthroughOverlay();
  obStepWelcome.style.display = screen === 'welcome' ? 'block' : 'none';
  obStepComplete.style.display = screen === 'complete' ? 'block' : 'none';
  obBackdrop.classList.add('open');
}

function closeOnboardingModal(){
  obBackdrop.classList.remove('open');
}

function skipOnboarding(fromTour = false){
  state.onboardingStatus = 'skipped';
  save();
  closeOnboardingModal();
  stopWalkthroughOverlay();
  setView('home');
  toast(fromTour
    ? 'Tutorial skipped — replay anytime from Home or Profile.'
    : 'Welcome to ConcordiaConnect!');
}

function startGuidedTour(){
  closeOnboardingModal();
  state.boardFilter = 'All';
  state.boardSearch = '';
  state.newsletterExpanded = false;
  save();
  activeTourIndex = 0;
  isTourActive = true;
  obTourLayer.classList.add('active');
  showTourStep(0);
}

function stopWalkthroughOverlay(){
  isTourActive = false;
  cancelAnimationFrame(spotlightRafId);
  obTourLayer.classList.remove('active', 'instant');
}

function setBlurCutout(top, left, width, height){
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const clampedTop = Math.max(0, Math.min(vh, top));
  const clampedLeft = Math.max(0, Math.min(vw, left));
  const clampedWidth = Math.max(0, Math.min(vw - clampedLeft, width));
  const clampedHeight = Math.max(0, Math.min(vh - clampedTop, height));
  const bottomStart = clampedTop + clampedHeight;
  const rightStart = clampedLeft + clampedWidth;

  // Four non-overlapping frosted-glass panes surrounding the sharp spotlight cutout
  obBlurTop.style.top = '0px';
  obBlurTop.style.left = '0px';
  obBlurTop.style.width = `${vw}px`;
  obBlurTop.style.height = `${clampedTop}px`;

  obBlurBottom.style.top = `${bottomStart}px`;
  obBlurBottom.style.left = '0px';
  obBlurBottom.style.width = `${vw}px`;
  obBlurBottom.style.height = `${Math.max(0, vh - bottomStart)}px`;

  obBlurLeft.style.top = `${clampedTop}px`;
  obBlurLeft.style.left = '0px';
  obBlurLeft.style.width = `${clampedLeft}px`;
  obBlurLeft.style.height = `${clampedHeight}px`;

  obBlurRight.style.top = `${clampedTop}px`;
  obBlurRight.style.left = `${rightStart}px`;
  obBlurRight.style.width = `${Math.max(0, vw - rightStart)}px`;
  obBlurRight.style.height = `${clampedHeight}px`;

  obSpotlight.style.top = `${clampedTop}px`;
  obSpotlight.style.left = `${clampedLeft}px`;
  obSpotlight.style.width = `${clampedWidth}px`;
  obSpotlight.style.height = `${clampedHeight}px`;
}

function positionSpotlightAndTooltip(instant = false){
  if(!isTourActive || !TOUR_STEPS[activeTourIndex]) return;
  const step = TOUR_STEPS[activeTourIndex];
  const targetEl = document.querySelector(step.selector);
  if(!targetEl) return;

  if(instant) obTourLayer.classList.add('instant');
  else obTourLayer.classList.remove('instant');

  const rect = targetEl.getBoundingClientRect();
  const pad = step.selector === '#tourTopbar' ? 0 : 10;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const spotTop = Math.max(4, rect.top - pad);
  const spotLeft = Math.max(4, rect.left - pad);
  const spotWidth = Math.min(vw - 8, rect.width + pad * 2);
  const spotHeight = Math.min(vh - 16, rect.height + pad * 2);

  setBlurCutout(spotTop, spotLeft, spotWidth, spotHeight);

  const ttRect = obTooltip.getBoundingClientRect();
  const ttWidth = ttRect.width || Math.min(380, vw - 24);
  const ttHeight = ttRect.height || 215;
  const gap = 16;

  if(vw <= 680){
    const targetCenterY = spotTop + spotHeight / 2;
    if(targetCenterY > vh * 0.52){
      obTooltip.style.top = '14px';
      obTooltip.style.bottom = 'auto';
    }else{
      obTooltip.style.top = 'auto';
      obTooltip.style.bottom = '14px';
    }
    return;
  }

  obTooltip.style.bottom = 'auto';
  let top = 0;
  let left = 0;

  const spaceBelow = vh - (spotTop + spotHeight);
  const spaceAbove = spotTop;
  const spaceRight = vw - (spotLeft + spotWidth);
  const spaceLeft = spotLeft;

  if(spaceBelow >= ttHeight + gap){
    top = spotTop + spotHeight + gap;
    left = spotLeft + (spotWidth - ttWidth) / 2;
  }else if(spaceAbove >= ttHeight + gap){
    top = spotTop - ttHeight - gap;
    left = spotLeft + (spotWidth - ttWidth) / 2;
  }else if(spaceRight >= ttWidth + gap){
    left = spotLeft + spotWidth + gap;
    top = spotTop + (spotHeight - ttHeight) / 2;
  }else if(spaceLeft >= ttWidth + gap){
    left = spotLeft - ttWidth - gap;
    top = spotTop + (spotHeight - ttHeight) / 2;
  }else{
    top = Math.max(16, vh - ttHeight - 20);
    left = Math.max(16, (vw - ttWidth) / 2);
  }

  left = Math.max(16, Math.min(vw - ttWidth - 16, left));
  top = Math.max(16, Math.min(vh - ttHeight - 16, top));

  obTooltip.style.top = `${top}px`;
  obTooltip.style.left = `${left}px`;
}

function showTourStep(index){
  if(index < 0) index = 0;
  if(index >= TOUR_STEPS.length){
    stopWalkthroughOverlay();
    openOnboardingModal('complete');
    return;
  }

  activeTourIndex = index;
  const step = TOUR_STEPS[index];

  // Dynamically switch view so each section highlights live
  if(step.view === 'article'){
    state.activeIssueId = step.issueId || state.issues[0].id;
    state.activeArticleId = step.articleId || state.issues[0].articles[0].id;
    state.activeView = 'article';
    render();
  }else if(state.activeView !== step.view){
    state.activeView = step.view;
    render();
  }

  const targetEl = document.querySelector(step.selector);
  if(!targetEl){
    showTourStep(index + 1);
    return;
  }

  const total = TOUR_STEPS.length;
  const num = index + 1;
  document.getElementById('obTooltipProgress').textContent = `Step ${num} of ${total}`;
  document.getElementById('obTooltipSectionTag').textContent = step.sectionTag;
  document.getElementById('obTooltipBarFill').style.width = `${(num / total) * 100}%`;
  document.getElementById('obTooltipTitle').textContent = step.title;
  document.getElementById('obTooltipDesc').textContent = step.desc;

  const prevBtn = document.getElementById('obTourPrevBtn');
  prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
  prevBtn.disabled = index === 0;

  const nextBtn = document.getElementById('obTourNextBtn');
  nextBtn.textContent = num === total ? 'Finish Tour ✓' : 'Next →';

  if(step.selector === '#tourTopbar'){
    window.scrollTo({top: 0, behavior: 'smooth'});
  }else{
    targetEl.scrollIntoView({behavior: 'smooth', block: 'center', inline: 'nearest'});
  }

  // Smoothly track target geometry while scrolling settles
  cancelAnimationFrame(spotlightRafId);
  const startedAt = performance.now();
  const trackFrames = (now) => {
    positionSpotlightAndTooltip(false);
    if(now - startedAt < 560 && isTourActive){
      spotlightRafId = requestAnimationFrame(trackFrames);
    }
  };
  spotlightRafId = requestAnimationFrame(trackFrames);
}

document.getElementById('obStartTourBtn').addEventListener('click', startGuidedTour);
document.getElementById('obSkipWelcomeBtn').addEventListener('click', () => skipOnboarding(false));
document.getElementById('obTourSkipBtn').addEventListener('click', () => skipOnboarding(true));
document.getElementById('obTourPrevBtn').addEventListener('click', () => showTourStep(activeTourIndex - 1));
document.getElementById('obTourNextBtn').addEventListener('click', () => showTourStep(activeTourIndex + 1));
document.getElementById('obFinishCompleteBtn').addEventListener('click', () => {
  state.onboardingStatus = 'completed';
  save();
  closeOnboardingModal();
  setView('home');
  toast('You’re all set — welcome to ConcordiaConnect!');
});

window.addEventListener('resize', () => {
  if(isTourActive) positionSpotlightAndTooltip(true);
});
window.addEventListener('scroll', () => {
  if(isTourActive) positionSpotlightAndTooltip(true);
}, {passive: true});

/* ==========================================================================
   Main View Renderers
   ========================================================================== */
function render(){
  const v = state.activeView;
  if(v === 'home') renderHome();
  else if(v === 'board') renderBoard();
  else if(v === 'newsletter') renderNewsletter();
  else if(v === 'article') renderArticle();
  else renderProfile();
  updateNav();
}

function updateNav(){
  const navView = state.activeView === 'article' ? 'newsletter' : state.activeView;
  document.querySelectorAll('.nav-btn,.mobile-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === navView));
  const initials = (state.user.name || 'L').split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('topAvatar').textContent = initials;
}

function renderHome(){
  const totalArticles = getAllArticles().length;
  app.innerHTML = `
    <section class="hero" id="tourHomeHero">
      <div class="hero-copy">
        <div class="eyebrow">Same campus · new connections</div>
        <h1>Make plans.<br>Meet <span>people.</span><br>Actually go.</h1>
        <p>ConcordiaConnect turns “we should hang out sometime” into real plans — study groups, food runs, hikes, full Montreal city guides and community threads built around what you already like.</p>
        <div class="hero-cta">
          <button class="btn btn-primary" data-view="board">Explore the Post Board</button>
          <button class="btn btn-ghost" data-view="newsletter">Read the Newsletter</button>
          <button class="btn btn-ghost" id="replayTourBtn">↺ Take the Tour</button>
        </div>
      </div>
      <div class="demo-card">
        <img src="assets/design-reference.png" alt="ConcordiaConnect app design reference">
        <div class="demo-overlay">
          <div><strong>One campus. A lot of plans.</strong><div>Home • Post Board • Newsletter • Profile</div></div>
          <span>Interactive demo</span>
        </div>
      </div>
    </section>

    <div class="section-head"><div><h2>Everything in one place</h2><p>Four focused sections built around how students actually make plans.</p></div></div>
    <section class="feature-grid">
      <article class="feature-card"><div class="feature-ico">◌</div><h3>Post Board</h3><p>See people looking for food, study buddies, events, day trips and last-minute plans — then jump in with a comment.</p></article>
      <article class="feature-card"><div class="feature-ico">▣</div><h3>Full-Sized Newsletter</h3><p>Three complete weekly issues with 10 magazine-style Montreal guides, transit info, budgets, and timelines.</p></article>
      <article class="feature-card"><div class="feature-ico">✓</div><h3>Interactive Checklists</h3><p>Track stops, study blocks, and prep steps directly inside every newsletter article with local persistence.</p></article>
      <article class="feature-card"><div class="feature-ico">✦</div><h3>One-Click Plans</h3><p>Turn any newsletter article into a pre-filled Post Board invite with concrete times and meetup spots.</p></article>
      <article class="feature-card"><div class="feature-ico">◯</div><h3>Open Threads</h3><p>Coordinate group size, meetup times, and last-minute details directly inside Post Board comments.</p></article>
      <article class="feature-card"><div class="feature-ico">◉</div><h3>Your Profile</h3><p>Customize your program, bio, and interests while keeping all of your bookmarked newsletter reads handy.</p></article>
    </section>

    <div class="section-head"><div><h2>Jump into a plan</h2><p>${state.posts.length} example posts are already waiting.</p></div><button class="btn btn-primary" data-view="board">Open Post Board</button></div>
    <section class="board-layout">
      <div class="feed">${state.posts.slice(0, 3).map((p, i) => renderPost(p, i === 0)).join('')}</div>
      <aside class="side-stack">
        <div class="panel">
          <h3>Quick stats</h3>
          <div class="stat-row">
            <div class="stat"><b>${state.posts.length}</b><small>active posts</small></div>
            <div class="stat"><b>${state.issues.length}</b><small>issues</small></div>
            <div class="stat"><b>${totalArticles}</b><small>full articles</small></div>
          </div>
        </div>
        <div class="panel">
          <h3>Try a side quest</h3>
          <p>Pick something small today: coffee with someone from class, a 30-minute walk, or a new place you’ve never tried.</p>
          <div class="divider"></div>
          <button class="btn btn-ghost" style="width:100%" id="sideQuest">Give me one</button>
        </div>
      </aside>
    </section>
  `;
  document.getElementById('replayTourBtn').addEventListener('click', () => openOnboardingModal('welcome'));
  document.getElementById('sideQuest').addEventListener('click', () => {
    const quests = [
      'Ask someone in your next class if they want to study together for 30 minutes.',
      'Take the metro one stop you rarely use and find a cheap food spot nearby.',
      'Post one tiny plan on the board — coffee, a walk or a study block.',
      'Open a newsletter guide and turn it into a weekend Post Board plan.'
    ];
    toast(quests[Math.floor(Math.random() * quests.length)]);
  });
  wirePostActions();
}

function filteredPosts(){
  const q = (state.boardSearch || '').toLowerCase();
  return state.posts.filter(p => (state.boardFilter === 'All' || p.tag === state.boardFilter) && (!q || `${p.text} ${p.user} ${p.location}`.toLowerCase().includes(q)));
}

function renderBoard(){
  const filters = ['All', 'Study', 'Social', 'Travel', 'Other'];
  const posts = filteredPosts();
  app.innerHTML = `
    <div class="page-title">
      <div><h1>Post Board</h1><p>Find people going to the same places, events or looking for study buddies.</p></div>
      <button class="btn btn-primary" id="createPost">＋ Create post</button>
    </div>
    <div class="board-controls-wrap" id="tourBoardControls">
      <div class="toolbar">
        <input class="search-input" id="boardSearch" placeholder="Search posts, places, people…" value="${esc(state.boardSearch || '')}">
        ${filters.map(f => `<button class="filter-chip ${state.boardFilter === f ? 'active' : ''}" data-filter="${f}">${f}</button>`).join('')}
      </div>
      <div class="composer">
        <div class="avatar" style="display:grid;place-items:center;background:linear-gradient(135deg,#4b2440,#cf0a54);font-size:12px;font-weight:800">${esc((state.user.name || 'L')[0])}</div>
        <input id="composerInput" placeholder="What are you doing this week? Tap to create a post…">
      </div>
    </div>
    <div class="board-layout">
      <div class="feed">${posts.length ? posts.map((p, i) => renderPost(p, i === 0)).join('') : `<div class="empty"><strong>No posts found</strong>Try a different filter or create the first one.</div>`}</div>
      <aside class="side-stack">
        <div class="panel">
          <h3>Board pulse</h3>
          <div class="stat-row">
            <div class="stat"><b>${state.posts.length}</b><small>posts</small></div>
            <div class="stat"><b>${state.posts.reduce((a, p) => a + p.likes, 0)}</b><small>likes</small></div>
            <div class="stat"><b>${state.posts.reduce((a, p) => a + p.comments.length, 0)}</b><small>comments</small></div>
          </div>
        </div>
        <div class="panel">
          <h3>Post ideas</h3>
          <p>• “Anyone down for a cheap lunch near Guy?”<br>• “Study group before COMM214?”<br>• “Who’s going to the Friday concert?”<br>• “Exploring Old Montreal Saturday.”</p>
        </div>
      </aside>
    </div>
  `;
  document.getElementById('createPost').addEventListener('click', () => openCreatePost());
  document.getElementById('composerInput').addEventListener('focus', () => openCreatePost());
  document.getElementById('boardSearch').addEventListener('input', e => {
    state.boardSearch = e.target.value;
    renderBoard();
    const input = document.getElementById('boardSearch');
    input.focus();
    input.setSelectionRange(e.target.value.length, e.target.value.length);
  });
  document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    state.boardFilter = b.dataset.filter;
    save();
    renderBoard();
  }));
  wirePostActions();
}

function renderPost(p, isFirst = false){
  return `<article class="post-card" ${isFirst && state.activeView === 'board' ? 'id="tourFirstPost"' : ''} data-post="${p.id}">
    <div class="post-top">
      <div class="user-row">${avatar(p.avatar)}<div class="user-meta"><strong>${esc(p.user)}</strong><small>${esc(p.time)} · ${esc(p.location)}</small></div></div>
      <span class="tag">${esc(p.tag)}</span>
    </div>
    <div class="post-body">
      <p>${esc(p.text)}</p>
      ${p.image ? `<div class="post-image"><img src="${asset(p.image)}" alt=""></div>` : ''}
    </div>
    <div class="post-actions">
      <button class="action-link ${p.liked ? 'liked' : ''}" data-like="${p.id}">♡ ${p.likes}</button>
      <button class="action-link" data-comments="${p.id}">◯ ${p.comments.length}</button>
      <button class="action-link" data-share="${p.id}">↗ Share</button>
      <button class="action-link" data-open="${p.id}">Open</button>
    </div>
  </article>`;
}

function wirePostActions(){
  document.querySelectorAll('[data-like]').forEach(b => b.addEventListener('click', () => {
    const p = state.posts.find(x => x.id == b.dataset.like);
    if(!p) return;
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    save();
    render();
  }));
  document.querySelectorAll('[data-comments],[data-open]').forEach(b => b.addEventListener('click', () => openPostModal(b.dataset.comments || b.dataset.open)));
  document.querySelectorAll('[data-share]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(location.href).catch(() => {});
    toast('Post link copied (demo)');
  }));
}

function renderChecklistMarkup(article){
  const total = article.highlights.length;
  const doneCount = article.highlights.filter((_, idx) => !!state.checkedSteps[`${article.id}::${idx}`]).length;
  return `
    <div class="checklist-card">
      <div class="checklist-head">
        <h3>Interactive Plan Checklist</h3>
        <span class="checklist-progress">${doneCount} / ${total} completed</span>
      </div>
      <div class="checklist-items">
        ${article.highlights.map((item, idx) => {
          const done = !!state.checkedSteps[`${article.id}::${idx}`];
          return `
            <button type="button" class="checklist-item ${done ? 'done' : ''}" data-check-article="${esc(article.id)}" data-check-idx="${idx}">
              <span class="check-box">${done ? '✓' : ''}</span>
              <div>
                <strong>${esc(item.label)}</strong>
                <small>${esc(item.detail)}</small>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderInlineFullArticle(article){
  return `
    <div class="article-inline-body">
      ${article.sections.map(sec => `
        <div class="article-section">
          <h2>${esc(sec.heading)}</h2>
          ${sec.paragraphs.map(para => `<p>${esc(para)}</p>`).join('')}
        </div>
      `).join('')}
      <div class="pull-quote">
        <p>“${esc(article.pullQuote)}”</p>
        <small>Campus Insider Takeaway</small>
      </div>
      ${renderChecklistMarkup(article)}
    </div>
  `;
}

function renderNewsletter(){
  const issue = state.issues.find(i => i.id === state.activeIssueId) || state.issues[0];
  state.activeIssueId = issue.id;
  save();

  app.innerHTML = `
    <div class="page-title">
      <div>
        <h1>Newsletter</h1>
        <p>Full-sized interactive campus articles with routes, checklists, and one-click plans.</p>
      </div>
      <div class="page-title-actions">
        <button class="btn btn-ghost btn-sm" id="toggleExpandAll">
          ${state.newsletterExpanded ? 'Collapse inline demos' : 'Expand all full articles'}
        </button>
        <button class="btn btn-ghost btn-sm" id="copyIssue">Copy issue link</button>
      </div>
    </div>

    <div class="news-grid">
      <section>
        <div class="newsletter-hero" style="background-image:url('${asset('campus')}');background-size:cover;background-position:center">
          <div class="newsletter-hero-content">
            <div class="eyebrow">${esc(issue.hero)} · ${esc(issue.date)}</div>
            <h2>${esc(issue.title)}</h2>
            <p>${esc(issue.intro)}</p>
            <div class="hero-meta-row">
              <span class="hero-pill">${issue.articles.length} full demo articles</span>
              <span class="hero-pill">${state.savedArticles.length} saved reads</span>
            </div>
          </div>
        </div>

        <div class="article-list">
          ${issue.articles.map((a, index) => {
            const isSaved = state.savedArticles.includes(a.id);
            return `
              <article class="article-demo-card" ${index === 0 ? 'id="tourFirstArticle"' : ''}>
                <div class="article-cover" data-open-issue="${esc(issue.id)}" data-open-article="${esc(a.id)}">
                  <img src="${asset(a.image)}" alt="${esc(a.title)}">
                  <div class="article-cover-overlay">
                    <div class="article-badges">
                      <span class="badge-solid">${esc(a.category)}</span>
                      <span class="badge-glass">Feature ${index + 1} of ${issue.articles.length}</span>
                      <span class="badge-glass">${esc(a.readTime)}</span>
                    </div>
                    <span class="badge-glass">${esc(a.cost)}</span>
                  </div>
                </div>

                <div class="article-card-body">
                  <div class="article-byline">
                    <span>By ${esc(a.author)}</span>
                    <span>${esc(a.meta)}</span>
                  </div>
                  <h3 data-open-issue="${esc(issue.id)}" data-open-article="${esc(a.id)}">${esc(a.title)}</h3>
                  <p class="article-subtitle">${esc(a.subtitle)}</p>
                  <p class="article-excerpt">${esc(a.body)}</p>

                  <div class="article-facts">
                    <div class="fact-box"><small>When</small><strong>${esc(a.meta)}</strong></div>
                    <div class="fact-box"><small>Where</small><strong>${esc(a.location)}</strong></div>
                    <div class="fact-box"><small>Transit</small><strong>${esc(a.transit)}</strong></div>
                  </div>

                  <div class="article-preview-stops">
                    ${a.highlights.map(h => `<span class="stop-chip">✦ ${esc(h.label)}</span>`).join('')}
                  </div>

                  ${state.newsletterExpanded ? renderInlineFullArticle(a) : ''}

                  <div class="article-card-footer">
                    <div style="display:flex;gap:10px;flex-wrap:wrap">
                      <button class="btn btn-primary btn-sm" data-open-issue="${esc(issue.id)}" data-open-article="${esc(a.id)}">Read Full Article Demo →</button>
                      <button class="btn btn-ghost btn-sm" data-plan-article="${esc(a.id)}">＋ ${esc(a.cta)}</button>
                    </div>
                    <button class="btn btn-ghost btn-sm" data-save-article="${esc(a.id)}">${isSaved ? '★ Saved' : '☆ Save read'}</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <aside class="side-stack sticky-aside">
        <div class="panel">
          <h3>Issues</h3>
          <div class="issue-list">
            ${state.issues.map(i => `
              <button class="issue-btn ${i.id === issue.id ? 'active' : ''}" data-issue="${esc(i.id)}">
                <strong>${esc(i.title)}</strong>
                <small>${esc(i.date)} · ${i.articles.length} full demos</small>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="panel">
          <h3>Full-sized demos</h3>
          <p>Click any article to open its dedicated magazine-style reader with full multi-section guides, interactive checklists, transit info, and one-click Post Board drafts—or expand all articles inline above.</p>
        </div>
      </aside>
    </div>
  `;

  document.getElementById('toggleExpandAll').addEventListener('click', () => {
    state.newsletterExpanded = !state.newsletterExpanded;
    save();
    renderNewsletter();
  });
  document.getElementById('copyIssue').addEventListener('click', () => {
    navigator.clipboard?.writeText(location.href).catch(() => {});
    toast('Issue link copied (demo)');
  });
  document.querySelectorAll('[data-issue]').forEach(b => b.addEventListener('click', () => {
    state.activeIssueId = b.dataset.issue;
    save();
    renderNewsletter();
  }));
  wireArticleInteractions();
}

function renderArticle(){
  const {issue, article} = findArticle(state.activeArticleId, state.activeIssueId);
  state.activeIssueId = issue.id;
  state.activeArticleId = article.id;
  save();

  const idx = issue.articles.findIndex(a => a.id === article.id);
  const prevArticle = idx > 0 ? issue.articles[idx - 1] : null;
  const nextArticle = idx < issue.articles.length - 1 ? issue.articles[idx + 1] : null;
  const isSaved = state.savedArticles.includes(article.id);

  app.innerHTML = `
    <div class="article-page">
      <div class="article-topbar">
        <button class="btn btn-ghost btn-sm" data-view="newsletter">← Back to ${esc(issue.title)}</button>
        <div class="page-title-actions">
          <button class="btn btn-ghost btn-sm" data-save-article="${esc(article.id)}">${isSaved ? '★ Saved' : '☆ Save article'}</button>
          <button class="btn btn-ghost btn-sm" id="shareArticleBtn">↗ Share demo</button>
          <button class="btn btn-primary btn-sm" data-plan-article="${esc(article.id)}">＋ Post this plan</button>
        </div>
      </div>

      <header class="article-hero-full">
        <div class="article-hero-media">
          <img src="${asset(article.image)}" alt="${esc(article.title)}">
          <span class="article-hero-caption">${esc(article.imageCaption)}</span>
        </div>
        <div class="article-hero-header">
          <div class="article-badges">
            <span class="badge-solid">${esc(article.category)}</span>
            <span class="badge-glass">${esc(issue.hero)}</span>
            <span class="badge-glass">${esc(article.readTime)}</span>
          </div>
          <h1>${esc(article.title)}</h1>
          <p class="article-deck">${esc(article.subtitle)}</p>
          <div class="article-meta-bar">
            <span>By <strong>${esc(article.author)}</strong></span>
            <span>•</span>
            <span>${esc(article.meta)}</span>
            <span>•</span>
            <span>${esc(article.location)}</span>
          </div>
        </div>
      </header>

      <div class="article-reader-grid">
        <article class="article-prose">
          ${article.sections.map((sec, sIdx) => `
            <section class="article-section" id="sec-${sIdx}">
              <h2>${esc(sec.heading)}</h2>
              ${sec.paragraphs.map(para => `<p>${esc(para)}</p>`).join('')}
            </section>
          `).join('')}

          <div class="pull-quote">
            <p>“${esc(article.pullQuote)}”</p>
            <small>ConcordiaConnect Editorial Note</small>
          </div>

          <div id="tourArticleInteractive">
            ${renderChecklistMarkup(article)}

            <div class="article-cta-banner">
              <div>
                <h3>Turn this article into a real plan</h3>
                <p>Pre-fill a Post Board invite with this guide’s time, spot, and details so other students can join.</p>
              </div>
              <button class="btn btn-primary" data-plan-article="${esc(article.id)}">${esc(article.cta)} →</button>
            </div>
          </div>

          <div class="article-pager">
            ${prevArticle
              ? `<button class="pager-btn" data-open-issue="${esc(issue.id)}" data-open-article="${esc(prevArticle.id)}"><small>← Previous in ${esc(issue.hero)}</small><strong>${esc(prevArticle.title)}</strong></button>`
              : `<div></div>`}
            ${nextArticle
              ? `<button class="pager-btn next" data-open-issue="${esc(issue.id)}" data-open-article="${esc(nextArticle.id)}"><small>Next in ${esc(issue.hero)} →</small><strong>${esc(nextArticle.title)}</strong></button>`
              : `<button class="pager-btn next" data-view="newsletter"><small>Finished ${esc(issue.hero)} →</small><strong>Browse all newsletter issues</strong></button>`}
          </div>
        </article>

        <aside class="side-stack sticky-aside">
          <div class="panel">
            <h3>At a glance</h3>
            <div class="detail-list">
              <div class="detail-row"><small>Date & Time</small><strong>${esc(article.meta)}</strong></div>
              <div class="detail-row"><small>Location</small><strong>${esc(article.location)}</strong></div>
              <div class="detail-row"><small>Estimated Cost</small><strong>${esc(article.cost)}</strong></div>
              <div class="detail-row"><small>Getting There</small><strong>${esc(article.transit)}</strong></div>
            </div>
          </div>

          <div class="panel">
            <h3>In this article</h3>
            <div class="toc-list">
              ${article.sections.map((sec, sIdx) => `<button type="button" class="toc-btn" data-jump="sec-${sIdx}">${sIdx + 1}. ${esc(sec.heading)}</button>`).join('')}
            </div>
          </div>

          <div class="panel">
            <h3>More in ${esc(issue.hero)}</h3>
            <div class="issue-list">
              ${issue.articles.map(a => `
                <button class="issue-btn ${a.id === article.id ? 'active' : ''}" data-open-issue="${esc(issue.id)}" data-open-article="${esc(a.id)}">
                  <strong>${esc(a.title)}</strong>
                  <small>${esc(a.category)} · ${esc(a.readTime)}</small>
                </button>
              `).join('')}
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  document.getElementById('shareArticleBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText(location.href).catch(() => {});
    toast('Article demo link copied');
  });
  document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
    document.getElementById(b.dataset.jump)?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }));
  wireArticleInteractions();
}

function wireArticleInteractions(){
  document.querySelectorAll('[data-open-article]').forEach(el => {
    el.addEventListener('click', () => openFullArticle(el.dataset.openIssue, el.dataset.openArticle));
  });
  document.querySelectorAll('[data-save-article]').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      toggleSaveArticle(el.dataset.saveArticle);
    });
  });
  document.querySelectorAll('[data-plan-article]').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      const {article} = findArticle(el.dataset.planArticle);
      openCreatePost(article.boardDraft);
    });
  });
  document.querySelectorAll('[data-check-article]').forEach(el => {
    el.addEventListener('click', () => toggleChecklistStep(el.dataset.checkArticle, Number(el.dataset.checkIdx)));
  });
}

function renderProfile(){
  const u = state.user;
  const savedList = state.savedArticles.map(id => findArticle(id)).filter(Boolean);
  app.innerHTML = `
    <div class="page-title">
      <div><h1>Your Profile</h1><p>Customize what other students see on the Post Board and manage your saved reads.</p></div>
      <button class="btn btn-primary" id="saveProfile">Save changes</button>
    </div>
    <div class="profile-layout">
      <section class="side-stack" id="tourProfileCard">
        <div class="panel profile-card">
          <div class="profile-large"><img src="${asset('avaChloe')}" alt=""></div>
          <h2>${esc(u.name)}</h2>
          <p>${esc(u.program)} · ${esc(u.year)}</p>
          <div class="chips" style="justify-content:center">${u.interests.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
          <div class="profile-stats">
            <div class="stat"><b>${state.posts.filter(p => p.user === u.name).length}</b><small>your posts</small></div>
            <div class="stat"><b>${state.savedArticles.length}</b><small>saved reads</small></div>
            <div class="stat"><b>${u.interests.length}</b><small>interests</small></div>
          </div>
        </div>
        <div class="panel">
          <h3>Saved newsletter reads</h3>
          ${savedList.length ? `
            <div class="issue-list">
              ${savedList.map(({issue, article}) => `
                <button class="issue-btn" data-open-issue="${esc(issue.id)}" data-open-article="${esc(article.id)}">
                  <strong>${esc(article.title)}</strong>
                  <small>${esc(issue.hero)} · ${esc(article.readTime)}</small>
                </button>
              `).join('')}
            </div>
          ` : `<p>Bookmark any full-sized newsletter article to keep quick links to your favorite routes and study guides here.</p>`}
        </div>
      </section>

      <section class="panel edit-form">
        <div class="form-row">
          <div class="field"><label>Full name</label><input id="pfName" value="${esc(u.name)}"></div>
          <div class="field"><label>Year</label><select id="pfYear"><option ${u.year === '1st year' ? 'selected' : ''}>1st year</option><option ${u.year === '2nd year' ? 'selected' : ''}>2nd year</option><option ${u.year === '3rd year' ? 'selected' : ''}>3rd year</option><option ${u.year === '4th year' ? 'selected' : ''}>4th year</option><option ${u.year === 'Graduate' ? 'selected' : ''}>Graduate</option></select></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Program</label><input id="pfProgram" value="${esc(u.program)}"></div>
          <div class="field"><label>Email</label><input id="pfEmail" value="${esc(u.email)}"></div>
        </div>
        <div class="field"><label>Bio</label><textarea id="pfBio">${esc(u.bio)}</textarea></div>
        <div class="field"><label>Interests (comma separated)</label><input id="pfInterests" value="${esc(u.interests.join(', '))}"></div>
        <div class="divider"></div>
        <div class="profile-actions-row">
          <button class="btn btn-ghost btn-sm" id="replayWelcomeProfile">↺ Replay Tutorial</button>
          <button class="btn btn-ghost btn-sm" id="resetDemo">Reset all demo data</button>
        </div>
      </section>
    </div>
  `;
  document.getElementById('saveProfile').addEventListener('click', saveProfile);
  document.getElementById('replayWelcomeProfile').addEventListener('click', () => {
    setView('home', false);
    openOnboardingModal('welcome');
  });
  document.getElementById('resetDemo').addEventListener('click', () => {
    localStorage.removeItem(KEY);
    state = structuredClone(seeded);
    toast('Demo reset');
    render();
    setTimeout(() => openOnboardingModal('welcome'), 220);
  });
  wireArticleInteractions();
}

function saveProfile(){
  state.user.name = document.getElementById('pfName').value.trim() || 'Liam';
  state.user.year = document.getElementById('pfYear').value;
  state.user.program = document.getElementById('pfProgram').value.trim() || 'Student';
  state.user.email = document.getElementById('pfEmail').value.trim();
  state.user.bio = document.getElementById('pfBio').value.trim();
  state.user.interests = document.getElementById('pfInterests').value.split(',').map(x => x.trim()).filter(Boolean).slice(0, 6);
  save();
  toast('Profile saved');
  renderProfile();
  updateNav();
}

function openCreatePost(prefill = null){
  const defaultText = prefill?.text || '';
  const defaultTag = prefill?.tag || 'Social';
  const defaultLocation = prefill?.location || '';
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal">
        <div class="modal-head"><h3>Create a post</h3><button class="modal-close" data-close>×</button></div>
        <div class="modal-body">
          <div class="field"><label>What’s the plan?</label><textarea id="newPostText" placeholder="e.g. Anyone down for coffee near Guy around 3?">${esc(defaultText)}</textarea></div>
          <div class="form-row">
            <div class="field"><label>Category</label><select id="newPostTag"><option ${defaultTag === 'Social' ? 'selected' : ''}>Social</option><option ${defaultTag === 'Study' ? 'selected' : ''}>Study</option><option ${defaultTag === 'Travel' ? 'selected' : ''}>Travel</option><option ${defaultTag === 'Other' ? 'selected' : ''}>Other</option></select></div>
            <div class="field"><label>Location</label><input id="newPostLocation" placeholder="SGW Campus / Mile End / Downtown" value="${esc(defaultLocation)}"></div>
          </div>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-close>Cancel</button>
            <button class="btn btn-primary" id="publishPost">Publish post</button>
          </div>
        </div>
      </div>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  document.getElementById('publishPost').addEventListener('click', () => {
    const text = document.getElementById('newPostText').value.trim();
    if(!text){ toast('Add some text first'); return; }
    state.posts.unshift({
      id: Date.now(),
      user: state.user.name,
      avatar: 'avaLucas',
      time: 'Just now',
      location: document.getElementById('newPostLocation').value.trim() || 'Concordia',
      tag: document.getElementById('newPostTag').value,
      text,
      likes: 0,
      liked: false,
      comments: []
    });
    save();
    closeModal();
    toast('Post published');
    setView('board');
  });
}

function openPostModal(id){
  const p = state.posts.find(x => x.id == id);
  if(!p) return;
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal">
        <div class="modal-head"><h3>Post</h3><button class="modal-close" data-close>×</button></div>
        <div class="modal-body">
          <div class="post-top">
            <div class="user-row">${avatar(p.avatar)}<div class="user-meta"><strong>${esc(p.user)}</strong><small>${esc(p.time)} · ${esc(p.location)}</small></div></div>
            <span class="tag">${esc(p.tag)}</span>
          </div>
          <div style="margin-top:14px;color:#f3f5f8;font-size:15px;line-height:1.65">${esc(p.text)}</div>
          ${p.image ? `<div class="post-image"><img src="${asset(p.image)}" alt=""></div>` : ''}
          <div class="post-actions">
            <button class="action-link ${p.liked ? 'liked' : ''}" id="modalLike">♡ ${p.likes}</button>
            <span class="muted">${p.comments.length} comments</span>
          </div>
          <div class="comments">${p.comments.map(c => `<div class="comment">${avatar(c.avatar)}<div class="comment-box"><strong>${esc(c.user)}</strong><p>${esc(c.text)}</p></div></div>`).join('')}</div>
          <div class="comment-form">
            <input id="commentInput" placeholder="Add a comment…">
            <button class="btn btn-primary" id="commentBtn">Post</button>
          </div>
        </div>
      </div>
    </div>
  `;
  modalRoot.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  document.getElementById('modalLike').addEventListener('click', () => {
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    save();
    openPostModal(id);
    render();
  });
  document.getElementById('commentBtn').addEventListener('click', () => {
    const val = document.getElementById('commentInput').value.trim();
    if(!val) return;
    p.comments.push({user: state.user.name, avatar: 'avaLucas', text: val});
    save();
    openPostModal(id);
    render();
    toast('Comment added');
  });
}

function closeModal(){ modalRoot.innerHTML = ''; }

document.addEventListener('click', e => {
  if(isTourActive) return;
  const viewBtn = e.target.closest('[data-view]');
  if(viewBtn){
    setView(viewBtn.dataset.view);
    return;
  }
  const homeBtn = e.target.closest('[data-action="home"]');
  if(homeBtn){
    setView('home');
  }
});

document.getElementById('searchBtn').addEventListener('click', () => {
  if(isTourActive) return;
  setView('board');
  setTimeout(() => document.getElementById('boardSearch')?.focus(), 50);
});

window.addEventListener('keydown', e => {
  if(isTourActive){
    if(e.key === 'ArrowRight'){
      e.preventDefault();
      showTourStep(activeTourIndex + 1);
    }else if(e.key === 'ArrowLeft' && activeTourIndex > 0){
      e.preventDefault();
      showTourStep(activeTourIndex - 1);
    }else if(e.key === 'Escape'){
      e.preventDefault();
      skipOnboarding(true);
    }
    return;
  }

  if(obBackdrop.classList.contains('open') && e.key === 'Escape'){
    if(obStepComplete.style.display !== 'none'){
      document.getElementById('obFinishCompleteBtn').click();
    }else{
      skipOnboarding(false);
    }
    return;
  }

  if(e.key === 'Escape') closeModal();
});

render();

// Automatically launch Welcome Modal on first visit
if(state.onboardingStatus === 'unseen'){
  setTimeout(() => openOnboardingModal('welcome'), 220);
}