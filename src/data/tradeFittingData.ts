import { Track } from '../types';

export const MECHANICAL_FITTING_TRACK: Track = {
  id: 'mechanical-fitting',
  title: 'Mechanical Fitting',
  tagline: 'Master workshop safety, hand tools, precision measuring, and mechanical drives for SA apprenticeships.',
  description:
    'Prepare for Mechanical Fitting learnerships and trade tests: PPE, spanners, files, Vernier calipers, micrometers, engineering drawings, drilling, tapping, bearings, belts, gears, and hydraulics.',
  level: 'Beginner',
  durationHours: 16,
  iconName: 'Wrench',
  imagePath: '/src/assets/images/track_fullstack_1790670967843.jpg',
  category: 'trade',
  skills: [
    'Workshop Safety & PPE',
    'Hand Tools & Filing',
    'Vernier Caliper & Micrometer',
    'Engineering Drawings',
    'Drilling & Tapping',
    'Bearings, Belts & Hydraulics'
  ],
  modules: [
    {
      id: 'mod-fit-1',
      trackId: 'mechanical-fitting',
      title: 'Workshop Safety, Hand Tools & Precision Measuring',
      description: 'Build strong foundational habits in safety, fitting hand tools, reading measurements, and engineering drawings.',
      order: 1,
      lessons: [
        {
          id: 'fit-lesson-1',
          moduleId: 'mod-fit-1',
          trackId: 'mechanical-fitting',
          title: 'Safety and PPE in Workshop',
          subtitle: 'Protect yourself and fellow artisans under South African OHS Act workshop standards.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Every Mechanical Fitter must keep safety first before touching a machine or hand tool. Under the South African Occupational Health and Safety (OHS) Act, wearing the correct PPE (Personal Protective Equipment) and maintaining clean workbenches prevents eye injuries, crushed toes, entanglement, and electrical shocks.',
            keyTakeaways: [
              'Always wear safety glasses with side shields, steel-toe boots, and fitted overalls (no loose sleeves) around rotating machines.',
              'Never wear rings, watches, bracelets, or dangling necklaces near pedestal drills, lathes, or bench grinders.',
              'Inspect electrical cords, guards, and emergency stop buttons before switching on any workshop equipment.'
            ],
            sections: [
              {
                heading: '1. Essential Personal Protective Equipment (PPE)',
                body: 'Before entering a fitting and turning workshop, check your full PPE kit from head to toe. Safety goggles protect eyes from flying metal swarf when filing, chiselling, or drilling. Steel-toe safety boots guard your feet against heavy steel bars, vices, or dropped chucks. Earplugs or earmuffs protect your hearing when grinding or hammering.',
                callout: {
                  type: 'warning',
                  text: 'Never wear gloves when operating rotating machines like a pedestal drill or centre lathe—gloves can catch on the spinning chuck or drill bit and pull your hand in!'
                }
              },
              {
                heading: '2. Housekeeping & Colour Codes in SA Workshops',
                body: 'Good housekeeping prevents slips and trips. Wipe up oil or cutting fluid spills immediately with sawdust or spill absorbent pads. Keep walkways marked in yellow lines completely clear. Know the South African safety colours: Red for fire equipment and emergency stops, Yellow for caution/hazards, Green for first aid and safe exits, and Blue for mandatory PPE signs.',
                callout: {
                  type: 'tip',
                  text: 'Brush metal shavings (swarf) off the bench or vice using a bench brush—never blow them with compressed air or wipe them with bare fingers.'
                }
              },
              {
                heading: '3. Lockout-Tagout (LOTO) & Fire Extinguishers',
                body: 'When repairing or cleaning any machine, isolate the main switch and apply your personal padlock and warning tag (Lockout-Tagout) so nobody turns power back on. Know your fire extinguishers: CO2 (black band) for electrical fires, Dry Chemical Powder (blue/yellow label) for general workshop fires, and never use water on oil or live electrical fires.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Fitter PPE & Safe Zone Checklist Diagram',
            subtitle: 'Visual guide: Head-to-toe PPE and rotating-machinery clearance zone',
            labels: [
              'Safety Goggles (Side Shields)',
              'Ear Protection (Grinding Zone)',
              'Fitted Boiler Suit / Overalls (No Loose Sleeves)',
              'NO Gloves / NO Jewellery Near Rotating Chuck',
              'Steel-Toe Safety Boots (Oil-Resistant Sole)'
            ]
          },
          tradeTerms: [
            {
              term: 'PPE (Personal Protective Equipment)',
              englishExplanation: 'Safety gear worn by a worker such as safety glasses, steel-toe boots, and overalls to prevent injury.',
              homeExplanations: {
                zu: 'Izimpahla zokuphepha ezigqokwa emsebenzini njengezibuko zokuphepha namabhuzu anensimbi phambili.',
                xh: 'Izixhobo zokuzikhusela emsebenzini ezifana neiglasi zokhuselo nezihlangu zensimbi.',
                ts: 'Swiambalo swo tisirhelela entirhweni ku fana na magilazi ya mahlo na tibutsu ta nsimbi.',
                nso: 'Didirišwa tša tšhireletšo tšeo di aparwago mošomong go swana le digalase tša mahlo le dieta tša tšhipi.',
                st: 'Disebediswa tsa tshireletso tse aparwang mosebetsing jwalo ka dikgalase tsa mahlo le dieta tsa tshepe.',
                tn: 'Didirisiwa tsa tshireletso tse di aparwang kwa tirong jaaka digalase tsa matlho le ditlhako tsa tshipi.',
                af: 'Persoonlike beskermende toerusting soos veiligheidsbrille, staalpuntstewels en oorpakke.',
                ss: 'Timphahla tekuvikela letigcokwa emsebentini njengemagilazi emehlo neticathulo tensimbi.'
              }
            },
            {
              term: 'Swarf',
              englishExplanation: 'Sharp metal chips, shavings, or turnings produced during drilling, filing, or machining.',
              homeExplanations: {
                zu: 'Izingcezu ezincane zensimbi ezibukhali eziphuma uma uboha noma ufila insimbi.',
                xh: 'Iingceba ezincinci zensimbi ezibukhali ezivela xa ubhola okanye ufayla.',
                ts: 'Swiphemu swa nsimbi leswi tsemaka leswi humaka loko u bhoxa kumbe u fayila.',
                af: 'Skerp metaalskaafsels of boorsels wat tydens boor- of vylwerk ontstaan.'
              }
            },
            {
              term: 'Lockout-Tagout (LOTO)',
              englishExplanation: 'Procedure to switch off, lock with a padlock, and tag machinery before maintenance so it cannot start accidentally.',
              homeExplanations: {
                zu: 'Ukucisha nokukhiya umshini ngesihluthulelo nangethegi ngaphambi kokulungisa ukuze ungavuleki ngengozi.',
                ts: 'Ndlela yo tima no khiya muchini hi xikhiya na lebula loko u nga si wu lunghisa.',
                af: 'Prosedure om masjinerie af te skakel, toe te sluit en te merk voor herstelwerk.'
              }
            }
          ],
          toolsNeeded: [
            'Safety Goggles with Side Shields (SANS approved)',
            'Steel-Toe Safety Boots (Oil-Resistant Sole)',
            'Fitted Overalls / Boiler Suit (No Loose Sleeves)',
            'Earplugs / Earmuffs (85+ dB Workshop Zones)',
            'Bench Brush & Dustpan for Swarf',
            'Personal LOTO Padlock & Warning Tag'
          ],
          safetyWarning:
            'NEVER wear gloves, rings, watches, or loose sleeves when operating rotating pedestal drills, lathes, or bench grinders — spinning spindles can grab them and pull your hand in.',
          practicalTask: {
            title: 'Workshop Pre-Shift Safety Inspection',
            steps: [
              'Check your overalls, safety glasses, and steel-toe boots—confirm sleeves are buttoned/rolled tightly above the wrist and all jewellery is removed.',
              'Walk around a workbench or machine area and check 3 items: floor cleanliness (oil/trip hazards), guard position on moving parts, and cord/plug condition.',
              'Locate the nearest CO2 fire extinguisher, First Aid box, and red Emergency Stop button.'
            ],
            safetyCheck: 'Confirm power is isolated before inspecting any drill chuck or grinder wheel.',
            expectedOutcome: 'You can identify and fix 3 common workshop hazards before starting practical work.'
          },
          quiz: [
            {
              id: 'fit-q-1-1',
              question: 'Why must you NEVER wear gloves when operating a rotating pedestal drill?',
              options: [
                'Gloves make your hands sweat inside the workshop.',
                'The spinning drill bit or chuck can catch the glove and pull your hand in.',
                'Gloves scratch the painted surface of the machine.',
                'Gloves block your view of the workpiece.'
              ],
              correctIndex: 1,
              explanation: 'Rotating spindles can snag fabric or leather gloves in a split second, causing severe hand or arm injuries.'
            },
            {
              id: 'fit-q-1-2',
              question: 'Which fire extinguisher is safe for a live electrical motor fire?',
              options: [
                'Water hose reel',
                'Wet foam extinguisher',
                'CO2 (Carbon Dioxide) extinguisher',
                'Bucket of cutting fluid'
              ],
              correctIndex: 2,
              explanation: 'CO2 removes oxygen without conducting electricity or leaving damaging residue on electrical panels.'
            },
            {
              id: 'fit-q-1-3',
              question: 'What is the safest way to clear sharp metal swarf off a vice and workbench?',
              options: [
                'Wipe it off quickly with your bare hands.',
                'Blow it away with high-pressure compressed air.',
                'Use a bench brush and dustpan.',
                'Leave it on the bench until Friday.'
              ],
              correctIndex: 2,
              explanation: 'A bench brush keeps sharp metal splinters out of your skin and eyes.'
            },
            {
              id: 'fit-q-1-4',
              question: 'What does a blue circular safety sign in a South African workshop mean?',
              options: [
                'Fire fighting equipment location',
                'Mandatory action, such as wearing eye or ear PPE',
                'Emergency first-aid exit',
                'Machine is permanently broken'
              ],
              correctIndex: 1,
              explanation: 'Under SANS safety colour codes, blue circular signs indicate mandatory PPE or required safety actions.'
            },
            {
              id: 'fit-q-1-5',
              question: 'What is the purpose of Lockout-Tagout (LOTO) before repairing a machine?',
              options: [
                'To make the machine run faster after lunch',
                'To prevent anyone from switching the machine on while you are working on it',
                'To record how many hours you worked',
                'To test the voltage of the main DB board'
              ],
              correctIndex: 1,
              explanation: 'Lockout-Tagout physically locks the isolator with your personal padlock so accidental energising is impossible.'
            }
          ],
          audioScript:
            'Lesson 1 covers Workshop Safety and PPE for Mechanical Fitters. Always wear safety glasses, steel-toe boots, and fitted overalls, never wear gloves on rotating drills, use a brush for swarf, and apply Lockout-Tagout before maintenance.'
        },
        {
          id: 'fit-lesson-2',
          moduleId: 'mod-fit-1',
          trackId: 'mechanical-fitting',
          title: 'Hand Tools: Spanners, Files, Hacksaw',
          subtitle: 'Select and use core fitting hand tools accurately without rounding nuts or breaking blades.',
          durationMinutes: 22,
          readTime: '8 min read',
          content: {
            overview:
              'A great Mechanical Fitter respects hand tools. Using the wrong spanner rounds bolt heads; filing incorrectly creates rounded surfaces; fitting a hacksaw blade backwards snaps teeth immediately. Mastering hand tools is tested in every SA apprentice trade test.',
            keyTakeaways: [
              'Always pull a spanner toward yourself (never push) and prefer a ring spanner or socket over an open-ended or shifting spanner.',
              'Files cut ONLY on the forward stroke—relieve pressure when pulling back so you do not blunt the teeth.',
              'Fit hacksaw blades with teeth pointing FORWARD (away from the handle) and keep 2 to 3 teeth in contact with the metal.'
            ],
            sections: [
              {
                heading: '1. Spanners & Torque Control',
                body: 'Always choose the exact metric size (e.g., 13 mm, 17 mm, 19 mm). A ring spanner or 6-point socket grips all corners of a hexagon bolt and prevents slipping. Only use an open-ended spanner when access prevents a ring spanner, and keep an adjustable ("shifting") spanner only as a last resort—always pulling toward the movable jaw! Never slip a steel pipe ("cheater bar") over a spanner to force a rusted bolt.',
                callout: {
                  type: 'tip',
                  text: 'Pulling a spanner toward your body with an open palm protects your knuckles if the nut suddenly breaks loose.'
                }
              },
              {
                heading: '2. Engineer’s Files & Draw Filing',
                body: 'Never use a file without a tightly fitted wooden or plastic handle—the sharp tang can stab your palm. Files are classified by shape (flat, half-round, round, square, three-square) and cut grade (bastard for heavy metal removal, second-cut for shaping, smooth for finishing). Stand with your left foot forward, apply steady downward force ONLY on the forward stroke, and clean clogged metal pins using a file card (wire brush).',
                callout: {
                  type: 'warning',
                  text: 'Never hammer with a file or drop files on top of each other—file steel is glass-hard and brittle, so it can shatter easily.'
                }
              },
              {
                heading: '3. Hacksaw Setup & Cutting Technique',
                body: 'Choose the right TPI (Teeth Per Inch): 18 TPI for thick mild steel bar, 24 TPI for medium angle iron, and 32 TPI for thin sheet metal or copper tubing. Always install the blade with teeth pointing AWAY from the handle. Tension the blade firmly using the wing nut so it rings cleanly when plucked. Use long, steady strokes (about 40–50 strokes per minute) using the full length of the blade.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Hacksaw Blade Direction & File Parts Diagram',
            subtitle: 'Correct tooth orientation, file anatomy (tang, heel, point), and vice clamping height',
            labels: [
              'Hacksaw Teeth Pointing Forward (Cutting Stroke)',
              '32 TPI for Thin Plate / 18 TPI for Solid Bar',
              'File Handle Fitted Tightly Over Tang',
              'Vice Height Set at Artisan Elbow Level'
            ]
          },
          tradeTerms: [
            {
              term: 'Ring Spanner',
              englishExplanation: 'A spanner with a closed 12-point or 6-point ring that surrounds the whole nut for maximum grip.',
              homeExplanations: {
                zu: 'Ispana esinedingilizi elivalwe ngokuphelele esibamba inathi nxazonke ukuze lingasheleli.',
                xh: 'Isipanere esinesangqa esivaliweyo esibamba i-nut macala onke.',
                ts: 'Xipanara xa xirhendzevutani lexi khomaka nati hi matlhelo hinkwawo leswaku yi nga rhendzeleki.',
                af: 'Ringsleutel wat die hele moer omsluit vir maksimum greep sonder om hoeke af te rond.'
              }
            },
            {
              term: 'TPI (Teeth Per Inch)',
              englishExplanation: 'The number of teeth in one inch (25.4 mm) of a hacksaw blade; higher TPI is for thinner metal.',
              homeExplanations: {
                zu: 'Inani lamazinyo esaha ku-intshi elilodwa; i-TPI enkulu isetshenziswa ezinsimbini ezincane ezizacile.',
                ts: 'Nhlayo ya meno eka intshi yinwe ya blade ya hacksaw; TPI ya le henhla i ya nsimbi yo lala.',
                af: 'Tande per duim op ’n ystersaaglem; hoe hoër die TPI, hoe dunner die metaal wat gesaag word.'
              }
            },
            {
              term: 'File Card',
              englishExplanation: 'A stiff wire brush tool used to clean trapped metal filings ("pinning") from between file teeth.',
              homeExplanations: {
                zu: 'Ibhulashi locingo elisusa insimbi ebambeke emazinyweni e-file.',
                ts: 'Burachi ya waya leyi basisaka nsimbi leyi khomeleriweke exikarhi ka meno ya fayili.',
                af: 'Draadborsel wat gebruik word om metaalsplinters uit vyltande skoon te maak.'
              }
            }
          ],
          toolsNeeded: [
            'Metric Ring & Combination Spanners (10–19 mm) + 6-Point Socket Set',
            'Flat Bastard, Second-Cut & Smooth Files (with Tight Handles)',
            'File Card (Wire Brush)',
            'Hacksaw Frame with 18, 24 & 32 TPI Blades',
            'Bench Vice with Soft Aluminium Jaw Protectors',
            'Engineer’s Try Square & Safety Glasses'
          ],
          safetyWarning:
            'NEVER use a file without a securely fitted handle (the sharp steel tang can stab your palm), and never hammer with or strike a brittle hardened file.',
          practicalTask: {
            title: 'Square Filing & Straight Hacksaw Cut Exercise',
            steps: [
              'Fit a 24 TPI hacksaw blade with teeth pointing forward and tension the wing nut securely.',
              'Clamp a piece of mild steel flat bar vertically in the bench vice with soft aluminium jaws, about 10 mm above the jaws.',
              'Saw cleanly along a scribed line using full blade strokes, then cross-file and check flatness/squareness using an engineer’s square against light.'
            ],
            safetyCheck: 'Wear safety glasses, verify the file has a tight handle, and keep your thumb clear when starting the saw cut.',
            expectedOutcome: 'Clean straight cut without blade twist, followed by a flat filed edge with no daylight gap under the engineer’s square.'
          },
          quiz: [
            {
              id: 'fit-q-2-1',
              question: 'Which direction must the teeth point when fitting a new blade into a hacksaw frame?',
              options: [
                'Backwards toward the handle',
                'Forwards away from the handle',
                'Sideways to the left',
                'Direction does not matter'
              ],
              correctIndex: 1,
              explanation: 'Hacksaw teeth are angled to cut on the forward push stroke, so teeth must point away from the handle.'
            },
            {
              id: 'fit-q-2-2',
              question: 'Why must you relieve downward pressure on the return (back) stroke when filing?',
              options: [
                'Because files only cut on the forward stroke; dragging back dulls the teeth',
                'To make the vice clamp tighter',
                'To heat up the metal faster',
                'Because file handles fall off on the forward stroke'
              ],
              correctIndex: 0,
              explanation: 'Dragging a file heavily backwards rounds over the fine cutting edges of the teeth and ruins the file.'
            },
            {
              id: 'fit-q-2-3',
              question: 'Which hacksaw blade TPI is best for cutting thin 2 mm sheet metal or thin wall tubing?',
              options: ['14 TPI', '18 TPI', '32 TPI', '8 TPI'],
              correctIndex: 2,
              explanation: 'A fine 32 TPI blade ensures at least 2 to 3 teeth rest on thin material at once so teeth do not snag and strip.'
            },
            {
              id: 'fit-q-2-4',
              question: 'Which tool is safest and least likely to round the corners of a tight 17 mm hex bolt?',
              options: [
                'Water pump pliers',
                'Open-ended 18 mm spanner',
                '6-point 17 mm ring spanner or socket',
                'Large shifting spanner'
              ],
              correctIndex: 2,
              explanation: 'A 6-point socket or exact ring spanner contacts all six flat sides of the hex head evenly.'
            },
            {
              id: 'fit-q-2-5',
              question: 'What tool do you use to clear metal particles ("pinning") stuck in a smooth file?',
              options: ['A cold chisel', 'A file card (wire brush)', 'Sandpaper', 'A flat screwdriver'],
              correctIndex: 1,
              explanation: 'Brushing across the teeth grooves with a file card removes pinned metal without scratching your workpiece.'
            }
          ],
          audioScript:
            'Lesson 2 covers spanners, files, and hacksaws. Pull spanners toward you, cut on the forward stroke when filing and hacksawing, and match blade TPI to material thickness.'
        },
        {
          id: 'fit-lesson-3',
          moduleId: 'mod-fit-1',
          trackId: 'mechanical-fitting',
          title: 'Measuring: Steel Rule, Vernier Caliper, Micrometer',
          subtitle: 'Read metric sizes accurately to 0.5 mm, 0.02 mm, and 0.01 mm in workshop conditions.',
          durationMinutes: 25,
          readTime: '9 min read',
          content: {
            overview:
              'Precision is what separates a Mechanical Fitter from rough handymen. While a steel rule measures down to 0.5 mm, a Vernier Caliper measures to 0.02 mm (or 0.05 mm), and an Outside Micrometer measures shafts and plates to 0.01 mm accuracy.',
            keyTakeaways: [
              'Steel Rule: Keep your eye directly perpendicular to the scale (avoid parallax error) and measure from the 10 mm or datum edge if the end is worn.',
              'Vernier Caliper (0.02 mm): Total = Main Scale mm reading (just left of Vernier 0) + Vernier line aligned × 0.02 mm.',
              'Outside Micrometer (0.01 mm): Total = Sleeve whole mm + half-mm (0.50 mm if visible) + Thimble division × 0.01 mm, using the ratchet stop for equal pressure.'
            ],
            sections: [
              {
                heading: '1. Steel Rule & Parallax Error',
                body: 'A workshop steel rule has 1 mm graduations on one edge and 0.5 mm graduations on the other. Always hold the rule flat and square against the workpiece, and position your eyes straight above the mark—looking from an angle creates "parallax error" that can put a measurement off by 0.5 mm to 1 mm.'
              },
              {
                heading: '2. Reading a Metric Vernier Caliper (0.02 mm)',
                body: 'A Vernier Caliper has external jaws (for shaft diameters), internal jaws (for hole diameters), and a depth rod (for blind holes and steps). To read a 0.02 mm Vernier:\n1. Read the whole millimetres on the Main Scale immediately to the LEFT of the "0" mark on the sliding Vernier scale (e.g., 24 mm).\n2. Find the ONE line on the Vernier scale (0 to 50) that lines up perfectly straight with ANY line on the Main Scale (say the 18th mark = 0.36 mm, since 18 × 0.02 = 0.36).\n3. Add them together: 24.00 + 0.36 = 24.36 mm.',
                callout: {
                  type: 'tip',
                  text: 'Always wipe both jaws clean with a lint-free cloth and close them to verify the zero lines align before measuring.'
                }
              },
              {
                heading: '3. Reading an Outside Micrometer (0.01 mm)',
                body: 'Each full turn of a metric micrometer thimble moves the spindle by 0.50 mm. The thimble has 50 divisions (each = 0.01 mm). Read in 3 steps:\n1. Read the top sleeve marks (whole mm, e.g., 12 mm).\n2. Check the bottom sleeve half-millimetre marks: if a 0.5 mm mark is visible AFTER the 12 mm mark, add 0.50 mm.\n3. Read the thimble line aligned with the datum line (e.g., 23 × 0.01 = 0.23 mm).\nTotal reading = 12 + 0.50 + 0.23 = 12.73 mm. Always turn the rear RATCHET STOP (3 clicks)—never force the main thimble—so you do not spring the frame or crush oil film.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Vernier Caliper & Outside Micrometer Scale Breakdown',
            subtitle: 'Reading 0.02 mm Vernier scale and 0.01 mm Micrometer sleeve + thimble',
            labels: [
              'Internal Jaws (Hole ID)',
              'External Jaws (Shaft OD)',
              'Main Scale + Sliding Vernier Scale (0.02 mm)',
              'Micrometer Anvil, Spindle, Sleeve (0.5 mm), Thimble (0.01 mm) & Ratchet Stop'
            ]
          },
          tradeTerms: [
            {
              term: 'Vernier Caliper',
              englishExplanation: 'Precision sliding tool that measures outside widths, inside hole diameters, and depths to 0.02 mm or 0.05 mm.',
              homeExplanations: {
                zu: 'Ithuluzi lokulinganisa ngokunemba elikala ububanzi bangaphandle, bangaphakathi nokujula kuze kufike ku-0.02 mm.',
                xh: 'Isixhobo sokulinganisa esichanekileyo esikala ububanzi bangaphandle, bangaphakathi nobunzulu.',
                ts: 'Xitirho xo pima hi vukheta lexi pimaka ku anama ka le handle, endzeni na ku enta ku fikela eka 0.02 mm.',
                nso: 'Sedirišwa sa go ela ka nepagalo bophara bja ka ntle, bja ka gare le botebo go fihla go 0.02 mm.',
                af: 'Skuifpasser wat buite-afmetings, binne-afmetings en dieptes tot 0.02 mm akkuraat meet.'
              }
            },
            {
              term: 'Micrometer',
              englishExplanation: 'Screw-thread precision instrument measuring thickness or shaft diameter accurately to 0.01 mm.',
              homeExplanations: {
                zu: 'Ithuluzi elinembayo elikala ubukhulu noma ububanzi bensimbi ngokunemba kuka-0.01 mm.',
                ts: 'Xitirho xo pima ku tiya kumbe diameter ya shaft hi ku hetiseka ka 0.01 mm.',
                af: 'Skroefmikrometer wat dikte of asdeursnee tot 0.01 mm akkuraat meet.'
              }
            },
            {
              term: 'Ratchet Stop',
              englishExplanation: 'Small knurled clutch knob at the end of a micrometer that slips after consistent light clamping force.',
              homeExplanations: {
                zu: 'Isihloko esincane ngemuva kwe-micrometer esivimba ukuba ungacindezeli kakhulu lapho ulinganisa.',
                ts: 'Xikunupu lexitsongo emakumu ka micrometer lexi tiyisaka leswaku u nga tshikileli ngopfu.',
                af: 'Koppelaarknop agteraan ’n mikrometer wat gelyke meetdruk verseker.'
              }
            }
          ],
          toolsNeeded: [
            '300 mm Workshop Steel Rule (0.5 mm / 1 mm Graduations)',
            '0–150 mm Metric Vernier Caliper (0.02 mm Resolution)',
            '0–25 mm Outside Micrometer with Ratchet Stop (0.01 mm)',
            'Lint-Free Cleaning Cloth & Clean Paper Strip',
            'Stepped Steel Shaft / Bush Sample Part'
          ],
          safetyWarning:
            'NEVER attempt to measure any shaft, chuck, or workpiece with a Vernier Caliper or Micrometer while the machine spindle is rotating.',
          practicalTask: {
            title: 'Three-Point Precision Measuring Check',
            steps: [
              'Zero-check a Vernier Caliper and measure the outer diameter, inner bore, and depth of a stepped steel bush or bolt.',
              'Clean the anvils of a 0–25 mm outside micrometer using clean paper pulled gently between closed faces.',
              'Measure a drill shank at two positions 90° apart using the ratchet stop and record both readings to 0.01 mm.'
            ],
            safetyCheck: 'Never measure a rotating shaft or workpiece while a lathe or drill spindle is turning.',
            expectedOutcome: 'Two repeatable readings accurate to 0.01 mm without over-tightening the micrometer.'
          },
          quiz: [
            {
              id: 'fit-q-3-1',
              question: 'A 0.02 mm Vernier Caliper has the Vernier zero just past 31 mm on the main scale, and the 15th Vernier line aligns perfectly. What is the reading?',
              options: ['31.15 mm', '31.30 mm', '31.02 mm', '32.15 mm'],
              correctIndex: 1,
              explanation: 'Main scale = 31.00 mm. Vernier contribution = 15 × 0.02 mm = 0.30 mm. Total = 31.30 mm.'
            },
            {
              id: 'fit-q-3-2',
              question: 'On a 0–25 mm metric micrometer, the sleeve shows 14 mm plus one visible 0.5 mm half-mark, and the thimble reads 12. What is the measurement?',
              options: ['14.12 mm', '14.512 mm', '14.62 mm', '15.12 mm'],
              correctIndex: 2,
              explanation: '14.00 mm + 0.50 mm + (12 × 0.01 mm) = 14.62 mm.'
            },
            {
              id: 'fit-q-3-3',
              question: 'Why do you turn the ratchet stop instead of the main thimble when tightening a micrometer onto a shaft?',
              options: [
                'It spins the spindle three times faster.',
                'It applies uniform, light measuring pressure and prevents damaging the screw thread.',
                'It converts millimetres into inches.',
                'It cleans oil off the shaft automatically.'
              ],
              correctIndex: 1,
              explanation: 'Consistent force via the ratchet stop prevents frame flexing and gives repeatable 0.01 mm accuracy.'
            },
            {
              id: 'fit-q-3-4',
              question: 'Which part of a Vernier Caliper is specifically designed to measure the depth of a blind drilled hole?',
              options: ['The external jaws', 'The locking thumb screw', 'The depth rod extending from the end', 'The internal step jaws'],
              correctIndex: 2,
              explanation: 'The thin depth rod slides out of the tail end of the beam to reach the bottom of blind holes and slots.'
            },
            {
              id: 'fit-q-3-5',
              question: 'What causes parallax error when reading a steel rule?',
              options: [
                'Viewing the scale lines from a side angle instead of straight above',
                'Using a stainless steel rule on aluminium',
                'Measuring a warm workpiece',
                'Reading metric instead of imperial scales'
              ],
              correctIndex: 0,
              explanation: 'Looking diagonally across the thickness of the steel rule shifts the apparent alignment of the markings.'
            }
          ],
          audioScript:
            'Lesson 3 teaches Steel Rule, Vernier Caliper, and Outside Micrometer readings. Add main scale plus aligned Vernier times 0.02 mm, and always use the micrometer ratchet stop for 0.01 mm precision.'
        },
        {
          id: 'fit-lesson-4',
          moduleId: 'mod-fit-1',
          trackId: 'mechanical-fitting',
          title: 'Engineering Drawing and Reading Sizes',
          subtitle: 'Interpret South African SANS 10111 orthographic views, hidden lines, and tolerances.',
          durationMinutes: 18,
          readTime: '6 min read',
          content: {
            overview:
              'Before cutting or drilling any component, a fitter reads the engineering blueprint. South African workshops primarily use First-Angle Orthographic Projection (SANS 10111), where views sit opposite the direction you look from, and tolerances define acceptable size limits.',
            keyTakeaways: [
              'All standard engineering drawings in South Africa state dimensions in millimetres (mm) unless noted otherwise.',
              'Continuous thick lines show visible edges; dashed thin lines show hidden details; chain lines mark centres.',
              'Tolerance (e.g., 25.00 ± 0.05 mm) gives the allowed minimum (24.95 mm) and maximum (25.05 mm) size.'
            ],
            sections: [
              {
                heading: '1. First-Angle Projection & Standard Line Types',
                body: 'Check the projection symbol in the title block first. In South African SANS 10111 First-Angle Projection, the Front View sits in the upper quadrant, the Top View (Plan) sits directly BELOW the Front View, and the Left Side View sits to the RIGHT. Thick continuous outlines show visible edges, thin dashed lines reveal hidden drilled holes or grooves, and thin long-short chain lines mark hole centres and shaft axes.'
              },
              {
                heading: '2. Reading Dimensions, Ø Symbols & Tolerances',
                body: 'The symbol Ø20 means a diameter of 20 mm; R10 means a radius of 10 mm; M10 × 1.5 indicates an ISO metric screw thread of 10 mm outer diameter and 1.5 mm pitch. Always calculate upper and lower limits before machining: for 40.00 +0.02 / -0.01 mm, the component is accepted anywhere from 39.99 mm to 40.02 mm. Check general title-block tolerances (e.g., ±0.2 mm) for untoleranced dimensions.',
                callout: {
                  type: 'info',
                  text: 'Always read the title block scale (e.g., 1:1 or 1:2), units (mm), and material grade (e.g., BMS — Bright Mild Steel) before cutting stock.'
                }
              },
              {
                heading: '3. Surface Finish, Section Views & Chamfer Callouts',
                body: 'Cross-hatched (45° angled thin lines) areas indicate a Section View where a part is sliced open to show internal steps, keyways, or counterbores. Surface roughness values (e.g., Ra 1.6 µm or triangle finish symbols) tell you which faces must be smooth-machined vs left rough. Callouts like "2 × 45°" specify a 2 mm chamfer edge at 45 degrees so mating parts slide together without burrs.',
                codeBlock: {
                  language: 'text',
                  filename: 'Blueprint_Reading_Checklist.txt',
                  code: '1. Title Block -> Units (mm), Scale (1:1 / 1:2), Projection (1st Angle), Revision\n2. Material   -> BMS (Bright Mild Steel), EN8, Stainless 304, Brass\n3. Symbols    -> Ø Diameter | R Radius | M12x1.75 Thread | ± Tolerance\n4. Lines      -> Solid = Visible | Dashed = Hidden | Chain = Centre Line'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'First-Angle Projection & Line Types Reference',
            subtitle: 'Front View, Top View underneath, Side View, Ø Diameter, R Radius, and Tolerance Limits',
            labels: [
              'Front View (Main Elevation)',
              'Top View Placed Below (First-Angle SANS)',
              'Hidden Detail (Dashed Line) & Centre Line (Chain)',
              'Title Block: Scale 1:1, Units mm, Material BMS'
            ]
          },
          tradeTerms: [
            {
              term: 'Tolerance',
              englishExplanation: 'The permitted variation between the upper and lower size limits of a machined part (e.g. ±0.05 mm).',
              homeExplanations: {
                zu: 'Umehluko omncane ovumelekile phakathi kosayizi omkhulu nomncane womsebenzi (isib. ±0.05 mm).',
                ts: 'Mpimo wa ku hambana lowu pfumeleriweke exikarhi ka vukulu na vutsongo bya xiphemu.',
                af: 'Die toelaatbare afwyking tussen die maksimum en minimum maat van ’n werkstuk.'
              }
            },
            {
              term: 'First-Angle Projection',
              englishExplanation: 'Standard SA drawing layout where the top view appears below the front view and left view on the right.',
              homeExplanations: {
                zu: 'Indlela yaseNingizimu Afrika yokudweba lapho ukubuka kwaphezulu kubekwa ngaphansi kokubuka kwangaphambili.',
                ts: 'Ndlela ya le Dzongeni wa Afrika yo dirowa leyi voneko ya le henhla yi vekiwa ehansi ka ya le mahlweni.',
                af: 'Standaard Suid-Afrikaanse tekenstelsel waar die bo-aansig onder die vooraansig geplaas word.'
              }
            },
            {
              term: 'Centre Line',
              englishExplanation: 'Thin alternating long-and-short dashed line marking the exact centre of holes or symmetrical shafts.',
              homeExplanations: {
                zu: 'Umgqa omude nomfushane obonisa maphakathi nendawo yembobo noma i-shaft.',
                ts: 'Ntila wo leha na wo koma lowu kombisaka xikarhi ka mbhovo kumbe shaft.',
                af: 'Lang-kort kettinglyn wat die middellyn van gate en simmetriese asse aandui.'
              }
            }
          ],
          toolsNeeded: [
            'SANS 10111 Engineering Component Drawing / Blueprint',
            'Steel Rule (300 mm) & Vernier Caliper for Actual Part Check',
            'Highlighter & Pencil for Marking Upper/Lower Tolerance Limits',
            'Calculator for Limit & Thread Pitch Checks'
          ],
          safetyWarning:
            'Always verify the latest Drawing Revision number and units (mm) before cutting or drilling steel — machining to an outdated revision or misreading radius (R) vs diameter (Ø) wastes expensive stock and can cause mechanical failure.',
          practicalTask: {
            title: 'Blueprint Tolerance & View Verification',
            steps: [
              'Inspect a workshop flange drawing and identify the Front View, Top View, and hidden bolt-hole lines.',
              'Write down the minimum and maximum acceptable shaft size for Ø30.00 +0.02 / -0.04 mm.',
              'Identify the material grade and unit scale from the drawing title block.'
            ],
            safetyCheck: 'Confirm drawing revision date so you never machine from an outdated print.',
            expectedOutcome: 'Correct calculation of 29.96 mm min to 30.02 mm max and accurate reading of hidden hole features.'
          },
          quiz: [
            {
              id: 'fit-q-4-1',
              question: 'In South African First-Angle Orthographic Projection, where is the Top (Plan) View placed relative to the Front View?',
              options: [
                'Above the Front View',
                'Directly below the Front View',
                'To the far right of the title block',
                'On the back of the paper'
              ],
              correctIndex: 1,
              explanation: 'In First-Angle Projection (SANS 10111), looking from above projects the Top View underneath the Front View.'
            },
            {
              id: 'fit-q-4-2',
              question: 'What does a dashed thin line represent on an engineering drawing?',
              options: [
                'A weld bead',
                'A hidden edge or internal feature not directly visible',
                'The outside cutting border',
                'A dimension arrow'
              ],
              correctIndex: 1,
              explanation: 'Short even dashes indicate hidden edges, drilled holes, or internal grooves behind a face.'
            },
            {
              id: 'fit-q-4-3',
              question: 'A shaft size on a drawing reads Ø25.00 ± 0.04 mm. What is the acceptable range?',
              options: [
                '24.96 mm to 25.04 mm',
                '24.60 mm to 25.40 mm',
                '25.00 mm to 25.04 mm',
                '24.96 mm to 25.00 mm'
              ],
              correctIndex: 0,
              explanation: 'Subtract 0.04 mm for the lower limit (24.96 mm) and add 0.04 mm for the upper limit (25.04 mm).'
            },
            {
              id: 'fit-q-4-4',
              question: 'What does the drawing callout M12 × 1.75 indicate?',
              options: [
                'A flat bar 12 mm thick and 175 mm long',
                'An ISO metric screw thread of 12 mm diameter with 1.75 mm pitch',
                'A 12 mm rivet spaced at 175 mm centres',
                'Mild steel hardened to 12 HRC'
              ],
              correctIndex: 1,
              explanation: '"M" specifies an ISO Metric thread, 12 is the nominal outer diameter in mm, and 1.75 is the thread pitch in mm.'
            },
            {
              id: 'fit-q-4-5',
              question: 'If a drawing scale says 1:2, how big is the drawn picture compared to the real steel component?',
              options: [
                'Twice as large as the real part',
                'Half the size of the real part',
                'Exact full size',
                'Ten times smaller'
              ],
              correctIndex: 1,
              explanation: 'Scale 1:2 means 1 mm on paper equals 2 mm on the actual steel part (drawn at half size).'
            }
          ],
          audioScript:
            'Lesson 4 covers engineering drawings: First-Angle projection places the Top View below the Front View, dashed lines show hidden edges, and tolerances define upper and lower part sizes.'
        }
      ]
    },
    {
      id: 'mod-fit-2',
      trackId: 'mechanical-fitting',
      title: 'Workshop Machining, Drives & Trade Test Prep',
      description: 'Apply marking off, tapping, mechanical transmission drives, hydraulics, and trade test problem solving.',
      order: 2,
      lessons: [
        {
          id: 'fit-lesson-5',
          moduleId: 'mod-fit-2',
          trackId: 'mechanical-fitting',
          title: 'Marking Off, Drilling and Tapping Thread',
          subtitle: 'Use engineer’s blue, scribers, centre punches, tapping drill sizes, and 3-tap sets accurately.',
          durationMinutes: 22,
          readTime: '7 min read',
          content: {
            overview:
              'Accurate hole placement starts with clean marking off. After coating metal with marking blue and scribing intersections, centre-punching guides the drill bit cleanly. Cutting internal threads with hand taps requires the correct tapping drill formula and reversing to break chips.',
            keyTakeaways: [
              'Use a 60° prick punch for fine witness dots along lines and a 90° centre punch to seat the drill tip firmly.',
              'Tapping Drill Size ≈ Major Diameter − Pitch (for M10 × 1.5, drill 10 − 1.5 = 8.5 mm).',
              'Always start with the Taper (No. 1) tap perpendicular to the face, followed by Second (No. 2) and Bottoming (No. 3), turning half a turn forward and quarter turn back.'
            ],
            sections: [
              {
                heading: '1. Marking Off & Centre Punching',
                body: 'Degrease the workpiece, apply a thin even coat of engineer’s marking blue, and measure from two clean datum edges using a surface gauge, odd-leg (jenny) calipers, or Vernier height gauge. Scribe intersecting crosshairs cleanly once (never double-scribe), tap lightly with a 60° prick punch to verify intersection, then strike firmly with a 90° centre punch so the twist drill tip seats without wandering.'
              },
              {
                heading: '2. Pedestal Drilling Speeds & Work Clamping',
                body: 'Clamp the plate firmly in a machine vice bolted to the drill table—NEVER hold steel plate by hand! Calculate tapping drill size before drilling: D = Major Diameter − Pitch (e.g., M8 × 1.25 uses 8 − 1.25 = 6.75 or 6.8 mm drill; M10 × 1.5 uses 8.5 mm). Set higher spindle RPM for small drills and slower RPM for large drills, remove the chuck key immediately, and apply cutting fluid on mild steel (drill cast iron dry).',
                callout: {
                  type: 'warning',
                  text: 'A drill bit grabbing an unclamped plate turns it into a spinning blade — always clamp securely in a drill vice and remove the chuck key before switching on!'
                }
              },
              {
                heading: '3. Three-Stage Hand Tapping & Chip Breaking',
                body: 'Chamfer the top of the drilled hole slightly so the tap catches squarely. Insert the Taper (No. 1) tap into a T-handle or bar tap wrench, check 90° squareness from two sides with an engineer’s square, and feed downward with light pressure. Once cutting begins, turn 1/2 turn clockwise and 1/4 turn anticlockwise to snap swarf chips cleanly. Follow with Second (No. 2) tap, and use Bottoming (No. 3) tap for blind holes.',
                codeBlock: {
                  language: 'text',
                  filename: 'Metric_Tapping_Drill_Chart.txt',
                  code: 'Thread Size | Pitch  | Formula (D - P) | Drill Bit\n------------+--------+-----------------+----------\nM6          | 1.00   | 6.0 - 1.00      | 5.0 mm\nM8          | 1.25   | 8.0 - 1.25      | 6.8 mm\nM10         | 1.50   | 10.0 - 1.50     | 8.5 mm\nM12         | 1.75   | 12.0 - 1.75     | 10.2 mm'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Three-Stage Hand Tap Set & Drill Point Diagram',
            subtitle: 'Taper (1st), Second (2nd), Bottoming (3rd) taps and 118° twist drill geometry',
            labels: [
              'Datum Edges Marked & Cross-Scribed',
              '90° Centre Punch Dimple Guides 118° Drill',
              'Taper Tap (8-10 Chamfered Threads) Starts Square',
              'Second & Bottoming Taps Finish Blind Hole'
            ]
          },
          tradeTerms: [
            {
              term: 'Tapping Drill Size',
              englishExplanation: 'Exact hole diameter drilled before cutting internal threads (Diameter minus Pitch for metric threads).',
              homeExplanations: {
                zu: 'Usayizi we-drill obhohozwa kuqala ngaphambi kokusika imicu yebholithi ngaphakathi.',
                ts: 'Sayizi ya drill leyi bhoxiweke ku sungula loko u nga si tsema thread endzeni.',
                af: 'Die presiese boorgrootte wat geboor word voordat binneskroefdraad gesny word.'
              }
            },
            {
              term: 'Centre Punch',
              englishExplanation: 'Hardened 90° pointed punch struck with a hammer to create a starting dimple for a drill bit.',
              homeExplanations: {
                zu: 'Isipanji sensimbi esicijile sokuqhafaza indawo ukuze i-drill ingahambi eceleni.',
                ts: 'Panchi ya 90° leyi endliwaka xikomba leswaku drill yi nga rheleli.',
                af: 'Geharde 90°-puntpons wat ’n gidsduikie maak sodat die boorpunt nie dwaal nie.'
              }
            },
            {
              term: 'Tap Wrench',
              englishExplanation: 'T-handle or bar wrench gripping the square shank of a hand tap to cut threads squarely.',
              homeExplanations: {
                zu: 'Isibambo sokuphendula i-tap ngokuqondile uma wenza imicu embotsheni.',
                ts: 'Xibambo xo rhendzelela tap hi ku lulamisa loko u tsema thread.',
                af: 'Taphouer wat gebruik word om ’n skroefdraadtap reghoekig in ’n gat te draai.'
              }
            }
          ],
          toolsNeeded: [
            'Engineer’s Marking Blue, Scriber & Odd-Leg / Height Gauge',
            '60° Prick Punch, 90° Centre Punch & Ball-Peen Hammer',
            'Pedestal Drill, Machine Vice, 8.5 mm HSS Twist Drill & Cutting Fluid',
            '3-Piece M10 × 1.5 Metric Tap Set (Taper, Second, Bottoming) & Tap Wrench',
            'Engineer’s Try Square & Safety Glasses (NO Gloves on Drill!)'
          ],
          safetyWarning:
            'NEVER hold small plates by hand on the drill table, NEVER wear gloves near a spinning drill bit, and always remove the chuck key immediately after tightening the drill!',
          practicalTask: {
            title: 'Mark Off, Drill & Tap an M10 × 1.5 Hole',
            steps: [
              'Coat a mild steel plate with marking blue, scribe a 25 mm × 25 mm centre from two datum edges, and centre punch at 90°.',
              'Calculate the tapping drill (10 − 1.5 = 8.5 mm), clamp the plate tightly in a drill vice, set the RPM, and drill straight through with cutting oil.',
              'Check squareness with an engineer’s square as you feed the Taper tap, then finish with Second tap using forward-and-reverse quarter turns.'
            ],
            safetyCheck: 'Clamp the work securely in a machine vice—never hold flat plate with bare hands on the drill table.',
            expectedOutcome: 'An M10 bolt threads smoothly by hand through the tapped hole with full, clean threads.'
          },
          quiz: [
            {
              id: 'fit-q-5-1',
              question: 'Using the standard workshop formula (Diameter − Pitch), what tapping drill size is needed for an M10 × 1.5 thread?',
              options: ['10.0 mm', '8.5 mm', '7.0 mm', '11.5 mm'],
              correctIndex: 1,
              explanation: 'M10 − 1.5 mm pitch = 8.5 mm tapping drill diameter.'
            },
            {
              id: 'fit-q-5-2',
              question: 'Why must you reverse a hand tap a quarter-turn after every half-turn forward?',
              options: [
                'To loosen the vice jaws',
                'To break the curled metal chips (swarf) so the tap does not jam and snap',
                'To enlarge the outer hole diameter',
                'To switch from metric to imperial threads'
              ],
              correctIndex: 1,
              explanation: 'Reversing snaps swarf chips cleanly inside the flutes, preventing binding and broken taps.'
            },
            {
              id: 'fit-q-5-3',
              question: 'Which tap in a 3-piece set must be used FIRST when starting a new thread?',
              options: ['Bottoming (Plug) Tap', 'Taper (No. 1) Tap', 'Second Tap', 'Left-hand Die Nut'],
              correctIndex: 1,
              explanation: 'The Taper tap has 8–10 tapered lead threads that help align and start cutting straight.'
            },
            {
              id: 'fit-q-5-4',
              question: 'What is the point angle of a standard 90° centre punch compared to a prick punch?',
              options: [
                'A centre punch has a wider 90° point to seat a drill; a prick punch is sharper (30°–60°) for layout dots.',
                'They are identical.',
                'A centre punch is only used on wood.',
                'A prick punch cuts screw threads.'
              ],
              correctIndex: 0,
              explanation: 'Prick punches create small layout marks along scribed lines; wider 90° centre punches form a pocket matching drill tip angles.'
            },
            {
              id: 'fit-q-5-5',
              question: 'What must NEVER be done when drilling small steel plates on a pedestal drill?',
              options: [
                'Wearing safety glasses',
                'Using cutting fluid on mild steel',
                'Holding the steel plate loosely with your bare hand instead of a clamped drill vice',
                'Removing the chuck key before switching on'
              ],
              correctIndex: 2,
              explanation: 'If a drill grabs an unclamped plate, it turns it into a spinning helicopter blade.'
            }
          ],
          audioScript:
            'Lesson 5 covers marking off, drilling, and tapping. Subtract pitch from diameter for tapping drill size, clamp firmly in a drill vice, and reverse every half-turn when tapping to break swarf.'
        },
        {
          id: 'fit-lesson-6',
          moduleId: 'mod-fit-2',
          trackId: 'mechanical-fitting',
          title: 'Bearings, Belts, Pulleys and Gears',
          subtitle: 'Maintain rotating drives: bearing fitting, V-belt tension/alignment, and gear backlash checks.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Mechanical fitters maintain conveyors, pumps, crushers, and motors across mines and factories. Understanding anti-friction bearings, V-belt alignment and tension, and gear meshing keeps machinery running smoothly without premature wear or overheating.',
            keyTakeaways: [
              'When pressing a bearing onto a shaft, apply force ONLY to the tight-fitting inner race—never hammer through the rolling balls or outer race.',
              'Inspect V-belt pulleys for straightedge alignment (offset & angular) and check deflection at mid-span.',
              'Gears require small running clearance called backlash so teeth do not bind when expanding from heat.'
            ],
            sections: [
              {
                heading: '1. Anti-Friction Bearings & Proper Mounting Rules',
                body: 'Common workshop bearings include deep-groove ball bearings (radial + light axial loads), cylindrical roller bearings (heavy radial loads), and tapered roller bearings (combined radial & heavy axial thrust loads). Keep new bearings sealed in oiled paper until mounting. Never hammer the balls, cage, or seals; use a soft brass drift, bearing press sleeve, or controlled induction heater touching ONLY the interference-fitted race (inner race on shaft, outer race in housing).'
              },
              {
                heading: '2. V-Belts, Pulleys & Alignment Checks',
                body: 'A V-belt transmits torque by wedging its angled side flanks against the pulley sheave groove walls—if the belt rides on the bottom floor of the groove, either the belt or sheave is worn out! Check pulley alignment with a precision straightedge held across both outer pulley faces (checking both offset and angular misalignment). In multi-groove drives, always replace all belts as a matched set.',
                callout: {
                  type: 'tip',
                  text: 'In multi-belt drives, replace ALL V-belts as a matched set — fitting one tight new belt beside stretched old belts breaks the new belt early.'
                }
              },
              {
                heading: '3. Spur/Helical Gears, Keys & Backlash Checks',
                body: 'Spur gears have straight parallel teeth; helical gears run quieter with angled teeth (creating axial thrust); bevel gears turn drive 90°. Keys fit snugly in shaft and hub keyways to prevent rotational slip. Always check gear tooth "backlash" (tiny running clearance between meshing teeth) with a Dial Test Indicator (DTI) or feeler gauge so teeth have room for oil film and thermal expansion.',
                codeBlock: {
                  language: 'text',
                  filename: 'Drive_Maintenance_Rules.txt',
                  code: 'Bearing on Shaft  -> Press INNER Race only\nBearing in Housing -> Press OUTER Race only\nV-Belt Drive      -> Wedges on sides; replace multi-belts as matched set\nGear Meshing      -> Verify backlash with DTI / Feeler Gauge + check key fit'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Bearing Race Press & V-Belt Pulley Alignment',
            subtitle: 'Inner vs outer race force paths and V-belt wedge seating in sheave groove',
            labels: [
              'Press Sleeve Contacts Inner Race Only (Shaft Fit)',
              'Straightedge Across Pulley Faces (Zero Angular/Offset Error)',
              'V-Belt Wedges on Side Flanks (Clearance at Bottom)',
              'Gear Tooth Backlash Measured With Dial Indicator'
            ]
          },
          tradeTerms: [
            {
              term: 'Inner Race & Outer Race',
              englishExplanation: 'The hardened steel rings inside and outside a rolling bearing that support the balls or rollers.',
              homeExplanations: {
                zu: 'Izindandatho zensimbi eziqinile zangaphakathi nezangaphandle ezibamba amabhola e-bearing.',
                ts: 'Swirhendzevutani swa nsimbi swa le ndzeni na le handle leswi khomaka mabolo ya bearing.',
                af: 'Die verharde binne- en buiteringe van ’n laer waarop die balle of rollers loop.'
              }
            },
            {
              term: 'Backlash',
              englishExplanation: 'Intentional tiny gap between meshing gear teeth allowing lubrication film and thermal expansion.',
              homeExplanations: {
                zu: 'Isikhala esincane phakathi kwamazinyo ama-gear ukuze agcine amafutha futhi angabhajwa uma eshisa.',
                ts: 'Xikhala lexitsongo exikarhi ka meno ya ti-gear leswaku mafurha ma nghena.',
                af: 'Die doelbewuste klein speling tussen inmekaarpassende rattande vir smering en uitsetting.'
              }
            },
            {
              term: 'Key & Keyway',
              englishExplanation: 'A rectangular steel key seated in matching slots to lock a pulley or gear onto a rotating shaft.',
              homeExplanations: {
                zu: 'Ucezu lwensimbi olukhiya i-pulley noma i-gear phezu kwe-shaft ukuze kuphenduke kanyekanye.',
                ts: 'Xiphemu xa nsimbi lexi khiyaka pulley kumbe gear eka shaft.',
                af: '’n Staalspie in bypassende groewe wat ’n katrol of rat op ’n as vasklem.'
              }
            }
          ],
          toolsNeeded: [
            'Long Precision Straightedge & Feeler Gauges / Dial Test Indicator (DTI)',
            'Bearing Puller & Soft Brass Drift / Bearing Press Sleeve',
            'Belt Tension Gauge or Steel Rule & Spring Scale',
            'LOTO Padlock, Safety Glasses & Lint-Free Cloth'
          ],
          safetyWarning:
            'ALWAYS apply Lockout-Tagout (LOTO) to the electric motor isolator and verify zero movement before removing belt guards or placing fingers near pulleys, V-belts, or open gears!',
          practicalTask: {
            title: 'Pulley Alignment & V-Belt Tension Check',
            steps: [
              'Place a long precision straightedge cleanly across the outer machined faces of two mounted V-belt pulleys.',
              'Check if all 4 contact points touch the straightedge (adjust motor position if there is any angular or offset gap).',
              'Press the centre of the V-belt span and check deflection (typically ~10–15 mm per metre span) and inspect belt sides for glazing or cracks.'
            ],
            safetyCheck: 'Always Lockout-Tagout the electric motor isolator before touching belts or guards.',
            expectedOutcome: 'Properly aligned pulleys and uniform V-belt tension with no bottoming-out in grooves.'
          },
          quiz: [
            {
              id: 'fit-q-6-1',
              question: 'When pressing a new ball bearing tightly onto a steel shaft, which part of the bearing must the press sleeve push against?',
              options: [
                'The outer race',
                'The dust seal',
                'The inner race only',
                'Directly onto the steel balls'
              ],
              correctIndex: 2,
              explanation: 'Force must go through the interference-fitted ring (inner race) so load never passes through the balls.'
            },
            {
              id: 'fit-q-6-2',
              question: 'How does a standard V-belt transmit drive power inside a pulley?',
              options: [
                'By pressing flat on the bottom floor of the groove',
                'By wedging its side walls tightly against the angled flanks of the pulley groove',
                'By steel teeth engaging sprockets',
                'By magnetic attraction'
              ],
              correctIndex: 1,
              explanation: 'V-belts rely on wedging friction on their sides; touching the groove bottom causes slipping and heat.'
            },
            {
              id: 'fit-q-6-3',
              question: 'Why must one worn belt in a 3-belt V-drive NOT be replaced by a single new belt alone?',
              options: [
                'The new shorter belt will carry almost the entire load and snap prematurely.',
                'The pulleys will rotate backwards.',
                'Three belts cannot spin at the same RPM.',
                'The motor voltage will double.'
              ],
              correctIndex: 0,
              explanation: 'Older belts have stretched longer, forcing the single tight new belt to absorb nearly 100% of motor torque.'
            },
            {
              id: 'fit-q-6-4',
              question: 'Why do engineers leave a small amount of "backlash" between meshing gear teeth?',
              options: [
                'To make the gearbox louder',
                'To allow oil film lubrication and heat expansion without seizing',
                'To save weight on the shaft',
                'To let the shaft slide axially out'
              ],
              correctIndex: 1,
              explanation: 'Zero clearance causes metal-to-metal binding, starved lubrication, and rapid overheating.'
            },
            {
              id: 'fit-q-6-5',
              question: 'Which component prevents a pulley or gear from spinning freely on a smooth shaft?',
              options: ['A circlip only', 'A steel key fitted in a keyway', 'Loctite threadlocker', 'Grease'],
              correctIndex: 1,
              explanation: 'A square or feather key fits half into the shaft keyway and half into the hub keyway to transmit positive torque.'
            }
          ],
          audioScript:
            'Lesson 6 explores bearings, V-belts, pulleys, and gears. Always press the inner race onto a shaft, align pulleys with a straightedge, replace V-belts in matched sets, and check gear backlash.'
        },
        {
          id: 'fit-lesson-7',
          moduleId: 'mod-fit-2',
          trackId: 'mechanical-fitting',
          title: 'Hydraulics and Pneumatics Basics',
          subtitle: 'Understand Pascal’s Law, pressure calculations (P = F / A), FRL units, and high-pressure fluid safety.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Modern factories, mines, and heavy earthmoving equipment run on fluid power. Hydraulics uses incompressible oil at high pressure for massive lifting force, while Pneumatics uses compressed air for fast, clean factory automation.',
            keyTakeaways: [
              'Hydraulics uses pressurized oil (70–350+ bar) for heavy force; Pneumatics uses compressed air (6–10 bar) for clean speed.',
              'Pascal’s Law: Pressure = Force ÷ Area (P = F / A). Equal pressure spreads evenly throughout a confined fluid.',
              'Pneumatic lines use an FRL unit (Filter, Regulator, Lubricator) to clean, set pressure, and oil air cylinders.'
            ],
            sections: [
              {
                heading: '1. Hydraulics vs Pneumatics & Pascal’s Law',
                body: 'Because hydraulic oil hardly compresses, small pumps move tons of steel smoothly using Pascal’s Principle: Pressure (P) = Force (F) ÷ Area (A). If a small piston pushes 100 N on 1 cm² (100 N/cm²), that same 100 N/cm² acting on a 10 cm² ram produces 1 000 N lifting force! Pneumatics compresses air into a receiver tank (typically 6–10 bar), making it springy yet super fast and clean for packaging lines and air tools.'
              },
              {
                heading: '2. Core Hydraulic & Pneumatic Components',
                body: 'Key hydraulic parts: Reservoir (tank), Suction Strainer, Pump (creates flow, while load resistance creates pressure!), Pressure Relief Valve (limits max pressure to protect hoses), Directional Control Valve (e.g., 4/3-way spool valve), and Actuator/Cylinder. Compressed air systems rely on an FRL unit: Filter (removes water/rust), Regulator (sets downstream pressure), and Lubricator (mists oil into valves/cylinders).',
                callout: {
                  type: 'warning',
                  text: 'NEVER check for a hydraulic pinhole leak with your bare hand! Pinhole oil jets at 200 bar pierce skin instantly and cause fatal fluid-injection injury — always use a piece of cardboard or wood.'
                }
              },
              {
                heading: '3. Common Faults & Depressurising Procedure',
                body: 'Air sucked into a hydraulic pump intake causes loud screeching ("cavitation") and jerky cylinder movement; blocked pneumatic filter bowls send dirty moisture into valves, causing sticking spools. Before cracking ANY hydraulic fitting, stop the pump, cycle control levers to vent cylinder pressure, bleed nitrogen accumulators to 0 bar, and verify pressure gauges read zero.',
                codeBlock: {
                  language: 'text',
                  filename: 'Pascal_Law_Formula.txt',
                  code: 'Pressure (Pa) = Force (N) / Area (m²)\nForce (N)     = Pressure (Pa) × Area (m²)\nConversion: 1 bar = 100 000 Pa (0.1 MPa) | 100 bar = 10 MPa'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Basic Hydraulic Circuit & Pneumatic FRL Symbol Layout',
            subtitle: 'Tank -> Pump -> Relief Valve -> Directional Control Valve -> Double-Acting Cylinder',
            labels: [
              'Hydraulic Pump Creates Flow (Q); Load Creates Pressure (P)',
              'Pressure Relief Valve Protects System Max Pressure',
              '4/3 Directional Control Valve Extends/Retracts Ram',
              'Pneumatic FRL: Filter -> Regulator -> Lubricator'
            ]
          },
          tradeTerms: [
            {
              term: 'Pressure Relief Valve',
              englishExplanation: 'Safety valve that opens and dumps oil back to tank if system pressure rises above the safe limit.',
              homeExplanations: {
                zu: 'I-valve yokuphepha evuleka ukuze uwoyela ubuyele ethangini uma umfutho ukhuphuka kakhulu.',
                ts: 'Valve yo sirhelela leyi pfulekaka loko ntshikelelo wa mafurha wu tlula mpimo.',
                af: 'Veiligheidsklep wat oopmaak en olie na die tenk teruglei as druk te hoog styg.'
              }
            },
            {
              term: 'FRL Unit',
              englishExplanation: 'Compressed air prep unit consisting of Filter (cleans), Regulator (sets pressure), and Lubricator (adds oil mist).',
              homeExplanations: {
                zu: 'Uhlelo oluhlanza umoya (Filter), lulawule umfutho (Regulator), futhi lufake amafutha (Lubricator).',
                ts: 'Xitirho xo basisa moya (Filter), ku lawula ntshikelelo (Regulator) na ku chela mafurha (Lubricator).',
                af: 'Saamgeperste lug-eenheid: Filter, Drukreguleerder en Smeerder.'
              }
            },
            {
              term: 'Actuator (Cylinder)',
              englishExplanation: 'Component that converts hydraulic or pneumatic fluid pressure into straight-line pushing or pulling motion.',
              homeExplanations: {
                zu: 'Ingxenye ephendula umfutho kawoyela noma womoya ube umnyakazo oqondile wokuphusha noma wokudonsa.',
                ts: 'Xiphemu lexi hundzuluxaka ntshikelelo wa mafurha kumbe moya wu va ku susumeta kumbe ku koka.',
                af: 'Silinder wat vloeistof- of lugdruk omskakel in reglynige druk- of trekkrag.'
              }
            }
          ],
          toolsNeeded: [
            'Fluid Power Circuit Schematic Diagram',
            'Calibrated Pressure Gauge & Cardboard Strip (Leak Testing Only)',
            'Combination Spanners for Hydraulic Fittings (Two-Spanner Method)',
            'Clean Spill Containment Pan & Safety Goggles / Face Shield'
          ],
          safetyWarning:
            'NEVER feel a pressurised hydraulic line or hose with bare hands (high-pressure injection hazard), and ALWAYS bleed accumulators and confirm 0 bar on gauges before loosening any fitting!',
          practicalTask: {
            title: 'Fluid Power Safety & FRL Inspection',
            steps: [
              'Trace a workshop pneumatic line and identify the Filter bowl drain, Pressure Regulator gauge, and Lubricator sight glass.',
              'Check a hydraulic hose visually (NEVER by hand under pressure) for cracked outer rubber, corroded crimps, or oil weeping.',
              'Calculate Force when 100 bar (10 MPa) acts on a hydraulic cylinder piston of area 0.002 m² (F = P × A).'
            ],
            safetyCheck: 'Always bleed accumulator and line pressure to 0 bar before loosening any hydraulic fitting.',
            expectedOutcome: 'Correct calculation F = 20 000 N (20 kN) and safe identification of all FRL stages.'
          },
          quiz: [
            {
              id: 'fit-q-7-1',
              question: 'Why must you NEVER run your bare hand along a pressurized hydraulic hose to find a leak?',
              options: [
                'The oil feels slightly sticky.',
                'A pinhole high-pressure jet can inject oil straight through skin, causing severe tissue damage.',
                'Static electricity will shock your fingers.',
                'Your hand warmth expands the hose.'
              ],
              correctIndex: 1,
              explanation: 'High-pressure hydraulic injection is a medical emergency; always hold a piece of cardboard to locate suspected pinhole leaks.'
            },
            {
              id: 'fit-q-7-2',
              question: 'What does "FRL" stand for on a pneumatic compressed-air supply line?',
              options: [
                'Flow, Return, Lock',
                'Filter, Regulator, Lubricator',
                'Fluid, Reservoir, Level',
                'Force, Ratio, Load'
              ],
              correctIndex: 1,
              explanation: 'An FRL Filters water/dirt, Regulates air pressure, and Lubricates pneumatic valves/cylinders with fine oil mist.'
            },
            {
              id: 'fit-q-7-3',
              question: 'Which fluid power system uses incompressible oil to lift heavy loads smoothly at high pressure?',
              options: ['Pneumatics', 'Hydraulics', 'Belt drive', 'Thermodynamics'],
              correctIndex: 1,
              explanation: 'Hydraulic oil is nearly incompressible, making it ideal for heavy tonnage under strict control.'
            },
            {
              id: 'fit-q-7-4',
              question: 'What is the main job of a hydraulic Pressure Relief Valve?',
              options: [
                'To increase motor RPM',
                'To protect the system from bursting by opening when pressure exceeds the maximum setting',
                'To cool the pump oil with air',
                'To measure cylinder stroke length'
              ],
              correctIndex: 1,
              explanation: 'The relief valve acts as a pressure safety fuse, diverting excess flow back to the tank.'
            },
            {
              id: 'fit-q-7-5',
              question: 'In Pascal’s Law (P = F ÷ A), what happens to lifting force if you double the piston area while keeping oil pressure the same?',
              options: [
                'The force halves',
                'The force doubles',
                'The force stays zero',
                'The oil turns into gas'
              ],
              correctIndex: 1,
              explanation: 'Since F = P × A, doubling piston area A doubles the output force F at identical pressure P.'
            }
          ],
          audioScript:
            'Lesson 7 covers Hydraulics and Pneumatics. Remember Pascal’s Law P equals F over A, understand FRL units on compressed air, and never test hydraulic leaks with bare hands.'
        },
        {
          id: 'fit-lesson-8',
          moduleId: 'mod-fit-2',
          trackId: 'mechanical-fitting',
          title: 'Apprentice Interview and Workshop Test Questions',
          subtitle: 'Pass South African merSETA / QCTO apprentice interviews and practical fitting assessments with confidence.',
          durationMinutes: 25,
          readTime: '8 min read',
          content: {
            overview:
              'Landing a Mechanical Fitting learnership or passing your Trade Test requires both practical hand skills and clear answers in front of a panel. Employers check safety mindset first, followed by measuring skills, blueprint understanding, and honesty when troubleshooting.',
            keyTakeaways: [
              'In interviews, always start safety answers with PPE, isolating power (LOTO), and following Safe Working Procedures (SWP).',
              'Expect live practical mini-tests: reading a 0.02 mm Vernier or 0.01 mm Micrometer on the spot, naming tap drill sizes, or identifying common tools.',
              'During the practical bench test, never rush—measure twice before cutting or filing, and deburr every sharp edge.'
            ],
            sections: [
              {
                heading: '1. Top 5 Interview Questions & Model Artisan Answers',
                body: 'Practise these core Mechanical Fitting interview questions out loud before meeting a learnership or trade-test panel:',
                qaCards: [
                  {
                    label: 'Q1',
                    question: 'What is the first thing you check before using a bench grinder?',
                    answer:
                      'Check wheel cracks ("ring test"), safety guard and tool rest gap (max 2–3 mm), safety goggles/face shield, and ensure no loose sleeves.'
                  },
                  {
                    label: 'Q2',
                    question: 'A pump motor trips on overload—how do you assist?',
                    answer:
                      'Isolate & lock out power first (LOTO), verify free rotation by hand (check seized bearings or jammed impeller), check shaft coupling alignment, and report findings clearly.'
                  },
                  {
                    label: 'Q3',
                    question: 'Calculate tapping drill for M12 × 1.75.',
                    answer: '12 − 1.75 = 10.25 mm (use a 10.2 mm tapping drill).'
                  },
                  {
                    label: 'Q4',
                    question: 'How do you check pulley alignment and V-belt tension safely?',
                    answer:
                      'Apply Lockout-Tagout (LOTO) first, place a straightedge across both pulley faces so all 4 points touch cleanly, verify ~10–15 mm deflection per metre span, and replace worn belts as a matched set.'
                  },
                  {
                    label: 'Q5',
                    question: 'When pressing a new ball bearing onto a steel shaft, where must force be applied?',
                    answer:
                      'Press strictly on the inner race (the interference-fitted ring) using a clean sleeve—never push through the outer race or steel balls.'
                  }
                ]
              },
              {
                heading: '2. Trade Test & Practical Bench Strategy',
                body: 'Most apprentice workshop tests ask you to file a flat/square datum face, saw and file a male/female fitting gauge to ±0.1 mm or ±0.2 mm tolerance, drill & tap holes squarely, and assemble a bearing/shaft block. Start by checking the drawing title block and tolerances, deburring raw stock, filing two true 90° datum edges, and checking every dimension with an engineer’s square and Vernier.',
                callout: {
                  type: 'tip',
                  text: 'Marks are often lost on rough burrs and missed tolerances, not speed — deburr all edges neatly with a smooth file before handing in!'
                }
              },
              {
                heading: '3. Workshop Attitude & Red-Seal Integrity',
                body: 'Foremen and trade-test assessors watch your daily habits: Never hide a mistake or force a bolt cross-threaded; keep your bench organised with tools returned cleanly; help keep walkways oil-free; and ask for drawing clarification BEFORE cutting metal if a tolerance is unclear.',
                codeBlock: {
                  language: 'text',
                  filename: 'Apprentice_Golden_Rules.txt',
                  code: '1. PPE + LOTO First (Zero Safety Shortcuts)\n2. Measure Twice, Cut Once (0.02 mm Vernier / 0.01 mm Micrometer)\n3. Datum Edge Flat & Square (Test Against Light)\n4. Deburr Every Edge & Clean Your Bench Before Leaving'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Apprentice Bench Test Scoring Checklist',
            subtitle: '5 areas examiners score on every fitting practical',
            labels: [
              '1. PPE & Safe Machine Habits (Zero Violations)',
              '2. Datum Edge Flatness & Squareness (No Light Gap)',
              '3. Hole Pitch & Diameter Within Drawing Tolerance',
              '4. Clean Hand-Tapped Threads & Full Deburring'
            ]
          },
          tradeTerms: [
            {
              term: 'Datum Edge',
              englishExplanation: 'A flat, square reference edge filed first so all measurements and lines are marked accurately from it.',
              homeExplanations: {
                zu: 'Umphetho oqondile ohloliwe osetshenziswa njengesiqalo sokulinganisa zonke ezinye izilinganiso.',
                ts: 'Tlhelo ro lulama leri tirhisiwaka tanihi masungulo yo pima swiphemu hinkwaswo.',
                af: '’n Vlak, reghoekige verwysingskant vanwaar alle ander mates afgemerk word.'
              }
            },
            {
              term: 'Deburr',
              englishExplanation: 'Removing sharp rough metal edges ("burrs") left after sawing, drilling, or filing using a smooth file or countersink.',
              homeExplanations: {
                zu: 'Ukususa amachopho abukhali ensimbi ngemuva kokusika noma ukubhoboza.',
                ts: 'Ku susa minkava yo tsema leyi salaka endzhaku ko tsema kumbe ku bhoxa.',
                af: 'Om skerp metaalbrame na saag- of boorwerk skoon te vyl.'
              }
            },
            {
              term: 'merSETA / QCTO',
              englishExplanation: 'South African training authority governing manufacturing, engineering, and artisan trade certifications.',
              homeExplanations: {
                zu: 'Inhlangano yaseNingizimu Afrika elawula ukuqeqeshwa nokuhlolwa kwemisebenzi yezandla (artisan trades).',
                ts: 'Hlengeletano ya le Dzongeni wa Afrika leyi lawulaka vuleteri bya vatirhi va mavoko (artisans).',
                af: 'Suid-Afrikaanse opleidingsowerheid vir ingenieurs- en ambagssertifisering.'
              }
            }
          ],
          toolsNeeded: [
            '0–150 mm Vernier Caliper (0.02 mm) & 0–25 mm Micrometer (0.01 mm)',
            'Engineer’s Try Square, Steel Rule & Smooth Hand File (Deburring)',
            'Workshop Job Card & Metric Tapping Drill Chart',
            'Full Safety Gear (Goggles, Steel-Toe Boots, Fitted Overalls)'
          ],
          safetyWarning:
            'In any SA learnership practical or trade test, a single major safety breach (such as wearing gloves near a spinning drill or skipping a bench-grinder guard/rest check) can mean an instant fail.',
          practicalTask: {
            title: 'Mock Apprentice Interview & Measuring Drill',
            steps: [
              'Read aloud a complete 3-step answer to: "How do you safely set up and drill an 8.5 mm hole through a 10 mm steel plate?"',
              'Take 2 unknown metal parts and measure each to 0.02 mm (Vernier) and 0.01 mm (Micrometer) in under 60 seconds.',
              'Write down the tapping drill sizes for M6 × 1.0, M8 × 1.25, M10 × 1.5, and M12 × 1.75 from memory.'
            ],
            safetyCheck: 'Always mention PPE and Lockout-Tagout first during technical interview questions.',
            expectedOutcome: 'Confident, safety-first technical answers and rapid precision measuring skills.'
          },
          quiz: [
            {
              id: 'fit-q-8-1',
              question: 'Before mounting a new grinding wheel onto a bench grinder, what check prevents a cracked wheel from exploding?',
              options: [
                'Painting the wheel yellow',
                'Performing a visual inspection and gentle "ring test" (tapping lightly with a non-metallic handle)',
                'Running it at double speed for 5 minutes',
                'Soaking it in hydraulic oil'
              ],
              correctIndex: 1,
              explanation: 'A healthy vitrified wheel gives a clear ringing tone when tapped gently; a dull thud warns of an invisible crack.'
            },
            {
              id: 'fit-q-8-2',
              question: 'What is the maximum recommended gap between the tool rest and the grinding wheel on a bench grinder?',
              options: ['15 mm', '3 mm', '25 mm', '10 mm'],
              correctIndex: 1,
              explanation: 'Keeping the tool rest within 2–3 mm stops thin workpieces from jamming down between the rest and spinning wheel.'
            },
            {
              id: 'fit-q-8-3',
              question: 'In a bench fitting practical test, why should you establish two square "datum edges" before marking out holes?',
              options: [
                'So every dimension comes from reliable flat/square reference edges rather than uneven rough cuts',
                'Because it uses up extra chalk',
                'To make the piece weigh less',
                'Only to polish the sides'
              ],
              correctIndex: 0,
              explanation: 'Measuring from square datum edges ensures every hole pitch stays true to the blueprint tolerances.'
            },
            {
              id: 'fit-q-8-4',
              question: 'Which tapping drill size is needed for an M8 × 1.25 thread?',
              options: ['6.75 mm (or 6.8 mm)', '8.0 mm', '5.5 mm', '9.25 mm'],
              correctIndex: 0,
              explanation: '8.0 mm − 1.25 mm pitch = 6.75 mm (6.8 mm standard workshop drill).'
            },
            {
              id: 'fit-q-8-5',
              question: 'What final finishing step prevents cut fingers and improves assembly accuracy on a completed test piece?',
              options: [
                'Leaving rough hacksaw burrs on edges',
                'Carefully deburring all sharp edges and holes with a smooth file or countersink',
                'Hitting the piece with a sledgehammer',
                'Oiling the Vernier caliper tightly'
              ],
              correctIndex: 1,
              explanation: 'Deburring eliminates sharp edges and ensures pins, bolts, and mating faces seat flat without burrs holding them apart.'
            }
          ],
          audioScript:
            'Lesson 8 prepares you for Mechanical Fitting interviews and bench trade tests. Lead with PPE and Lockout-Tagout, keep tool rest gaps within 3 mm, establish square datum edges, and deburr cleanly.'
        }
      ]
    }
  ]
};
