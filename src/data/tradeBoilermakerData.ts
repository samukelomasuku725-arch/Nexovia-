import { Track } from '../types';

export const BOILERMAKER_TRACK: Track = {
  id: 'boilermaker',
  title: 'Boilermaker',
  tagline: 'Develop heavy plate layout, structural steel, rolling, pipe fitting, and fabrication drawing mastery.',
  description:
    'Complete South African Boilermaker / Plater pathway covering plate-work PPE, hand & power tools, plate marking off, cutting/bending/rolling allowances, structural steel, pipe fitting, boilermaker developments, and trade test readiness.',
  level: 'Beginner',
  durationHours: 16,
  iconName: 'Hammer',
  imagePath: '/src/assets/images/track_ai_1790671001800.jpg',
  category: 'trade',
  skills: [
    'Plate Work Safety & Rigging',
    'Power Tools & Plate Handling',
    'Marking Off & Developments',
    'Bending, Rolling & Cutting',
    'Structural Steel & Pipe Fitting',
    'Boilermaker Drawings'
  ],
  modules: [
    {
      id: 'mod-bm-1',
      trackId: 'boilermaker',
      title: 'Plate Work Safety, Tools & Precision Plate Layout',
      description: 'Master safe heavy-steel handling, workshop tools, marking off, bending, and rolling calculations.',
      order: 1,
      lessons: [
        {
          id: 'bm-lesson-1',
          moduleId: 'mod-bm-1',
          trackId: 'boilermaker',
          title: 'Safety and PPE for Plate Work',
          subtitle: 'Prevent crush injuries, sharp plate cuts, rigging accidents, and hearing loss in fabrication bays.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Boilermakers work with heavy steel plates, I-beams, cranes, hydraulic guillotines, and noisy grinders every day. Protecting hands from razor-sharp sheared edges, feet from heavy plate drops, and bodies from suspended crane loads is critical in every fabrication yard.',
            keyTakeaways: [
              'Always wear cut-resistant leather rigging/work gloves when lifting or carrying steel plates, plus metatarsal or steel-toe safety boots and a hard hat in crane bays.',
              'NEVER walk, stand, or put hands underneath any steel plate suspended from an overhead crane or chain block.',
              'Wear dual hearing protection (earplugs + earmuffs) inside heavy hammering and grinding bays.'
            ],
            sections: [
              {
                heading: '1. Heavy Plate PPE & Sharp Edge Hazards',
                body: 'Sheared and plasma-cut steel plates have razor-sharp burrs and hot slag edges. Wear thick leather gloves when moving plate, and use plate lifting clamps or magnetic lifters rather than bare fingers under stacked sheets. In structural fabrication shops with overhead gantry cranes, a SANS-approved hard hat, high-visibility vest, safety glasses, and steel-toe boots are compulsory at all times.',
                callout: {
                  type: 'warning',
                  text: 'Never place your fingers under a suspended plate to adjust timber packers ("dunnage")—use a push stick or handle from the side!'
                }
              },
              {
                heading: '2. Rigging, Cranes & Pinch Points',
                body: 'Inspect nylon slings, wire ropes, D-shackles, and plate clamps for frayed strands, stretched hooks, or missing SWL (Safe Working Load) tags before any lift. Stand outside the "line of fire" where a plate could swing or topple. Keep timber dunnage blocks level so stacked steel sheets never slide off when unchained.'
              },
              {
                heading: '3. Noise, Fumes & Guillotine/Press Brake Safety',
                body: 'Hammering heavy plates and gouging creates noise well above 85 dB—always wear earplugs/earmuffs to prevent permanent tinnitus. On plate guillotines and press brakes, verify light curtains or finger guards work cleanly and keep feet off the foot pedal until hands are clear of clamping rams.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Boilermaker Heavy Bay & Rigging Safe Zones',
            subtitle: 'Plate clamp SWL check, timber dunnage stacking, and crane load exclusion zone',
            labels: [
              'Hard Hat + High-Vis + Hearing Protection (85+ dB Bay)',
              'Certified Plate Clamp & Sling (Check SWL Tag)',
              'Never Stand Under Suspended Load / Line of Fire',
              'Cut-Resistant Leather Gloves + Steel-Toe Boots'
            ]
          },
          tradeTerms: [
            {
              term: 'SWL (Safe Working Load)',
              englishExplanation: 'Maximum weight a sling, shackle, chain block, or lifting clamp is certified to lift safely.',
              homeExplanations: {
                zu: 'Isisindo esiphezulu esiphephile umshini wokuphakamisa noma i-sling esingasiphakamisa ngokuphepha.',
                xh: 'Ubunzima obukhulu obukhuselekileyo obunokuphakanyiswa sisixhobo sokuphakamisa.',
                ts: 'Ntiko lowukulu lowu sirhelelekeke lowu sling kumbe crane yi nga wu tlakulaka.',
                af: 'Veilige Werkslas—die maksimum massa wat ’n strop, boei of hyskraan veilig mag lig.'
              }
            },
            {
              term: 'Dunnage (Timber Packers)',
              englishExplanation: 'Wooden blocks placed flat beneath steel plates or beams so slings/forks can slide under safely without crushing fingers.',
              homeExplanations: {
                zu: 'Izingodo ezibekwa ngaphansi kwamapleti ensimbi ukuze amaketanga noma izimfoloko zingene ngaphandle kokulimaza iminwe.',
                ts: 'Mapulanga lama vekiweke ehansi ka mapleti ya nsimbi leswaku ti-sling ti nghena kahle.',
                af: 'Houtblokke wat onder staalplate geplaas word sodat stroppe veilig kan inskuif.'
              }
            },
            {
              term: 'Pinch Point',
              englishExplanation: 'Any gap between moving heavy steel parts, rollers, or clamps where hands or fingers can get crushed.',
              homeExplanations: {
                zu: 'Indawo eyingozi phakathi kwezinsimbi ezinyakazayo lapho izandla zingacindezelwa khona.',
                ts: 'Ndhawu ya khombo exikarhi ka tinsimbi leti fambaka laha mavoko ma nga tlimbiwaka kona.',
                af: 'Knyppunt tussen bewegende staaldele, rollers of klampe waar hande vergruis kan word.'
              }
            }
          ],
          toolsNeeded: [
            'Hard Hat, High-Visibility Vest & Safety Glasses',
            'Cut-Resistant Leather Rigging Gloves & Steel-Toe Boots',
            'Dual Hearing Protection (Earplugs + Earmuffs)',
            'Certified Slings, D-Shackles, Plate Clamps (Visible SWL Tags) & Timber Dunnage'
          ],
          safetyWarning:
            'NEVER stand or reach under a suspended steel plate or crane load, NEVER use uninspected or un-tagged lifting slings, and always handle sheared plate edges with thick leather gloves.',
          practicalTask: {
            title: 'Plate Stack & Rigging Gear Pre-Lift Check',
            steps: [
              'Inspect 2 lifting slings and a vertical plate clamp—verify readable SWL tags, zero cut webbing or bent latch pins.',
              'Check a steel plate stack and confirm level timber dunnage blocks with clear forklift/sling access.',
              'Identify 3 pinch points around a shop hydraulic guillotine or plate bending roll.'
            ],
            safetyCheck: 'Tag and remove any damaged sling from service immediately—never tie knots in a lifting sling.',
            expectedOutcome: 'Zero unverified lifts and clear recognition of crane exclusion zones.'
          },
          quiz: [
            {
              id: 'bm-q-1-1',
              question: 'What does "SWL" stamped on a lifting shackle, sling, or plate clamp mean?',
              options: [
                'Steel Weld Length',
                'Safe Working Load—the maximum mass it may lift',
                'South Workshop Limit',
                'Standard Wire Length'
              ],
              correctIndex: 1,
              explanation: 'Never exceed the certified Safe Working Load stamped on lifting tackle.'
            },
            {
              id: 'bm-q-1-2',
              question: 'Why must timber dunnage (packers) ALWAYS be placed under heavy steel plates before setting them down?',
              options: [
                'To decorate the workshop floor',
                'So crane slings can be slipped out safely without fingers getting crushed under the steel',
                'To make plates rust faster',
                'To insulate electricity'
              ],
              correctIndex: 1,
              explanation: 'Without timber blocks underneath, slings trap under tons of steel and workers risk crushed fingers prying them free.'
            },
            {
              id: 'bm-q-1-3',
              question: 'Where should you NEVER stand when an overhead gantry crane is lifting a structural steel beam?',
              options: [
                'Outside the swing path',
                'Directly underneath the suspended load or in the pinch zone',
                'Behind the crane control path',
                'At the layout table 8 m away'
              ],
              correctIndex: 1,
              explanation: 'A snapped sling or slipped clamp drops tons instantly—stay completely out from under suspended loads.'
            },
            {
              id: 'bm-q-1-4',
              question: 'What must you do if you notice a frayed wire rope sling or torn nylon lifting strap?',
              options: [
                'Use it for lighter plates only',
                'Tie a knot over the fray',
                'Remove it from service immediately and tag it defective',
                'Wrap black insulation tape over the cut'
              ],
              correctIndex: 2,
              explanation: 'Damaged lifting gear must be quarantined/destroyed immediately so no crew uses it accidentally.'
            },
            {
              id: 'bm-q-1-5',
              question: 'Why is hearing protection strictly required in boilermaker grinding and hammering bays?',
              options: [
                'To keep ears warm in winter',
                'Noise over 85 dB from grinding, gouging, and sledgehammering causes permanent hearing loss',
                'To block sparks from touching hair',
                'To hear crane bells louder'
              ],
              correctIndex: 1,
              explanation: 'Prolonged impulse noise inside steel workshops permanently destroys inner-ear hair cells.'
            }
          ],
          audioScript:
            'Lesson 1 covers Plate Work Safety and PPE. Check SWL tags on all lifting gear, never stand under suspended plates, use timber dunnage, and wear cut-resistant gloves and ear protection.'
        },
        {
          id: 'bm-lesson-2',
          moduleId: 'mod-bm-1',
          trackId: 'boilermaker',
          title: 'Hand and Power Tools',
          subtitle: 'Master podger spanners, drift pins, 4-pound club hammers, magnetic drills, and angle grinders.',
          durationMinutes: 22,
          readTime: '8 min read',
          content: {
            overview:
              'Boilermaking combines classic heavy hand tools with high-torque power tools. Using podgers, barrel drifts, G-clamps, magnetic base drills ("mag drills"), and 230 mm grinders properly makes heavy assembly fast, square, and safe.',
            keyTakeaways: [
              'Use a podger (spud wrench) and tapered drift pins to align bolted structural beam holes—NEVER stick your finger into a bolt hole to check alignment!',
              'Check hammer heads for tight wedges and zero mushroomed edges on chisels and drifts.',
              'When operating a magnetic drill ("mag drill") vertically or overhead, ALWAYS attach the safety chain before switching on the cutter.'
            ],
            sections: [
              {
                heading: '1. Essential Boilermaker Hand Tools',
                body: 'A boilermaker’s toolbox includes: 4-pound (1.8 kg) club hammer, tapered barrel drifts (for pulling beam holes into alignment), podger spanners (ratchet/ring end on one side, tapered alignment spike on the other), F-clamps/G-clamps and strongbacks ("dogs & wedges") for pulling warped plates flush, plus plumb bob and string line.',
                callout: {
                  type: 'warning',
                  text: 'NEVER use your index finger to feel if two steel beam bolt holes line up! If the beam shifts slightly on the crane, it shears your finger off cleanly—use a steel drift pin or podger tail.'
                }
              },
              {
                heading: '2. Magnetic Base Drills, Nibblers & Heavy Grinders',
                body: 'Mag drills clamp electromagnetically onto thick I-beams and cut large holes cleanly with annular ("rotary broach") cutters. Always verify the steel is thick enough (>10 mm) and free of heavy rust/paint under the magnet so it holds tight, connect the safety chain around the beam, and use plenty of cutting fluid. For 230 mm angle grinders, always wait until the wheel stops completely spinning before setting it down.'
              },
              {
                heading: '3. Tool Maintenance: Mushroomed Heads & Loose Handles',
                body: 'Inspect cold chisels and drift pins regularly: hammering turns soft struck heads into curled "mushroom" rims. Grind mushroomed edges smooth with a chamfer—otherwise a hammer blow snaps off razor-sharp shrapnel into eyes or arms!'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Boilermaker Core Tools & Mag Drill Safety Setup',
            subtitle: 'Podger spanner, tapered drift pin, mushroomed-head dressing, and magnetic drill safety chain',
            labels: [
              'Podger Ratchet Spanner + Tapered Alignment Spike',
              'Use Drift Pin (NEVER Fingers!) to Align Bolt Holes',
              'Grind Off Mushroomed Chisel/Drift Heads Promptly',
              'Mag Drill Clean Magnet Contact + Safety Chain Wrapped'
            ]
          },
          tradeTerms: [
            {
              term: 'Podger (Spud Wrench)',
              englishExplanation: 'Steel erection spanner with a bolt socket/ring on one end and a long tapered spike on the other for aligning bolt holes.',
              homeExplanations: {
                zu: 'Ispana esinedingilizi ngakolunye uhlangothi nomshudo ocolekile ngakolunye wokuhlela izimbobo zamabhawodi.',
                ts: 'Xipanara lexi nga na xiphemu xo boha bawuti na ntsonga yo lulamisa timbhovo ta nsimbi.',
                af: 'Staaloprigtingsleutel met ’n ratel-/ringsleutel aan die een kant en ’n taps alinhingspen aan die ander.'
              }
            },
            {
              term: 'Mushroomed Head',
              englishExplanation: 'Dangerous splayed, curled metal lip formed on the struck top of a chisel or drift pin that can shatter when hammered.',
              homeExplanations: {
                zu: 'Umphetho ophendukile njengekhowe phezulu kweshizolo ongaphahlaza izingcezu ezibukhali uma ushaywa.',
                ts: 'Nhloko leyi pfulekeke ku fana na xikowa ehenhla ka chisele leyi nga tshovekaka yi tlula loko yi biwa.',
                af: 'Uitgespreide, gevaarlike metaalrand bo-op ’n beitel of dryfpen wat kan afsplinter as dit geslaan word.'
              }
            },
            {
              term: 'Magnetic Base Drill (Mag Drill)',
              englishExplanation: 'Portable drilling machine with an electromagnet foot that locks onto heavy structural steel beams for accurate hole cutting.',
              homeExplanations: {
                zu: 'Umshini wokubhoboza obamba nge-magnet phezu kwezinsimbi ezinkulu zesakhiwo.',
                ts: 'Muchini wo bhoxa lowu namarhelaka eka tinsimbi letikulu hi magnet.',
                af: 'Draagbare boormasjien met ’n elektromagnetiese voet wat direk aan swaar struktuurstaal vasklou.'
              }
            }
          ],
          toolsNeeded: [
            'Cold Chisels (Clean Chamfered Heads) & Chipping / Club Hammers',
            'Podger Spanner (Tapered Drift Handle) & Drift Pins',
            'Angle Grinder (Deadman Switch, Guard & Side Handle Intact)',
            'F-Clamps, G-Clamps & Plate Wedges ("Dogs & Wedges")'
          ],
          safetyWarning:
            'Dress mushroomed cold-chisel heads immediately on a grinder (shattered steel splinters blind eyes), and NEVER lock on or remove the guard of an angle grinder.',
          practicalTask: {
            title: 'Chisel Inspection & Bolt-Hole Alignment Drill',
            steps: [
              'Check 3 cold chisels/drift pins for mushroomed heads and demonstrate safely dressing a slight burr chamfer on a bench grinder.',
              'Align two overlapping pre-drilled steel plates using a tapered drift pin and podger spanner—insert and tighten an M16 bolt.',
              'Mount a portable drill or practice mag-drill setup: clean steel under the base, wrap the safety chain tightly, and check cutter sharpness.'
            ],
            safetyCheck: 'Never reach behind a mag drill cutter while spinning and always fasten the safety strap on vertical beams.',
            expectedOutcome: 'Aligned holes without finger risk, mushroom-free chisels, and secure mag-drill mounting.'
          },
          quiz: [
            {
              id: 'bm-q-2-1',
              question: 'Why must you NEVER put your finger into bolt holes on two suspended steel beams to check alignment?',
              options: [
                'Your finger gets dirty from oil.',
                'Any sudden beam movement on the crane can shear your finger off instantly.',
                'It stretches the hole bigger.',
                'Steel rusts from skin sweat.'
              ],
              correctIndex: 1,
              explanation: 'Even a 5 mm crane shift carries enough tonnage to amputate a finger—always use a steel drift pin or podger tail.'
            },
            {
              id: 'bm-q-2-2',
              question: 'What safety step is mandatory whenever setting up a Magnetic Base Drill on a vertical or overhead beam?',
              options: [
                'Grease the bottom of the magnet',
                'Wrap and tighten the safety chain/strap around the beam in case power fails',
                'Run the drill without coolant',
                'Stand on top of the drill'
              ],
              correctIndex: 1,
              explanation: 'If electricity trips or paint weakens magnetic grip, the safety chain stops the heavy mag drill from falling.'
            },
            {
              id: 'bm-q-2-3',
              question: 'What hazard is created by hammering on a cold chisel or drift pin with a "mushroomed head"?',
              options: [
                'The handle turns soft.',
                'Sharp steel splinters can break off at high speed like bullets when struck.',
                'The chisel gets shorter quietly.',
                'No hazard exists.'
              ],
              correctIndex: 1,
              explanation: 'Curled brittle edges fracture under hammer blows and fly like metal shrapnel.'
            },
            {
              id: 'bm-q-2-4',
              question: 'What is the tapered spike at the back of a podger spanner designed to do?',
              options: [
                'Cut steel plates',
                'Pull misaligned structural bolt holes cleanly into line',
                'Open gas cylinders',
                'Test weld hardness'
              ],
              correctIndex: 1,
              explanation: 'Driving the tapered podger tail through half-aligned holes levers them concentric so a bolt drops straight in.'
            },
            {
              id: 'bm-q-2-5',
              question: 'Why should you NEVER lay a 230 mm angle grinder down onto a steel plate while the disc is still coasting?',
              options: [
                'It cleans the table.',
                'The spinning disc can grab the plate and launch the heavy grinder violently across the floor.',
                'It drains the wall socket.',
                'The guard falls off.'
              ],
              correctIndex: 1,
              explanation: 'Always hold the grinder firmly until the disc comes to a complete standstill.'
            }
          ],
          audioScript:
            'Lesson 2 introduces Boilermaker hand and power tools. Use podgers and drift pins instead of fingers to align holes, grind off mushroomed chisel heads, and chain mag drills securely.'
        },
        {
          id: 'bm-lesson-3',
          moduleId: 'mod-bm-1',
          trackId: 'boilermaker',
          title: 'Measuring and Marking Off Plate',
          subtitle: 'Check squareness using the 3-4-5 triangle rule, chalk lines, trammels, and mean-diameter rolling allowances.',
          durationMinutes: 25,
          readTime: '9 min read',
          content: {
            overview:
              'If a Boilermaker’s plate layout is wrong by 5 mm, an entire chute, hopper, or tank refuses to fit on site. Mastering the 3-4-5 Pythagoras rule, diagonal checks, trammel arcs, and rolling circumferences keeps fabrication dead accurate.',
            keyTakeaways: [
              'Check 90° corners on large frames/plates with the 3-4-5 Rule (e.g., 300 mm, 400 mm, 500 mm or 3 m, 4 m, 5 m) and compare both diagonals—a rectangle is only square when Diagonal A = Diagonal B.',
              'For rolled cylinders/pipes, ALWAYS calculate blank plate length using MEAN DIAMETER (Neutral Axis): Length = π × (OD − Plate Thickness) or π × (ID + Plate Thickness).',
              'Use soapstone/French chalk for rough oxy-cutting lines and sharp scribers + pop-punch witness marks for exact cut/bend lines.'
            ],
            sections: [
              {
                heading: '1. Verifying 90° Squareness: The 3-4-5 Rule & Equal Diagonals',
                body: 'A small engineer’s square cannot confirm squareness across a 3-metre plate. Use Pythagoras (a² + b² = c²) via the 3-4-5 Triangle Rule: measure 600 mm (3×200) along edge A, 800 mm (4×200) along edge B from the corner; the diagonal between marks MUST equal exactly 1 000 mm (5×200) for a true 90° angle! On rectangular frames/plates, always measure both corner-to-corner diagonals: if Diagonal 1 equals Diagonal 2, the frame is perfectly square.'
              },
              {
                heading: '2. Rolling Allowance: Mean Diameter Formula',
                body: 'When a flat 10 mm steel plate is rolled into a cylinder, the outside stretches and the inside compresses, while the centre thickness line ("Neutral Axis" or Mean Diameter) stays its exact original length!\nFormula: Plate Cut Length = π × Mean Diameter = 3.142 × (ID + t) or 3.142 × (OD − t).\nExample: Roll a cylinder with 500 mm Inside Diameter from 10 mm plate -> Mean Diameter = 500 + 10 = 510 mm -> Cut length = 3.142 × 510 = 1 602.4 mm.',
                callout: {
                  type: 'tip',
                  text: 'Never calculate cylinder blank length from Outside Diameter alone—on thick plate you will end up over 30 mm too long!'
                }
              },
              {
                heading: '3. Trammels, Dividers & Witness Marks',
                body: 'When radii are larger than standard dividers (e.g. R = 850 mm tank lid), clamp two trammel heads onto a stiff steel bar set accurately against a steel tape. Always punch small pop-punch witness marks every 50 mm along critical curved oxy-cut lines so the line remains visible even under flame heat.'
              }
            ]
          },
          diagramPlaceholder: {
            title: '3-4-5 Squareness Check & Cylinder Neutral Axis Rolling Diagram',
            subtitle: 'Pythagoras 3-4-5 layout, diagonal verification, and Mean Diameter = ID + thickness',
            labels: [
              '3-4-5 Triangle: 600 mm × 800 mm -> 1 000 mm = 90° Corner',
              'Squareness Check: Diagonal A MUST Equal Diagonal B',
              'Neutral Axis (Mean Diameter) = ID + t = OD − t',
              'Blank Plate Length = π × Mean Diameter'
            ]
          },
          tradeTerms: [
            {
              term: 'Mean Diameter (Neutral Axis)',
              englishExplanation: 'The centre line halfway through a plate’s thickness that neither stretches nor compresses during rolling.',
              homeExplanations: {
                zu: 'Ububanzi obumaphakathi nogqinsi lwepuleti obungeluli futhi obungashwabani uma kugojwa.',
                ts: 'Diameter ya le xikarhi ka ku tiya ka pleti leyi nga kokekiki kumbe ku tlimbana loko yi rhendzeletiwa.',
                af: 'Die middellyn halfpad deur die plaatdikte wat tydens rolwerk nie rek of saampers nie.'
              }
            },
            {
              term: '3-4-5 Rule',
              englishExplanation: 'Pythagoras layout check (3² + 4² = 5²) used to mark or verify a precise 90° corner on large steel plates.',
              homeExplanations: {
                zu: 'Indlela yokuhlola i-angle ka-90° (3² + 4² = 5²) emapuletini amakhulu ensimbi.',
                ts: 'Nawu wa 3-4-5 wo tiyisisa kona ya 90° eka mapleti lamakulu ya nsimbi.',
                af: 'Pythagoras-reël (3-4-5) om ’n presiese 90°-hoek op groot staalplate uit te merk.'
              }
            },
            {
              term: 'Trammels (Beam Compass)',
              englishExplanation: 'Adjustable scribing heads clamped to a long bar for drawing large-radius circles and arcs on steel plate.',
              homeExplanations: {
                zu: 'Amakhanda okudweba amakhulu ahlanganiswe emgqeni omude ukuze adwebe imibuthano emikhulu emapuletini.',
                ts: 'Tihoko to dirowa leti khomeleriweke eka bara yo leha ku dirowa swirhendzevutani leswikulu.',
                af: 'Verstelbare passerpunte op ’n lang staaf om groot sirkels en boë op staalplaat te krap.'
              }
            }
          ],
          toolsNeeded: [
            'Calibrated 5 m Measuring Tape & Steel Rule',
            'Hardened Scriber, Spring Dividers & Trammel Points (Large Arcs)',
            'Large Boilermaker Framing Square, Chalk Line & French Chalk / Soapstone',
            '60° Prick Punch, 90° Centre Punch & Ball-Peen Hammer'
          ],
          safetyWarning:
            'Double-check tape hook accuracy (not bent or loose rivets) and diagonal equality before torch-cutting or plasma-cutting heavy plate — cutting errors waste expensive sheet stock.',
          practicalTask: {
            title: 'Mark Out a Cylinder Blank & Square Gusset Plate',
            steps: [
              'Calculate the exact cut length for a cylinder with 400 mm Inside Diameter rolled from 8 mm steel plate (L = π × (400 + 8)).',
              'On a flat steel sheet or workshop bench, lay out a 90° corner using 600 mm × 800 mm × 1 000 mm (3-4-5) without a try square.',
              'Measure both diagonals of your marked rectangle and confirm difference is under 1 mm.'
            ],
            safetyCheck: 'Wear safety glasses and file sharp plate corners before measuring with steel tapes.',
            expectedOutcome: 'Calculated blank = 1 281.8 mm and verified square layout with equal diagonals.'
          },
          quiz: [
            {
              id: 'bm-q-3-1',
              question: 'To roll a cylinder with an Inside Diameter (ID) of 600 mm from 10 mm plate, what Mean Diameter must be multiplied by π?',
              options: ['600 mm', '610 mm', '620 mm', '590 mm'],
              correctIndex: 1,
              explanation: 'Mean Diameter = ID + Plate Thickness = 600 + 10 = 610 mm (or OD 620 − 10 = 610 mm).'
            },
            {
              id: 'bm-q-3-2',
              question: 'You mark 900 mm along one plate edge and 1 200 mm along the other edge from the corner. What diagonal distance proves a true 90° angle?',
              options: ['1 400 mm', '1 500 mm', '2 100 mm', '1 000 mm'],
              correctIndex: 1,
              explanation: 'Multiplying the 3-4-5 triangle by 300 gives 900 mm, 1 200 mm, and 1 500 mm.'
            },
            {
              id: 'bm-q-3-3',
              question: 'What is the fastest reliable check to prove a fabricated rectangular steel frame is completely square (not a parallelogram)?',
              options: [
                'Measure only the four outer edge lengths',
                'Measure both corner-to-corner diagonals and verify they are equal',
                'Weigh the frame',
                'Check with a spirit level only'
              ],
              correctIndex: 1,
              explanation: 'A parallelogram can have matching side lengths while crooked—only a true rectangle has equal opposite diagonals.'
            },
            {
              id: 'bm-q-3-4',
              question: 'Why does a boilermaker punch small witness dots along a scribed oxy-fuel cutting line?',
              options: [
                'To soften the metal',
                'So the cut path remains visible even if flame heat burns away chalk marks',
                'To save oxygen gas',
                'To bend the plate easier'
              ],
              correctIndex: 1,
              explanation: 'Pop-punch witness marks stay clearly visible through glare and heat scale during thermal cutting.'
            },
            {
              id: 'bm-q-3-5',
              question: 'Which layout tool is used to scribe a large 1 400 mm radius arc on steel plate?',
              options: ['Outside Micrometer', 'Beam Trammels', 'Odd-leg Caliper', 'Feeler Gauge'],
              correctIndex: 1,
              explanation: 'Trammel heads mounted on a rigid bar allow accurate scribing of arcs far larger than hand dividers.'
            }
          ],
          audioScript:
            'Lesson 3 teaches Plate Measuring and Marking Off. Verify 90-degree corners with the 3-4-5 rule and equal diagonals, and always roll cylinders using Mean Diameter equal to ID plus thickness.'
        },
        {
          id: 'bm-lesson-4',
          moduleId: 'mod-bm-1',
          trackId: 'boilermaker',
          title: 'Cutting, Bending and Rolling',
          subtitle: 'Master press-brake bend allowances, plate rolling sequence ("pre-bending"), and thermal cutting methods.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Turning flat plate into hoppers, cones, chutes, and pressure cylinders requires cutting, folding, and rolling cleanly. Knowing bend deductions, grain direction, and how to eliminate flat ends during rolling prevents cracked bends and egg-shaped drums.',
            keyTakeaways: [
              'Always bend heavy plate ACROSS the rolling grain direction where possible to avoid cracking along the outside bend radius.',
              'When rolling cylinders on a 3-roll pyramid roller, pre-bend (preset) both plate ends first so the welded seam does not stay flat ("peaked").',
              'Check plate thickness vs V-die opening on a press brake (standard rule: V-die width ≈ 8 × plate thickness for mild steel).'
            ],
            sections: [
              {
                heading: '1. Thermal & Mechanical Cutting (Guillotine, Plasma, Oxy-Fuel)',
                body: 'Hydraulic guillotines shear straight mild steel sheets rapidly—keep hold-down clamps clear of fingers and never exceed max rated plate thickness (especially on tougher stainless steel!). Plasma cutting uses an ionised air/gas arc to slice steel, stainless, and aluminium rapidly with narrow heat distortion. Oxy-acetylene slices thick carbon steel plates (6 mm to 150+ mm) cleanly.'
              },
              {
                heading: '2. Press-Brake Bending & 3-Roll Plate Rolling',
                body: 'Standard press-brake V-die rule: select a V-die opening roughly 8 times plate thickness (e.g., 4 mm plate -> 32 mm V-die). On a 3-roll pyramid roller, the straight edges at the leading and trailing ends never get bent by the top roll unless you "pre-bend" both ends first in a press or pinch roller—otherwise your finished tank has an ugly flat spot at the weld seam!',
                callout: {
                  type: 'info',
                  text: 'Use cardboard or thin sheet templates curved to the inside radius to check cylinder curvature while rolling—stop just short of overlapping edges.'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: '3-Roll Pyramid Roller & Press Brake V-Die Ratio',
            subtitle: 'Pre-bending plate ends to avoid seam peaking + 8× thickness V-die opening rule',
            labels: [
              'Pre-Bend Both Ends Before Rolling Main Cylinder',
              'Use Radius Template to Check Smooth Arc Near Seam',
              'Press Brake V-Die Width ≈ 8 × Plate Thickness',
              'Bend Across Mill Grain Direction to Avoid Outer Cracks'
            ]
          },
          tradeTerms: [
            {
              term: 'Pre-Bending (Edge Setting)',
              englishExplanation: 'Curving the first and last edges of a flat plate before rolling so the seam forms a true circle with no flat spot.',
              homeExplanations: {
                zu: 'Ukugoba imiphetho yokuqala neyokugcina yepuleti ngaphambi kokuligoqa ukuze indawo yokuhlangana ingabi yisicaba.',
                ts: 'Ku gomonyola makumu ya pleti loko u nga si rhendzelela leswaku laha ku hlanganaka ku nga vi flat.',
                af: 'Om die voor- en agterrand van ’n plaat voor rolwerk te buig sodat daar geen plat kol by die naat is nie.'
              }
            },
            {
              term: 'V-Die Ratio (8×t)',
              englishExplanation: 'Standard press brake rule choosing a bottom V-die opening roughly 8 times the mild steel plate thickness.',
              homeExplanations: {
                zu: 'Umthetho wokukhetha ukuvuleka kwe-V-die okulingana cishe nokuphindwe ka-8 kogqinsi lwepuleti.',
                ts: 'Nawu wo hlawula V-die leyi pfulekeke kwalomu ka 8 ku phindha ku tiya ka pleti.',
                af: 'Persrem-reël waar die V-matrysopening ongeveer 8 keer die plaatdikte is.'
              }
            },
            {
              term: 'Springback',
              englishExplanation: 'Elastic tendency of bent steel to relax slightly backward toward flat after press-brake load is released.',
              homeExplanations: {
                zu: 'Ukubuyela emuva kancane kwensimbi ngemuva kokugotshwa uma umshini usuyiyekile.',
                ts: 'Ku tlhelela endzhaku katsongo ka nsimbi endzhaku ko gomonyoriwa.',
                af: 'Elastiese terugveer van metaal nadat buigdruk vrygelaat word.'
              }
            }
          ],
          toolsNeeded: [
            'Press Brake Bending Allowance Chart & Neutral Axis Calculator',
            'Pyramid / Pinch Plate Bending Rolls & Radius Template Gauges',
            'Oxy-Acetylene / Plasma Cutter & Magnetic Straightedge Guide',
            'Leather Gloves, Hearing Protection & Safety Glasses'
          ],
          safetyWarning:
            'NEVER wear loose clothing or place fingers near pyramid plate-roller pinch points while rolls rotate, and stay clear of hydraulic press-brake tooling and foot pedals.',
          practicalTask: {
            title: 'Press-Brake & Rolling Prep Calculation',
            steps: [
              'Select the recommended press-brake V-die width for 5 mm mild steel plate using the 8×t guideline (40 mm V-die).',
              'Cut a stiff cardboard sweep template matching the Inside Radius of a Ø400 mm cylinder.',
              'Inspect a shop plate roller safety stop bar/foot switch and list the steps to pre-bend both plate ends safely.'
            ],
            safetyCheck: 'Keep sleeves tightly buttoned and never wear loose gloves when feeding plate into power rollers.',
            expectedOutcome: 'Correct V-die selection (40 mm), radius sweep template, and clean understanding of edge pre-bending.'
          },
          quiz: [
            {
              id: 'bm-q-4-1',
              question: 'Why must a boilermaker "pre-bend" both ends of a plate before rolling it into a cylinder on a 3-roll pyramid machine?',
              options: [
                'To make the steel lighter',
                'Because pyramid rollers leave flat unbent ends that create a flat/peaked spot at the weld seam',
                'To sharpen the plate edge',
                'So no tack welds are needed'
              ],
              correctIndex: 1,
              explanation: 'The ends cannot reach the top roll leverage point, so pre-bending guarantees a smooth continuous circle across the seam.'
            },
            {
              id: 'bm-q-4-2',
              question: 'Using the 8× thickness rule for mild steel, what V-die opening is recommended for bending 6 mm plate?',
              options: ['12 mm', '24 mm', '48 mm (or ~50 mm)', '120 mm'],
              correctIndex: 2,
              explanation: '8 × 6 mm = 48 mm (standard shop tooling is typically 50 mm).'
            },
            {
              id: 'bm-q-4-3',
              question: 'What is "springback" when folding plate on a press brake?',
              options: [
                'The steel rebounding slightly open after bending pressure is released',
                'A broken press brake spring',
                'The sheet jumping out of the guillotine',
                'Thermal shrinking during welding'
              ],
              correctIndex: 0,
              explanation: 'Operators intentionally over-bend by 1°–3° to compensate for elastic springback.'
            },
            {
              id: 'bm-q-4-4',
              question: 'Which thermal cutting process cuts aluminium and stainless steel quickly using an ionised gas arc?',
              options: ['Oxy-acetylene cutting', 'Plasma arc cutting', 'Manual hacksaw', 'Hand file'],
              correctIndex: 1,
              explanation: 'Standard oxy-fuel only oxidises carbon steel; plasma arc melts and blows away stainless, aluminium, and mild steel.'
            },
            {
              id: 'bm-q-4-5',
              question: 'Why can bending thick high-strength plate parallel to the rolling mill grain cause cracks on the outside corner?',
              options: [
                'Steel is weakest across the grain direction, so bending along the grain splits fibres open.',
                'It runs out of paint.',
                'The V-die melts.',
                'Gravity pulls the grain sideways.'
              ],
              correctIndex: 0,
              explanation: 'Bending perpendicular (across) the mill grain lets ductile steel stretch smoothly without outer-radius tearing.'
            }
          ],
          audioScript:
            'Lesson 4 covers cutting, bending, and rolling. Remember the 8-times-thickness V-die rule, account for springback, cut aluminium with plasma, and always pre-bend plate ends before rolling cylinders.'
        }
      ]
    },
    {
      id: 'mod-bm-2',
      trackId: 'boilermaker',
      title: 'Structural Steel, Pipe Fitting & Fabrication Drawings',
      description: 'Fabricate trusses, gussets, pipe branches, and read complex boilermaker developments and trade tests.',
      order: 2,
      lessons: [
        {
          id: 'bm-lesson-5',
          moduleId: 'mod-bm-2',
          trackId: 'boilermaker',
          title: 'Structural Steel Basics',
          subtitle: 'Identify I-beams, H-columns, channels, angles, gussets, and square truss assembly.',
          durationMinutes: 18,
          readTime: '6 min read',
          content: {
            overview:
              'Mine headframes, factory sheds, walkways, and conveyor gantries are built from rolled structural steel sections. Boilermakers must recognise profiles accurately, cut clean mitres/copes, and assemble frames dead plumb, level, and square.',
            keyTakeaways: [
              'Standard SA rolled sections: IPE / UB (I-beams), UC / H-columns, Channels (PFC / U-channel), Equal & Unequal Angles (L), and Hollow Sections (SHS/RHS/CHS).',
              'In I-beams, the top & bottom horizontal plates are the FLANGES (carry bending), and the vertical centre plate is the WEB.',
              'A gusset plate reinforces corners or joins roof truss members together at nodes; leave drain/cope notches on galvanised steel!'
            ],
            sections: [
              {
                heading: '1. Structural Profiles: Web, Flange & Sections',
                body: 'Always know which axis is strongest: an IPE/Universal Beam carries maximum bending load upright on its deeper WEB, while wide-flange Universal Columns (H-beams) resist buckling under heavy vertical roof loads. Parallel Flange Channels (PFC) and Angle Iron (e.g., 50×50×5 mm equal angle) make frames, brackets, and ladders.'
              },
              {
                heading: '2. Gussets, Coping & Roof Truss Assembly',
                body: 'When two beams intersect at 90° flush at the top, the incoming beam flange must be NOTCHED ("coped") neatly with a slight radius at the inside corner—never leave a sharp square notch corner, which causes stress cracking! Before fully welding any frame on the trestles, clamp/tack, check diagonals, check twist ("winding strips"), and weld balanced joints.',
                callout: {
                  type: 'warning',
                  text: 'Any closed hollow tube structure (SHS/RHS) going for hot-dip galvanising MUST have vent/drain holes drilled at ends—sealed hollow sections explode inside the 450 °C zinc bath!'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Structural Steel Profiles & Coped I-Beam Joint',
            subtitle: 'I-Beam Flange & Web · PFC Channel · Angle Iron · Gusset Node & Rounded Cope Notch',
            labels: [
              'Top & Bottom Flanges + Vertical Web (I-Beam)',
              'Rounded Cope Radius (Avoid Sharp Crack Notch)',
              'Gusset Plate Joining Truss Members at Node',
              'Vent/Drain Holes Required Before Hot-Dip Galvanising'
            ]
          },
          tradeTerms: [
            {
              term: 'Flange & Web',
              englishExplanation: 'The wide outer horizontal plates (flanges) and the connecting vertical middle plate (web) of an I-beam or channel.',
              homeExplanations: {
                zu: 'Amapleti aphezulu naphansi (Flange) nephakathi eliqondile (Web) ku-I-beam.',
                ts: 'Tipleti ta le henhla na le hansi (Flange) na xiphemu xa le xikarhi (Web) eka I-beam.',
                af: 'Die boonste en onderste plate (flense) en middelste vertikale plaat (web) van ’n I-balk.'
              }
            },
            {
              term: 'Gusset Plate',
              englishExplanation: 'Flat triangular or shaped steel plate bolted or welded at joints to strengthen corners and connect truss members.',
              homeExplanations: {
                zu: 'Ipuleti lensimbi eliqinisa amakhona noma elihlanganisa izinsimbi ze-truss ndawonye.',
                ts: 'Pleti ya nsimbi leyi tiyisaka tikona kumbe yi hlanganisa timhandzi ta truss.',
                af: 'Staal-knoopplaat wat by hoeke of kapspante vasgebout of gesweis word om lasse te versterk.'
              }
            },
            {
              term: 'Cope (Notch)',
              englishExplanation: 'Cut-out made in the flange of a beam so it sits flush against another beam’s flange.',
              homeExplanations: {
                zu: 'Ukusikwa kwengxenye ye-flange ukuze i-beam ingene kahle ihlangane nenye ngokulingana.',
                ts: 'Ku tsema xiphemu xa flange leswaku beam yi khomana hi ku ringanana na yin’wana.',
                af: 'Uitsnyding in ’n balk se flens sodat dit gelyk teen ’n ander balk pas.'
              }
            }
          ],
          toolsNeeded: [
            'Structural Steel Layout Tape, Chalk Line & Framing Square',
            'Magnetic Spirit Level & Plumb Bob',
            'Torque Wrench / Impact Sockets (Grade 8.8 Structural Bolts)',
            'Hard Hat, Rigging Gloves & Steel-Toe Boots'
          ],
          safetyWarning:
            'Never unhook crane slings until structural beams are pinned and at least two structural bolts are securely tightened, and ALWAYS brace tall frames against toppling.',
          practicalTask: {
            title: 'Structural Frame Layout & Cope Check',
            steps: [
              'Identify an I-beam, PFC channel, equal angle (L), and SHS hollow section in the workshop/yard and measure leg, web, and thickness.',
              'Mark out a 90° beam cope with a 12 mm radius relief hole at the inside corner on card or scrap angle.',
              'Verify a welded frame on trestles for squareness (diagonals) and flatness (no twist).'
            ],
            safetyCheck: 'Always deburr cut copes and drill vent holes before sending hollow sections to galvanisers.',
            expectedOutcome: 'Accurate profile measurement, stress-relieved cope layout, and zero frame twist.'
          },
          quiz: [
            {
              id: 'bm-q-5-1',
              question: 'In a structural I-beam, what is the vertical centre plate connecting the top and bottom flanges called?',
              options: ['The gusset', 'The web', 'The root face', 'The keyway'],
              correctIndex: 1,
              explanation: 'An I-beam has two horizontal flanges joined by a central vertical web.'
            },
            {
              id: 'bm-q-5-2',
              question: 'Why MUST closed hollow steel tubes (SHS/RHS) have vent/drain holes drilled before hot-dip galvanising?',
              options: [
                'To hang name tags',
                'Trapped air/moisture turns to steam at 450 °C and can burst the steel dangerously in the zinc tank',
                'To reduce steel weight by half',
                'To make welding faster afterwards'
              ],
              correctIndex: 1,
              explanation: 'Sealed tubes turn into steam bombs inside molten zinc galvanising baths—always provide adequate vent holes.'
            },
            {
              id: 'bm-q-5-3',
              question: 'Why should the inside corner of a beam cope notch be drilled rounded rather than cut to a sharp 90° point?',
              options: [
                'It looks prettier.',
                'Sharp internal corners concentrate stress and start fatigue cracks.',
                'Grinders cannot reach 90° corners.',
                'To hold extra paint.'
              ],
              correctIndex: 1,
              explanation: 'Drilling a corner radius prevents stress risers that lead to structural tearing under vibration.'
            },
            {
              id: 'bm-q-5-4',
              question: 'What is the main function of a "gusset plate" in a steel roof truss?',
              options: [
                'To block rainwater',
                'To tie intersecting chords and web members together securely at a node',
                'To hold glass windows',
                'To replace bolts completely'
              ],
              correctIndex: 1,
              explanation: 'Gusset plates distribute loads cleanly between multiple truss members meeting at a single point.'
            },
            {
              id: 'bm-q-5-5',
              question: 'Which rolled steel profile has a cross-section shaped like the letter "C" or "["?',
              options: ['Universal Column', 'Channel (PFC / U-channel)', 'Round solid bar', 'Equal Angle'],
              correctIndex: 1,
              explanation: 'Parallel Flange Channels (PFC) have a vertical web with two flanges extending on the same side like a C.'
            }
          ],
          audioScript:
            'Lesson 5 covers structural steel basics: know flanges and webs on I-beams, reinforce nodes with gusset plates, round off cope corners, and drill vent holes before galvanising hollow tubes.'
        },
        {
          id: 'bm-lesson-6',
          moduleId: 'mod-bm-2',
          trackId: 'boilermaker',
          title: 'Pipe Fitting Basics',
          subtitle: 'Master two-holing flanges, pipe cut-backs, elbow radii, and saddle/branch layout essentials.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Pipe fitting is a high-demand boilermaking skill across Sasol plants, refineries, waterworks, and mines. Knowing how to square and "two-hole" a flange, calculate 90° long-radius elbow take-outs, and wrap-around mark pipes ensures leak-free pipelines.',
            keyTakeaways: [
              'Always fit flanges "two-holed" (straddling top-dead-centre evenly—NO single hole right at 12 o’clock!) so bolts never block valves or align unevenly.',
              'Standard 90° Long Radius (LR) elbow take-out = 1.5 × Nominal Pipe Size in inches × 25.4 mm (or ~38.1 × NPS inches).',
              'Use a flexible wrap-around tape to scribe a dead-square 360° cut line around any circular pipe.'
            ],
            sections: [
              {
                heading: '1. Two-Holing Flanges & Checking Squareness',
                body: 'When tacking a slip-on or weld-neck flange onto a horizontal pipe, NEVER put a bolt hole directly on Top Dead Centre (12 o’clock)! Instead, level two top bolt holes horizontally using a spirit level across two pins ("two-holing"). Then check the flange face square to the pipe in two planes 90° apart (top and side) using a framing square before welding.'
              },
              {
                heading: '2. Pipe Cut-Back, Wrap-Arounds & Pipe Schedules',
                body: 'Nominal Bore (NB / DN) defines approximate inside flow size, while "Schedule" (e.g., Sch 40, Sch 80) defines pipe wall thickness—a Sch 80 pipe has the SAME Outside Diameter as Sch 40 of the same NB, just a thicker wall and smaller inside bore! To cut a pipe dead square, wrap a stiff wrap-around strip tightly around the barrel until edges meet flush and scribe all around.',
                callout: {
                  type: 'tip',
                  text: 'For a 90° pipe-to-pipe T-saddle (equal diameter), lay out parallel-line ordinates along the branch and wrap-mark cleanly so the root gap stays uniform.'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Pipe Flange "Two-Holing" & Square Alignment Diagram',
            subtitle: 'Level top two bolt holes straddling 12 o’clock + 2-axis framing square face check',
            labels: [
              'Two-Holed Flange: Bolt Holes Straddle Top Centre Level',
              'Check Flange Square at Both 12 o’clock & 3 o’clock',
              'Wrap-Around Strip Scribes True Square Pipe Cut',
              'Same NB -> Same OD (Sch 80 Has Thicker Wall Than Sch 40)'
            ]
          },
          tradeTerms: [
            {
              term: 'Two-Holing a Flange',
              englishExplanation: 'Aligning two top bolt holes horizontally level straddling top-dead-centre (so no single hole sits at 12 o’clock).',
              homeExplanations: {
                zu: 'Ukulinganisa izimbobo ezimbili eziphezulu ze-flange zilingane ngokulinganisa phezulu (kungabi nambobo eyodwa ku-12 o’clock).',
                ts: 'Ku lulamisa timbhovo timbirhi ta le henhla ta flange ti ringana hi level.',
                af: 'Om twee boonste boutgate van ’n flens waterpas aan weerskante van die bokant uit te lyn.'
              }
            },
            {
              term: 'Pipe Schedule (Sch 40 / Sch 80)',
              englishExplanation: 'Standard rating defining pipe wall thickness; higher schedule means thicker wall while Outside Diameter stays constant.',
              homeExplanations: {
                zu: 'Isilinganiso sogqinsi lwodonga lwepayipi; i-Sch 80 inodonga oluqinile kune-Sch 40 kodwa ububanzi bangaphandle buyafana.',
                ts: 'Mpimo wa ku tiya ka khumbi ra phayiphi; Sch 80 yi tiyile ku tlula Sch 40 kambe OD ya fana.',
                af: 'Pypwanddikte-gradering; hoër skedule beteken dikker wand terwyl buitedeursnee dieselfde bly.'
              }
            },
            {
              term: 'Wrap-Around',
              englishExplanation: 'Flexible heat-resistant layout band wrapped tightly around a pipe to mark an exact square cut line.',
              homeExplanations: {
                zu: 'Ibhande elithambile eligoqwa epayipini ukuze kudwetshwe umugqa oqondile wokusika.',
                ts: 'Bhandi ro olova leri phutseriwaka eka phayiphi ku dirowa ntila wo tsema wu lulamile.',
                af: 'Buigsame merkband wat styf om ’n pyp gedraai word om ’n reghoekige snylyn te trek.'
              }
            }
          ],
          toolsNeeded: [
            'Pipe Wrap-Around Marker, Soapstone & Contour Centre Head',
            'Machinist / Magnetic Pipe Spirit Level & Two-Hole Flange Pins',
            'Pipe Clamps / Chain Alignment Clamps & Feeler Gauges',
            'Grinder with Cutting/Flap Discs & Safety Shield'
          ],
          safetyWarning:
            'Secure round pipes inside pipe stands or V-blocks (chocked against rolling), and confirm lines are fully depressurised, drained, and gas-tested before cutting existing plant pipework.',
          practicalTask: {
            title: 'Square-Cut a Pipe & Two-Hole a Flange',
            steps: [
              'Wrap a flexible wrap-around band snugly around a length of 100 NB steel pipe, align overlapping edges, and scribe 360° with soapstone.',
              'Position a slip-on flange onto the pipe end, slide two flange pins into the top two holes, and level them ("two-hole") with a spirit level.',
              'Check flange face squareness at 12 o’clock and 3 o’clock with a framing square and calculate 90° Long Radius elbow take-out for 4" pipe (1.5 × 4 × 25.4).'
            ],
            safetyCheck: 'Check for hot pipe ends and always secure pipes in a pipe vice/chain clamp—never saw unsecured round pipe.',
            expectedOutcome: 'Flange two-holed level, square in two planes, and elbow take-out calculated at 152.4 mm.'
          },
          quiz: [
            {
              id: 'bm-q-6-1',
              question: 'What is the golden rule of "two-holing" a pipe flange before tack-welding it onto a pipe?',
              options: [
                'Only drill two holes in the flange',
                'Level the top two bolt holes horizontally straddling top-dead-centre (no single hole at 12 o’clock)',
                'Put one hole dead-on 12 o’clock',
                'Weld only two tacks'
              ],
              correctIndex: 1,
              explanation: 'Straddling centre ensures matching valves, tees, and site spools always bolt up cleanly at standard orientations.'
            },
            {
              id: 'bm-q-6-2',
              question: 'For a given Nominal Pipe Size (e.g., DN 100 / 4 inch), what stays CONSTANT between Schedule 40 and Schedule 80 pipe?',
              options: [
                'Wall thickness',
                'Inside Diameter (ID)',
                'Outside Diameter (OD)',
                'Pipe weight per metre'
              ],
              correctIndex: 2,
              explanation: 'Outside Diameter stays identical so both schedules fit the same standard flanges and weld fittings; higher schedules thicken inward.'
            },
            {
              id: 'bm-q-6-3',
              question: 'What tool do pipe fitters wrap around a round pipe to scribe a perfectly square 360° cut line?',
              options: [
                'A flexible wrap-around band',
                'A 150 mm inside caliper',
                'A plumb bob',
                'An outside micrometer'
              ],
              correctIndex: 0,
              explanation: 'Aligning the parallel edges of a wrap-around strip guarantees the scribed plane is perpendicular to the pipe axis.'
            },
            {
              id: 'bm-q-6-4',
              question: 'What is the centre-to-face take-out of a 4-inch (DN 100) 90° Long Radius (1.5D) weld elbow?',
              options: ['100 mm', '152.4 mm (6 inches)', '203.2 mm', '76.2 mm'],
              correctIndex: 1,
              explanation: '1.5 × 4 inches = 6 inches; 6 × 25.4 mm = 152.4 mm.'
            },
            {
              id: 'bm-q-6-5',
              question: 'When squaring a flange face onto a pipe end before welding, in how many planes must you check with the square?',
              options: [
                'One plane only (top)',
                'Two planes 90° apart (e.g., 12 o’clock and 3 o’clock)',
                'No square check is needed',
                'Inside the bore only'
              ],
              correctIndex: 1,
              explanation: 'Checking two perpendicular axes ensures the flange isn’t tilted left/right or up/down.'
            }
          ],
          audioScript:
            'Lesson 6 covers Pipe Fitting basics: two-hole flanges level straddling centre, check squareness in two planes, remember Schedule 80 keeps the same OD with thicker inward wall, and use a wrap-around for square cuts.'
        },
        {
          id: 'bm-lesson-7',
          moduleId: 'mod-bm-2',
          trackId: 'boilermaker',
          title: 'Reading Boilermaker Drawings',
          subtitle: 'Understand pattern developments (parallel line, radial line, triangulation), BOMs, and weld/bolt callouts.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Unlike machine shops that draw solid blocks, Boilermaker drawings show structural assemblies, plate chutes, cones, hoppers, Bills of Materials (BOM), and surface developments so flat steel sheets fold cleanly into 3D plant equipment.',
            keyTakeaways: [
              'Know the 3 Surface Development methods: Parallel Line (cylinders, elbows, rectangular ducts), Radial Line (cones & pyramids), and Triangulation (square-to-round transitions & warped hoppers).',
              'Always cross-check the Bill of Materials (BOM) / Cutting List for Item numbers, Quantity, Steel Grade (e.g., S355JR / 300WA), and Cut Sizes.',
              'Watch for "True Length" vs foreshortened diagonal lines when laying out sloped hoppers.'
            ],
            sections: [
              {
                heading: '1. The Three Pattern Development Methods',
                body: 'To mark out a flat plate that folds or rolls into 3D shapes:\n1. Parallel Line Development: Used for equal-diameter pipe tees, segmented lobster-back elbows, and straight chutes (divide circumference into 12 equal spaces and project parallel lines).\n2. Radial Line Development: Used for concentric cones and hoppers whose slant edges meet at a single apex point—swing an arc of True Slant Length!\n3. Triangulation Development: Used for square-to-round transitions and offset hoppers by breaking curved faces into triangles and finding True Lengths.'
              },
              {
                heading: '2. Reading the BOM, Steel Grades & Isometric Spools',
                body: 'Always read the BOM table carefully: Item 1 might be 4 off Baseplate 200×200×12 mm S355JR; Item 2 might be 2 off Gusset 150×150×8 mm. On pipe isometric drawings, flow runs along North-South-East-West axes with elevation changes ("EL +3 200") and weld numbers marked in hexagons.'
              }
            ]
          },
          diagramPlaceholder: {
            title: '3 Pattern Development Methods & BOM Reference',
            subtitle: 'Parallel Line (Pipe Branch) · Radial Line (Cone) · Triangulation (Square-to-Round)',
            labels: [
              'Parallel Line: 12 Equal Divisions on Pipe Elbow/Branch',
              'Radial Line: True Slant Radius From Cone Apex',
              'Triangulation: True Length Triangles for Square-to-Round',
              'BOM Check: Item No · Qty · Dimensions · Steel Grade (S355JR)'
            ]
          },
          tradeTerms: [
            {
              term: 'True Length',
              englishExplanation: 'The real physical length of a sloped edge in 3D space (calculated by Pythagoras when an edge slopes away on a drawing).',
              homeExplanations: {
                zu: 'Ubude bangempela bomugqa ogobile emdwebeni we-3D obubalwa nge-Pythagoras.',
                ts: 'Ku leha ka ntiyiso ka ntila lowu voyameke eka xifaniso xa 3D.',
                af: 'Die werklike fisiese lengte van ’n skuins lyn in 3D-ruimte, nie die verkorte aansiglyn nie.'
              }
            },
            {
              term: 'Triangulation Development',
              englishExplanation: 'Method of laying out flat patterns for square-to-round transitions and offset hoppers using right-angled triangles.',
              homeExplanations: {
                zu: 'Indlela yokudweba amaphethini amapleti amise okwesikwele-kuya-kudingilizi ngokusebenzisa onxantathu.',
                ts: 'Ndlela yo dirowa phatheni ya square-to-round hi ku tirhisa ti-triangle ta 90°.',
                af: 'Uitlegmetode met reghoekige driehoeke vir vierkant-na-rond oorgangstukke.'
              }
            },
            {
              term: 'Bill of Materials (BOM)',
              englishExplanation: 'Complete cutting list table on an engineering drawing showing item numbers, quantities, profiles, sizes, and material grades.',
              homeExplanations: {
                zu: 'Uhlu olusemdwebeni olubonisa inombolo, ubungako, usayizi nohlobo lwensimbi ngalunye.',
                ts: 'Nxaxamelo eka drawing lowu kombisaka nhlayo, sayizi na muxaka wa nsimbi yin’wana na yin’wana.',
                af: 'Stuklys-tabel op ’n tekening wat itemnommers, hoeveelhede, profiele, mates en staalgrade lys.'
              }
            }
          ],
          toolsNeeded: [
            'Boilermaker Fabrication Drawing & Bill of Materials (BOM)',
            'Calculator (Pythagoras, Mean Circumference & Triangulation)',
            'Drawing Compass / Dividers & Scale Rule',
            'Soapstone & Layout Table'
          ],
          safetyWarning:
            'Never cut structural plate or pipe sections from memory — verify BOM lengths, weld-gap allowances, and drawing orientation (left-hand vs right-hand gussets) first.',
          practicalTask: {
            title: 'BOM Breakdown & Cone Radial Layout Exercise',
            steps: [
              'Read a structural BOM sample and verify total steel length needed for 4 off 100×50 PFC channels @ 1 250 mm long (plus kerf saw allowance).',
              'Identify which development method applies to: (a) 90° pipe tee, (b) silo cone hopper, and (c) square-to-round chute.',
              'Find the True Slant Length of a cone with 300 mm radius and 400 mm vertical height using √(300² + 400²).'
            ],
            safetyCheck: 'Double-check drawing units (mm vs m) before shearing any steel sheet.',
            expectedOutcome: 'Correct True Slant Length = 500 mm and accurate matching of all 3 development methods.'
          },
          quiz: [
            {
              id: 'bm-q-7-1',
              question: 'Which surface development method is used to lay out a flat plate pattern for a Square-to-Round transition chute?',
              options: [
                'Parallel Line development',
                'Triangulation development',
                'Radial Line development',
                'Freehand sketching'
              ],
              correctIndex: 1,
              explanation: 'Square-to-round transitions have changing slanted surfaces without a single apex, requiring Triangulation.'
            },
            {
              id: 'bm-q-7-2',
              question: 'Which development method applies to a regular concentric cone hopper whose sides meet at an apex?',
              options: [
                'Radial Line development',
                'Parallel Line development',
                'Triangulation only',
                'Casting mould'
              ],
              correctIndex: 0,
              explanation: 'All slant elements radiate from the cone’s apex, making Radial Line development exact.'
            },
            {
              id: 'bm-q-7-3',
              question: 'In a cone with base radius 300 mm and vertical height 400 mm, what is the True Slant Length for layout?',
              options: ['350 mm', '500 mm', '700 mm', '100 mm'],
              correctIndex: 1,
              explanation: 'By Pythagoras: √(300² + 400²) = √(90 000 + 160 000) = √250 000 = 500 mm.'
            },
            {
              id: 'bm-q-7-4',
              question: 'Why are parallel lines on a pipe branch development typically divided into 12 equal segments?',
              options: [
                'Because a 360° circle divides cleanly every 30° into 12 equal step points for accurate curves',
                'Because pipes have 12 corners',
                'Only for 12-inch pipes',
                'Because chalk breaks after 12 marks'
              ],
              correctIndex: 0,
              explanation: '12 divisions (30° apart) give plenty of ordinate heights to plot a smooth saddle curve without clutter.'
            },
            {
              id: 'bm-q-7-5',
              question: 'What information do you check inside the Bill of Materials (BOM) on a boilermaker drawing?',
              options: [
                'Only the welder’s phone number',
                'Item numbers, required quantities, cut dimensions, profiles, and steel grade',
                'Canteen lunch menu',
                'Electricity tariffs'
              ],
              correctIndex: 1,
              explanation: 'The BOM acts as the cutting and procurement checklist for every single plate and beam in the job.'
            }
          ],
          audioScript:
            'Lesson 7 explains boilermaker drawings and developments: use Parallel Line for pipes, Radial Line for cones, Triangulation for square-to-rounds, and always check the BOM before cutting.'
        },
        {
          id: 'bm-lesson-8',
          moduleId: 'mod-bm-2',
          trackId: 'boilermaker',
          title: 'Practical Test and Interview Questions',
          subtitle: 'Pass South African Boilermaker / Plater trade tests, square-to-round tasks, and panel interviews.',
          durationMinutes: 25,
          readTime: '8 min read',
          content: {
            overview:
              'Passing the Boilermaker Trade Test (Olifantsfontein / INDLELA / QCTO accredited centres) or a mining fabrication interview tests your ability to develop templates accurately, cut & roll cleanly, tack squarely, and explain safety & distortion control.',
            keyTakeaways: [
              'Trade tests typically cover: Structural assembly/gussets, Pipe branch/elbow development, Cone or Square-to-Round transition, and Plate rolling.',
              'Keep every dimension inside ±1 mm to ±2 mm structural tolerance by accounting for plate thickness (Mean Diameter!) and kerf/cut width.',
              'During interviews, explain clearly how you verify squareness (3-4-5 & diagonals), control weld distortion (strongbacks & alternating welds), and work safely around cranes.'
            ],
            sections: [
              {
                heading: '1. Top Boilermaker Interview Questions & Strong Answers',
                body: '1. "How do you calculate the cut length for rolling a Ø800 ID tank from 12 mm plate?" -> Mean Diameter = 800 + 12 = 812 mm; Cut length = π × 812 = 2 551 mm.\n2. "How do you prevent distortion when welding stiffeners onto a flat plate?" -> Pre-set or clamp flat with strongbacks/dogs & wedges, tack evenly, use intermittent stagger welds, and alternate sides.\n3. "What is the first step before using an oxy-acetylene cutter?" -> Check flashback arrestors, soap-test fittings for leaks (never oil oxygen fittings!), wear shade 5 goggles, and clear flammables 10 m away.'
              },
              {
                heading: '2. Practical Trade Test Day Strategy',
                body: 'Read the drawing twice BEFORE touching chalk or steel! Lay out templates carefully on paper/cardboard when permitted, check True Lengths twice, mark punch dots clearly, pre-bend cylinder ends before rolling, and NEVER forget to deburr edges and two-hole any flange. Examiners inspect squareness, fit-up root gaps, neatness of tacks, and zero safety breaches.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Boilermaker Trade Test Assessment Blueprint',
            subtitle: 'Layout accuracy · Mean Diameter rolling · Squareness/Plumb · Clean fit-up & tacks',
            labels: [
              '1. Mean Diameter Applied (No Undersize/Oversize Seam)',
              '2. Equal Diagonals & 3-4-5 Corner Squareness',
              '3. Tight Root Fit-Up Without Massive Gaps',
              '4. Two-Holed Flanges & Zero Safety Violations'
            ]
          },
          tradeTerms: [
            {
              term: 'Strongback (Dog & Wedge)',
              englishExplanation: 'Temporary heavy steel cleat welded across a seam with a wedge to pull misaligned plates flush and resist distortion.',
              homeExplanations: {
                zu: 'Ucezu lwensimbi oluqinile oluhlanganisa amapleti okwesikhashana nge-wedge ukuze angagobi uma kuweldwa.',
                ts: 'Xiphemu xa nsimbi lexi bohiwaka xinkarhana ku koka mapleti ma ringana no sivela ku gomonyoka.',
                af: 'Tydelike staalklamp en wig wat twee plate gelyk trek en teen vervorming stut.'
              }
            },
            {
              term: 'Kerf Width',
              englishExplanation: 'Width of metal removed by a saw blade, plasma torch, or oxy-cutting jet along the cut line.',
              homeExplanations: {
                zu: 'Ububanzi bensimbi obususwa isaha noma ilangabi le-oxy/plasma ngesikhathi sokusika.',
                ts: 'Ku anama ka nsimbi leyi susiwaka hi saw kumbe plasma loko yi tsema.',
                af: 'Die breedte van die snysleuf wat deur ’n saaglem of snyvlam verwyder word.'
              }
            },
            {
              term: 'Olifantsfontein / INDLELA',
              englishExplanation: 'South Africa’s national artisan trade testing and certification centre under DHET/QCTO.',
              homeExplanations: {
                zu: 'Isikhungo sikazwelonke saseNingizimu Afrika sokuhlolwa nokunikeza izitifiketi zamakhono ezandla (artisans).',
                ts: 'Ndzawulo ya le Dzongeni wa Afrika yo kambela vatirhi va mavoko ku kuma Red Seal.',
                af: 'Suid-Afrika se nasionale ambagtoetssentrum vir Rooi Seël-sertifisering.'
              }
            }
          ],
          toolsNeeded: [
            '5 m Tape Measure, Framing Square & Wrap-Around Pipe Marker',
            'Grinder, Welding Shield, Tack Welder & Podger Spanner',
            'Level, Straightedge & Mean-Circumference Formula Sheet',
            'Full Boilermaker PPE (Hard Hat, Leather Gloves, Boots, Earplugs)'
          ],
          safetyWarning:
            'Trade test assessors deduct heavy marks or halt the test immediately for lifting without checking SWL, grinding without eye/face shield, or leaving unstable plate unsecured.',
          practicalTask: {
            title: 'Boilermaker Trade Test Mock Run',
            steps: [
              'Calculate from memory the cut blank length for a 500 mm OD cylinder made from 10 mm plate (Mean D = 500 − 10 = 490 mm).',
              'Write out a 4-point verbal checklist for checking an oxy-acetylene cutting station before lighting up.',
              'Sketch how two strongbacks pull mismatched plate edges flush without hammering directly on bevel roots.'
            ],
            safetyCheck: 'NEVER apply oil or grease to Oxygen cylinder valves or pressure gauges—it ignites explosively in pure oxygen!',
            expectedOutcome: 'Calculated blank = 1 539.4 mm and flawless safety/fit-up answers.'
          },
          quiz: [
            {
              id: 'bm-q-8-1',
              question: 'Why must oil or grease NEVER touch Oxygen cylinder threads or regulators?',
              options: [
                'It stains the brass green.',
                'Oil or grease can ignite explosively upon contact with high-pressure pure oxygen.',
                'It clogs the soapstone chalk.',
                'It cools down the cutting flame.'
              ],
              correctIndex: 1,
              explanation: 'Pure oxygen under pressure reacts violently with hydrocarbons (oil/grease), causing spontaneous explosion.'
            },
            {
              id: 'bm-q-8-2',
              question: 'A drawing requires a rolled cylinder with 500 mm OUTSIDE Diameter (OD) from 10 mm plate. What is the Mean Diameter?',
              options: ['510 mm', '500 mm', '490 mm', '480 mm'],
              correctIndex: 2,
              explanation: 'Mean Diameter = OD − Plate Thickness = 500 − 10 = 490 mm.'
            },
            {
              id: 'bm-q-8-3',
              question: 'What tool/method do boilermakers use to pull two mismatched steel plate edges flush together for tacking?',
              options: [
                'Masking tape',
                'Strongbacks (dogs and wedges)',
                'Plastic cable ties',
                'Paint roller'
              ],
              correctIndex: 1,
              explanation: 'Welding a cleat ("dog") on one side and driving a steel wedge aligns plates smoothly without warping edges.'
            },
            {
              id: 'bm-q-8-4',
              question: 'Which goggles shade is standard for Oxy-Acetylene gas cutting (NOT electric arc welding)?',
              options: ['Clear glasses only', 'Shade 5 green gas-cutting goggles', 'Shade 14 TIG helmet', 'No eye protection'],
              correctIndex: 1,
              explanation: 'Shade 5 filters bright oxy-fuel glare while still letting you clearly see your chalk/punch cut line.'
            },
            {
              id: 'bm-q-8-5',
              question: 'Why should you measure kerf allowance on the waste side of your scribed cutting line?',
              options: [
                'So the finished component retains its exact required drawing dimension instead of cutting undersize',
                'To waste more oxygen',
                'To make the scrap heavier',
                'To avoid using a steel tape'
              ],
              correctIndex: 0,
              explanation: 'Cutting down the middle or inside of the line trims away half to all of the kerf width from your finished part.'
            }
          ],
          audioScript:
            'Lesson 8 prepares you for Boilermaker trade tests and interviews. Keep oil strictly away from oxygen valves, use OD minus thickness for mean diameter, pull seams flush with strongbacks, and cut on the waste side of your line.'
        }
      ]
    }
  ]
};
