import { Track } from '../types';

export const MOTOR_DIESEL_TRACK: Track = {
  id: 'motor-diesel-mechanic',
  title: 'Motor / Diesel Mechanic',
  tagline: 'Build hands-on engine diagnostics, servicing, brakes, suspension, fuel systems, and bakkie trade readiness.',
  description:
    'Complete South African Motor & Diesel Mechanic pathway covering workshop safety & tools, petrol vs diesel combustion, engine components & 4-stroke cycle, routine servicing, brakes & suspension, cooling & fuel injection, fault finding, and South African bakkie service checks & apprentice interview preparation.',
  level: 'Beginner',
  durationHours: 16,
  iconName: 'Gauge',
  imagePath: '/src/assets/images/track_fullstack_1790670967843.jpg',
  category: 'trade',
  skills: [
    'Workshop Safety & Torque Wrenches',
    'Petrol & Diesel 4-Stroke Cycle',
    'Engine Components & Valve Timing',
    'Routine Servicing (Oil, Filters, Coolant)',
    'Brakes, Hubs & Suspension',
    'Cooling, Fuel Systems & Diagnostics'
  ],
  modules: [
    {
      id: 'mod-md-1',
      trackId: 'motor-diesel-mechanic',
      title: 'Workshop Safety, Engine Principles & Core Components',
      description: 'Master safe vehicle lifting, petrol vs diesel combustion, internal engine parts, and scheduled servicing.',
      order: 1,
      lessons: [
        {
          id: 'md-lesson-1',
          moduleId: 'mod-md-1',
          trackId: 'motor-diesel-mechanic',
          title: 'Safety and Workshop Tools',
          subtitle: 'Work safely under vehicles on trestles/lifts, handle fuel/batteries/hot coolant, and use mechanic tools correctly.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Automotive and heavy-duty diesel workshops combine heavy suspended vehicles, pressurised hot cooling systems, high-pressure diesel fuel lines, and explosive battery hydrogen gas. Professional mechanics use proper jack stands (trestles), wheel chocks, personal PPE, and calibrated torque tools on every single job.',
            keyTakeaways: [
              'NEVER crawl underneath a vehicle supported only by a hydraulic trolley jack—always lower it securely onto rated axle stands (trestles) on level concrete with wheel chocks.',
              'NEVER open a hot radiator pressure cap directly—wait until cool, then release pressure slowly under a thick cloth to avoid scalding steam burns.',
              'Use 6-point sockets and a calibrated Torque Wrench on cylinder heads, big-end bearings, sump plugs, and wheel nuts.'
            ],
            sections: [
              {
                heading: '1. Vehicle Lifting, Trestles & Two-Post Hoist Rules',
                body: 'Before lifting any bakkie or car, engage the handbrake, chock the opposite wheels, and locate the manufacturer jacking points on the chassis rail or differential housing—never jack on thin floor pans, exhaust pipes, or fuel lines. Once raised, slide rated jack stands (trestles) underneath structural axle or chassis points and gently lower the weight onto the stands. On a two-post hoist, lift 150 mm off the ground first and give the bumper a gentle shake test before raising fully.',
                callout: {
                  type: 'warning',
                  text: 'Hydraulic jack seals can fail silently at any second. Zero exceptions: NO trestles = NO body underneath the car.'
                }
              },
              {
                heading: '2. Battery, Coolant & High-Pressure Diesel Hazards',
                body: 'When disconnecting a 12V or 24V truck battery, ALWAYS disconnect the Negative (-) earth terminal first and reconnect Negative last—so an accidental spanner slip to chassis steel cannot cause a dead-short spark explosion. Keep clear of spinning cooling fans and drive belts, and NEVER test or feel a leaking high-pressure Common Rail diesel fuel line with bare fingers (fluid injection under skin is a medical emergency).',
                callout: {
                  type: 'tip',
                  text: 'Use cardboard—never bare fingers—when tracing suspected hydraulic or high-pressure diesel pinhole leaks.'
                }
              },
              {
                heading: '3. Essential Mechanic Hand Tools & Torque Wrenches',
                body: 'A mechanic relies on 6-point (hex) sockets for tight or rusted bolts to prevent rounding corners, ring/combination spanners, breaker bars for stubborn wheel nuts, feeler gauges for valve clearances, oil filter strap/cup wrenches, and a Torque Wrench (clicking or digital) to tighten critical fasteners to exact Newton-metre (Nm) specs.',
                codeBlock: {
                  language: 'text',
                  filename: 'Torque_Rule.txt',
                  code: 'Never use a Torque Wrench as a breaker bar to loosen tight bolts!\n1. Loosen with a Breaker Bar.\n2. Tighten snug with Ratchet.\n3. Final torque in cross/star pattern with Torque Wrench (hear/feel 1 clean click).'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Safe Vehicle Support & Battery Disconnect Sequence',
            subtitle: 'Chassis rail trestle placement, wheel chocks, negative-first earth rule, and torque wrench grip',
            labels: [
              'Wheel Chocks at Opposite Tyres on Level Concrete',
              'Rated Axle Stands (Trestles) Under Chassis Frame',
              'Battery Rule: Disconnect Negative (-) Earth First',
              '6-Point Socket + Torque Wrench (No Breaker Abuse)'
            ]
          },
          tradeTerms: [
            {
              term: 'Axle Stands (Trestles)',
              englishExplanation: 'Rigid steel tripods/ratchet stands placed under chassis rails or axles to hold a vehicle safely once lifted.',
              homeExplanations: {
                zu: 'Izisekelo zensimbi eziqinile ezibekwa ngaphansi kwemoto ukuyibamba ngokuphepha uma isiphakanyisiwe.',
                xh: 'Izixhaso zentsimbi ezibekwa phantsi kwemoto ukuyibamba ngokukhuselekileyo emva kokuphakanyiswa.',
                ts: 'Switshamo swa nsimbi swa matimba leswi vekiweke ehansi ka movha ku wu khoma loko wu tlakuriwile.',
                st: 'Ditshwarelo tsa tshepe tse bewang ka tlase ho koloi ho e tshwara ka polokeho ha e phahamisitswe.',
                af: 'Steunbokke—stewige staalstaanders onder die onderstel of as om die voertuig veilig te dra.'
              }
            },
            {
              term: 'Torque Wrench',
              englishExplanation: 'Precision wrench calibrated in Nm (Newton-metres) that clicks when the exact manufacturer tightness is reached.',
              homeExplanations: {
                zu: 'Isipanela esikhethekile esikalayo ukuthi ibhawudi liqinwe ngamandla afanele (Nm) bese liyakhala "click".',
                ts: 'Xipanara lexi pimeke matimba ya ku boha bhawudi hi ku landzelela Nm ku kondza xi ba "click".',
                af: 'Wringkragsleutel—presisiesleutel wat klik sodra die regte Nm-vasdraaikrag bereik is.'
              }
            },
            {
              term: '6-Point Socket',
              englishExplanation: 'Socket with six flat contact faces that grip the flats of a hex bolt rather than its corners, preventing rounding.',
              homeExplanations: {
                zu: 'I-socket enezinhlangothi eziyisithupha ezibamba ibhawudi ngokuqinile ukuze lingashisani noma lingagugi.',
                ts: 'Socket leyi nga na matlhelo ya tsevu lama khomaka bhawudi swinene leswaku yi nga onhaki.',
                af: 'Seskantsokkie wat op die plat kante van die bout druk om afronding te voorkom.'
              }
            }
          ],
          toolsNeeded: [
            'Hydraulic Trolley Jack & Pair of Rated Axle Stands (Trestles)',
            'Heavy-Duty Rubber Wheel Chocks',
            '6-Point Metric Socket Set, Breaker Bar & Calibrated Torque Wrench',
            'Safety Glasses, Mechanic Nitrile/Work Gloves & Steel-Toe Boots'
          ],
          safetyWarning:
            'NEVER crawl under any vehicle held only by a hydraulic trolley jack — ALWAYS rest the chassis or axle firmly on rated trestles with opposite wheels chocked. Disconnect Negative (-) battery terminal first.',
          practicalTask: {
            title: 'Safe Bakkie Wheel Removal & Torque Sequence',
            steps: [
              'Park on flat concrete, apply handbrake, chock the diagonally opposite tyre, and crack wheel nuts 1/2 turn with a breaker bar before lifting.',
              'Jack at the approved chassis/axle point, place a rated trestle firmly underneath, and lower the vehicle weight onto the trestle.',
              'Remove wheel, inspect brake disc/pads, refit wheel nuts hand-tight, lower onto ground, and torque wheel nuts in a star/cross pattern.'
            ],
            safetyCheck: 'Never put any part of your body under the vehicle while only the hydraulic jack is holding it.',
            expectedOutcome: 'Vehicle safely supported throughout inspection and wheel nuts evenly torqued to spec.'
          },
          quiz: [
            {
              id: 'md-q-1-1',
              question: 'Why must you NEVER work under a vehicle supported only by a hydraulic trolley jack?',
              options: [
                'Hydraulic seals can suddenly fail or slip, dropping the vehicle onto you',
                'Trolley jacks drain the car battery over time',
                'It scratches the wheel rims',
                'Oil drains slower when a trolley jack is used'
              ],
              correctIndex: 0,
              explanation: 'Hydraulic jacks are lifting devices only—never holding devices. Always support the chassis or axle on rated axle stands (trestles).'
            },
            {
              id: 'md-q-1-2',
              question: 'When disconnecting a 12V vehicle battery before starter or alternator work, which terminal is removed FIRST?',
              options: [
                'Negative (-) earth terminal',
                'Positive (+) terminal',
                'Both clamps at the exact same time',
                'Alternator B+ terminal'
              ],
              correctIndex: 0,
              explanation: 'Removing the Negative (-) earth terminal first ensures that if your spanner touches metal bodywork when loosening Positive, no short circuit occurs.'
            },
            {
              id: 'md-q-1-3',
              question: 'Which socket type gives the strongest grip on tight or slightly corroded bolts without rounding corners?',
              options: [
                '12-point bi-hex socket',
                '6-point single-hex socket',
                'Adjustable shifting spanner',
                'Open-end spanner'
              ],
              correctIndex: 1,
              explanation: 'A 6-point socket contacts the flat sides of a hex head, spreading force away from the corners.'
            },
            {
              id: 'md-q-1-4',
              question: 'What tool must NEVER be used to crack loose seized or rusted bolts?',
              options: [
                'Breaker bar',
                'Calibrated Torque Wrench',
                'Impact socket',
                'Ring spanner'
              ],
              correctIndex: 1,
              explanation: 'Using a Torque Wrench to loosen seized bolts overloads its internal spring mechanism and ruins calibration.'
            },
            {
              id: 'md-q-1-5',
              question: 'What is the immediate danger of opening a boiling-hot radiator cap directly?',
              options: [
                'The cooling fan stops spinning forever',
                'Sudden pressure drop flashes superheated coolant into scalding steam onto your face and hands',
                'Gearbox oil leaks onto the floor',
                'Fuel octane drops immediately'
              ],
              correctIndex: 1,
              explanation: 'Pressurised coolant stays liquid above 100°C; releasing pressure suddenly makes it boil violently into scalding steam.'
            }
          ]
        },
        {
          id: 'md-lesson-2',
          moduleId: 'mod-md-1',
          trackId: 'motor-diesel-mechanic',
          title: 'Petrol vs Diesel Engine Basics',
          subtitle: 'Understand spark ignition vs compression ignition, compression ratios, torque, and why fuel mix-ups destroy engines.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Petrol and diesel engines both turn fuel energy into rotational mechanical power using pistons and crankshafts, yet they ignite fuel completely differently. Petrol engines rely on a spark plug (Spark Ignition), whereas Diesel engines squeeze pure air so hard that it gets red-hot and ignites diesel automatically (Compression Ignition).',
            keyTakeaways: [
              'Petrol engines draw in an air-fuel mixture, compress it moderately (~9:1 to 11:1), and ignite it with a high-voltage spark plug.',
              'Diesel engines draw in ONLY clean air, squeeze it much harder (~16:1 to 22:1) until air exceeds 500°C, and spray atomised diesel fuel directly in via injectors.',
              'Diesel engines have NO spark plugs or throttle butterfly body in the traditional petrol sense—speed is controlled by varying injected fuel quantity.'
            ],
            sections: [
              {
                heading: '1. Spark Ignition (Petrol) vs Compression Ignition (Diesel)',
                body: 'In a Petrol engine, air passes a throttle valve, mixes with petrol (either in the intake port or directly in the cylinder on GDI engines), and is compressed to around 10:1 before a spark plug fires just before Top Dead Centre (TDC). In a Diesel engine, pure air is compressed to 18:1 or higher—raising air temperature above 550°C. At TDC, a high-pressure injector mists diesel into that hot air, causing instant self-ignition ("compression ignition").',
                callout: {
                  type: 'info',
                  text: 'Cold diesel engines use Glow Plugs—electric heaters inside the combustion chamber—to warm the cylinder air for easy morning cold starts (not spark plugs!).'
                }
              },
              {
                heading: '2. Why Diesel Produces Strong Low-End Torque',
                body: 'Diesel fuel packs more energy per litre and diesel engines typically have longer piston strokes and turbochargers. The slower, sustained combustion pressure pushes down hard on the crankshaft across a wide angle, delivering high pulling torque at low RPM—ideal for South African delivery bakkies, 4x4s, tractors, and heavy trucks.'
              },
              {
                heading: '3. Misfuelling Danger: Petrol in Diesel vs Diesel in Petrol',
                body: 'Diesel fuel lubricates high-pressure fuel pumps and injectors. Putting petrol into a diesel bakkie strips away lubrication, causes metal-on-metal pump scoring within minutes, and triggers violent detonation. If a customer puts the wrong fuel in at a petrol station, NEVER start the engine—drain and flush the entire tank and lines first!',
                codeBlock: {
                  language: 'text',
                  filename: 'Petrol_vs_Diesel_Compare.txt',
                  code: 'Feature        | Petrol (SI)              | Diesel (CI)\n---------------+--------------------------+---------------------------\nIgnition       | Spark Plug               | Heat of Compressed Air\nCompression    | ~9:1 to 11:1             | ~16:1 to 22:1\nCold Start Aid | Choke / ECU enrichment   | Glow Plugs\nFuel Pump Pres | 3–5 bar (Port)           | 300–2,500+ bar (Common Rail)'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Petrol (Spark) vs Diesel (Compression) Combustion Comparison',
            subtitle: 'Air-fuel spark ignition vs superheated compressed air + high-pressure diesel injection',
            labels: [
              'Petrol: Air+Fuel Mixture + Spark Plug (~10:1)',
              'Diesel: Pure Compressed Air >550°C + Injector (~18:1)',
              'Glow Plug Pre-Heater (Cold Diesel Start Only)',
              'Never Crank If Wrong Fuel Is Poured Into Tank'
            ]
          },
          tradeTerms: [
            {
              term: 'Compression Ignition',
              englishExplanation: 'Diesel principle where extreme compression heats cylinder air so hot that injected diesel ignites spontaneously without a spark.',
              homeExplanations: {
                zu: 'Indlela ye-diesel lapho umoya ucindezelwa kakhulu uze ushise bese uphenduka umlilo uma ufuthelwa u-diesel ngaphandle kwe-spark plug.',
                xh: 'Indlela ye-diesel apho umoya ucudiswa kakhulu ade ushushu aze udizele xa kufakwa i-diesel ngaphandle kwe-spark plug.',
                ts: 'Ndlela ya diesel laha moya wu tlimbiwaka swinene wu hisa kutani diesel yi tshwa yi ri yoxe handle ka spark plug.',
                af: 'Kompressie-ontsteking—waar sterk saamgeperste lug so warm word dat diesel self ontbrand sonder vonkprop.'
              }
            },
            {
              term: 'Glow Plug',
              englishExplanation: 'Electric heating pencil fitted in diesel cylinder heads to pre-warm combustion chambers for cold starts.',
              homeExplanations: {
                zu: 'Isishisisi sikagesi esisemakhanda e-injini ye-diesel esisiza ukufudumeza umoya uma kudunyiswa ekuseni kubanda.',
                ts: 'Xihisisi xa gezi eka injini ya diesel lexi kufumetaka moya loko ku titimela namixo.',
                af: 'Gloeiprop—elektriese verwarmer wat dieselkamers voorverhit vir koue oggendstart.'
              }
            },
            {
              term: 'Torque',
              englishExplanation: 'Twisting turning force produced at the crankshaft and wheels—critical for pulling heavy loads uphill.',
              homeExplanations: {
                zu: 'Amandla okusonta nokuphendula amasondo athwala imithwalo esindayo noma ekukhuphukeni.',
                ts: 'Matimba ya ku hundzuluxa leswaku movha wu koka swinene emikhulwini kumbe tinhaveni.',
                af: 'Wringkrag—draaikrag by die krukas en wiele wat swaar vragte laat trek.'
              }
            }
          ],
          toolsNeeded: [
            '1 Petrol Engine Bay & 1 Diesel Bakkie Engine Bay (Cool, Switched Off)',
            'LED Inspection Torch & Fender Covers',
            'Safety Glasses & Clean Shop Rags'
          ],
          safetyWarning:
            'NEVER test or feel a pressurised diesel Common Rail fuel pipe with bare fingers (fluid injection hazard), and NEVER start an engine if the wrong fuel (petrol in diesel) was poured into the tank!',
          practicalTask: {
            title: 'Under-Bonnet Petrol vs Diesel Identification Drill',
            steps: [
              'Open the bonnet of one petrol and one diesel vehicle safely (engine off, cool).',
              'On the petrol engine, point out the ignition coils/HT leads, spark plug wells, and throttle body.',
              'On the diesel engine, locate the high-pressure fuel rail/pump, injector feed pipes, glow plug busbar, and turbocharger.'
            ],
            safetyCheck: 'Keep hands away from diesel fuel rail lines if the engine was just running—Common Rail systems hold residual pressure.',
            expectedOutcome: 'Confident instant recognition of Petrol SI vs Diesel CI hardware under any bonnet.'
          },
          quiz: [
            {
              id: 'md-q-2-1',
              question: 'How is fuel ignited inside a diesel engine cylinder during normal running?',
              options: [
                'By high-voltage spark plugs',
                'By the extreme heat of highly compressed air when fuel is injected',
                'By glowing exhaust valves',
                'By battery starter cables'
              ],
              correctIndex: 1,
              explanation: 'Diesel engines compress pure air to ~16:1–22:1, heating it above 550°C so injected fuel ignites immediately.'
            },
            {
              id: 'md-q-2-2',
              question: 'What is the purpose of Glow Plugs on a diesel engine?',
              options: [
                'To create continuous sparks on every power stroke',
                'To warm the combustion chamber air to assist cold starting',
                'To illuminate the engine bay at night',
                'To cool down the radiator water'
              ],
              correctIndex: 1,
              explanation: 'Glow plugs are electric pre-heaters used mainly for cold starts, not ignition sparks.'
            },
            {
              id: 'md-q-2-3',
              question: 'Which engine type typically uses a higher compression ratio?',
              options: [
                'Diesel engine (~16:1 to 22:1)',
                'Carburetted petrol engine (~8.5:1)',
                'Both always use exactly 5:1',
                'Two-stroke lawnmower engine'
              ],
              correctIndex: 0,
              explanation: 'Diesel engines require high compression ratios to heat air enough for self-ignition.'
            },
            {
              id: 'md-q-2-4',
              question: 'What should a customer do immediately if they realise petrol was accidentally pumped into a diesel bakkie tank?',
              options: [
                'Drive slowly home to burn it off',
                'Do NOT start or turn the ignition on—have the tank, lines, and filter drained and flushed',
                'Add two litres of engine oil and drive fast',
                'Change the spark plugs'
              ],
              correctIndex: 1,
              explanation: 'Turning the ignition starts the lift pump and circulates petrol into the high-pressure pump, stripping lubrication and causing expensive damage.'
            },
            {
              id: 'md-q-2-5',
              question: 'Which statement best compares petrol and diesel engine output characteristics?',
              options: [
                'Diesel delivers stronger low-RPM pulling torque; petrol revs higher more freely',
                'Petrol has no pistons',
                'Diesel cannot climb hills',
                'Petrol runs at 2,500 bar fuel pressure on carburettors'
              ],
              correctIndex: 0,
              explanation: 'Longer stroke and turbocharging give diesels strong low-end torque, while petrol engines rev higher smoothly.'
            }
          ]
        },
        {
          id: 'md-lesson-3',
          moduleId: 'mod-md-1',
          trackId: 'motor-diesel-mechanic',
          title: 'Engine Parts and How Engine Works',
          subtitle: 'Identify Pistons, Crankshaft, Camshaft, Valves, Timing Belt/Chain, and master the 4-Stroke Cycle.',
          durationMinutes: 22,
          readTime: '8 min read',
          content: {
            overview:
              'Every four-stroke automotive engine converts reciprocating up-and-down piston movement into smooth rotational power at the flywheel. Understanding each internal part and the four sequential strokes (Intake, Compression, Power, Exhaust) is the foundation of all mechanical diagnostics.',
            keyTakeaways: [
              'The 4-Stroke Cycle in exact order is: 1. Intake (Suck), 2. Compression (Squeeze), 3. Power (Bang), 4. Exhaust (Blow).',
              'The Crankshaft converts piston up-and-down movement via connecting rods into rotation; the Camshaft opens and closes intake & exhaust valves at half crankshaft speed (2:1).',
              'If a Timing Belt or Timing Chain snaps on an interference engine, pistons slam into open valves causing severe engine failure.'
            ],
            sections: [
              {
                heading: '1. Main Stationary & Moving Engine Components',
                body: 'An engine divides into three main zones: the Cylinder Head on top (housing intake/exhaust valves, camshafts, and injectors/spark plugs), the Engine Block in the middle (cylinders, water jackets, pistons with compression & oil rings, connecting rods/conrods, and crankshaft), and the Oil Sump underneath (storing engine oil). A multi-layer Head Gasket seals combustion pressure, oilways, and coolant channels between block and head.',
                callout: {
                  type: 'tip',
                  text: 'Remember the 2:1 ratio: In a 4-stroke engine, the Crankshaft turns TWO full revolutions (720°) for every ONE revolution (360°) of the Camshaft.'
                }
              },
              {
                heading: '2. The 4-Stroke Cycle ("Suck – Squeeze – Bang – Blow")',
                body: '1. INTAKE: Intake valve opens, piston moves down from TDC to BDC, drawing air (or air+fuel) in. 2. COMPRESSION: Both valves seal shut; piston rises to TDC compressing the charge. 3. POWER: Ignition occurs near TDC; expanding combustion gases drive the piston forcefully down—this is the ONLY stroke producing work! 4. EXHAUST: Exhaust valve opens; rising piston pushes burnt gases out the exhaust manifold.',
                codeBlock: {
                  language: 'text',
                  filename: '4_Stroke_Valves.txt',
                  code: 'Stroke      | Piston Motion | Intake Valve | Exhaust Valve\n------------+---------------+--------------+--------------\n1. Intake   | Down (TDC->BDC)| OPEN        | Closed\n2. Compress | Up (BDC->TDC)  | Closed      | Closed\n3. Power    | Down (TDC->BDC)| Closed      | Closed\n4. Exhaust  | Up (BDC->TDC)  | Closed      | OPEN'
                }
              },
              {
                heading: '3. Timing Belt / Timing Chain & Head Gasket Symptoms',
                body: 'The Timing Belt (rubber toothed belt—must be changed on schedule, e.g., every 90,000–120,000 km) or Timing Chain keeps the crankshaft and camshafts synchronised. A blown Head Gasket often shows milky "mayonnaise" emulsion under the oil filler cap, white exhaust steam, bubbling radiator coolant, or overheating.'
              }
            ]
          },
          diagramPlaceholder: {
            title: '4-Stroke Internal Combustion Engine Cutaway',
            subtitle: 'Cylinder head camshaft/valves, piston rings, conrod, crankshaft, and 2:1 timing drive',
            labels: [
              'Camshaft & Valves (1 turn per 2 crank turns)',
              'Cylinder Head Gasket (Seals Gas, Oil & Coolant)',
              'Piston + Compression/Oil Rings + Conrod',
              'Crankshaft & Timing Belt/Chain Marks'
            ]
          },
          tradeTerms: [
            {
              term: 'TDC (Top Dead Centre)',
              englishExplanation: 'Highest point the piston crown reaches inside the cylinder bore before reversing downward.',
              homeExplanations: {
                zu: 'Indawo ephezulu kakhulu lapho i-piston ifika khona phezulu ku-cylinder ngaphambi kokubuyela phansi.',
                xh: 'Indawo ephezulu kakhulu efikelelwa yi-piston phambi kokuba yehla.',
                ts: 'Ndhawu ya le henhla swinene leyi piston yi fika eka yona emahlweni ko rhelela ehansi.',
                af: 'Boonste Dooie Punt (BDP)—hoogste punt wat die suier in die silinder bereik.'
              }
            },
            {
              term: 'Crankshaft & Camshaft',
              englishExplanation: 'Crankshaft turns piston reciprocating force into spin; Camshaft opens valves via lobes at half crank speed.',
              homeExplanations: {
                zu: 'I-Crankshaft iphendula ukwehla nokwenyuka kwama-piston kube ukuzungeza; i-Camshaft ivula futhi ivale ama-valve ngesikhathi.',
                ts: 'Crankshaft yi hundzuluxa ku ya henhla ni le hansi ka ma-piston ku va ku rhendzeleka; Camshaft yi pfula ma-valve.',
                af: 'Krukas sit suierbeweging om in draaikrag; Nokas open en sluit kleppe teen halwe krukasspoed.'
              }
            },
            {
              term: 'Head Gasket',
              englishExplanation: 'Critical multi-layer seal clamped between the cylinder block and cylinder head separating combustion, oil, and water.',
              homeExplanations: {
                zu: 'I-gasket evala phakathi kwe-block ne-cylinder head ukuze amanzi, uwoyela nomlilo kungahlangani.',
                ts: 'Gasket leyi tiyisaka exikarhi ka block na cylinder head leswaku mati, mafurha na ndzilo swi nga hlangani.',
                af: 'Silinderkoppakking wat verbrandingsdruk, olie- en koelwaterkanale tussen blok en kop seël.'
              }
            }
          ],
          toolsNeeded: [
            'Workshop Cutaway 4-Stroke Engine or Cylinder Head Assembly',
            'Crankshaft Turning Socket & Breaker Bar',
            'Feeler Gauge Set & Timing Alignment Marks Chart',
            'Safety Glasses & Workshop Manual'
          ],
          safetyWarning:
            'Always disconnect the Negative (-) battery terminal before rotating a vehicle crankshaft by hand with a socket so the engine cannot accidentally crank or trap fingers.',
          practicalTask: {
            title: 'Identify 4-Stroke Parts on a Workshop Cutaway Engine',
            steps: [
              'Rotate the crankshaft pulley clockwise using a socket and watch piston #1 reach TDC twice while watching the intake/exhaust cam lobes turn once.',
              'Identify the timing alignment marks on both crank sprocket and cam gear.',
              'Locate the piston compression rings, oil control ring, sump, and oil pickup strainer.'
            ],
            safetyCheck: 'Disconnect battery earth before rotating any vehicle crankshaft by hand so it cannot accidentally crank.',
            expectedOutcome: 'Clear understanding of 4-stroke valve timing and 2:1 crank-to-cam rotation.'
          },
          quiz: [
            {
              id: 'md-q-3-1',
              question: 'What is the correct sequence of the 4-stroke engine cycle?',
              options: [
                'Power -> Intake -> Exhaust -> Compression',
                'Intake -> Compression -> Power -> Exhaust',
                'Compression -> Intake -> Exhaust -> Power',
                'Exhaust -> Power -> Compression -> Intake'
              ],
              correctIndex: 1,
              explanation: 'Remember "Suck, Squeeze, Bang, Blow": Intake, Compression, Power, Exhaust.'
            },
            {
              id: 'md-q-3-2',
              question: 'How many times does the Crankshaft turn for ONE complete revolution of the Camshaft in a 4-stroke engine?',
              options: [
                '1 turn',
                '2 turns (2:1 ratio)',
                '4 turns',
                '0.5 turns'
              ],
              correctIndex: 1,
              explanation: 'A full 4-stroke cycle takes 720° (2 crankshaft revolutions) while each valve opens once per 360° camshaft turn.'
            },
            {
              id: 'md-q-3-3',
              question: 'During the Compression stroke, what are the positions of the Intake and Exhaust valves?',
              options: [
                'Both valves are tightly closed',
                'Intake is open, Exhaust is closed',
                'Exhaust is open, Intake is closed',
                'Both valves stay half open'
              ],
              correctIndex: 0,
              explanation: 'Both valves must be completely sealed during Compression and Power strokes to build cylinder pressure.'
            },
            {
              id: 'md-q-3-4',
              question: 'Milky cream-like sludge under the oil cap combined with radiator bubbling most commonly indicates:',
              options: [
                'Worn brake pads',
                'A blown Cylinder Head Gasket mixing coolant and engine oil',
                'A flat tyre',
                'Over-tightened wheel nuts'
              ],
              correctIndex: 1,
              explanation: 'A failed head gasket lets cooling water mix with engine oil (milky emulsion) and combustion gas bubble into the coolant.'
            },
            {
              id: 'md-q-3-5',
              question: 'What happens if a rubber Timing Belt snaps while driving an interference engine?',
              options: [
                'Nothing—the engine coasts fine without timing',
                'Pistons collide with stationary open valves, bending valves and damaging pistons',
                'Only the air conditioner stops',
                'The headlights dim slightly'
              ],
              correctIndex: 1,
              explanation: 'Because crank-to-cam synchronisation is lost, rising pistons smash into valves left open.'
            }
          ]
        },
        {
          id: 'md-lesson-4',
          moduleId: 'mod-md-1',
          trackId: 'motor-diesel-mechanic',
          title: 'Servicing: Oil, Filters, Plugs, Coolant',
          subtitle: 'Perform clean minor & major servicing using correct oil viscosity, new sump washers, air/fuel/oil filters, and coolant.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Routine scheduled servicing is the lifeblood of workshop reliability and prevents premature turbo, injector, and bearing failure. A conscientious mechanic never skips small details like lubricating new oil filter O-rings, fitting a fresh sump drain washer, or bleeding diesel fuel filters properly.',
            keyTakeaways: [
              'Always match the exact engine oil viscosity & API/ACEA spec (e.g., 5W-30 Low-SAPS for DPF diesels, 10W-40 or 15W-40 for older bakkies).',
              'Lubricate the rubber seal on a new spin-on oil filter with clean oil and hand-tighten only (never over-crank with a wrench).',
              'Replace spark plugs by matching heat range and gap, and replace diesel water-separator/fuel filters cleanly and prime before cranking.'
            ],
            sections: [
              {
                heading: '1. Engine Oil & Oil Filter Replacement',
                body: 'Warm the engine slightly so oil flows cleanly, switch off, remove sump plug over a drain pan, and check the old oil for metallic glitter or water. Fit a new copper/crush sump washer and torque the sump plug—stripped aluminium sumps are a costly rookie mistake! Check that the old oil filter rubber O-ring did not stay stuck on the block ("double-gasketing" causes instant oil blowout).',
                callout: {
                  type: 'warning',
                  text: 'Never double-gasket an oil filter! Always confirm the old black rubber ring came off with the old filter before spinning on the new one.'
                }
              },
              {
                heading: '2. Air Filter, Fuel Filter & Spark Plugs',
                body: 'A choked air filter starves engines of oxygen, causing black smoke on diesels and high fuel consumption. Replace clogged paper air filters rather than blasting them with high-pressure air (which tears filter fibres). On petrol cars, tighten spark plugs finger-first to avoid cross-threading aluminium heads. On diesels, prime the new fuel filter using the hand primer pump until firm before cranking.'
              },
              {
                heading: '3. Coolant Mix & Antifreeze Corrosion Protection',
                body: 'Never fill modern aluminium engines with plain tap water—tap water causes rust, cavitation pitting, and lower boiling point. Always use the manufacturer-specified 50/50 Ethylene Glycol / OAT antifreeze coolant and deionised water mix to prevent corrosion and boil-over in South African summer heat.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Routine Service Checklist Flow (Oil, Filters, Plugs, Coolant)',
            subtitle: 'Sump drain & crush washer, spin-on filter O-ring prep, diesel priming pump, and 50/50 coolant',
            labels: [
              'Correct Oil Spec (e.g. 5W-30 / 15W-40) + New Crush Washer',
              'Oil Filter: Check Old O-Ring Off + Oil Film on New Seal',
              'Air & Diesel Fuel Filter (Prime Until Firm)',
              '50/50 Antifreeze Coolant Mix (Never Plain Tap Water)'
            ]
          },
          tradeTerms: [
            {
              term: 'Viscosity (e.g. 5W-30 / 15W-40)',
              englishExplanation: 'Oil thickness rating showing how easily oil flows when cold ("W" Winter) and protects at 100°C operating heat.',
              homeExplanations: {
                zu: 'Ukuqina noma ukulula kukawoyela ekubandeni (W) nasekushiseni kwenjini.',
                ts: 'Mpimo wa ku bumbana kumbe ku olova ka mafurha ya injini loko ku titimela ni loko ku hisa.',
                af: 'Viskositeit—olie-vloeidikte tydens koue aanskakel (W) en teen werkstemperatuur.'
              }
            },
            {
              term: 'Sump Crush Washer',
              englishExplanation: 'Single-use copper or aluminium sealing washer under the drain plug that crushes flat to prevent oil drips.',
              homeExplanations: {
                zu: 'I-washer yethusi noma ye-aluminium eshintshwa njalo ngaphansi kwe-sump plug ukuze uwoyela ungaconsi.',
                ts: 'Washer leyi cincaka nkarhi hinkwawo ehansi ka sump plug leswaku mafurha ma nga tshuki ma xiririka.',
                af: 'Koper- of aluminium-seëlring onder die olieaftapprop wat eenmalig saamdruk om lekkasies te keer.'
              }
            },
            {
              term: 'Diesel Primer Pump',
              englishExplanation: 'Hand pump built onto the fuel filter housing used to purge trapped air after changing a diesel filter.',
              homeExplanations: {
                zu: 'Iphampu yesandla esesihlungini se-diesel esetshenziswa ukukhipha umoya emva kokushintsha isihlungi.',
                ts: 'Pomp ya voko leyi susaka moya eka fuel filter endzhaku ko cinca filter ya diesel.',
                af: 'Handpompie op dieselfilter om lug uit brandstoflyne te bloei ná filtervervanging.'
              }
            }
          ],
          toolsNeeded: [
            'Drain Pan, Oil Filter Strap/Cup Wrench & Funnel',
            'Correct Spec Engine Oil, New Oil Filter & New Copper Sump Crush Washer',
            'Torque Wrench, Spark Plug Socket (Magnetic) & Diesel Primer Pump',
            'Antifreeze Coolant Tester / 50-50 OAT Coolant Mix & Nitrile Gloves'
          ],
          safetyWarning:
            'Wait until hot engine oil and coolant cool safely before draining or removing pressure caps, and ALWAYS check the old rubber O-ring came off with the old oil filter to prevent double-gasket oil blowout.',
          practicalTask: {
            title: 'Perform a 5-Point Minor Service Inspection',
            steps: [
              'Verify oil spec from the service manual, inspect dipstick oil level/colour, and check underneath sump plug for leaks.',
              'Inspect air filter element against a bright light, check cabin/fuel filter service interval sticker.',
              'Test radiator coolant strength/colour in the expansion tank (when cool) and inspect auxiliary serpentine belt for cracks.'
            ],
            safetyCheck: 'Always run the engine briefly after oil change, verify oil pressure warning light goes out within 3 seconds, then re-check dipstick level.',
            expectedOutcome: 'Zero sump leaks, clean air/fuel flow, and verified oil pressure after restart.'
          },
          quiz: [
            {
              id: 'md-q-4-1',
              question: 'Why must you verify the old rubber O-ring came off with the old spin-on oil filter?',
              options: [
                'To recycle the rubber ring for fuel pipes',
                'To prevent "double-gasketing", which blows out engine oil under pressure when started',
                'To reduce tyre wear',
                'To increase radiator pressure'
              ],
              correctIndex: 1,
              explanation: 'Two stacked rubber gaskets will not seal properly and will spray out litres of oil within seconds of startup.'
            },
            {
              id: 'md-q-4-2',
              question: 'Why should modern engines run a proper antifreeze coolant mix instead of plain tap water?',
              options: [
                'Plain tap water freezes too quickly at 30°C',
                'Coolant prevents internal rust, aluminium corrosion, cavitation, and raises the boiling point',
                'Tap water turns into petrol',
                'Coolant cleans the air filter'
              ],
              correctIndex: 1,
              explanation: 'Ethylene glycol/OAT coolant lubricates water pump seals, stops rust/electrolysis, and raises boiling point above 120°C under cap pressure.'
            },
            {
              id: 'md-q-4-3',
              question: 'What does "5W-30" on an engine oil bottle indicate?',
              options: [
                '5 litres weight, 30 rand price',
                'Oil viscosity grade: cold-start flow rating (5W) and hot-running thickness (30)',
                '5 weeks before oil expires, 30 km max speed',
                '5 cylinders, 30 valves'
              ],
              correctIndex: 1,
              explanation: 'Multi-grade viscosity ratings show thinness at cold start (Winter rating) and stable protective film thickness at operating heat.'
            },
            {
              id: 'md-q-4-4',
              question: 'What must you do immediately after fitting a new diesel fuel filter before cranking the starter motor?',
              options: [
                'Pour water into the tank',
                'Use the hand primer / bleed procedure to purge air from the filter',
                'Remove the exhaust muffler',
                'Disconnect the alternator belt'
              ],
              correctIndex: 1,
              explanation: 'Air-locked diesel injectors prevent starting and can starve high-pressure fuel pumps of lubrication.'
            },
            {
              id: 'md-q-4-5',
              question: 'How should new spark plugs be started into an aluminium cylinder head?',
              options: [
                'With an air impact gun immediately',
                'Turned carefully by hand/extension first to prevent cross-threading, then torqued to spec',
                'Hammered in flush',
                'Covered in copper paint on the electrode tip'
              ],
              correctIndex: 1,
              explanation: 'Starting plugs by hand avoids stripping soft aluminium threads.'
            }
          ]
        }
      ]
    },
    {
      id: 'mod-md-2',
      trackId: 'motor-diesel-mechanic',
      title: 'Chassis Systems, Fuel/Cooling & Trade Diagnostics',
      description: 'Master brakes & suspension, cooling & fuel systems, logical fault finding, and South African bakkie service & interview checks.',
      order: 2,
      lessons: [
        {
          id: 'md-lesson-5',
          moduleId: 'mod-md-2',
          trackId: 'motor-diesel-mechanic',
          title: 'Brakes and Suspension',
          subtitle: 'Inspect disc pads, rear drum shoes, calipers, brake fluid boiling/bleeding, shock absorbers, ball joints, and bushes.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'A vehicle that starts and drives fast is deadly if it cannot stop straight or steer predictably. Braking and suspension systems absorb huge kinetic forces and South African pothole impacts—making careful measurement of pad wear, rotor runout, brake fluid condition, and joint play vital safety skills.',
            keyTakeaways: [
              'Never let a heavy brake caliper hang by its flexible rubber brake hose—support it with a wire hook.',
              'Brake fluid (DOT 3 / DOT 4) is hygroscopic (absorbs moisture from air), lowering its boiling point and causing spongy fade—flush every 2 years.',
              'Check ball joints, tie-rod ends, wheel bearings, and rubber control-arm bushes for excessive play or torn dust boots.'
            ],
            sections: [
              {
                heading: '1. Disc Brakes, Drum Brakes & Fluid Safety',
                body: 'Front wheels usually use Disc Brakes (ventilated rotor + caliper + friction pads); bakkie rear axles commonly use Drum Brakes (wheel cylinder + brake shoes + self-adjuster + handbrake cable). Measure pad lining thickness (replace under ~3 mm) and rotor minimum thickness stamped on the disc bell. Clean away brake dust using brake cleaner liquid—NEVER blow brake dust with compressed air!',
                callout: {
                  type: 'warning',
                  text: 'Never blow brake dust with an airline! Use wet brake cleaner spray and catch runoff safely so lungs never inhale fine dust.'
                }
              },
              {
                heading: '2. Brake Bleeding & Spongy Pedal Causes',
                body: 'Hydraulic brake fluid is incompressible, whereas air bubbles compress—causing a soft, spongy brake pedal. When bleeding brakes, top up the master cylinder constantly with fresh sealed DOT 4 fluid and bleed from the wheel FURTHEST from the master cylinder first (usually Left-Rear -> Right-Rear -> Left-Front -> Right-Front on RHD SA vehicles, or check manufacturer order).'
              },
              {
                heading: '3. Shock Absorbers, Ball Joints & Tie-Rod Ends',
                body: 'Leaking oil on a shock absorber strut means failed damping seals, resulting in nose-dive under braking, bouncy steering, and cupped tyre wear. Shake a raised wheel at 12-and-6 o’clock to feel worn wheel bearings or upper/lower ball joints, and at 9-and-3 o’clock to spot worn steering tie-rod ends or rack ends.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Disc Brake Caliper & Front Suspension Inspection Points',
            subtitle: 'Pad thickness >3 mm, disc min spec, supported caliper hook, ball joint boot & shock oil seal check',
            labels: [
              'Caliper Supported on Wire Hook (Never Hang on Hose)',
              'Brake Pad Lining & Disc Minimum Thickness',
              'DOT 4 Fluid (Hygroscopic—Flush Every 2 Years)',
              '12/6 & 9/3 Wheel Shake Check (Bearings & Tie-Rods)'
            ]
          },
          tradeTerms: [
            {
              term: 'Brake Caliper',
              englishExplanation: 'Hydraulic clamp housing pistons that squeeze brake pads against the spinning brake disc to slow the wheel.',
              homeExplanations: {
                zu: 'Insimbi ebamba ama-brake pads bese iwacindezela ku-disc ukuze isondo lime.',
                ts: 'Xikhomi xa brake pads lexi ti tlimbaka eka brake disc ku yimisa vhilwa.',
                af: 'Remklou—hidrouliese klamp wat remblokke teen die remskyf vasdruk.'
              }
            },
            {
              term: 'Hygroscopic (Brake Fluid)',
              englishExplanation: 'Property of DOT 3/4 brake fluid meaning it absorbs water from air over time, causing internal rust and low boiling point.',
              homeExplanations: {
                zu: 'Umkhuba ka-brake fluid wokumunca umswakama emoyeni, okwenza amabhuleki abande noma angabambi kahle uma eshisa.',
                ts: 'Mpimo wa fluid ya mabhureki wa ku koka ndzhongo emoyeni, leswi endlaka mabhureki ma nga khomi kahle.',
                af: 'Higroskopies—remvloeistof absorbeer vog uit die lug, wat kookpunt verlaag en roes veroorsaak.'
              }
            },
            {
              term: 'Ball Joint & Tie-Rod End',
              englishExplanation: 'Flexible spherical pivot joints allowing suspension up/down travel and steering wheel turning.',
              homeExplanations: {
                zu: 'Amajoyinti ayindilinga avumela isondo ukuthi liphakame liphinde lijike uma ushayela.',
                ts: 'Ma-joint lama pfunaka vhilwa ku tlakuka ni ku jikajika loko u chayela.',
                af: 'Koeëlgewrig en stuurstangkop—buigsame draaipunte vir vering en stuurbeweging.'
              }
            }
          ],
          toolsNeeded: [
            'Trolley Jack, Rated Trestles & Wheel Chocks',
            'Aerosol Brake Cleaner & Drip Catch Tray (No Compressed Air!)',
            'Wire Caliper S-Hook, Brake Pad Thickness Gauge & DOT 4 Sealed Fluid',
            'Pry Bar & Inspection Torch (Ball Joints, Bushes & Shocks)'
          ],
          safetyWarning:
            'NEVER blow dry brake dust with compressed air (lung hazard), NEVER let a brake caliper dangle by its rubber hose, and ALWAYS pump the brake pedal firm BEFORE driving after pad replacement!',
          practicalTask: {
            title: 'Wheel-Off Brake & Suspension Safety Audit',
            steps: [
              'Support the front axle safely on trestles and perform the 12/6 and 9/3 tyre shake test before removing the wheel.',
              'Measure remaining pad friction thickness, check disc rotor lip/scoring, and inspect flexible brake hose for cracks or bulges.',
              'Inspect shock body for oil streaks and confirm ball joint & CV/steering rack rubber boots are intact without grease leaks.'
            ],
            safetyCheck: 'Always pump the brake pedal firmly multiple times after refitting pads BEFORE moving the vehicle!',
            expectedOutcome: 'Complete accurate safety report covering pads, rotors, hoses, shocks, and steering play.'
          },
          quiz: [
            {
              id: 'md-q-5-1',
              question: 'Why must a heavy brake caliper NEVER be left hanging by its flexible rubber brake hose?',
              options: [
                'It stretches or tears the internal braided hose layers, risking sudden brake failure',
                'It drains the petrol tank',
                'It bends the steering wheel',
                'It magnetises the brake pads'
              ],
              correctIndex: 0,
              explanation: 'Always hang calipers safely on a wire S-hook from the suspension coil or strut.'
            },
            {
              id: 'md-q-5-2',
              question: 'Why must DOT 3 / DOT 4 brake fluid be flushed every ~2 years?',
              options: [
                'It freezes at room temperature',
                'It is hygroscopic—absorbing moisture lowers its boiling point and corrodes cylinders/ABS valves',
                'It turns into diesel fuel',
                'It wears down wheel nuts'
              ],
              correctIndex: 1,
              explanation: 'Water contamination causes internal rust and brake fade (vapour lock) during heavy downhill braking.'
            },
            {
              id: 'md-q-5-3',
              question: 'What is the safest way to remove loose dust from brake pads and drums?',
              options: [
                'Blow vigorously with high-pressure compressed air',
                'Spray wet aerosol brake cleaner into a catch tray',
                'Brush dry dust toward your face',
                'Wash with dirty gearbox oil'
              ],
              correctIndex: 1,
              explanation: 'Wet brake cleaner prevents hazardous airborne brake dust inhalation.'
            },
            {
              id: 'md-q-5-4',
              question: 'If you forget to pump the brake pedal after pushing caliper pistons back for new pads, what happens first time the driver brakes?',
              options: [
                'The brakes lock instantaneously',
                'The pedal goes straight to the floor with zero stopping power until the piston travels back out',
                'The horn blows continuously',
                'The shock absorbers seize'
              ],
              correctIndex: 1,
              explanation: 'Always pump the pedal until firm before selecting Drive or Reverse.'
            },
            {
              id: 'md-q-5-5',
              question: 'What fault is most likely if oil is leaking visibly down a shock absorber body and tyres show cupped uneven wear?',
              options: [
                'Blown shock absorber seals requiring shock replacement (in pairs)',
                'Dirty windscreen washers',
                'Over-full sump oil',
                'Faulty glow plugs'
              ],
              correctIndex: 0,
              explanation: 'Failed dampers lose oil control, letting the wheel bounce violently on bumps and cup tyre tread.'
            }
          ]
        },
        {
          id: 'md-lesson-6',
          moduleId: 'mod-md-2',
          trackId: 'motor-diesel-mechanic',
          title: 'Cooling and Fuel System',
          subtitle: 'Master Thermostat, Water Pump, Radiator Cap, Turbo/Intercooler, Petrol EFI vs Diesel Common Rail systems.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Engines survive intense combustion heat only when the Cooling System circulates pressurised antifreeze reliably, and run cleanly only when the Fuel System delivers exact filtered fuel pressure. Understanding thermostat flow, radiator pressure caps, and modern fuel injection stops guesswork repairs.',
            keyTakeaways: [
              'A Thermostat stays closed on cold start so the engine warms quickly, then opens (~82–90°C) to circulate coolant through the radiator.',
              'The Radiator Pressure Cap raises boiling point from 100°C to ~125°C; a faulty cap seal causes boil-over even if the thermostat works.',
              'Petrol EFI runs ~3–5 bar (or ~150+ bar GDI), whereas Diesel Common Rail pressurises fuel up to 1,600–2,500 bar with strict micron filtration.'
            ],
            sections: [
              {
                heading: '1. Cooling System Flow & Overheating Culprits',
                body: 'The Water Pump drives coolant through block water jackets and cylinder head passages. While cold, coolant bypasses the radiator so the engine heats fast to reduce wear. Once reaching opening temperature (~85°C), the wax-pellet Thermostat opens, sending hot coolant into the Radiator where airflow/fan cools it down. Common overheating faults: stuck-closed thermostat, clogged radiator fins/mud (very common on farm bakkies!), slipping belt, leaking hose, or failed viscous/electric cooling fan.',
                callout: {
                  type: 'info',
                  text: 'Never simply throw away a stuck thermostat permanently! Running without a thermostat over-cools the engine, wastes fuel, and traps moisture sludge in engine oil.'
                }
              },
              {
                heading: '2. Petrol EFI vs Diesel Common Rail Fuel Systems',
                body: 'Petrol EFI uses an electric in-tank pump feeding a fuel rail regulated around 3–4 bar while ECU-timed injectors mist fuel based on MAF/MAP airflow and O2 sensor feedback. Diesel Common Rail (CRD) uses a low-pressure lift pump, water-trap filter (2–5 micron filtration!), and an engine-driven High-Pressure Pump feeding a shared steel rail at up to 2,000+ bar—controlled by Piezo or Solenoid injectors firing multiple pulses per stroke.'
              },
              {
                heading: '3. Turbocharger & Intercooler Care on Diesels',
                body: 'Exhaust gases spin the turbo turbine wheel, compressing intake air through an Intercooler (cooling dense air for extra oxygen). Dirty air filters dust-blast compressor blades, and switching off a red-hot turbo immediately after towing cokes oil inside turbo bearings—always idle 30–60 seconds after heavy towing.'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Cooling Circuit & Diesel Common Rail Schematic',
            subtitle: 'Water pump -> engine block -> thermostat -> radiator -> pressure cap, plus CRD fuel rail path',
            labels: [
              'Thermostat (~85°C Opens Flow to Radiator)',
              'Radiator Pressure Cap (Raises Boiling Point)',
              '2–5 Micron Diesel Water Separator Filter',
              'Common Rail High-Pressure Rail (1,600+ bar)'
            ]
          },
          tradeTerms: [
            {
              term: 'Thermostat',
              englishExplanation: 'Heat-sensitive wax valve that blocks radiator coolant flow until the engine reaches operating temperature (~82–90°C).',
              homeExplanations: {
                zu: 'I-valve elawula amanzi enjini—ivala uma kubanda ukuze injini ifudumale masinyane bese ivula uma isishisa.',
                ts: 'Valve leyi lawulaka ku famba ka mati—yi pfala loko ku titimela yi tlhela yi pfula loko injini yi hisa.',
                af: 'Termostaat—hittebeheerde klep wat vloei na die verkoeler toemaak tot die enjin bedryfstemperatuur bereik.'
              }
            },
            {
              term: 'Water Separator (Diesel Filter)',
              englishExplanation: 'Fine diesel fuel trap that captures condensed water droplets before they reach and destroy high-pressure injectors.',
              homeExplanations: {
                zu: 'Isihlungi se-diesel esibamba amanzi ngaphambi kokuba angene emajektheni abizayo.',
                ts: 'Filter ya diesel leyi khomaka mati emahlweni ko va ma onha ti-injector ta mali ya le henhla.',
                af: 'Waterskeier-brandstoffilter wat waterdruppels uit diesel vang voor dit inspuiters beskadig.'
              }
            },
            {
              term: 'Common Rail (CRD)',
              englishExplanation: 'Modern diesel system holding ultra-high fuel pressure in one manifold rail shared across electronically timed injectors.',
              homeExplanations: {
                zu: 'Uhlelo olusha lwe-diesel olugcina ingcindezi ephezulu kupayipi elilodwa elondla wonke ama-injector nge-ECU.',
                ts: 'Ndlela ya manguva lawa ya diesel leyi khomaka ntshikelelo wa le henhla eka pipe yin’we ya ti-injector.',
                af: 'Common Rail—moderne dieselstelsel met ’n gemeenskaplike hoëdrukpyp na elektronies beheerde inspuiters.'
              }
            }
          ],
          toolsNeeded: [
            'Cooling System Pressure Tester & Expansion Tank Funnel',
            'Infrared Thermometer or Scan-Tool Coolant Temp Reader',
            'Diesel Water-Trap Drain Cup & Fuel Pressure Safety Spec Sheet',
            'Safety Goggles, Thick Cloth & Inspection Torch'
          ],
          safetyWarning:
            'NEVER open a hot radiator or expansion cap directly under pressure (flash-steam scalding hazard), and keep hands, tools, and clothes clear of electric cooling fans that can switch on even with ignition off.',
          practicalTask: {
            title: 'Trace Cooling Hoses & Test Thermostat Opening Behaviour',
            steps: [
              'On a cool engine, identify the top radiator hose, bottom radiator hose, thermostat housing, water pump, and coolant bypass pipe.',
              'Start the engine safely and carefully feel top vs bottom hose temperatures as it warms—notice top stays cooler until thermostat opens.',
              'Locate the diesel water-trap drain cock or petrol fuel rail pressure test port.'
            ],
            safetyCheck: 'Keep fingers, hair, and loose clothes far away from spinning belts and electric cooling fans that can switch on unexpectedly!',
            expectedOutcome: 'Accurate identification of thermostat transition and fuel pressure layout.'
          },
          quiz: [
            {
              id: 'md-q-6-1',
              question: 'Why must a mechanic NEVER permanently remove a vehicle Thermostat to "solve" overheating?',
              options: [
                'Removing it makes the starter turn backwards',
                'The engine runs too cold, increasing cylinder wear, fuel waste, and oil sludge',
                'Brake fluid boils inside the sump',
                'It doubles turbo pressure'
              ],
              correctIndex: 1,
              explanation: 'A working thermostat maintains optimum ~88°C operating heat; overheating has another root cause (blocked radiator, airlock, faulty cap, or head gasket).'
            },
            {
              id: 'md-q-6-2',
              question: 'How does a healthy Radiator Pressure Cap help prevent coolant boil-over?',
              options: [
                'By pumping cold air into the oil sump',
                'By maintaining ~1 bar system pressure, raising coolant boiling point above 120°C',
                'By blocking all water pump rotation',
                'By turning water into diesel'
              ],
              correctIndex: 1,
              explanation: 'Increasing pressure raises the boiling temperature of water/coolant.'
            },
            {
              id: 'md-q-6-3',
              question: 'Why do diesel bakkies fit a Water Separator sensor/drain beneath the fuel filter?',
              options: [
                'Water boosts diesel horsepower',
                'Even tiny water droplets flash to steam inside 2,000 bar injectors and cause rust/seizure',
                'Water lubricates pistons better than oil',
                'To top up the windscreen washer bottle'
              ],
              correctIndex: 1,
              explanation: 'Water ruins ultra-tight tolerances inside high-pressure diesel pumps and injectors.'
            },
            {
              id: 'md-q-6-4',
              question: 'What happens if an engine’s top radiator hose stays stone-cold while the temperature gauge climbs rapidly into the red?',
              options: [
                'The thermostat is likely stuck CLOSED (or there is a major coolant airlock/pump failure)',
                'The alternator is overcharging',
                'The air filter is missing',
                'The rear tyres are flat'
              ],
              correctIndex: 0,
              explanation: 'Hot coolant cannot enter the radiator because the thermostat stays shut or coolant is not circulating.'
            },
            {
              id: 'md-q-6-5',
              question: 'Why should you idle a hard-worked turbocharged diesel bakkie for 30–60 seconds before switching off?',
              options: [
                'To recharge the spare tyre',
                'To allow oil circulation to cool down the turbo bearing housing instead of coking oil inside',
                'To empty the diesel tank',
                'To test the horn'
              ],
              correctIndex: 1,
              explanation: 'Shutting off a red-hot turbo stops oil flow while heat soak bakes oil into carbon inside bearing journals.'
            }
          ]
        },
        {
          id: 'md-lesson-7',
          moduleId: 'mod-md-2',
          trackId: 'motor-diesel-mechanic',
          title: 'Fault Finding Basics',
          subtitle: 'Apply logical 5-step diagnostics: Cranks vs No-Crank, Battery load test, OBD2 fault codes, and Smoke colour clues.',
          durationMinutes: 20,
          readTime: '7 min read',
          content: {
            overview:
              'Good mechanics never guess and replace expensive parts blindly ("parts cannon"). Logical fault finding starts with listening to the customer, verifying simple basics (battery, fuses, fluids, fuel), reading OBD2 scan tool data properly, and interpreting visual clues like exhaust smoke colour.',
            keyTakeaways: [
              'First separate NO-CRANK (starter/battery/earth/immobiliser) from CRANK-NO-START (fuel, compression, spark/cam-crank sensor).',
              'Use a Multimeter on DC Volts: Healthy 12V battery reads ~12.6V resting, drops no lower than ~9.6–10V while cranking, and reads ~13.8–14.5V charging when running.',
              'Smoke colours give fast clues: Black = rich/unburnt fuel (air leak/blocked air/bad injector), Blue = burning engine oil, White thick steam = coolant entering combustion.'
            ],
            sections: [
              {
                heading: '1. No-Crank vs Crank-No-Start Decision Tree',
                body: 'If turning the key gives silence or rapid clicking: check battery resting voltage (12.6V good; <12.0V flat), loose/corroded battery clamps, burnt starter relay/fuse, or automatic gearbox neutral safety switch. If the engine cranks strongly yet refuses to fire: check Fuel (fuel rail pressure, fuse, primer), Spark/Compression, and Crankshaft/Camshaft position sensor signals via an OBD2 diagnostic scanner.',
                callout: {
                  type: 'tip',
                  text: 'A battery showing 12.4V with zero load can still drop to 6V the instant you crank! Always check voltage WHILE cranking.'
                }
              },
              {
                heading: '2. Battery, Alternator & OBD2 Fault Code Logic',
                body: 'With the engine idling, a healthy alternator charges the battery at 13.8V–14.5V DC. If voltage stays at 12.2V while running, inspect belt tension, battery light wire, and alternator output. An OBD2 scanner reads Diagnostic Trouble Codes (DTCs)—e.g., P0335 (Crankshaft Sensor circuit)—remember a fault code points to a CIRCUIT or SYMPTOM, so always inspect wiring plugs and live data before condemning the part.',
                codeBlock: {
                  language: 'text',
                  filename: 'Smoke_Diagnostic_Guide.txt',
                  code: 'Exhaust Smoke | Primary Meaning\n--------------+-----------------------------------------------------\nBLACK Smoke   | Too much fuel / too little air (boost leak, bad injector, choked air filter)\nBLUE Smoke    | Engine oil burning (worn rings, valve stem seals, turbo oil seal)\nWHITE Steam   | Coolant in cylinder (blown head gasket, cracked head/EGR cooler)'
                }
              },
              {
                heading: '3. Listening for Mechanical Noises & Vacuum/Boost Leaks',
                body: 'Hissing under boost with black diesel smoke points to a split rubber intercooler hose. Rhythmic clicking on sharp turns points to an outer CV joint. Metallic knocking deep in the sump ("rod knock") indicates starved crank/big-end bearings—switch off immediately!'
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Mechanic Diagnostic Flow & Multimeter Voltage Benchmarks',
            subtitle: 'No-Crank vs Crank-No-Start branching, 12.6V / 14.2V checks, and exhaust smoke interpretation',
            labels: [
              'Resting Battery: ~12.6V | Cranking: >9.8V | Running: 13.8–14.5V',
              'No-Crank -> Battery, Earth Strap, Relay, Starter',
              'Crank-No-Start -> Fuel Pressure, Spark, Crank Sensor',
              'Smoke: Black (Rich/Air) | Blue (Oil) | White (Coolant)'
            ]
          },
          tradeTerms: [
            {
              term: 'OBD2 DTC (Diagnostic Trouble Code)',
              englishExplanation: 'Standardised alphanumeric error code (like P0301 Cylinder 1 Misfire) stored by the engine computer (ECU).',
              homeExplanations: {
                zu: 'Ikhodi yephutha evela kwikhompyutha yemoto (ECU) ekhomba ukuthi inkinga ingakuphi (isib. P0301).',
                ts: 'Khodi ya xihoxo leyi humaka eka khompyutara ya movha (ECU) ku komba laha ku nga na xiphiqo.',
                af: 'OBD2-foutkode—gestandaardiseerde kode (bv. P0301) deur die ECU gestoor om ’n stelselprobleem aan te dui.'
              }
            },
            {
              term: 'Voltage Drop Test',
              englishExplanation: 'Measuring battery or earth cable voltage while cranking or under load to catch hidden resistance or bad clamps.',
              homeExplanations: {
                zu: 'Ukuhlola amandla kagesi ngesikhathi injini idunyiswa ukuze kutholakale izintambo ezigqwalile noma ibhethri elibuthakathaka.',
                ts: 'Ku pima matimba ya gezi hi nkarhi wa ku starta ku vona leswaku batiri kumbe ti-earth cable ti kahle.',
                af: 'Spanningsvaltoets—meet spanning onder las om swak kabels of gekorrodeerde grondverbindings raak te sien.'
              }
            },
            {
              term: 'Intercooler Hose Leak',
              englishExplanation: 'Split or loose turbo boost pipe letting pressurised air escape, causing loss of power and black diesel smoke.',
              homeExplanations: {
                zu: 'Ukuqhuma noma ukuvuza kwepayipi lomoya we-turbo okwenza imoto iphelelwe amandla ikhiphe intuthu emnyama.',
                ts: 'Ku boxeka ka pipe ya moya wa turbo leyi endlaka movha wu lahlekeriwa hi matimba wu humesa musi wa ntima.',
                af: 'Tussenkoeler-pyplek—geskeurde turbopyppie wat lugdruk verloor en swart rook veroorsaak.'
              }
            }
          ],
          toolsNeeded: [
            'Digital Multimeter (DC Volts & Ohms)',
            'OBD2 Diagnostic Scan Tool & Test Light / Logic Probe',
            'Battery Load Tester & Wiring Diagram',
            'Insulated Safety Gloves & Safety Glasses'
          ],
          safetyWarning:
            'Keep multimeter test leads and clothing well clear of rotating alternator pulleys and cooling fans while taking charging voltage measurements on a running engine.',
          practicalTask: {
            title: '3-Point Multimeter Battery & Charging Diagnostic',
            steps: [
              'Set multimeter to DC Volts (20V range) and record resting battery voltage with ignition OFF (target ~12.6V).',
              'Watch the meter reading while an assistant cranks the engine (verify voltage stays above ~9.6–10V).',
              'Measure voltage at battery terminals with engine idling and headlights ON (confirm alternator charges ~13.8–14.5V).'
            ],
            safetyCheck: 'Keep multimeter test leads clear of engine cooling fans and serpentine belts while running.',
            expectedOutcome: 'Verified battery health and alternator output without unnecessary part replacement.'
          },
          quiz: [
            {
              id: 'md-q-7-1',
              question: 'A healthy 12V battery with the engine running at idle should show what charging voltage across its terminals?',
              options: [
                '10.5V DC',
                '12.0V DC',
                '13.8V to 14.5V DC',
                '24.0V DC'
              ],
              correctIndex: 2,
              explanation: 'A working 12V alternator regulates charging output between 13.8V and 14.5V.'
            },
            {
              id: 'md-q-7-2',
              question: 'Persistent BLUE smoke from a warm engine exhaust pipe usually indicates:',
              options: [
                'Engine oil entering and burning inside the combustion chamber',
                'Perfect fuel economy',
                'Coolant boiling in the heater core',
                'A blown headlight bulb'
              ],
              correctIndex: 0,
              explanation: 'Blue smoke points to worn piston rings, valve stem seals, or leaking turbo oil seals.'
            },
            {
              id: 'md-q-7-3',
              question: 'A diesel bakkie loses power uphill, hisses under acceleration, and blows heavy BLACK smoke. What is a prime suspect?',
              options: [
                'Worn rear brake shoes',
                'A split turbo/intercooler boost hose leaking compressed air (rich combustion)',
                'Empty windscreen washer tank',
                'Faulty seat belt switch'
              ],
              correctIndex: 1,
              explanation: 'Escaping boost air leaves too little oxygen for the injected diesel, producing black soot.'
            },
            {
              id: 'md-q-7-4',
              question: 'Why must you test battery voltage WHILE cranking rather than only checking resting voltage?',
              options: [
                'Resting voltage only changes in winter',
                'A dying battery can show 12.4V unloaded yet collapse below 8V under heavy starter load',
                'It resets the odometer',
                'Cranking clears the radiator'
              ],
              correctIndex: 1,
              explanation: 'High internal resistance only shows up under high-amp cranking load.'
            },
            {
              id: 'md-q-7-5',
              question: 'When an OBD2 scanner displays code P0335 (Crankshaft Position Sensor Circuit), what should a mechanic do first?',
              options: [
                'Replace the entire engine block immediately',
                'Inspect the sensor connector, wiring harness, and live RPM signal before replacing parts',
                'Drain all gearbox oil',
                'Overfill the radiator'
              ],
              correctIndex: 1,
              explanation: 'Many DTCs are caused by chafed wires, corroded plugs, or rodent damage—verify wiring before buying parts.'
            }
          ]
        },
        {
          id: 'md-lesson-8',
          moduleId: 'mod-md-2',
          trackId: 'motor-diesel-mechanic',
          title: 'Bakkie Service Checks and Interview Questions',
          subtitle: 'Master a complete 4x4/commercial bakkie service bay checklist (diff, transfer case, grease nipples) and trade interviews.',
          durationMinutes: 22,
          readTime: '8 min read',
          content: {
            overview:
              'South African workshops service thousands of commercial bakkies (Hilux, Ranger, Isuzu, NP300) operating on gravel roads, farms, and construction sites. Knowing drivetrain fluid checks (propshaft U-joints, differential oil, drum brakes, fuel-water traps) and answering apprentice interview questions clearly gets you hired.',
            keyTakeaways: [
              'Always loosen the Differential / Gearbox FILLER plug BEFORE removing the DRAIN plug—so you never drain an axle you cannot refill!',
              'Bakkies working on dust and mud need regular propshaft U-joint greasing, wheel bearing play checks, rear leaf-spring U-bolt torque checks, and air filter inspections.',
              'Trade interviews test safety habits, tool knowledge, 4-stroke cycle clarity, and honest workshop integrity.'
            ],
            sections: [
              {
                heading: '1. South African Bakkie Drivetrain & Chassis Service Checks',
                body: 'Beyond engine oil & filters, commercial bakkies require checking Propshaft Universal Joints (U-joints) and centre bearing rubber for play, pumping EP2 grease into grease nipples where fitted, checking Rear Differential & Transfer Case oil (remember: FILLER plug first!), checking rear drum brakes for mud buildup, and inspecting leaf-spring shackles and U-bolts.',
                callout: {
                  type: 'warning',
                  text: 'GOLDEN RULE OF DIFFS & GEARBOXES: Always crack loose the top FILLER plug BEFORE loosening the bottom DRAIN plug. If the filler plug is seized shut, you do not want an empty dry axle!'
                }
              },
              {
                heading: '2. Practical Workshop Bay Test Preparation',
                body: 'Foremen watch how you handle tools during a practical test: Do you keep nuts/bolts organised in a magnetic tray? Do you chock wheels and fit trestles automatically? Do you wipe spills immediately and torque wheel nuts to spec rather than blasting them with an impact gun?'
              },
              {
                heading: '3. Top 5 Motor/Diesel Mechanic Interview Questions & Winning Answers',
                body: 'Practise clear, structured answers:\n1) "Tell us the 4 strokes of an engine and what the valves do in each."\n2) "What is the key difference between a petrol engine and a diesel engine?"\n3) "Why should you undo the diff filler plug before the drain plug?"\n4) "What voltage do you expect resting vs charging on a healthy 12V bakkie?"\n5) "What safety steps do you take before working under a bakkie?"',
                codeBlock: {
                  language: 'text',
                  filename: 'Bakkie_Workshop_Checklist.txt',
                  code: '[ ] Chocks + Rated Trestles + Negative Battery Safe\n[ ] Engine Oil + New Filter (Old O-Ring Checked) + Sump Washer\n[ ] Air Filter + Diesel Water Trap Primed\n[ ] Diff / Gearbox: Loosen FILLER Plug BEFORE Drain Plug\n[ ] Propshaft U-Joints, Leaf Spring U-Bolts & Rear Drums Checked\n[ ] Wheel Nuts Torqued in Star Pattern + Road Test Verified'
                }
              }
            ]
          },
          diagramPlaceholder: {
            title: 'Complete Bakkie Underbody Service & Trade Interview Map',
            subtitle: 'Propshaft U-joints, rear diff filler-before-drain sequence, leaf spring U-bolts, and diagnostic sign-off',
            labels: [
              '1. Loosen Diff/Gearbox FILLER Plug FIRST',
              '2. Propshaft U-Joints & Grease Nipples',
              '3. Leaf-Spring U-Bolts & Rear Brake Shoes',
              '4. Star-Pattern Wheel Torque & Check Sheet Sign-Off'
            ]
          },
          tradeTerms: [
            {
              term: 'Propshaft U-Joint (Universal Joint)',
              englishExplanation: 'Cross-shaped pivoting joint on the driveshaft transferring rotation from gearbox to the rear differential over suspension bumps.',
              homeExplanations: {
                zu: 'Ijoyinti lesiphambano ku-propshaft elidlulisa amandla ukusuka ku-gearbox aye esondweni langemuva.',
                ts: 'Joint ya xihambano eka propshaft leyi hundzisaka matimba ku suka eka gearbox ku ya eka differential.',
                af: 'Kruiskoppeling—draaipunt op die dryfas wat krag na die ewenaar oor oneffe paaie oordra.'
              }
            },
            {
              term: 'Differential (Diff)',
              englishExplanation: 'Rear or front axle gear unit splitting driveshaft power to left and right wheels while allowing different speeds in turns.',
              homeExplanations: {
                zu: 'Ibhokisi lamagiya phakathi kwamasondo angemuva elihlukanisa amandla ukuze imoto ijike kahle emakhoneni.',
                ts: 'Bokisi ra ma-gear exikarhi ka mavhilwa ya le ndzhaku leri hambanisaka matimba loko movha wu jika.',
                af: 'Ewenaar—asratkas wat krag na linker- en regterwiele verdeel vir verskillende draaispoed in draaie.'
              }
            },
            {
              term: 'Leaf-Spring U-Bolt',
              englishExplanation: 'Heavy U-shaped high-tensile bolts clamping a bakkie rear axle securely onto the leaf spring pack.',
              homeExplanations: {
                zu: 'Amabhawudi aqinile amise okuka-U abamba i-axle yangemuva kwi-bakkie phezu kwama-leaf springs.',
                ts: 'Ti-bolt ta matimba ta xivumbeko xa U leti khomaka axle ya le ndzhaku eka leaf springs.',
                af: 'Veer-U-bout—swaar U-vormige bout wat die agteras stewig aan die bladvere vasklem.'
              }
            }
          ],
          toolsNeeded: [
            'Rated Trestles / Engaged Two-Post Lift Safety Latches',
            'Socket Set, Torque Wrench & EP2 Grease Gun',
            'Tyre Tread Depth Gauge & Service Job Card Checklist',
            'Oil Catch Pan & Shop Towels'
          ],
          safetyWarning:
            'ALWAYS loosen the top FILLER plug BEFORE removing the bottom DRAIN plug on differentials and gearboxes, and ensure two-post hoist mechanical safety locks are seated before walking underneath.',
          practicalTask: {
            title: 'Mock 20-Minute Bakkie Pre-Delivery Inspection & Interview',
            steps: [
              'Walk under a safely lifted bakkie (on 4 trestles or a hoist) and inspect diff plugs, propshaft U-joint play, shock seals, and fuel/brake lines.',
              'Organise all sockets back into the rail cleanly and fill out a simulated service job card noting fluid levels and tyre tread depths.',
              'Answer all 5 sample workshop interview questions out loud in under 4 minutes.'
            ],
            safetyCheck: 'Always verify hoist safety locks are engaged onto mechanical latches before walking underneath.',
            expectedOutcome: 'Confident bakkie servicing workflow and clear readiness for Motor/Diesel Mechanic apprenticeships.'
          },
          quiz: [
            {
              id: 'md-q-8-1',
              question: 'Why must you ALWAYS loosen the top FILLER plug before removing the bottom DRAIN plug on a gearbox or differential?',
              options: [
                'To let oil heat up faster',
                'So you confirm you can actually refill the unit before draining all the oil out',
                'To tighten the wheel bearings',
                'Because filler plugs are left-hand thread'
              ],
              correctIndex: 1,
              explanation: 'If a filler plug rounds off or seizes after you already drained the oil, the bakkie is stranded with a dry diff.'
            },
            {
              id: 'md-q-8-2',
              question: 'Heavy metallic clunking when shifting from Reverse to Drive on a bakkie commonly points to worn:',
              options: [
                'Propshaft U-joints (Universal Joints) or diff backlash',
                'Windscreen wiper blades',
                'Radiator antifreeze cap',
                'Glow plug timer'
              ],
              correctIndex: 0,
              explanation: 'Excessive play in worn cross-bearings of U-joints clunks sharply when drivetrain torque reverses.'
            },
            {
              id: 'md-q-8-3',
              question: 'Which statement proves genuine workshop professionalism during a practical trade interview test?',
              options: [
                'Blasting wheel nuts tight with the loudest air impact gun',
                'Using trestles automatically, keeping parts organised in a tray, torquing fasteners to spec, and wiping spills immediately',
                'Hiding broken bolts under silicone',
                'Skipping brake fluid checks to save 2 minutes'
              ],
              correctIndex: 1,
              explanation: 'Safety, cleanliness, accurate torque, and honesty define reliable mechanics.'
            },
            {
              id: 'md-q-8-4',
              question: 'What happens if rear leaf-spring U-bolts on a heavy-duty bakkie loosen over corrugated dirt roads?',
              options: [
                'The air conditioner runs colder',
                'The rear axle can shift or shear the centre pin, causing dangerous steering pull and driveline damage',
                'Battery voltage doubles',
                'Fuel octane increases'
              ],
              correctIndex: 1,
              explanation: 'Torque-checking leaf spring U-bolts keeps the rear axle square to the chassis.'
            },
            {
              id: 'md-q-8-5',
              question: 'In a job card sign-off, why should you always record tyre tread depth and brake pad mm remaining?',
              options: [
                'To guess the vehicle colour',
                'To give the customer measurable facts on safety items and when the next replacement is due',
                'To bypass wheel alignment',
                'To reduce oil viscosity'
              ],
              correctIndex: 1,
              explanation: 'Exact measurements build customer trust and document roadworthy status.'
            }
          ]
        }
      ]
    }
  ]
};
