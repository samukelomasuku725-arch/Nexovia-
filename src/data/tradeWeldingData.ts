import { Track } from '../types';

export const WELDING_TRACK: Track = {
  id: 'welding',
  title: 'Welding',
  tagline: 'Learn Arc (SMAW), MIG, TIG, joint prep, symbols, and defect inspection for coded welding careers.',
  description:
    'Complete practical welding pathway covering PPE, arc flash safety, Stick (SMAW), MIG/MAG, TIG welding, joints and positions (1F–4G), SANS welding symbols, grinding prep, and weld defect testing.',
  level: 'Beginner',
  durationHours: 16,
  iconName: 'Flame',
  imagePath: '/src/assets/images/track_cloud_1790671019023.jpg',
  category: 'trade',
  skills: [
    'Welding PPE & Arc Safety',
    'Arc Welding (SMAW)',
    'MIG & TIG Welding',
    'Joints & 1F-4G Positions',
    'Welding Symbols',
    'Defect Inspection'
  ],
  modules: [
    {
      id: 'mod-weld-1',
      trackId: 'welding',
      title: 'Welding Safety & Core Welding Processes',
      description: 'Build safe habits against arc eye and fumes while mastering Stick (SMAW), MIG, and TIG basics.',
      order: 1,
      lessons: [
        {
          id: 'weld-lesson-1',
          moduleId: 'mod-weld-1',
          trackId: 'welding',
          title: 'Safety, PPE and Welding Hazards',
          subtitle: 'Protect eyes from arc flash, lungs from welding fumes, and workshops from sparks and cylinders.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Welding generates intense ultraviolet light, molten sparks at over 1 500 °C, toxic metal fumes, and high electrical currents. Mastering welding safety is the number-one requirement before striking an arc in any South African fabrication bay.',
            keyTakeaways: [
              'Always wear a proper welding helmet (Shade 10–13) plus clear safety glasses underneath when chipping hot slag.',
              'Wear flame-retardant leather welding gloves, leather apron/spats, and 100% cotton overalls (never synthetic polyester or nylon that melts onto skin).',
              'Ensure strong fume extraction or cross-ventilation, never weld near flammable liquids/empty fuel drums, and keep gas cylinders chained upright.'
            ],
            sections: [
              {
                heading: '1. Arc Eye, Skin Burns & Correct Shade Helmet',
                body: 'The electric welding arc emits ultraviolet (UV) and infrared radiation just like staring at the sun. Even a brief 1-second flash without a helmet causes "arc eye" (painful gritty burning eyes 4–8 hours later) and severe UV skin burn. Use a shade 10–13 welding helmet (auto-darkening or fixed shade) and warn nearby workers by shouting "Eyes!" or closing welding curtains before striking.',
                callout: {
                  type: 'warning',
                  text: 'ALWAYS wear clear safety glasses underneath your welding helmet! When you flip up the helmet and chip hot slag with a chipping hammer, cooling slag flies straight toward your eyes.'
                }
              },
              {
                heading: '2. Clothing, Fumes & Confined Spaces',
                body: 'Never wear synthetic shirts, nylon jackets, or frayed cuffed pants—sparks melt plastics straight into skin or lodge inside folded pant cuffs. Wear boots covered by trouser legs or leather spats. Galvanised steel (zinc-coated) releases toxic zinc fumes ("metal fume fever") when welded; always grind off galvanising near the joint and use local fume extraction or a proper P2/P3 welding respirator.'
              },
              {
                heading: '3. Fire Watch, Gas Cylinders & Electric Shock Prevention',
                body: 'Clear combustible cardboard, rags, grease, and thinners at least 10 metres from the welding bay, or cover them with fire blankets. Never weld closed drums or old petrol/diesel tanks—trapped vapours explode violently! Keep welding leads dry, intact (no exposed copper), and never stand in water while holding an electrode holder. Chain oxygen and acetylene/argon cylinders upright away from heat.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Welder PPE & Safe Bay Setup Diagram',
            subtitle: 'Complete leather protection, fume hood airflow, welding screens, and fire watch clearance',
            labels: [
              'Shade 10–13 Helmet + Clear Safety Glasses Under Helmet',
              'Fume Extractor Positioned Above Arc Zone',
              'Gauntlet Leather Gloves & Flame-Retardant Cotton Overalls',
              'Trousers Over Steel-Toe Boots (No Cuffs) + Fire Extinguisher Nearby'
            ]
          },
          tradeTerms: [
            {
              term: 'Arc Eye (Photokeratitis)',
              englishExplanation: 'Painful UV burn of the eyes caused by looking at an unshielded welding arc, feeling like sand in the eyes.',
              homeExplanations: {
                zu: 'Ukusha okubuhlungu kwamehlo okubangelwa ukubuka ilangabi le-welding ngaphandle kwesivikelo.',
                xh: 'Ukutsha okubuhlungu kwamehlo ngenxa yokujonga ilangatye lokuwelda ngaphandle kwesikhuseli.',
                ts: 'Ku vava ka mahlo loku vangiwaka hi ku languta rivoni ra welding u nga ambalanga helmet.',
                nso: 'Go swa ga mahlo mo go bohloko go go bakwago ke go lebelela lelakabe la welding ntle le tšhireletšo.',
                af: 'Pynlike UV-brand van die oë wat veroorsaak word deur sonder ’n sweismasker na ’n boog te kyk.'
              }
            },
            {
              term: 'Slag',
              englishExplanation: 'Hard glass-like flux crust cooling on top of a Stick/FCAW weld bead that must be chipped off with a chipping hammer.',
              homeExplanations: {
                zu: 'Uqwembe olunzima olungaphezu komthungo we-welding okufanele lushaywe ngesando se-chipping.',
                ts: 'Xikhokholo xo nononhwa ehenhla ka weld lexi faneleke ku tlimbiwa hi hamula ya chipping.',
                af: 'Harde glasagtige kors wat bo-op ’n sweisnaat vorm en afgekap moet word nadat dit afgekoel het.'
              }
            },
            {
              term: 'Fume Extraction',
              englishExplanation: 'Ventilation fan and hood drawing toxic welding smoke and gases away from the welder’s breathing zone.',
              homeExplanations: {
                zu: 'Umshini ohosha intuthu enobuthi ye-welding uyikhiphe endaweni yokuphefumula.',
                ts: 'Muchini wo koka musi wa chefu wa welding leswaku u nga hefemuriwanga.',
                af: 'Ventilasie-suigstelsel wat skadelike sweisdampe uit die sweiser se asemhalingsone verwyder.'
              }
            }
          ],
          toolsNeeded: [
            'Auto-Darkening / Shade 10–12 Welding Helmet & Safety Glasses Underneath',
            'Gauntlet Leather Welding Gloves & Flame-Resistant Leather Apron / Jacket',
            'Welding Screens / UV Curtains & Fume Extraction Hood',
            'Steel-Toe Welding Boots (Covered Laces) & Welding Respirator'
          ],
          safetyWarning:
            'NEVER weld inside a workshop without UV welding curtains protecting bystanders, NEVER weld or grind near fuel drums or flammable solvents, and always wear safety glasses underneath your welding hood when chipping hot slag.',
          practicalTask: {
            title: 'Welding Bay Safety & PPE Readiness Check',
            steps: [
              'Inspect a welding helmet lens (check outer clear spatter plate and shade glass for cracks), leather gauntlet gloves, and overalls.',
              'Trace the welding machine earth clamp cable and electrode lead for frayed insulation or loose lugs.',
              'Confirm a 10 m clear spark radius, fire extinguisher position, and proper chaining of shielding gas bottles.'
            ],
            safetyCheck: 'Never test an electrode holder by tapping it on a gas cylinder or compressed air pipe.',
            expectedOutcome: 'Zero exposed copper leads, intact Shade 10+ helmet + clear safety glasses, and verified fire-safe bay.'
          },
          quiz: [
            {
              id: 'weld-q-1-1',
              question: 'Why must you still wear clear safety glasses UNDERNEATH a welding helmet?',
              options: [
                'To look darker through the helmet',
                'To protect your eyes from flying hot slag shards when the helmet is lifted to chip the weld',
                'To prevent sweating',
                'To filter welding ultraviolet light without the helmet'
              ],
              correctIndex: 1,
              explanation: 'Once the helmet is raised after welding, chipping hot slag with a chipping hammer throws sharp, hot fragments.'
            },
            {
              id: 'weld-q-1-2',
              question: 'Which clothing material is SAFE to wear under a leather welding apron?',
              options: [
                '100% heavy cotton overalls',
                'Nylon tracksuit pants',
                'Polyester football jersey',
                'Acrylic fleece hoodie'
              ],
              correctIndex: 0,
              explanation: 'Heavy cotton chars rather than melting; synthetic plastics like polyester and nylon melt directly into burned skin.'
            },
            {
              id: 'weld-q-1-3',
              question: 'What hazard occurs if you weld directly on galvanised (zinc-coated) steel without preparation or extraction?',
              options: [
                'The steel freezes instantly',
                'Toxic zinc oxide fumes can cause "metal fume fever"',
                'The earth clamp melts silently',
                'The helmet shade turns clear'
              ],
              correctIndex: 1,
              explanation: 'Vaporised zinc creates dangerous white fumes; grind galvanising back ~25 mm and use fume extraction + respirator.'
            },
            {
              id: 'weld-q-1-4',
              question: 'Why must you NEVER weld or grind directly onto an empty, unpurged petrol or diesel drum?',
              options: [
                'The paint scratches off',
                'Residual fuel vapours inside can explode violently from heat and sparks',
                'Drums are too thin to weld',
                'It wastes welding rods'
              ],
              correctIndex: 1,
              explanation: 'Even "empty" fuel drums contain explosive vapour-air mixtures.'
            },
            {
              id: 'weld-q-1-5',
              question: 'How should high-pressure welding gas cylinders (e.g., Argon or Oxygen) always be stored?',
              options: [
                'Lying flat on the floor',
                'Standing upright and chained securely to a wall or trolley',
                'Leaning loosely in a corner',
                'With oil wiped on the valve threads'
              ],
              correctIndex: 1,
              explanation: 'If an unchained cylinder falls and snaps its valve off, it turns into a deadly high-pressure rocket.'
            }
          ],
          audioScript:
            'Lesson 1 covers Welding Safety and PPE. Wear Shade 10 to 13 helmet plus clear glasses underneath, wear 100% cotton and leather gear, extract toxic fumes, and never weld sealed fuel drums.'
        },
        {
          id: 'weld-lesson-2',
          moduleId: 'mod-weld-1',
          trackId: 'welding',
          title: 'Arc Welding Basics',
          subtitle: 'Master SMAW (Stick) electrodes, amperage settings, arc length, angle, and travel speed (CLAMS).',
          durationMinutes: 25,
          readTime: '9 min read',
          content: {
            overview:
              'Shielded Metal Arc Welding (SMAW), commonly called Stick or Arc Welding, is South Africa’s most widely used site and workshop process. The flux coating melts to form both a protective gas shield and slag layer, allowing welding outdoors even in light wind.',
            keyTakeaways: [
              'Quick amp rule for mild steel E6013 rods: Amps ≈ 30–40 × rod diameter in mm (e.g., 2.5 mm rod ≈ 75–95 A; 3.2 mm rod ≈ 105–130 A).',
              'Master CLAMS: Current (Amps), Length of Arc (equal to core wire diameter), Angle (15° drag), Manipulation, and Speed.',
              'Keep electrodes dry (store low-hydrogen 7018 rods in a heated rod oven) to prevent hydrogen porosity and cracking.'
            ],
            sections: [
              {
                heading: '1. Electrodes & Setting Correct Amperage',
                body: 'A welding rod has a steel core wire surrounded by flux. In South Africa, E6013 (general mild steel rutile rod) and E7018 (low-hydrogen structural rod) are most common. Sizes 2.5 mm and 3.2 mm cover most workshop work. Rough starting current rule: ~35 amps per mm of core diameter (2.5 mm rod = 70–95 A; 3.2 mm rod = 100–130 A). Too low causes the rod to stick and produce tall, ropy beads with slag traps; too high causes excessive spatter and undercut.'
              },
              {
                heading: '2. Striking the Arc & Controlling CLAMS',
                body: 'Strike the arc like striking a match (scratch start) or tap lightly and immediately lift by 2–3 mm—do NOT hold the rod against the plate or it welds itself stuck! Keep arc length roughly equal to the bare rod thickness (about 2.5–3 mm). Hold the rod tilted ~15° backward (drag/pull technique) and watch the molten puddle—never watch only the bright spark tip. Move steadily so the puddle ripples are even and slag peels cleanly on its own.',
                callout: {
                  type: 'tip',
                  text: 'In Stick welding, always DRAG ("If there is slag, you drag!") so molten slag stays behind the puddle instead of running ahead and trapping inside the weld.'
                }
              },
              {
                heading: '3. Polarity & Good Earth Clamp Contact',
                body: 'Grind rust, paint, and mill scale off the spot where the earth clamp attaches so the return circuit has zero resistance. Most E6013 rods run well on AC or DCEN/DCEP, whereas E7018 structural rods normally run on DCEP (Direct Current Electrode Positive—stinger in the + socket, earth clamp in the − socket) for smooth, deep penetration.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'SMAW Arc Welding Angle, Arc Length & Bead Anatomy',
            subtitle: '15° travel drag angle, 2.5–3 mm arc gap, molten pool, and cooling slag shield',
            labels: [
              'Electrode Core + Flux Coating (E6013 / E7018)',
              '15° Drag Angle Moving Away From Puddle',
              'Arc Length ≈ Electrode Core Diameter (2–3 mm)',
              'Protective Gas Shield + Cooling Slag Over Weld Bead'
            ]
          },
          tradeTerms: [
            {
              term: 'SMAW (Stick Welding)',
              englishExplanation: 'Shielded Metal Arc Welding using a consumable flux-coated metal electrode rod.',
              homeExplanations: {
                zu: 'Ukuwelda usebenzisa induku ye-welding enembozo ye-flux evikela intuthu nomthungo.',
                xh: 'Ukuwelda kusetyenziswa intonga eyogqunywe nge-flux ekhusela udibaniso.',
                ts: 'Ku welda hi ku tirhisa rod ya welding leyi phutseriweke hi flux.',
                af: 'Boogsweiswerk met ’n verbruikbare vloeimiddel-bedekte elektrode-staaf.'
              }
            },
            {
              term: 'Undercut',
              englishExplanation: 'A melted groove cut along the edge (toe) of a weld bead caused by too much current or moving too fast.',
              homeExplanations: {
                zu: 'Umsele ogubhekile eceleni komthungo we-welding obangelwa amandla aphezulu noma ukushesha kakhulu.',
                ts: 'Mufolo lowu tsemiweke etlhelo ka weld hikwalaho ka current ya le henhla kumbe ku hatlisa ngopfu.',
                af: '’n Ingevrete groef langs die rand van ’n sweisnaat veroorsaak deur te hoë stroom of spoed.'
              }
            },
            {
              term: 'E6013 Electrode',
              englishExplanation: 'All-position mild steel general-purpose rutile welding rod ideal for beginners and light fabrication.',
              homeExplanations: {
                zu: 'Induku ye-welding yensimbi ejwayelekile elungele abafundi nemisebenzi eminingi ye-mild steel.',
                ts: 'Rod ya welding leyi tolovelekeke ya mild steel leyi tirhisiwaka eka swiyimo hinkwaswo.',
                af: 'Algemenepos-sagtestaalelektrode ideaal vir daaglikse vervaardiging en beginners.'
              }
            }
          ],
          toolsNeeded: [
            'DC/AC SMAW Arc Welder, Electrode Holder & Heavy Earth Clamp',
            'E6013 (3.2 mm) & Dry Low-Hydrogen E7018 Electrodes (Quiver)',
            'Chipping Hammer, Steel Wire Brush & Welding Pliers (Welpers)',
            '6 mm Mild Steel Practice Plate & Shade 10–12 Welding Helmet'
          ],
          safetyWarning:
            'Verify electrode leads have zero bare copper cracks, confirm dry floor/gloves before touching live stingers (shock hazard), and ALWAYS wear eye protection while chipping hot slag.',
          practicalTask: {
            title: 'Run 3 Straight Stringer Beads on 6 mm Mild Steel',
            steps: [
              'Clean a 6 mm mild steel test plate with a wire brush/grinder and clamp the earth cable tightly to bare metal.',
              'Insert a 2.5 mm E6013 electrode, set the inverter to ~85 A, and strike using the match-scratch method.',
              'Keep a tight ~2.5 mm arc length and 15° drag angle, lay three straight parallel beads, let cool, wear clear safety glasses, and chip off the slag.'
            ],
            safetyCheck: 'Wear full helmet + clear safety glasses under helmet before chipping hot slag.',
            expectedOutcome: 'Even, uniform ripple beads with smooth edges, zero undercut, and easily peeling slag.'
          },
          quiz: [
            {
              id: 'weld-q-2-1',
              question: 'What is a reliable starting amperage range for a 2.5 mm E6013 mild steel Stick electrode?',
              options: ['20–30 A', '70–95 A', '180–220 A', '300–350 A'],
              correctIndex: 1,
              explanation: 'Using ~30–40 amps per mm diameter puts a 2.5 mm rod right around 75–95 amps.'
            },
            {
              id: 'weld-q-2-2',
              question: 'What is the golden rule regarding travel direction when Stick (SMAW) or Flux-Core welding?',
              options: [
                'Always push forward into the slag',
                'If there is slag, you drag (pull backward at ~15°)',
                'Hold the rod strictly at 0° flat against the steel',
                'Weave 50 mm wide on every pass'
              ],
              correctIndex: 1,
              explanation: 'Dragging keeps the flux slag trailing behind the molten weld pool so slag is not trapped inside the metal.'
            },
            {
              id: 'weld-q-2-3',
              question: 'What usually causes a groove ("undercut") melted along the side toes of a Stick weld bead?',
              options: [
                'Amperage set too high or travel speed too fast without filling the edges',
                'Plate cleaned too well',
                'Amperage set too low',
                'Earth clamp placed on clean steel'
              ],
              correctIndex: 0,
              explanation: 'Excessive heat/current blasts base metal away along the bead edge before molten filler fills the groove.'
            },
            {
              id: 'weld-q-2-4',
              question: 'Why must low-hydrogen E7018 electrodes be stored in a warm rod oven?',
              options: [
                'To dry out moisture that would otherwise cause hydrogen cracking and porosity',
                'To melt the flux off before welding',
                'To make the steel core bend easier',
                'To turn AC into DC'
              ],
              correctIndex: 0,
              explanation: 'Damp flux introduces hydrogen gas into the weld metal, causing brittle delayed cracks and pinholes.'
            },
            {
              id: 'weld-q-2-5',
              question: 'Approximately how long should the arc gap be kept while Stick welding?',
              options: [
                '15 mm high above the plate',
                'Roughly equal to the diameter of the bare electrode core wire (2–3 mm)',
                'Pressing the flux firmly into the steel with zero gap',
                '25 mm long'
              ],
              correctIndex: 1,
              explanation: 'An arc length matching the core wire diameter keeps voltage steady, shielding tight, and spatter low.'
            }
          ],
          audioScript:
            'Lesson 2 covers Arc or Stick Welding. Set about 75 to 95 amps for a 2.5 mm rod, keep arc length equal to rod diameter, and drag at 15 degrees so slag stays behind the puddle.'
        },
        {
          id: 'weld-lesson-3',
          moduleId: 'mod-weld-1',
          trackId: 'welding',
          title: 'MIG Welding Basics',
          subtitle: 'Set voltage, wire feed speed, shielding gas flow, and push technique for clean GMAW welds.',
          durationMinutes: 25,
          readTime: '9 min read',
          content: {
            overview:
              'MIG (Metal Inert Gas / GMAW) feeds a continuous solid wire electrode through a handheld gun while shielding gas protects the weld puddle. Because there is no flux slag to chip off (when using solid ER70S-6 wire), MIG is fast and widely used in South African automotive body shops, trailer building, and steel fabrication.',
            keyTakeaways: [
              'MIG has TWO main settings you balance together: Voltage (controls arc length/bead flatness) and Wire Feed Speed (controls amperage/penetration).',
              'Standard mild steel shielding gas is CO2 or 80% Argon / 20% CO2 ("Argoshield" / "Coogar") set at 12–15 litres per minute (L/min).',
              'Keep contact tip stick-out around 10–12 mm, use a slight PUSH angle (10–15°), and listen for the smooth "frying bacon" sizzle.'
            ],
            sections: [
              {
                heading: '1. How Wire Feed Speed, Voltage & Gas Flow Work Together',
                body: 'Unlike Stick welders (constant current), MIG machines are Constant Voltage (CV). Turning up Wire Feed Speed automatically increases welding current (amps). When Voltage and Wire Feed Speed are matched properly, the arc makes a steady crisp sizzling sound like frying bacon! Too high voltage for the wire speed causes a loud popping, burnback to the tip, and wide flat beads; too little voltage causes wire stubbing into the plate like a machine gun.'
              },
              {
                heading: '2. Shielding Gas, Contact Tip Stick-Out & Clean Metal',
                body: 'Solid MIG wire needs shielding gas—usually CO2 (deep penetration, slightly more spatter) or Argon/CO2 mix (smooth, low spatter)—flowing at 12–15 L/min at the nozzle. Never MIG weld outdoors in windy conditions or near fans without windbreaks, because wind blows the gas away and creates Swiss-cheese porosity! Keep the wire stick-out (nozzle to plate) short at 10–12 mm and trim the wire ball cleanly with side cutters before starting.',
                callout: {
                  type: 'warning',
                  text: 'Solid MIG wire does NOT tolerate heavy rust, mill scale, paint, or oil—always grind the joint bright silver before welding!'
                }
              },
              {
                heading: '3. Push vs Pull & Gun Maintenance',
                body: 'With gas-shielded solid MIG wire, a slight 10–15° PUSH angle gives clear visibility of the joint ahead and spreads a flatter, cleaner bead. Keep anti-spatter spray on the copper nozzle (not inside the wire path), check drive roller tension so wire slips slightly if pinched rather than bird-nesting inside the liner, and verify DCEP polarity (gun positive) for solid wire.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'MIG (GMAW) Gun, Gas Nozzle & Wire Stick-Out Diagram',
            subtitle: '10–12 mm wire stick-out, 10–15° push travel, shielding gas cone, and clean ER70S-6 wire',
            labels: [
              'Copper Contact Tip Inside Gas Nozzle',
              '10–12 mm Wire Stick-Out (CTWD)',
              '12–15 L/min Argon/CO2 Gas Shield Cone',
              '10–15° Push Angle Along Bright Ground Mild Steel'
            ]
          },
          tradeTerms: [
            {
              term: 'Wire Feed Speed (WFS)',
              englishExplanation: 'Speed at which solid wire feeds from the spool; turning up WFS increases welding amperage.',
              homeExplanations: {
                zu: 'Ijubane eliphumisa ucingo lwe-MIG; ukwenyusa leli jubane kwandisa ama-amps okushisa.',
                ts: 'Rivilo leri waya ya MIG yi humaka ha rona; ku engetela rivilo swi engetela amps.',
                af: 'Spoed waarteen sweisdraad voer; hoër draadspoed verhoog die sweisstroom (ampère).'
              }
            },
            {
              term: 'Porosity',
              englishExplanation: 'Tiny gas bubbles or pinholes trapped in a solidifying weld, usually from wind blowing away shielding gas or dirty metal.',
              homeExplanations: {
                zu: 'Izimbobo ezincane ezingaphakathi emthungweni ezidalwa umoya ovunguza i-gas noma insimbi engcolile.',
                ts: 'Swimbhovo leswitsongo endzeni ka weld leswi vangiwaka hi moya wu susa gasi kumbe thyaka.',
                af: 'Klein gasblasies of speldgaatjies in ’n sweisnaat, gewoonlik weens wind of vuil metaal.'
              }
            },
            {
              term: 'Contact Tip Stick-Out',
              englishExplanation: 'The length of bare welding wire extending from the copper contact tip to the workpiece (typically 10–12 mm).',
              homeExplanations: {
                zu: 'Ubude bocingo oluvela ngaphandle kwe-contact tip ye-MIG (okufanele bube ngu-10–12 mm).',
                ts: 'Ku leha ka waya leyi humaka eka contact tip ku ya eka nsimbi (10–12 mm).',
                af: 'Die lengte kaal draad wat by die koper-kontakpunt uitsteek (gewoonlik 10–12 mm).'
              }
            }
          ],
          toolsNeeded: [
            'MIG/MAG Wire-Feed Power Source & Gun with Clean Contact Tip & Nozzle',
            'ER70S-6 Mild Steel Filler Wire Spool & Argon/CO2 Shielding Gas Cylinder',
            'Flowmeter Gauge, Anti-Spatter Spray & Mig Welding Pliers',
            '4–6 mm Mild Steel Coupons & Wire Brush'
          ],
          safetyWarning:
            'Chain shielding gas cylinders upright BEFORE cracking the valve, cut hot MIG wire only after releasing trigger, and keep gun cables coiled smoothly without sharp kinks.',
          practicalTask: {
            title: 'MIG Setup, Flow Check & Clean Fillet Weld',
            steps: [
              'Grind two 3 mm mild steel flat plates bright and clean, set Argon/CO2 gas regulator flow to 12–15 L/min, and verify gun leads are DCEP (+).',
              'Snip the wire end cleanly, maintain 10–12 mm stick-out, and dial voltage + wire speed on scrap steel until you hear the smooth "frying bacon" sound.',
              'Weld a continuous 100 mm tee-fillet joint using a steady 10–15° push angle and inspect for smooth contour and zero pinholes.'
            ],
            safetyCheck: 'Close the shielding gas cylinder valve tightly when finished and bleed pressure from the regulator.',
            expectedOutcome: 'Smooth, bright weld bead with no porosity, balanced leg lengths, and minimal spatter.'
          },
          quiz: [
            {
              id: 'weld-q-3-1',
              question: 'What sound tells an experienced MIG welder that Voltage and Wire Feed Speed are properly matched?',
              options: [
                'Loud gunshot popping every second',
                'A steady, crisp sizzle like frying bacon',
                'Complete silence',
                'A scraping mechanical rattle'
              ],
              correctIndex: 1,
              explanation: 'Short-circuit transfer in well-tuned MIG produces a smooth, continuous frying-bacon sound.'
            },
            {
              id: 'weld-q-3-2',
              question: 'What happens if you try to MIG weld with solid wire outdoors in a strong breeze without wind screens?',
              options: [
                'The weld gets twice as strong.',
                'The wind blows away the shielding gas, causing severe porosity (pinholes).',
                'Wire feed speed doubles.',
                'The earth clamp stops conducting.'
              ],
              correctIndex: 1,
              explanation: 'Without the protective CO2 or Argon/CO2 envelope, oxygen and nitrogen contaminate the molten pool, leaving pinholes.'
            },
            {
              id: 'weld-q-3-3',
              question: 'On a MIG welder, increasing the Wire Feed Speed mainly changes which electrical parameter?',
              options: ['Shielding gas pressure', 'Welding amperage (current)', 'Wall plug frequency', 'Nozzle copper size'],
              correctIndex: 1,
              explanation: 'In a constant-voltage MIG machine, feeding wire faster draws proportionally higher current (amps).'
            },
            {
              id: 'weld-q-3-4',
              question: 'What is the ideal shielding gas flow rate for standard indoor workshop MIG welding?',
              options: ['1–2 L/min', '12–15 L/min', '45–60 L/min', '0 L/min'],
              correctIndex: 1,
              explanation: '12–15 L/min shields effectively; setting flow way too high creates turbulence that sucks air into the arc.'
            },
            {
              id: 'weld-q-3-5',
              question: 'What is the recommended wire stick-out length from the tip to the workpiece for standard MIG?',
              options: ['1–2 mm', '10–12 mm', '40–50 mm', '75 mm'],
              correctIndex: 1,
              explanation: '10–12 mm maintains proper shielding gas coverage and electrical resistance heating.'
            }
          ],
          audioScript:
            'Lesson 3 covers MIG Welding basics. Balance Voltage and Wire Feed Speed until you hear frying bacon, set 12 to 15 litres per minute shielding gas, keep 10 to 12 mm stick-out, and grind steel bright first.'
        },
        {
          id: 'weld-lesson-4',
          moduleId: 'mod-weld-1',
          trackId: 'welding',
          title: 'TIG Welding Basics',
          subtitle: 'Understand non-consumable tungsten electrodes, pure Argon shielding, DC vs AC, and precision control.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'TIG welding (GTAW) produces the cleanest, highest-precision welds on stainless steel, aluminium, chromoly, and thin pipe root passes. A non-consumable tungsten electrode establishes the arc while the welder feeds filler rod smoothly by hand.',
            keyTakeaways: [
              'TIG uses 100% Pure Argon shielding gas—never CO2 mixes—because CO2 burns up the hot tungsten tip instantly.',
              'Use DCEN (Direct Current Electrode Negative) for mild steel and stainless steel; use AC (Alternating Current) for aluminium to break its surface oxide.',
              'Never dip the sharp tungsten tip into the weld puddle or touch it with filler rod—contaminating the tungsten causes wild arc wander.'
            ],
            sections: [
              {
                heading: '1. Pure Argon, Tungsten & Polarity (DCEN vs AC)',
                body: 'Every TIG torch holds a sharpened tungsten electrode inside a ceramic cup. Mild steel and stainless steel weld on DCEN (torch in negative −, earth in positive +), focusing ~70% heat into the plate. Aluminium has a tough melting-point oxide layer, so it needs AC (high-frequency cleaning action) and a balled/blunt-tipped tungsten. Always use 100% Pure Argon at 8–12 L/min.'
              },
              {
                heading: '2. Grinding Tungsten & Dipping Technique',
                body: 'Grind DC steel tungstens lengthwise (along the point, never sideways) on a dedicated diamond or fine wheel so the arc tracks straight off the tip. Hold the torch ~75° tilted slightly forward, establish a tiny shiny puddle, dab the filler rod gently into the leading edge of the puddle, and keep the hot rod tip inside the Argon gas cone so it does not oxidise.',
                callout: {
                  type: 'tip',
                  text: 'If you accidentally touch the tungsten into the puddle, STOP immediately and re-grind a clean shiny tip—never keep welding with contaminated tungsten.'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'TIG Torch Angle, Filler Rod & Pure Argon Shielding',
            subtitle: 'Lengthwise-ground tungsten, 75° torch travel, 15° filler rod dabbing inside Argon envelope',
            labels: [
              'Ceramic Gas Cup Delivering 100% Pure Argon',
              'Sharpened Tungsten (Non-Consumable Electrode)',
              '15° Filler Rod Dabbed Into Leading Edge of Puddle',
              'DCEN for Steel/Stainless | AC for Aluminium'
            ]
          },
          tradeTerms: [
            {
              term: 'Tungsten Electrode',
              englishExplanation: 'High-melting-point metal needle in a TIG torch that carries the electric arc without melting into the weld.',
              homeExplanations: {
                zu: 'Inaliti yensimbi yohlobo lwe-tungsten emelana nokushisa ehamba ugesi we-TIG ngaphandle kokuncibilika.',
                ts: 'Ntsonga ya tungsten leyi khomaka rivoni ra TIG kambe yi nga n’oki endzeni ka weld.',
                af: 'Nie-verbruikbare wolframelektrode wat die boog dra sonder om deel van die sweislas te word.'
              }
            },
            {
              term: 'Pure Argon (100% Ar)',
              englishExplanation: 'Inert shielding gas required for all TIG welding to protect both the molten puddle and glowing tungsten.',
              homeExplanations: {
                zu: 'I-gas engaxubekile ye-Argon (100%) edingekayo ukuvikela umthungo ne-tungsten ekushiseni.',
                ts: 'Gasi ya Pure Argon (100%) leyi sirhelelaka puddle na tungsten eka TIG.',
                af: 'Suiwer Argon-beskermgas wat noodsaaklik is om die smeltpoel en wolfram teen lug te beskerm.'
              }
            },
            {
              term: 'DCEN (Electrode Negative)',
              englishExplanation: 'Polarity setup for steel and stainless TIG where the torch connects to (−) and work clamp to (+).',
              homeExplanations: {
                zu: 'Ukuxhumeka kwe-TIG lapho i-torch iya ku-minus (−) bese umsebenzi uya ku-plus (+) ensimbini.',
                ts: 'Ku boha torch eka minus (−) na earth eka plus (+) loko u welda nsimbi hi TIG.',
                af: 'Polariteit vir staal-TIG waar die flits aan die negatiewe (−) pool gekoppel word.'
              }
            }
          ],
          toolsNeeded: [
            'TIG (GTAW) Power Source (DCEN/AC), Torch, Collets & Ceramic Gas Cup',
            'Pure Green/Argon Shielding Cylinder & Flowmeter',
            '2% Lanthanated Tungsten Electrodes & Dedicated Tungsten Grinder Wheel',
            'TIG Filler Rods (ER70S-2) & Thin TIG Dexterity Gloves'
          ],
          safetyWarning:
            'NEVER grind Tungsten electrodes on a mild-steel grinder contaminated with grease, NEVER use bare fingers on hot filler wire ends, and keep cylinder valves chained upright.',
          practicalTask: {
            title: 'TIG Tungsten Prep & Autogenous Stringer Bead',
            steps: [
              'Grind a 1.6 mm or 2.4 mm lanthanated/ceriated tungsten electrode strictly lengthwise to a sharp 2× diameter taper.',
              'Set a TIG machine to DCEN at ~75 A, Pure Argon to 10 L/min, and verify post-flow gas timer is 5+ seconds.',
              'Clean 2 mm mild steel bright silver and run a smooth autogenous bead (no filler first) keeping a 2 mm arc gap without touching the puddle.'
            ],
            safetyCheck: 'Check fume extraction and inspect tungsten dust safety—use lanthanated/ceriated rather than radioactive thoriated tungsten where available.',
            expectedOutcome: 'Shiny silver bead with zero dark oxidation or tungsten contamination spots.'
          },
          quiz: [
            {
              id: 'weld-q-4-1',
              question: 'Which shielding gas is required for TIG (GTAW) welding?',
              options: [
                '100% Pure CO2',
                '100% Pure Argon',
                'Compressed workshop air',
                'Pure Oxygen'
              ],
              correctIndex: 1,
              explanation: 'Pure inert Argon protects both the weld puddle and red-hot tungsten tip; CO2 destroys tungsten instantly.'
            },
            {
              id: 'weld-q-4-2',
              question: 'Which current polarity is standard when TIG welding mild steel or stainless steel?',
              options: [
                'AC (Alternating Current)',
                'DCEN (Direct Current Electrode Negative)',
                'DCEP (Electrode Positive)',
                'Unrectified battery power'
              ],
              correctIndex: 1,
              explanation: 'DCEN places ~70% of arc heat on the steel workpiece while keeping the pointed tungsten cooler.'
            },
            {
              id: 'weld-q-4-3',
              question: 'Which current type is needed to TIG weld aluminium cleanly?',
              options: ['DCEN', 'AC (Alternating Current)', 'DCEP', 'Gas oxy-fuel only'],
              correctIndex: 1,
              explanation: 'AC breaks up aluminium’s high-melting-point oxide film on the electrode-positive half-cycle.'
            },
            {
              id: 'weld-q-4-4',
              question: 'What should you do immediately if your tungsten tip accidentally touches the molten weld puddle?',
              options: [
                'Keep welding until it burns clean.',
                'Stop, let cool safely, and re-grind a clean point on the tungsten.',
                'Dip it in water to cool quickly.',
                'Turn the gas bottle off.'
              ],
              correctIndex: 1,
              explanation: 'A puddle-dipped tungsten has steel melted onto its tip, causing an erratic arc and dirty weld inclusions.'
            },
            {
              id: 'weld-q-4-5',
              question: 'In which direction should grind lines run on a sharpened DC TIG tungsten?',
              options: [
                'Around the tip in rings',
                'Lengthwise (straight toward the sharp point)',
                'Crosswise at 45 degrees',
                'Do not grind tungsten'
              ],
              correctIndex: 1,
              explanation: 'Lengthwise grind marks focus electrons smoothly off the needle point into a tight, stable arc cone.'
            }
          ],
          audioScript:
            'Lesson 4 explains TIG Welding basics. Use 100% Pure Argon, DCEN polarity for steel and stainless, AC for aluminium, grind tungsten lengthwise, and re-grind immediately if dipped.'
        }
      ]
    },
    {
      id: 'mod-weld-2',
      trackId: 'welding',
      title: 'Joints, Drawings, Prep & Defect Inspection',
      description: 'Master weld positions, AWS/SANS symbols, bevel preparation, and spotting defects in trade tests.',
      order: 2,
      lessons: [
        {
          id: 'weld-lesson-5',
          moduleId: 'mod-weld-2',
          trackId: 'welding',
          title: 'Welding Positions and Joints',
          subtitle: 'Identify the 5 basic weld joints and 1F–4F / 1G–4G welding positions tested in trade assessments.',
          durationMinutes: 18,
          readTime: '6 min read',
          content: {
            overview:
              'Welders must weld structural steel not just flat on a table, but vertically and overhead too. Knowing the five standard weld joints and position codes (1F–4F for fillets, 1G–4G for grooves, plus 5G/6G for pipes) prepares you for coded welder tests.',
            keyTakeaways: [
              '5 Basic Weld Joints: Butt, Tee (T), Lap, Corner, and Edge joints.',
              'Position numbers: 1 = Flat, 2 = Horizontal, 3 = Vertical (3G/3F), 4 = Overhead (4G/4F).',
              '"F" stands for Fillet weld (triangle shape in a corner/tee); "G" stands for Groove/Butt weld.'
            ],
            sections: [
              {
                heading: '1. The Five Basic Joint Designs',
                body: 'Every welded structure uses five fundamental joints: Butt Joint (two plates edge-to-edge in the same plane), Tee Joint (one plate perpendicular to another like an upside-down T), Lap Joint (overlapping plates), Corner Joint (plates meeting at ~90° at edges), and Edge Joint (parallel plates welded along their common edge).'
              },
              {
                heading: '2. Plate & Pipe Positions (1F–4F, 1G–6G)',
                body: 'Numbering follows difficulty: 1G/1F Flat (gravity helps hold puddle), 2G/2F Horizontal (puddle wants to sag down—aim slightly upward), 3G/3F Vertical (vertical-up gives stronger structural penetration than vertical-down), 4G/4F Overhead (keep arc extra short, slightly lower amps, and wear full leather hood/shoulder cover). Pipe positions 5G (fixed horizontal pipe) and 6G (fixed at 45° angle) test all positions in one weld!'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Five Basic Weld Joints & 1F–4G Position Matrix',
            subtitle: 'Butt, Tee, Lap, Corner, Edge + Flat (1), Horizontal (2), Vertical (3), Overhead (4)',
            labels: [
              '5 Joints: Butt · Tee · Lap · Corner · Edge',
              'F = Fillet Weld (1F Flat, 2F Horiz, 3F Vert, 4F Overhead)',
              'G = Groove/Butt Weld (1G–4G Plate, 6G 45° Pipe)',
              'Vertical-Up for Structural Strength'
            ]
          },
          tradeTerms: [
            {
              term: 'Fillet Weld (F)',
              englishExplanation: 'Triangular-cross-section weld joining two metal surfaces at roughly 90°, such as in Tee or Lap joints.',
              homeExplanations: {
                zu: 'Umthungo we-welding onjengonxantathu ohlanganisa izinsimbi ezihlangana ngo-90° (njenge-Tee noma i-Lap joint).',
                ts: 'Weld ya xiyimo xa triangle leyi hlanganisaka tinsimbi timbirhi eka 90° (Tee kumbe Lap).',
                af: 'Hoeksweislas met driehoekige deursnee wat twee plate teen ongeveer 90° verbind.'
              }
            },
            {
              term: 'Butt / Groove Joint (G)',
              englishExplanation: 'Joint where two plates meet edge-to-edge in the same plane, often bevelled for full penetration.',
              homeExplanations: {
                zu: 'Ukuhlangana kwezinsimbi ezimbili emiphethweni yazo ziqondene ezingeni elifanayo.',
                ts: 'Nhlangano laha tinsimbi timbirhi ti hlanganaka hi matlhelo eka level yin’we.',
                af: 'Stootlas waar twee plate rand-teen-rand in dieselfde vlak ontmoet.'
              }
            },
            {
              term: '6G Pipe Position',
              englishExplanation: 'Advanced coded-welder test position where the pipe is fixed at 45° and cannot be rotated.',
              homeExplanations: {
                zu: 'Isikhundla sokuhlola esinzima lapho ipayipi limiswe ngo-45° lingaphendulwa.',
                ts: 'Xiyimo xo nononhwa xa xikambelo laha phayiphi yi vekiweke hi 45° yi nga rhendzeletiwi.',
                af: 'Gevorderde toetsposisie waar ’n pyp vas teen 45° gemonteer is en nie gedraai mag word nie.'
              }
            }
          ],
          toolsNeeded: [
            'Welding Positioner / Table Clamps & Engineer’s Try Square (90°)',
            'SMAW or MIG Welder with Matching Electrodes / Wire',
            'Angle Grinder with Flap Disc (Prep), Chipping Hammer & Wire Brush',
            'Steel Coupons (6 mm Mild Steel Plate)'
          ],
          safetyWarning:
            'Clamp overhead and vertical test plates securely so hot molten metal droplets cannot fall into boots or sleeves — tuck trousers outside steel-toe boots!',
          practicalTask: {
            title: 'Tack & Weld a Flat (1F) Tee-Fillet and Lap Joint',
            steps: [
              'Cut 3 scrap strips of 6 mm mild steel, clean mill scale off edges, and tack-weld a Tee joint and Lap joint at both ends.',
              'Weld the 1F Tee-fillet in the flat (cradle) or 2F horizontal-fillet position keeping equal leg lengths on both plates.',
              'Cool, chip slag, wire-brush clean, and check both legs and throat size.'
            ],
            safetyCheck: 'Pick up hot test plates only with welding pliers—never touch recently welded steel with bare hands.',
            expectedOutcome: 'Equal fillet leg sizes, smooth transition at toes, and straight tack alignment.'
          },
          quiz: [
            {
              id: 'weld-q-5-1',
              question: 'Which welding position is identified by the code "3G"?',
              options: [
                'Flat fillet weld',
                'Vertical groove (butt) weld',
                'Overhead fillet weld',
                'Horizontal rolled pipe'
              ],
              correctIndex: 1,
              explanation: '3 = Vertical position, and G = Groove (butt) weld.'
            },
            {
              id: 'weld-q-5-2',
              question: 'Two steel plates placed flat edge-to-edge in the same plane form which joint type?',
              options: ['Lap joint', 'Butt joint', 'Tee joint', 'Corner joint'],
              correctIndex: 1,
              explanation: 'Plates aligned in the same plane edge-to-edge form a Butt joint.'
            },
            {
              id: 'weld-q-5-3',
              question: 'In a "4F" welding test, where is the plate positioned?',
              options: ['On the workbench facing up', 'Overhead above the welder', 'Vertical on a wall', 'Spinning in a chuck'],
              correctIndex: 1,
              explanation: '4 indicates Overhead position and F indicates a Fillet weld.'
            },
            {
              id: 'weld-q-5-4',
              question: 'Which welding progression provides stronger, deeper structural penetration on thick vertical (3F/3G) steel?',
              options: [
                'Vertical-up progression',
                'Fast vertical-down on 12 mm plate',
                'Jumping intermittently',
                'Sideways only'
              ],
              correctIndex: 0,
              explanation: 'Welding vertical-up builds a shelf beneath the molten puddle and drives arc force deeply into the root.'
            },
            {
              id: 'weld-q-5-5',
              question: 'Why is the 6G pipe test considered the top qualification test for pipe welders?',
              options: [
                'The pipe is rotated by an electric motor.',
                'The pipe is fixed at 45°, requiring flat, vertical, and overhead skills in a single weld.',
                'No shielding gas is allowed.',
                'Only plastic pipes are welded.'
              ],
              correctIndex: 1,
              explanation: 'Passing a 6G fixed 45° pipe test qualifies a welder for almost all plate and pipe positions.'
            }
          ],
          audioScript:
            'Lesson 5 teaches the 5 weld joints—Butt, Tee, Lap, Corner, and Edge—and positions 1 for Flat, 2 Horizontal, 3 Vertical, and 4 Overhead.'
        },
        {
          id: 'weld-lesson-6',
          moduleId: 'mod-weld-2',
          trackId: 'welding',
          title: 'Reading Welding Symbols and Drawings',
          subtitle: 'Decode the reference line, arrow side vs other side, leg sizes, and weld-all-around symbols.',
          durationMinutes: 18,
          readTime: '6 min read',
          content: {
            overview:
              'Fabricators read welding symbols instead of written paragraphs on structural blueprints. A single reference line tells you WHICH side of the joint to weld, WHAT shape weld to lay, HOW big the leg/throat must be, and WHETHER to weld continuously or all around.',
            keyTakeaways: [
              'In AWS/ISO standard symbols, symbols BELOW the horizontal reference line go on the ARROW SIDE; symbols ABOVE go on the OTHER SIDE.',
              'A small open circle at the elbow bend means "Weld All Around" the joint perimeter.',
              'A small black flag at the bend means "Field / Site Weld" (weld on site during erection, not in the factory workshop).'
            ],
            sections: [
              {
                heading: '1. Reference Line, Arrow Side & Other Side',
                body: 'Every welding symbol starts with a horizontal Reference Line joined to a diagonal Arrow pointing to the joint, plus an optional Tail on the right for process notes (e.g., SMAW, GMAW, NDT). Under standard AWS/SANS convention: if the fillet triangle sits BELOW the line, weld the side the arrow touches (Arrow Side). If it sits ABOVE the line, weld the opposite side (Other Side). On BOTH sides, triangles appear above and below.'
              },
              {
                heading: '2. Size Numbers, Length/Pitch & Special Symbols',
                body: 'The number to the LEFT of the triangle specifies fillet leg size in millimetres (e.g., "6" = 6 mm leg fillet). Numbers to the RIGHT show intermittent weld length and centre-to-centre pitch (e.g., 50–150 means 50 mm weld, spaced 150 mm centre-to-centre). An open circle at the arrow elbow means Weld All Around; a flag means Site/Field Weld.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Standard Welding Symbol Anatomy Diagram',
            subtitle: 'Arrow line, Reference line, Below = Arrow Side, Above = Other Side, Circle = All Around, Flag = Site',
            labels: [
              'Below Reference Line = Weld on Arrow Side',
              'Above Reference Line = Weld on Other Side',
              'Left Number = Fillet Leg Size (mm) | Right = Length–Pitch',
              'Circle at Bend = Weld All Around | Flag = Field/Site Weld'
            ]
          },
          tradeTerms: [
            {
              term: 'Arrow Side',
              englishExplanation: 'The side of a joint directly pointed to by the welding symbol arrow (symbol placed BELOW the reference line).',
              homeExplanations: {
                zu: 'Uhlangothi olukhombiswa umcibisholo emdwebeni (uphawu lubekwa NGAPHANSI komugqa).',
                ts: 'Tlhelo leri kombiwaka hi nseve eka xifaniso (xikoweto xi vekiwa EHANSI ka ntila).',
                af: 'Die kant van die las waarop die pylpunt wys (simbool onder die verwysingslyn).'
              }
            },
            {
              term: 'Field / Site Weld Flag',
              englishExplanation: 'Small filled flag at the elbow of a welding symbol meaning the weld must be done on-site rather than in the workshop.',
              homeExplanations: {
                zu: 'Ifulegi elincane elibonisa ukuthi le-welding kufanele yenziwe esizeni sokwakha (on site).',
                ts: 'Flaga leyitsongo leyi kombisaka leswaku weld leyi yi fanele ku endliwa e-site.',
                af: 'Vlaggetjie by die knik wat aandui die sweislas moet op die bouterrein gemaak word.'
              }
            },
            {
              term: 'Fillet Leg Size',
              englishExplanation: 'Distance from the joint root corner out to each toe of a fillet weld, shown in mm to the left of the triangle.',
              homeExplanations: {
                zu: 'Ubude bezinyawo ze-fillet weld ngama-millimetre (bhaliwe ngakwesokunxele kukanxantathu).',
                ts: 'Ku leha ka nenge wa fillet weld hi ti-millimetre (eku sunguleni ka triangle).',
                af: 'Beenlengte van ’n hoeksweis in millimeter, links van die driehoeksimbool aangedui.'
              }
            }
          ],
          toolsNeeded: [
            'AWS / SANS Welding Drawing with Arrow & Other Side Symbols',
            'Fillet Weld Gauge (Leg & Throat Measurement Tool)',
            'Soapstone / French Chalk & Steel Rule',
            'Drawing Highlighters for Joint Prep & NDT Notes'
          ],
          safetyWarning:
            'Misreading Arrow Side vs Other Side or Fillet Throat Size on pressure vessels or structural beams can cause catastrophic joint failure — always double-check symbol tail notes.',
          practicalTask: {
            title: 'Decode 4 Blueprint Welding Symbols',
            steps: [
              'Draw a Tee joint and sketch what a "6 mm fillet triangle BELOW the line + open circle at elbow" builds in steel.',
              'Draw a second Tee joint showing a "5 mm fillet BOTH sides, staggered 50–150".',
              'Identify a site-erection weld using the flag symbol and list which process goes in the symbol tail.'
            ],
            safetyCheck: 'Confirm leg-length vs throat-thickness convention on the drawing title block before welding.',
            expectedOutcome: 'Zero confusion between Arrow Side, Other Side, Weld All Around, and Site Weld instructions.'
          },
          quiz: [
            {
              id: 'weld-q-6-1',
              question: 'Where is the weld placed if the fillet triangle symbol sits BELOW the horizontal reference line?',
              options: [
                'On the Other Side (opposite the arrow)',
                'On the Arrow Side (the side the arrow points to)',
                'Only on the edges',
                'Nowhere—it means do not weld'
              ],
              correctIndex: 1,
              explanation: 'Under standard AWS/SANS convention, symbols below the line apply to the Arrow Side.'
            },
            {
              id: 'weld-q-6-2',
              question: 'What does a small open circle drawn right at the bend between the arrow and reference line mean?',
              options: [
                'Drill a round hole first',
                'Weld All Around the entire joint perimeter',
                'Use TIG welding only',
                'Grind the weld completely flat'
              ],
              correctIndex: 1,
              explanation: 'The elbow circle instructs the welder to continue the weld completely around the profile or pipe.'
            },
            {
              id: 'weld-q-6-3',
              question: 'What does the small black flag at the bend of a welding symbol indicate?',
              options: [
                'Dangerous weld—skip it',
                'Field / Site Weld (to be welded on the construction site)',
                'Inspection passed',
                'Stainless steel filler required'
              ],
              correctIndex: 1,
              explanation: 'The flag notifies fabricators not to complete that weld in the shop—it is welded during site erection.'
            },
            {
              id: 'weld-q-6-4',
              question: 'If a fillet symbol reads "8" on the left and "50–150" on the right, what does the "8" mean?',
              options: [
                'Use 8 welding rods',
                'Fillet weld leg size of 8 mm',
                '8 passes required',
                '80 amps current'
              ],
              correctIndex: 1,
              explanation: 'The left number states the leg dimension (8 mm) and the right numbers define intermittent weld length (50 mm) and pitch (150 mm).'
            },
            {
              id: 'weld-q-6-5',
              question: 'Where on a welding symbol can the engineer write the specific welding process like "SMAW" or "GMAW"?',
              options: [
                'Inside the tail at the back of the reference line',
                'Under the arrow tip',
                'Inside the weld-all-around circle',
                'Instead of dimensions'
              ],
              correctIndex: 0,
              explanation: 'The V-shaped tail at the far end holds specification codes, welding processes, or NDT instructions.'
            }
          ],
          audioScript:
            'Lesson 6 teaches welding symbols: below the reference line is Arrow Side, above is Other Side, a circle at the bend means Weld All Around, and a flag means Site Weld.'
        },
        {
          id: 'weld-lesson-7',
          moduleId: 'mod-weld-2',
          trackId: 'welding',
          title: 'Cutting, Grinding and Preparation',
          subtitle: 'Use angle grinders safely, cut/bevel thick plate with oxy-acetylene, and avoid distortion.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Ninety percent of weld quality comes from preparation BEFORE you strike an arc. Clean bevelled edges, proper root gaps, secure tack welds, and safe angle grinding stop lack of fusion, porosity, and warped steel frames.',
            keyTakeaways: [
              'Never remove an angle grinder safety guard, never fit a cracked disc, and never cut with a grinding disc or grind heavily with a thin 1 mm cutting disc.',
              'Thick butt welds (>6 mm) need bevelled V-grooves (typically 60° included angle) with a 1–2 mm root face and root gap for full penetration.',
              'Use balanced tack welding and alternating skip/back-step sequences to control heat distortion.'
            ],
            sections: [
              {
                heading: '1. Angle Grinder Safety & Disc Selection',
                body: 'Check disc RPM rating exceeds grinder RPM and inspect expiry dates on cutting/grinding discs. Always use BOTH hands on the grinder, keep the guard positioned between you and the disc, wear safety glasses PLUS a clear full-face shield, and direct sparks away from people, flammable materials, and gas hoses. Never use a thin 1 mm cutting disc to grind flat surfaces sideways—it can explode!'
              },
              {
                heading: '2. Joint Bevels, Oxy-Cutting & Controlling Distortion',
                body: 'Grind rust, paint, mill scale, and oil at least 25 mm back from weld zones. For thick plates, prepare a 30° bevel on each edge (60° included V) with a small 1.5–2 mm root face ("landing") and ~2 mm root gap. Oxy-acetylene cutting heats mild steel bright red and uses pure cutting oxygen to burn cleanly along a chalk line—always light acetylene first, purge hoses, and fit flashback arrestors!'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'V-Butt Bevel Joint Prep & Angle Grinder Disc Angles',
            subtitle: '60° included V-bevel, 1.5 mm root face, 2 mm root gap, and safe 15–30° grinding posture',
            labels: [
              '25 mm Clean Bright Metal Margin Each Side',
              '30° + 30° = 60° Included V-Groove Angle',
              '1.5 mm Root Face & 2 mm Root Gap',
              'Grinder Guard Fitted + Face Shield + Two Hands'
            ]
          },
          tradeTerms: [
            {
              term: 'Root Face & Root Gap',
              englishExplanation: 'Flat shoulder at the bottom of a bevelled plate edge and the spacing left between two plates to allow full fusion.',
              homeExplanations: {
                zu: 'Umphetho ophansi kanye nesikhala phakathi kwamapleti abhevelwe ukuze i-welding ingene ngokuphelele.',
                ts: 'Makumu yo lala na xikhala exikarhi ka mapleti lama beveriweke leswaku weld yi nghena ku helela.',
                af: 'Die plat rand onderaan ’n afgeskuinde plaat en die gaping tussen plate vir volle deurdringing.'
              }
            },
            {
              term: 'Flashback Arrestor',
              englishExplanation: 'One-way safety valve fitted to oxy-acetylene regulators/torches to stop flames travelling back into gas cylinders.',
              homeExplanations: {
                zu: 'I-valve yokuphepha emishini ye-oxy-acetylene evimba ilangabi lingabuyeli ebhodleleni le-gas.',
                ts: 'Valve yo sirhelela eka oxy-acetylene leyi sivelaka ndzilo ku tlhelela endzeni ka mabodlhela.',
                af: 'Terugslagklep op oksi-asetileen-toerusting wat keer dat vlamme na die silinders terugslaan.'
              }
            },
            {
              term: 'Distortion (Warping)',
              englishExplanation: 'Twisting or bending of welded metal caused by uneven heating and cooling shrinkage forces.',
              homeExplanations: {
                zu: 'Ukugoba noma ukuphambana kwensimbi ngenxa yokushisa nokuphola okungalingani uma kuweldwa.',
                ts: 'Ku gomonyoka kumbe ku jikajika ka nsimbi hikwalaho ko hisa no hola hi ndlela leyi nga ringaniki.',
                af: 'Trek of kromming van metaal as gevolg van ongelyke hitte-uitsetting en -krimping.'
              }
            }
          ],
          toolsNeeded: [
            '115 mm / 230 mm Angle Grinder (Guard & Side Handle Fitted)',
            'Cutting Disc (Expired Date Checked), Grinding Disc & Flap Disc',
            'Oxy-Acetylene Cutting Torch with Flashback Arrestors & Shade 5 Goggles',
            'Tip Cleaners, Friction Flint Lighter & Bench Vice / Clamps'
          ],
          safetyWarning:
            'NEVER remove a grinder guard or exceed disc Max RPM, NEVER use oil/grease on Oxygen regulators (explosion risk!), and always crack Oxygen/Acetylene valves slowly with Flashback Arrestors fitted.',
          practicalTask: {
            title: 'Bevel Prep & Oxy-Fuel Safety Inspection',
            steps: [
              'Inspect a 115 mm or 230 mm angle grinder: verify guard tightness, side handle fitted, cord unbroken, and disc RPM rating + expiry date.',
              'Clamp two 8 mm mild steel coupons and grind a clean 30° bevel on one edge of each with a 1.5 mm root face and bright surface 25 mm back.',
              'Inspect an oxy-acetylene trolley and point out the Flashback Arrestors on both regulators/handles plus hose condition.'
            ],
            safetyCheck: 'Wear earplugs, safety glasses, AND full face shield whenever grinding steel.',
            expectedOutcome: 'Clean, bright 60° V-groove prep ready for root pass welding without disc misuse.'
          },
          quiz: [
            {
              id: 'weld-q-7-1',
              question: 'Why must you NEVER grind flat surfaces using the side face of a thin 1 mm cutting disc?',
              options: [
                'It wears out slowly.',
                'Thin cutting discs have no side strength and can shatter violently under lateral pressure.',
                'It polishes the steel too shiny.',
                'It slows down the motor RPM.'
              ],
              correctIndex: 1,
              explanation: '1 mm cut-off wheels are reinforced only for straight cutting; side pressure bends and shatters them.'
            },
            {
              id: 'weld-q-7-2',
              question: 'Which PPE must be worn TOGETHER when using a workshop angle grinder?',
              options: [
                'Only sunglasses',
                'Safety glasses underneath a clear full-face shield, plus hearing protection and gloves',
                'Welding helmet set to Shade 13',
                'Only a dust mask'
              ],
              correctIndex: 1,
              explanation: 'A full-face shield protects the face from disc fragments while safety glasses underneath protect eyes from rebounding grit.'
            },
            {
              id: 'weld-q-7-3',
              question: 'What is the purpose of Flashback Arrestors on an oxy-acetylene cutting set?',
              options: [
                'To boost flame temperature',
                'To block a flame from flashing back inside hoses into the gas cylinders',
                'To automatically light the torch',
                'To mix oxygen with Argon'
              ],
              correctIndex: 1,
              explanation: 'Flashback arrestors contain check valves and sintered flame traps that prevent catastrophic cylinder explosions.'
            },
            {
              id: 'weld-q-7-4',
              question: 'Why do we grind a 30° bevel on two 10 mm steel plates before making a structural butt weld?',
              options: [
                'To reduce weight of the plate',
                'To allow the welding arc to reach the bottom root for full joint penetration',
                'To save electricity',
                'To prevent slag from forming'
              ],
              correctIndex: 1,
              explanation: 'Without an open V-groove, a butt weld on thick plate only sits on the top surface and fails under load.'
            },
            {
              id: 'weld-q-7-5',
              question: 'Which technique helps minimise warping (distortion) when welding a long steel frame?',
              options: [
                'Weld straight along one side continuously at maximum amps',
                'Tack weld symmetrically and alternate short balanced passes across opposite sides',
                'Clamp nothing down',
                'Pour cold water immediately on hot welds'
              ],
              correctIndex: 1,
              explanation: 'Balanced tacking and alternating weld sequence equalise thermal shrinkage forces.'
            }
          ],
          audioScript:
            'Lesson 7 teaches preparation and grinding safety: keep guards fitted, wear glasses plus face shield, never grind sideways with cutting discs, bevel thick butt plates, and always fit flashback arrestors.'
        },
        {
          id: 'weld-lesson-8',
          moduleId: 'mod-weld-2',
          trackId: 'welding',
          title: 'Welding Defects and Practical Test Questions',
          subtitle: 'Diagnose porosity, undercut, slag inclusion, lack of fusion, and ace practical welder trade tests.',
          durationMinutes: 25,
          readTime: '8 min read',
          content: {
            overview:
              'Every weld test piece—and every industrial pipeline or mine headframe—is inspected for weld defects. Knowing how to spot defects visually and fix their root cause separates a qualified welder from an amateur.',
            keyTakeaways: [
              'Visual & Destructive checks include Visual Inspection, Dye Penetrant, Bend Tests (Root/Face), and X-Ray / Ultrasonic NDT.',
              'Know the 5 big defects: Porosity (dirty metal/no gas), Undercut (amps/speed too high), Slag Inclusion (poor cleaning between passes), Lack of Fusion (amps too low/bad angle), and Cracks (most serious!).',
              'Before handing in a test plate: wire-brush every pass spotless, never grind away defects secretly unless permitted, and verify clean tie-ins.'
            ],
            sections: [
              {
                heading: '1. Diagnosing & Fixing the 5 Major Weld Defects',
                body: '• Porosity (pinholes): Caused by rust, grease, damp rods, or wind blowing gas away -> Grind bright, bake rods dry, shield from wind.\n• Undercut (grooves at bead edge): Amps too high or travel speed too fast -> Lower current slightly and pause briefly at edges.\n• Slag Inclusion: Slag left unchipped between passes or rod pushed ahead of puddle -> Chip and wire-brush every single pass.\n• Lack of Fusion / Incomplete Penetration: Amps too low, dirty mill scale, or zero root gap -> Raise current, prep bevel, aim at root.\n• Cracks (Hot/Cold/Crater): Most critical defect! Always fill craters at the end of every bead before breaking the arc.'
              },
              {
                heading: '2. Practical Trade Test Tips & Interview Answers',
                body: 'During a South African practical welder test (1F/2F/3G plate or 6G pipe), inspectors check tack strength, root penetration, visual contour, and guided bend tests. If a root bend test opens more than 3 mm, the weld fails! Always keep an overlapping, consistent bead stop-start ("tie-in"), feather starts/stops with a grinder before continuing, and never quench mild steel test coupons rapidly in water unless specified.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Weld Defects Visual Identification Guide',
            subtitle: 'Porosity · Undercut · Slag Inclusion · Lack of Penetration · Crater Crack',
            labels: [
              'Porosity: Gas Pinholes (Dirty Base Metal / Lost Gas)',
              'Undercut: Melted Groove at Toe (Amps/Speed Too High)',
              'Incomplete Penetration: Unfused Root Gap (Amps Too Low)',
              'Crater Crack: Unfilled Stop Pit (Pause & Backstep Before Lifting)'
            ]
          },
          tradeTerms: [
            {
              term: 'Lack of Fusion',
              englishExplanation: 'Defect where weld metal fails to melt and bond cleanly into the base plate or previous bead.',
              homeExplanations: {
                zu: 'Iphutha lapho insimbi ye-welding ingancibiliki kahle ukuze ihlangane nensimbi esemqoka.',
                ts: 'Xihoxo laha nsimbi ya welding yi tsandzekaka ku n’oka yi khomana kahle na nsimbi leyikulu.',
                af: 'Sweisdefek waar gesmelte sweismetaal nie behoorlik met die basismetaal saamsmelt nie.'
              }
            },
            {
              term: 'Slag Inclusion',
              englishExplanation: 'Non-metallic flux trapped inside a weld because previous slag was not cleaned off or travel angle was wrong.',
              homeExplanations: {
                zu: 'Uqwembe lwe-slag oluvimbeleke ngaphakathi emthungweni ngenxa yokungahlanzi kahle phakathi kwamapasi.',
                ts: 'Slag leyi khomeleriweke endzeni ka weld hikwalaho ko ka u nga basisi kahle.',
                af: 'Nie-metaal slak wat binne ’n sweisnaat vasgevang word weens swak skoonmaak of verkeerde hoek.'
              }
            },
            {
              term: 'NDT (Non-Destructive Testing)',
              englishExplanation: 'Inspection methods like Dye Penetrant, Magnetic Particle, Ultrasonic, and X-Ray that check welds without breaking the part.',
              homeExplanations: {
                zu: 'Izindlela zokuhlola umthungo (njenge-Dye Penetrant ne-X-Ray) ngaphandle kokuphula insimbi.',
                ts: 'Ndlela yo kambela weld (ku fana na Dye Penetrant na X-Ray) u nga tshovanga xiphemu.',
                af: 'Nie-vernietigende toetsmetodes soos kleurstof-indringing, ultrasoniese en X-straaltoetse.'
              }
            }
          ],
          toolsNeeded: [
            'Completed Weld Coupons (Fillet & Butt Test Pieces)',
            'Weld Inspection Gauge (Undercut, Leg Size & Reinforcement Gauge)',
            'Bright Flashlight, Chipping Hammer & Stainless Wire Brush',
            'Weld Procedure Specification (WPS) Reference Sheet'
          ],
          safetyWarning:
            'Never grind out or conceal lack-of-fusion or cracks just to pass surface inspection — defective structural welds endanger workers under load.',
          practicalTask: {
            title: 'Visual Weld Inspection & Defect Correction Drill',
            steps: [
              'Inspect 3 practice weld beads using a fillet weld gauge and bright flashlight—check leg length, undercut, pinholes, and crater ends.',
              'Identify which defect you spot most on your own coupons and state the exact machine/technique adjustment to eliminate it.',
              'Practice restarting ("tie-in") smoothly ahead of a feathered stop crater without leaving a cold lump or pinhole.'
            ],
            safetyCheck: 'Check plate temperature before handling and wear safety glasses when wire-brushing.',
            expectedOutcome: 'Accurate identification of weld defects, root causes, and clean crater fills.'
          },
          quiz: [
            {
              id: 'weld-q-8-1',
              question: 'Which weld defect is considered the MOST serious structural failure reason and is automatically rejected in coded inspection?',
              options: ['Slight spatter near the bead', 'Cracks inside or along the weld', 'Smooth convex fillet', 'Thin surface dust'],
              correctIndex: 1,
              explanation: 'Cracks act as sharp stress concentrators that grow rapidly under load and cause sudden structural failure.'
            },
            {
              id: 'weld-q-8-2',
              question: 'How do you prevent "crater cracks" at the end of a Stick or TIG weld bead?',
              options: [
                'Snap the rod away as fast as possible',
                'Pause briefly and step slightly back over the molten puddle to fill the crater before breaking the arc',
                'Pour cold water on the end immediately',
                'Double the amperage at the finish'
              ],
              correctIndex: 1,
              explanation: 'Breaking the arc suddenly leaves a thin concave depression (crater) that shrinks and cracks while cooling.'
            },
            {
              id: 'weld-q-8-3',
              question: 'What is the main cause of "slag inclusions" in multi-pass Stick welding?',
              options: [
                'Too much Argon gas',
                'Failing to chip and wire-brush slag completely clean between passes',
                'Grinding the plate too bright',
                'Using clean dry rods'
              ],
              correctIndex: 1,
              explanation: 'Any tiny chunk of old glassy slag left in a corner gets buried under the next weld pass.'
            },
            {
              id: 'weld-q-8-4',
              question: 'Which Non-Destructive Testing (NDT) method uses red penetrating ink and white developer powder to reveal invisible surface cracks?',
              options: [
                'Visual bend test',
                'Liquid Dye Penetrant Inspection (DPI)',
                'Charpy impact test',
                'Tensile pull test'
              ],
              correctIndex: 1,
              explanation: 'Dye Penetrant creeps into microscopic surface cracks by capillary action and stains the white developer bright red.'
            },
            {
              id: 'weld-q-8-5',
              question: 'If a welder test coupon shows incomplete root penetration on the backside of a butt weld, what two adjustments help fix it?',
              options: [
                'Lower the amps and close the root gap to zero',
                'Increase amperage slightly and maintain a proper ~2 mm root gap',
                'Switch off the shielding gas',
                'Paint the root face first'
              ],
              correctIndex: 1,
              explanation: 'Adequate current and a consistent root gap let the arc fuse cleanly through both root edges.'
            }
          ],
          audioScript:
            'Lesson 8 reviews weld defects and trade tests. Fix porosity by cleaning metal and protecting gas, fix undercut by adjusting current and travel, prevent slag inclusions by brushing every pass, and always fill stop craters.'
        }
      ]
    }
  ]
};
