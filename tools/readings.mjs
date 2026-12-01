// Original study notes based only on the supplied reading compilation.
// The source compilation is intentionally not included in this project.
import { isSemesterVisible } from "../components/visibility.mjs";

export const readings = [
  {
    id: "Book-1-1",
    title:
      "Playing Teen Sports May Protect From Some Damages of Childhood Trauma",
    short: "The power of a team",
    author: "Susie Neilson",
    year: 2019,
    genre: "Science reporting",
    theme: "Sports & wellbeing",
    motif: "court",
    color: "#285548",
    question: "Who gets access to the protective possibilities of a team?",
    summary:
      "Neilson reports on Molly Easterlin’s study of team sports and childhood adversity. Researchers followed adolescents into adulthood and found an association between team participation and fewer later symptoms or diagnoses of depression and anxiety among those who had experienced trauma. The article does not establish that sports alone caused this difference: family support and a sense of safety may also matter. Its central tension is access. Participation fees increasingly exclude lower-income children, who may have more adverse childhood experiences. Neilson uses the research to support a wider discussion about making team sports available to the young people who could benefit.",
    focus:
      "Track barriers to participation. Pay-to-play fees and household income limit access; the article also connects lower educational attainment and single-parent households with financial disadvantage.",
    evidence: [
      [
        "Access is unequal.",
        "Near the end, Neilson reports that lower-income children participate at half the rate of wealthier peers.",
        "The contrast shifts attention from individual motivation to the cost of joining a team.",
      ],
      [
        "Association needs careful interpretation.",
        "In the discussion of the study’s limits, Christina Bethell points to family connections and safety.",
        "These factors may support both wellbeing and sports participation. The study cannot isolate sports as the sole cause.",
      ],
      [
        "The structure moves from a person to a public issue.",
        "Easterlin’s childhood memories lead into longitudinal research and then policy proposals.",
        "The personal opening makes the question approachable; the research and access gap give it wider significance.",
      ],
    ],
    vocab: [
      [
        "resilience",
        "The ability to recover after difficulty.",
        "A supportive team may contribute to a young person’s resilience.",
      ],
      [
        "adversity",
        "Serious difficulty or hardship.",
        "The researchers examined how childhood adversity relates to later wellbeing.",
      ],
      [
        "longitudinal",
        "Following the same people over a period of time.",
        "A longitudinal study can compare teenage experiences with adult outcomes.",
      ],
      [
        "attainment",
        "A level of achievement reached.",
        "The article connects educational attainment with household resources.",
      ],
    ],
    reflection:
      "I would spend the first round of funding on waiving team fees and lending equipment. Neilson’s comparison of participation rates suggests that the cost of joining can decide who gets the chance to play. I would track whether more students join and stay on teams after the change, then ask which barriers remain. Higher participation would tell us whether access improved. The study’s association with adult mental health raises a separate question that a school’s enrollment figures cannot answer.",
    source:
      "Susie Neilson, NPR, May 28, 2019. © 2019 National Public Radio, Inc. The supplied source prohibits unauthorized duplication and specifies password-protected, advertisement-free use. This page contains original commentary, not the source article.",
    related: ["Book-2-1", "Book-3-1"],
  },
  {
    id: "Book-2-1",
    title: "The Pros and Cons of Youth Sports Aren't Only Physical",
    short: "Beyond the scoreboard",
    author: "Marika Lindholm",
    year: 2017,
    genre: "Commentary",
    theme: "Sports & wellbeing",
    motif: "balance",
    color: "#80613b",
    question: "What helps youth sports build confidence without making winning define a child’s worth?",
    summary:
      "Lindholm argues that the effects of youth sports reach into confidence, relationships and habits. Drawing on her teaching, research and parenting, she presents six psychological risks alongside six benefits. Pressure from adults, bullying coaches and an identity tied to winning can harm young athletes. Supportive coaching and practice can build resilience, collaboration, a work ethic and time-management skills. The same activity can strengthen self-esteem through improvement or undermine it when results determine a child’s sense of worth. Her advice asks parents to notice the conditions surrounding participation and reconsider an approach when enjoyment gives way to harm.",
    focus:
      "Track how psychological effects depend on the sporting environment. Risks include performance-based self-worth, bullying, unrealistic scholarship expectations, strained parent relationships, pressure and superiority. Benefits include handling feedback, efficacy, a work ethic, positive body image, resilience and self-management.",
    evidence: [
      [
        "Self-esteem depends on how success is understood.",
        "Psychological Risks, item 1, warns against tying identity to results. Psychological Benefits, item 2, describes confidence gained through practice and improvement.",
        "Placing these points together shows how judgments about performance can shape its emotional effect. Growth gives a child a different basis for confidence from constant demands to win.",
      ],
      [
        "Adults help create the conditions for learning.",
        "The risks section criticizes humiliating coaches and over-invested parents. The benefits section describes learning to accept feedback and cooperate.",
        "The contrast gives parents something concrete to evaluate in a team’s culture. It also explains why correction delivered constructively can support learning.",
      ],
      [
        "The paired lists support a conditional argument.",
        "Six numbered risks are followed by six numbered benefits, then advice to reevaluate participation if it becomes harmful.",
        "The structure invites readers to weigh the conditions of participation. Direct advice and examples from teaching and parenting make the commentary practical, while its conclusion depends on how a child is doing.",
      ],
    ],
    vocab: [
      [
        "demoralize",
        "To weaken someone’s confidence or spirit.",
        "Public humiliation can demoralize a player who is still learning.",
      ],
      [
        "efficacy",
        "The ability to produce a desired result.",
        "Improving a skill through practice can build a young athlete’s sense of efficacy.",
      ],
      [
        "resilience",
        "The capacity to recover and adapt after setbacks.",
        "Learning to face a defeat can help develop resilience.",
      ],
      [
        "self-regulation",
        "Managing one’s behavior and choices to meet a goal.",
        "Balancing practice with schoolwork requires self-regulation.",
      ],
      [
        "humility",
        "Recognizing one’s limitations without assuming superiority over others.",
        "Humility helps a successful player respect teammates and opponents.",
      ],
      [
        "adulation",
        "Excessive admiration or praise.",
        "Constant adulation can make it harder for an athlete to accept criticism.",
      ],
    ],
    reflection:
      "I would judge a youth team partly by how the adults respond after a loss. Lindholm connects growth with learning to use feedback, yet she also describes coaches who humiliate players and parents whose affection seems tied to results. A coach who explains a mistake and gives a player a chance to work on it makes improvement feel possible. I find the paired points about self-esteem especially convincing because they show how the meaning attached to a result can affect confidence. Enjoyment, effort and relationships would all matter in deciding whether a team is helping its players.",
    source:
      "Marika Lindholm, Psychology Today, 2017. © 2017 Psychology Today. Used by permission of Marika Lindholm in the supplied source; all rights reserved. Study notes are based on the expanded text supplied on November 20, 2026.",
    related: ["Book-1-1", "Book-3-1"],
  },
  {
    id: "Book-3-1",
    title: "Training the GOAT",
    short: "Behind the athlete",
    author: "Jacqueline Pratt-Tuke",
    year: 2022,
    genre: "Profile",
    theme: "Sports & wellbeing",
    motif: "field",
    color: "#606d42",
    question:
      "How should a reader weigh an athlete’s trust alongside criticism of a trainer’s methods?",
    summary:
      "Pratt-Tuke profiles Alex Guerrero through his work with Tom Brady and the debate around his training approach. She traces his interest in traditional Chinese medicine and his emphasis on flexible muscles, injury prevention and overall well-being. Nutrition, hydration, exercise and mental preparation all feature in his program. Some medical professionals question the scientific support for his methods, his qualifications and the scope of his claims. Brady’s loyalty and their TB12 venture provide a contrasting account of his influence. The profile lets readers compare personal endorsement with professional criticism while examining how a trainer’s reputation is formed.",
    focus:
      "Compare the reasons behind opinions of Guerrero. Brady credits him with recovery and continued performance, while critics question evidence for pliability, claims about results and his qualifications. The magazine account emphasizes how extensively Guerrero supports Brady’s daily preparation.",
    evidence: [
      [
        "The biography explains the origins of Guerrero’s approach.",
        "In Early Influences, the author links his study of Chinese medicine and observations of runners’ hamstring injuries with his interest in prevention and pliability.",
        "This sequence makes his methods understandable as a response to experiences. The question of how well they work remains part of the later debate.",
      ],
      [
        "Supporters and critics rely on different grounds for judgment.",
        "Credited and Critiqued sets concerns about scientific support and qualifications beside Brady’s account of recovery after his 2008 ACL injury.",
        "The contrast asks readers to consider the reach of each claim. Brady’s experience explains his trust, while the professional objections raise questions about evidence and wider application.",
      ],
      [
        "Detailed routine gives substance to a broad endorsement.",
        "The magazine account describes Guerrero helping with meals, planning Brady’s training and working with him frequently during the season.",
        "These details show the scope of the relationship behind the body-coach label. They help explain Guerrero’s influence on preparation without isolating which part accounts for performance.",
      ],
    ],
    vocab: [
      [
        "pliability",
        "The quality of being flexible or able to bend.",
        "The profile describes pliability as central to Guerrero’s approach.",
      ],
      [
        "holistic",
        "Considering a whole system and the connections between its parts.",
        "A holistic view of preparation considers nutrition and mental readiness alongside exercise.",
      ],
      [
        "unconventional",
        "Different from usual or accepted practice.",
        "An unconventional approach needs evidence before it can be evaluated.",
      ],
      [
        "rehabilitation",
        "A process of restoring abilities after injury or illness.",
        "The profile traces Guerrero’s early work to a rehabilitation center.",
      ],
      [
        "physiology",
        "The study of how living organisms and their parts function.",
        "Physiology is one area of study mentioned in the account of trainers’ education.",
      ],
      [
        "proactively",
        "By taking action in advance of an expected need or problem.",
        "The TB12 account emphasizes preparing proactively to reduce injuries.",
      ],
    ],
    reflection:
      "The details of Guerrero’s daily work helped me understand why Brady places so much trust in him. His involvement reaches into meals, planning and repeated preparation. I would still examine the critics’ questions about evidence when judging the claims made for the method. A successful athlete receives many kinds of support, so I would want to know which outcomes can be linked to a particular practice and how other athletes respond. The profile makes me more attentive to the reasons people give for their confidence in an expert.",
    source:
      "Jacqueline Pratt-Tuke, CommonLit, 2022. © 2022 CommonLit, Inc.; CC BY-NC-SA 4.0. Study notes are based on the expanded text supplied on November 20, 2026. Sporting records and accounts of training reflect the 2022 profile.",
    related: ["Book-1-1", "Book-2-1"],
  },
  {
    id: "Book-4-1",
    title: "Screen Addiction Among Teens: Is There Such A Thing?",
    short: "Beyond screen time",
    author: "Anya Kamenetz",
    year: 2018,
    genre: "Explanatory reporting",
    theme: "Technology & society",
    motif: "screen",
    color: "#675475",
    question:
      "Is time spent online enough to tell us whether technology is a problem?",
    summary:
      "Kamenetz investigates disagreement about the language of technology addiction while taking harmful patterns of use seriously. Experts differ over diagnosis and treatment, yet the article suggests that interference with relationships, school and everyday life matters more than hours alone. It considers counseling, habit changes and the difficulty of avoiding technology that students need. The focus then widens to companies whose advertising models reward keeping users engaged. By including both individual responses and changes to platform incentives, Kamenetz presents screen use as a complex relationship shaped by people and the systems around them.",
    focus:
      "Identify negative effects in context. The article describes interference with school and relationships, avoidance of problems, and compulsive patterns; it does not make screen duration alone a diagnosis.",
    evidence: [
      [
        "The article separates a contested label from observable harm.",
        "“Dueling diagnoses” presents disagreement; “Measuring problematic use” asks whether media disrupts life.",
        "The contrast helps readers examine behavior without assuming all experts use the same diagnostic category.",
      ],
      [
        "Technology is difficult to avoid completely.",
        "In “Seeking treatment,” students still need computers for school and social contact.",
        "The comparison with food emphasizes rebuilding a relationship rather than simply removing the object.",
      ],
      [
        "Responsibility extends to product design.",
        "In “A public health approach,” Harris connects advertising income to attention-maximizing design.",
        "The shift from individual habits to company incentives broadens the possible solutions.",
      ],
    ],
    vocab: [
      [
        "omission",
        "Something left out.",
        "The omission of a label affects how an issue is discussed.",
      ],
      [
        "skepticism",
        "An attitude of doubt.",
        "The researcher’s skepticism changed when he considered the data.",
      ],
      [
        "demeanor",
        "Outward behavior or manner.",
        "The account describes a change in the teenager’s demeanor.",
      ],
      [
        "ubiquitous",
        "Present almost everywhere.",
        "Ubiquitous devices make total avoidance difficult.",
      ],
    ],
    reflection:
      "Kamenetz’s discussion of how screen use can interfere with relationships made me think about who controls the conditions of screen use. Families can set a quiet time at night, and that might address interrupted sleep. If a platform makes money from keeping people scrolling, it has a reason to keep inviting them back. In that case, limits on interruptions and changes to defaults could help more people. I would judge their effect by looking at which everyday activities screen use begins to displace.",
    source:
      "Anya Kamenetz, NPR / NPRed, February 5, 2018. © 2018 National Public Radio, Inc.; unauthorized duplication prohibited. Diagnostic and product descriptions reflect the 2018 article, not current clinical guidance.",
    related: ["Book-5-1", "Book-6-1"],
  },
  {
    id: "Book-5-1",
    title: "How TikTok Changed Our Musical World",
    short: "Music meets the algorithm",
    author: "Gina Rich",
    year: 2026,
    genre: "Explanatory article",
    theme: "Technology & society",
    motif: "sound",
    color: "#9a4b3c",
    question:
      "What changes when an audience is measured before a song is heard?",
    summary:
      "Rich explores how social media changes the work of musicians and the choices of record labels. Nils Vanderlip’s experience introduces a system in which an existing online audience can determine whether a company listens to an artist at all. TikTok can help unfamiliar songs reach listeners, but maintaining that visibility requires frequent video production, a skill and workload distinct from making music. Accounts of success and burnout complicate any simple celebration of virality. The article also discusses disputes over compensation and platform power, concluding that musical popularity depends on more than the qualities of a song.",
    focus:
      "Track how record-label decisions change. The article contrasts listening to demos or live performances with checking follower counts before evaluating music.",
    evidence: [
      [
        "Audience metrics become a gatekeeping tool.",
        "“From Rock Clubs to Follower Counts” describes labels using social followings to reduce financial risk.",
        "Artists are expected to bring a market with them, shifting some promotional labor away from the label.",
      ],
      [
        "Visibility creates opportunity and pressure.",
        "“Going Viral — Then Burning Out?” pairs Lil Nas X’s breakthrough with Damoyee’s decision to pause posting.",
        "The contrasting examples show that access to an audience does not remove the costs of maintaining attention.",
      ],
      [
        "The opening gives the system a human scale.",
        "Vanderlip’s band resists daily personal videos because it values mystique.",
        "His perspective exposes a conflict between an artist’s preferred identity and a label’s marketing priorities.",
      ],
    ],
    vocab: [
      [
        "pitch",
        "A persuasive presentation of an idea.",
        "The label’s pitch promised support for the band.",
      ],
      [
        "mystique",
        "An intriguing sense of mystery.",
        "Daily personal videos could reduce the band’s mystique.",
      ],
      [
        "savvy",
        "Showing practical understanding.",
        "A savvy promoter understands how an audience discovers music.",
      ],
      [
        "compelled",
        "Feeling strongly pushed to act.",
        "An artist may feel compelled to post instead of composing.",
      ],
    ],
    reflection:
      "I would listen to a musician’s work before looking at follower counts. Rich’s comparison matters because a short clip measures how well a moment travels on a platform. A full song gives a listener time to hear how the artist develops an idea. Audience numbers can still help a label decide where to promote a release. If those numbers determine who gets heard in the first place, a label could miss musicians whose work takes longer to connect with listeners.",
    source:
      "Gina Rich, CommonLit, 2026. © 2026 CommonLit, Inc.; CC BY-NC-SA 4.0. Platform and legal developments are treated as the supplied article’s account, not independently verified current status.",
    related: ["Book-4-1", "Book-6-1"],
  },
  {
    id: "Book-6-1",
    title: "Age Limits on Your Favorite Apps?",
    short: "Who sets the limits?",
    author: "Ruben Brosbe",
    year: 2026,
    genre: "Policy explainer",
    theme: "Technology & society",
    motif: "policy",
    color: "#466578",
    question: "How can protection, privacy and participation be balanced?",
    summary:
      "Brosbe examines proposals to restrict young people’s access to social media. The article first describes both valued connections and reported harms, then explains several approaches: age verification, parental consent, education and limits on platform design. It introduces objections about enforcement, parental authority and freedom of expression rather than treating regulation as an automatic solution. The final discussion of lobbying shows that companies have financial interests in the outcome. Through this progression, the author develops a central question about how to protect young users while preserving benefits and deciding who should hold responsibility.",
    focus:
      "Trace the central idea’s development: mixed effects → proposed responses → objections → business interests. Each stage adds a different constraint to the policy debate.",
    evidence: [
      [
        "The opening establishes competing values.",
        "The section on limiting access includes connection and creativity alongside concerns about harm.",
        "Readers must weigh benefits as well as risks rather than assuming access has only one effect.",
      ],
      [
        "Opposing voices complicate simple solutions.",
        "“Do the laws go too far?” raises enforcement and expression concerns alongside Gray’s support for restrictions.",
        "This structure exposes practical and principled disagreements about who should decide.",
      ],
      [
        "Economic interests influence the debate.",
        "The closing section connects restrictions on users with possible losses for social media businesses.",
        "Following the policy discussion with lobbying explains why the debate also involves institutional power.",
      ],
    ],
    vocab: [
      [
        "adolescence",
        "The period between childhood and adulthood.",
        "The policy debate concerns a technology woven into adolescence.",
      ],
      [
        "algorithms",
        "Sets of rules that determine how a system processes information.",
        "Recommendation algorithms influence which posts a user sees.",
      ],
      [
        "consent",
        "Permission or agreement.",
        "One proposal requires parental consent for an account.",
      ],
      [
        "lobbyist",
        "Someone paid to influence public policy for a group.",
        "A lobbyist argues for rules that favor a client’s interests.",
      ],
    ],
    reflection:
      "I would start with limits on collecting and using young users’ data. Brosbe’s article describes social media as a place for connection and creativity as well as a source of risk. A design rule could preserve some of those uses, but enforcement might encourage companies to collect more information to verify ages. I would evaluate a rule by looking at the data a platform actually holds, how its recommendations change and whether young users can still find the communities they value.",
    source:
      "Ruben Brosbe, CommonLit, 2026. © 2026 CommonLit, Inc.; CC BY-NC-SA 4.0. Laws, proposals and litigation are described in the source’s dated context; this is reading analysis, not current legal guidance.",
    related: ["Book-4-1", "Book-5-1"],
  },
  {
    id: "Book-7-1",
    title: "Genetically Modified Salmon: Food or 'Frankenfish'?",
    short: "A fish, two futures",
    author: "Monique Conrod",
    year: 2014,
    genre: "Science & policy reporting",
    theme: "Food systems",
    motif: "fish",
    color: "#377478",
    question:
      "What counts as enough evidence when a food technology is contested?",
    summary:
      "Conrod explains the creation of a fast-growing transgenic salmon and the debate over selling it as food. AquaBounty’s chief executive argues that quicker growth and a predictable supply could offer benefits. Critics question whether enough is known about human health and the consequences of an escape into natural ecosystems. The article also raises the importance of public participation in approval decisions. Its 2014 account presents a decision still under dispute. A separate note in the supplied compilation describes later approval in 2015; that note should not be confused with the original article’s publication moment.",
    focus:
      "Compare both sides. Distinguish the company’s growth and supply claims from critics’ requests for more environmental evidence and public consultation.",
    evidence: [
      [
        "Names frame the reader’s expectations.",
        "The article contrasts an enthusiastic nickname with a reference to Frankenstein.",
        "These competing labels position the same fish as either a breakthrough or a possible threat before evidence is considered.",
      ],
      [
        "A growth claim is not proof of every promised benefit.",
        "CEO Ron Stotish reports readiness at 18 months rather than 36.",
        "The comparison supports a claim about time; it does not by itself establish safety or an end to hunger.",
      ],
      [
        "The disagreement concerns process as well as outcomes.",
        "Ecojustice questions environmental information and the opportunity for public input.",
        "Approval is presented as a decision about how evidence and affected communities should be heard.",
      ],
    ],
    vocab: [
      [
        "transgenic",
        "Containing genetic material introduced from a different kind of organism.",
        "The article describes how the transgenic salmon was developed.",
      ],
      [
        "controversial",
        "Causing public disagreement.",
        "A controversial food proposal needs careful explanation.",
      ],
      [
        "hatchery",
        "A place where eggs are hatched under managed conditions.",
        "Barriers at the hatchery are intended to prevent escapes.",
      ],
      [
        "ecosystem",
        "Living organisms and their surrounding environment as an interacting system.",
        "Critics ask how an escaped fish might affect an ecosystem.",
      ],
    ],
    reflection:
      "The difference between eighteen and thirty-six months makes a clear case for studying how the salmon might affect production. Before supporting a decision, I would ask for independent evidence about containment at the facilities where the fish would actually be raised. That question takes the critics’ concern about wild populations seriously and puts it alongside the company’s claims about growth and supply. It would also help me distinguish evidence about a particular facility from claims about the technology in general.",
    source:
      "Monique Conrod, Teaching Kids News, 2014. © 2014; reprinted by permission in the supplied compilation, all rights reserved. The compilation separately notes FDA approval in late 2015. This page does not verify later regulatory status.",
    related: ["Book-8-1"],
  },
  {
    id: "Book-8-1",
    title: "Food Deserts",
    short: "The distance to dinner",
    author: "Jessica McBirney",
    year: 2017,
    genre: "Explanatory article",
    theme: "Food systems",
    motif: "map",
    color: "#6a7044",
    question: "Is a nearby supermarket enough to make healthy food accessible?",
    summary:
      "McBirney explains why some communities have limited access to fresh food. Distance matters, but its effects depend on transport, household income, prices and the economics of running a store. Urban and rural areas face different combinations of these barriers. The article surveys responses such as community gardens, transport assistance, safer routes and support for existing shops. Its final section complicates the earlier problem-and-solution structure: expanding store access does not necessarily change eating habits. Poverty remains a broader concern, so improving food access requires attention to affordability and people’s circumstances as well as geography.",
    focus:
      "Identify interacting causes: distance, transport, low income, prices, safety and limited rural demand. The final section warns against reducing a broader poverty problem to store locations.",
    evidence: [
      [
        "Distance means different things in different circumstances.",
        "The causes section explains why carrying groceries a mile can be difficult without a vehicle.",
        "A map alone cannot show the effort, time or resources needed to reach food.",
      ],
      [
        "Solutions need to match barriers.",
        "The article proposes transport help, community gardens and support for convenience stores.",
        "These target different obstacles; adding a supermarket is only one option.",
      ],
      [
        "The ending qualifies the earlier explanation.",
        "“Food Deserts: Not the Whole Story” reports limited changes in habits after access expands.",
        "The qualification resists a single-cause explanation and directs attention to poverty.",
      ],
    ],
    vocab: [
      [
        "urban",
        "Related to a city.",
        "An urban household may depend on walking or public transit.",
      ],
      [
        "rural",
        "Related to the countryside.",
        "A rural shop may serve customers spread across a wide area.",
      ],
      [
        "vendor",
        "A person or business that sells something.",
        "A fresh-food vendor can widen the choices available nearby.",
      ],
      [
        "incentive",
        "Something offered to encourage an action.",
        "An incentive might help a local store stock fresh produce.",
      ],
    ],
    reflection:
      "For a rural town with a distant supermarket, I would start with a regular shuttle that stops at places residents can reach on foot. McBirney’s account shows how distance and transportation combine to shape the choices available to a household. I would ask residents about the timetable before setting it and track who uses it. The price of groceries would still matter, especially for households that can reach a larger shop but have a limited weekly budget.",
    source:
      "Jessica McBirney, CommonLit, 2017. © 2017 CommonLit, Inc. The specific source credit states CC BY-NC-SA 2.0; the compilation also has a general CC BY-NC-SA 4.0 notice. Health and access claims are discussed as part of the supplied article.",
    related: ["Book-7-1", "Book-1-2"],
  },
  {
    id: "Book-1-2",
    title: "Want Out of Jail? First You Have to Take a Fast Food Job",
    short: "The cost of getting out",
    author: "Anna Wolfe & Michelle Liu",
    year: 2020,
    genre: "Investigative reporting",
    theme: "Justice & accessibility",
    motif: "ledger",
    color: "#815641",
    question:
      "What happens when release depends on money instead of a fixed date?",
    summary:
      "Wolfe and Liu investigate Mississippi’s restitution centers through Annita Husband’s experience and wider records. Residents work at low-paying jobs while confinement and other costs can add to what they owe. Unclear accounts and release conditions make it difficult to know when punishment will end. The authors contrast official descriptions of a community transition program with residents’ restrictions and distress. Husband’s escape, later prison term and remaining debt give the investigation a narrative thread. Aggregate earnings data and interviews show that her experience connects to a broader system whose effects extend well beyond a single missed payment.",
    focus:
      "Track long-term effects: accumulating costs, separation from family, uncertainty, distress and debt that can continue after confinement. Keep Husband’s case distinct from program-wide statistics.",
    evidence: [
      [
        "The opening challenges appearances.",
        "An ordinary restaurant shift ends with Husband returning to a guarded center.",
        "This reversal reveals restrictions that customers would not see and introduces the gap between employment and freedom.",
      ],
      [
        "Earnings do not simply erase the original debt.",
        "State data for July 2014–June 2018 show one quarter of total earnings going to restitution.",
        "Costs and other destinations complicate the idea that working directly pays victims and secures prompt release.",
      ],
      [
        "Contrasting voices test official language.",
        "The department describes transition; residents describe restrictions and uncertain release dates.",
        "Placing these accounts alongside records lets readers evaluate the difference between the program’s stated purpose and reported effects.",
      ],
    ],
    vocab: [
      [
        "restitution",
        "Payment to compensate a victim for a loss.",
        "Only part of the reported earnings went toward restitution.",
      ],
      [
        "accrue",
        "To build up over time.",
        "Costs can accrue while someone waits for work.",
      ],
      [
        "onerous",
        "Difficult or burdensome.",
        "An uncertain end date makes the obligation especially onerous.",
      ],
      [
        "guise",
        "An outward appearance that can conceal a different reality.",
        "The opening questions whether punishment operates under the guise of assistance.",
      ],
    ],
    reflection:
      "I would judge a restitution system by whether it helps someone repay a debt while keeping a stable life. The reporting shows that residents can lose time and income to confinement, and the aggregate figure shows that only a quarter of earnings went to victim restitution. A system can collect money and still put steady employment farther out of reach. I would want to compare the amount victims receive and how consistently people can work and pay after they leave.",
    source:
      "Anna Wolfe and Michelle Liu, Mississippi Today, 2020; investigation with The Marshall Project. © 2020 Mississippi Today; supplied under license. The analysis describes the reported historical program, not current law.",
    related: ["Book-8-1", "Book-3-2"],
  },
  {
    id: "Book-2-2",
    title:
      "Electric scooters on collision course with pedestrians and lawmakers",
    short: "Whose sidewalk is it?",
    author: "Jim Sallis",
    year: 2018,
    genre: "Evidence-informed commentary",
    theme: "Justice & accessibility",
    motif: "street",
    color: "#516c60",
    question: "How should shared streets accommodate speed, safety and access?",
    summary:
      "Sallis begins with a near collision to argue that cities should respond carefully to electric scooters. He identifies three possible harms: collisions, replacement of walking, and sidewalks becoming less comfortable for pedestrians. His account mixes observation, existing research and predictions, while acknowledging gaps in scooter-specific evidence. He proposes reserving sidewalks for pedestrians, including disabled people using mobility devices, and allowing rideables where bicycles belong. Protected cycling infrastructure becomes a possible shared goal for companies and advocates. The article calls for action alongside further research rather than presenting every predicted effect as already measured.",
    focus:
      "Track effects on both groups. Riders gain a transport option but face road risks; pedestrians may face collisions and less comfortable walking spaces. Some proposed effects remain predictions.",
    evidence: [
      [
        "The opening anecdote gives urgency to the argument.",
        "A rider falls to avoid hitting a child on a boardwalk.",
        "The incident illustrates a concern; one event does not establish a population-wide injury rate.",
      ],
      [
        "Speed differences matter to shared space.",
        "Sallis reports scooters at 15 mph and walking at 3–4 mph.",
        "This comparison explains the potential conflict without calculating an actual crash probability.",
      ],
      [
        "The proposal connects groups with overlapping needs.",
        "The final section calls for protected bicycle facilities usable by rideables.",
        "The argument moves from conflict over sidewalks toward cooperation on infrastructure.",
      ],
    ],
    vocab: [
      [
        "proliferation",
        "A rapid increase in number.",
        "The proliferation of scooters prompts questions about shared space.",
      ],
      [
        "pedestrians",
        "People traveling on foot.",
        "Pedestrians need routes that feel safe and comfortable.",
      ],
      [
        "envision",
        "To imagine a possible future.",
        "Sallis can envision advocates working together on protected lanes.",
      ],
      [
        "infrastructure",
        "The basic facilities that support a community.",
        "Transport infrastructure influences who can travel safely.",
      ],
    ],
    reflection:
      "I would talk to pedestrians, wheelchair users, cyclists and scooter users before redesigning a shared route. Sallis’s comparison of walking and scooter speeds helps explain why a space can feel comfortable for one group and stressful for another. I would test a protected lane alongside crossings with enough space for people waiting on foot. I would look especially at busy points where paths meet and ask who still has to make a long detour to use the route.",
    source:
      "Jim Sallis, University of California San Diego, The Conversation, July 18, 2018. © 2018 The Conversation; CC BY-ND. Speeds, policies and predictions are presented in the article’s 2018 context.",
    related: ["Book-3-2"],
  },
  {
    id: "Book-3-2",
    title: "Crowd",
    short: "A city from another angle",
    author: "Dax Everitt",
    year: 2019,
    genre: "Literary vignette",
    theme: "Justice & accessibility",
    motif: "journey",
    color: "#716174",
    question: "Who creates the barriers in an ordinary commute?",
    summary:
      "The vignette follows Alex, a powered-wheelchair user, on their commute to work. Crowds, blocked gates, a delayed boarding ramp and luggage in the wheelchair space turn an ordinary journey into repeated negotiations. Alex’s practiced movements reveal competence, while the reactions of others reveal assumptions and disregard. Their patience gradually gives way to more direct action. Close attention to Alex’s perspective and dryly ironic narration exposes the difference between being treated as helpless and navigating barriers created by other people. The ending preserves their agency as they leave the station determined to reach work on time.",
    focus:
      "Track Alex’s responses: practiced navigation, polite requests, frustration, refusal of patronizing attention and increasingly direct action. Use they/them pronouns for Alex.",
    evidence: [
      [
        "Alex’s competence challenges other people’s assumptions.",
        "They steer and handle a ticket one-handed, yet a stranger questions whether they need a carer.",
        "The contrast directs criticism at the stranger’s assumptions rather than Alex’s ability.",
      ],
      [
        "Repeated barriers accumulate pressure.",
        "The blocked gate, missing ramp and occupied wheelchair space delay the same journey.",
        "The sequence shows that access depends on everyday behavior and reliable assistance, not merely the existence of facilities.",
      ],
      [
        "The final gate echoes the first.",
        "Alex first asks for a bicycle to be moved; later they move a suitcase aside.",
        "This structural echo makes their rising frustration and determination visible through action.",
      ],
    ],
    vocab: [
      [
        "jostled",
        "Pushed or bumped roughly in a crowd.",
        "The opening memory describes a child being jostled.",
      ],
      [
        "throng",
        "A large, closely packed crowd.",
        "The throng makes the station entrance difficult to navigate.",
      ],
      [
        "exceptional",
        "Unusual rather than typical.",
        "The missing ramp is not presented as an exceptional problem.",
      ],
      [
        "barge",
        "To move forcefully past or into something.",
        "Commuters barge past before Alex can use the ramp.",
      ],
    ],
    reflection:
      "The railway scene made me think about how easily an offer of help can become a decision made on someone else’s behalf. Alex knows the route and has to keep explaining what they need while other people cause delays. A respectful response would start by asking whether they want help and listening to their answer. The station has its own responsibility too. A dependable boarding process would give Alex more control over an ordinary trip to work.",
    source:
      "Dax Everitt, “Crowd,” Sisters of Frida, 2019. Used by permission of the author in the supplied compilation; all rights reserved. Alex is referred to with they/them pronouns.",
    related: ["Book-2-2", "Book-1-2"],
  },
  {
    id: "Book-4-2",
    title: 'Excerpt from "Roughing It": Lost in the Snow',
    short: "Following our own tracks",
    author: "Mark Twain",
    year: 1872,
    genre: "Humorous travel narrative · excerpt",
    theme: "Travel & belonging",
    motif: "snow",
    color: "#526d80",
    question:
      "When does confidence become a dangerous substitute for evidence?",
    summary:
      "Twain’s travelers enter heavy snow trusting Ollendorff’s supposed instinct for direction. Fresh tracks seem to confirm their progress until they discover that they have been following their own circular route. They later follow a stagecoach, but its tracks disappear and rows of buried shrubs imitate roads. Their attempt to make a fire fails spectacularly, and the horses wander away. Exaggeration, ironic reversals and misplaced confidence create humor, while cold, darkness and the disappearance of another traveler keep real danger present. The excerpt repeatedly exposes the gap between what the group believes and what its observations actually establish.",
    focus:
      "Track obstacles in sequence: hidden roads, poor visibility, a circular route, disappearing tracks, misleading shrubs, cold, a failed fire and lost horses.",
    evidence: [
      [
        "The travelers mistake repetition for progress.",
        "Increasingly fresh tracks are interpreted as evidence that another party is nearby.",
        "The later recognition that the tracks are their own turns earlier confidence into dramatic irony.",
      ],
      [
        "Humor does not erase danger.",
        "The comic argument about direction sits beside the narrator’s account of the Swede’s disappearance.",
        "The narrator’s inferred fate for the Swede darkens the mood and raises the stakes; it is not an eyewitness report of his death.",
      ],
      [
        "Book knowledge is tested against experience.",
        "The group trusts a method of making fire it has only read about, then scatters the twigs.",
        "The exaggerated failure satirizes unquestioned confidence, including the narrator’s own mistakes.",
      ],
    ],
    vocab: [
      [
        "dubious",
        "Doubtful or unreliable.",
        "The group’s route becomes dubious in the snow.",
      ],
      [
        "treacherous",
        "Dangerous in a way that can deceive.",
        "The familiar-looking tracks become a treacherous guide.",
      ],
      [
        "placid",
        "Calm or undisturbed.",
        "Twain contrasts placid comfort with sudden alarm.",
      ],
      [
        "consternation",
        "Dismay or alarm at something unexpected.",
        "The loss of the road fills the travelers with consternation.",
      ],
    ],
    reflection:
      "The travelers read fresh tracks as evidence that someone else is ahead. That is believable at first, which makes the discovery that they have been following their own tracks funnier. Looking back, the fading landmarks and snow-covered road give them very little evidence about where they are. I like how Twain lets the same tracks support two stories. The difference comes from whether the travelers are willing to test what they assumed when they first saw them.",
    source:
      "Mark Twain, Roughing It, 1872. The supplied “Lost in the Snow” excerpt is in the public domain. The journey diagram is schematic, not a geographical reconstruction.",
    related: ["Book-3-2", "Book-5-2"],
  },
  {
    id: "Book-5-2",
    title: "Why there's no place like home for the holidays",
    short: "The geography of belonging",
    author: "Frank T. McAndrew",
    year: 2017,
    genre: "Psychology explainer",
    theme: "Travel & belonging",
    motif: "home",
    color: "#7b6341",
    question: "Is home an address, a memory, or a relationship?",
    summary:
      "McAndrew explores why home can carry meaning far beyond a building. Emotional attachment to places helps organize identity, memories and relationships. Survey responses show that people may locate home where they grew up, where they live, where they spent the longest time, or where their family has roots. Cultural examples connect domestic spaces with order and community, while holiday rituals renew social bonds. The argument moves from familiar seasonal feelings to psychological and cultural explanations. Home emerges as a connection between past and present, rather than a location that everyone defines in the same way.",
    focus:
      "Compare meanings of home. The article connects place with identity, comfort, family roots, memories and rituals; a current address is only one possible meaning.",
    evidence: [
      [
        "Home is not a single location category.",
        "The reported 2008 Pew responses distinguish birthplace, current residence, longest residence and family roots.",
        "The range of answers supports the idea that belonging cannot be inferred from an address alone.",
      ],
      [
        "Ritual makes attachment social.",
        "The discussion of homecoming describes meals, gifts and visits renewing family connections.",
        "Home is sustained through repeated relationships and practices, not just private affection for a building.",
      ],
      [
        "The structure expands a familiar feeling.",
        "Seasonal songs introduce a discussion of psychological language and cultural examples.",
        "This movement helps readers connect ordinary longing with a broader argument about identity and place.",
      ],
    ],
    vocab: [
      [
        "wistful",
        "Showing a thoughtful longing for something absent.",
        "A wistful song can bring a remembered home to mind.",
      ],
      [
        "transcends",
        "Goes beyond a limit.",
        "The meaning of home transcends its walls.",
      ],
      [
        "connotes",
        "Suggests an associated meaning.",
        "Home connotes belonging as well as shelter.",
      ],
      [
        "consecrated",
        "Made or treated as sacred.",
        "The article describes homes being consecrated during a ceremony.",
      ],
    ],
    reflection:
      "I think a person can have more than one home. McAndrew’s account of the Pew survey shows that some people think first of where they grew up, while others choose where they live now or where their family has roots. Those answers suggest different kinds of attachment. A person might turn to a childhood place for a sense of continuity and to a newer community for daily connection. Which place comes to mind can depend on what the person is looking for.",
    source:
      "Frank T. McAndrew, Knox College, The Conversation, December 13, 2017. © 2017 The Conversation; CC-BY-ND. The chart uses selected 2008 Pew responses as reported in the supplied article.",
    related: ["Book-6-2", "Book-7-2"],
  },
  {
    id: "Book-6-2",
    title: "Making Up Thanksgiving as She Went Along",
    short: "A tradition of her own",
    author: "Sarah Lyall",
    year: 2017,
    genre: "Personal essay",
    theme: "Travel & belonging",
    motif: "table",
    color: "#a05940",
    question: "Can changing a tradition preserve what matters most about it?",
    summary:
      "Remembering Thanksgivings in England, Lyall describes the freedom to reshape a holiday away from family expectations. She changes the schedule, discards disliked dishes and introduces foods and decorations she enjoys. Playful observations about her English guests create a tone of amused independence. The essay then turns toward a sour-cream apple pie associated with her friend Connie Hays, who died young. What first appears to be a story about inventing traditions becomes a reflection on affection and remembrance. A recipe carries continuity even as the surrounding celebration changes, suggesting that personal meaning can matter more than strict adherence to custom.",
    focus:
      "Track Lyall’s feelings: amused freedom from expectations, pleasure in improvisation, and tenderness when the pie recalls Connie. The emotional shift is supported by the change in focus.",
    evidence: [
      [
        "Distance creates room for choice.",
        "Early paragraphs describe changing the celebration’s day and removing unwanted dishes.",
        "These details establish independence from inherited expectations without rejecting the gathering itself.",
      ],
      [
        "The pie changes the essay’s emotional center.",
        "The dessert section becomes a memory of sharing pie with Connie and receiving her cookbook.",
        "A concrete food links present celebration to friendship and loss, deepening the earlier humor.",
      ],
      [
        "Imperfection can hold meaning.",
        "The final paragraph admits uneven cooking while emphasizing affection associated with the recipe.",
        "The conclusion values a relationship over culinary correctness.",
      ],
    ],
    vocab: [
      [
        "jettisoned",
        "Discarded or abandoned.",
        "Lyall jettisoned dishes she had never enjoyed.",
      ],
      [
        "stringent",
        "Very strict or demanding.",
        "Distance gives her freedom from stringent expectations.",
      ],
      [
        "garish",
        "Very bright and showy.",
        "Garish table decorations express her playful independence.",
      ],
      [
        "beleaguered",
        "Under pressure or facing many difficulties.",
        "The beleaguered reporters share a comforting pie.",
      ],
    ],
    reflection:
      "Lyall’s apple pie makes me think that a tradition can keep its meaning even when the rest of the occasion changes. She moves Thanksgiving to fit life in England and changes the food she serves. Making her friend Connie’s pie still gives her a way to remember their friendship. The form matters when it carries a memory, and that particular recipe does. The other parts of the meal have room to change because their meaning comes from gathering together.",
    source:
      "Sarah Lyall, The New York Times, 2017. © 2017 The New York Times Company; all rights reserved. Supplied under license. This page is original study commentary rather than a reproduction of the essay.",
    related: ["Book-5-2", "Book-7-2"],
  },
  {
    id: "Book-7-2",
    title: "Tết: Celebrating the New Year",
    short: "Welcoming a new beginning",
    author: "Christine Graf",
    year: 2012,
    genre: "Cultural informational text",
    theme: "Travel & belonging",
    motif: "tet",
    color: "#a24636",
    question:
      "How do symbols and rituals turn a new year into a shared beginning?",
    summary:
      "Graf presents Tết through preparations, symbolic objects and beliefs about good fortune. The text describes cleaning, settling disputes and gathering with family, then explains the Kitchen Gods, protective bamboo poles and the significance of red. Gifts of lucky money and ideas about first visitors connect everyday actions with hopes for the coming year. A sequence from preparation to celebration gives the customs a shared organizing pattern of renewal. These are the customs as represented in the supplied 2012 text. Its broad statements and some food or legend details should not be treated as a universal account of every Vietnamese family’s practices.",
    focus:
      "Identify beliefs about luck and protection. In Graf’s account, red, cây nêu, first visitors and avoiding sweeping during Tết all connect actions or objects to hopes for the year.",
    evidence: [
      [
        "Preparation makes renewal practical and symbolic.",
        "The opening customs include cleaning homes, paying debts and settling disputes.",
        "Physical and social changes prepare a fresh beginning, linking personal actions with a shared holiday.",
      ],
      [
        "Objects express ideas about protection and fortune.",
        "The article explains red decorations, bamboo poles and lucky-money envelopes.",
        "Explaining symbols helps readers see a meaning beyond appearance or the gift’s monetary value.",
      ],
      [
        "Chronological order unifies many customs.",
        "The text moves from preparations to the holiday’s beginning, visits and celebrations.",
        "The sequence makes a varied set of beliefs easier to follow. The cultural account still needs to be read as one author’s representation.",
      ],
    ],
    vocab: [
      [
        "disputes",
        "Arguments or disagreements.",
        "Settling disputes is part of the preparation described.",
      ],
      [
        "merchandise",
        "Goods offered for sale.",
        "Markets fill with holiday merchandise.",
      ],
      [
        "symbolize",
        "Represent an idea or meaning.",
        "Red decorations symbolize luck in the article’s account.",
      ],
      [
        "prosperity",
        "Success and material wellbeing.",
        "The celebration expresses hopes for prosperity in the coming year.",
      ],
    ],
    reflection:
      "I would introduce a Tết custom through the meaning Graf gives it and then leave room for family differences. For example, the article describes the first visitor of the new year as a sign of how the year might go. That detail helps explain why the timing of a visit can matter. Accounts from families in different regions or generations could show how some people observe the custom closely, how others adapt it and what meanings they attach to it today.",
    source:
      "Christine Graf, Faces, 2012. © Cricket Media, Inc.; reproduced by permission in the supplied compilation. Cricket Media prohibits commercial use or distribution without permission. This page avoids reproducing the article and does not endorse its disputed food or legend details.",
    related: ["Book-5-2", "Book-6-2"],
  },
];

readings.forEach((reading, i) => {
  reading.number = i + 1;
  reading.semester = i < 8 ? 1 : 2;
  reading.path = `${i < 8 ? "First" : "Second"} semester/${reading.id}/index.html`;
});

export const visibleReadings = readings.filter((reading) =>
  isSemesterVisible(reading.semester),
);
