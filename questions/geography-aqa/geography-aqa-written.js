/*
 * AQA A-Level Geography — Written / Short-Answer Question Bank
 * 10 questions per topic: 4 green + 4 amber + 2 red
 * tier: 'green' (state/identify 2-3 marks), 'amber' (explain/describe 4-5 marks), 'red' (evaluate/discuss 6-8 marks)
 * Student self-marks against model answer: Full / Partial / Missed
 * diagram: true on any question requiring students to draw/sketch/annotate diagrams, maps, graphs, cross-sections.
 */

const GEOGRAPHY_AQA_WRITTEN = {

  /* ─────────────────────────────────────────────────────────── 1.1 */
  '1.1': {
    green: [
      {
        q: 'State two inputs to a drainage basin water cycle.',
        marks: 2,
        marks_scheme: '1 mark: precipitation (rain/snow/sleet/hail). 1 mark: solar energy (drives evaporation/transpiration). Accept any two valid inputs (e.g. surface runoff from outside basin).',
        tier: 'green',
        modelAnswer: `• Precipitation — rain, snow, sleet, or hail entering the basin from the atmosphere (1).\n• Solar energy — drives evaporation and transpiration processes within the basin (1).`
      },
      {
        q: 'State two ways in which carbon is transferred from the atmosphere to the biosphere.',
        marks: 2,
        marks_scheme: '1 mark: photosynthesis (plants absorb CO₂). 1 mark: absorption by oceans / marine organisms using dissolved CO₂. Accept any two valid atmosphere→biosphere transfers.',
        tier: 'green',
        modelAnswer: `• Photosynthesis — plants absorb atmospheric CO₂ and convert it into organic compounds (1).\n• Absorption by the oceans — dissolved CO₂ is used by marine organisms (1).`
      },
      {
        q: 'Identify three stores in the water cycle.',
        marks: 3,
        marks_scheme: '1 mark each for any three valid stores: oceans, ice sheets/glaciers, groundwater, atmosphere, soil moisture, vegetation, rivers/lakes.',
        tier: 'green',
        modelAnswer: `• Oceans — the largest store of water on Earth (1).\n• Ice sheets and glaciers — the largest store of freshwater (1).\n• Groundwater — water stored in pores and cracks in rock below the water table (1).\n(Also accept: atmosphere, soil moisture, vegetation, rivers/lakes.)`
      },
      {
        q: 'State what is meant by a positive feedback loop, with an example from the carbon cycle.',
        marks: 2,
        marks_scheme: '1 mark: initial change triggers further change in the same direction (amplifying). 1 mark: valid example, e.g. warming thaws permafrost → releases methane → further warming.',
        tier: 'green',
        modelAnswer: `A positive feedback loop is where an initial change triggers further change in the same direction (1). Example: rising temperatures thaw permafrost, releasing methane, which causes further warming (1).`
      },
    ],
    amber: [
      {
        q: 'Explain how deforestation affects both the water and carbon cycles in a tropical drainage basin.',
        marks: 4,
        marks_scheme: '1 mark: reduced interception → increased surface runoff / reduced infiltration. 1 mark: reduced transpiration → less water returned to atmosphere. 1 mark: carbon release from burning/decomposition of trees. 1 mark: loss of carbon sink reduces CO₂ absorption.',
        tier: 'amber',
        modelAnswer: `• Reduced interception — without the canopy, more rain reaches the ground directly, increasing surface runoff and reducing infiltration (1).\n• Reduced transpiration — fewer trees mean less water returned to the atmosphere, potentially reducing local rainfall (1).\n• Carbon release — burning or decomposition of felled trees releases stored carbon into the atmosphere as CO₂ (1).\n• Loss of carbon sink — the forest no longer absorbs CO₂ through photosynthesis, increasing atmospheric concentrations (1).`
      },
      {
        q: 'Describe and explain the shape of a storm hydrograph for an urbanised drainage basin.',
        marks: 4,
        marks_scheme: '1 mark: short lag time — impermeable surfaces speed runoff. 1 mark: steep rising limb — rapid transfer to channel. 1 mark: high peak discharge — most rainfall becomes surface runoff. 1 mark: steep falling limb — little groundwater storage to sustain baseflow.',
        tier: 'amber',
        diagram: true,
        modelAnswer: `• Short lag time — impermeable surfaces (tarmac, concrete) prevent infiltration, so water reaches the river quickly via surface runoff and drains (1).\n• Steep rising limb — rapid transfer of water means discharge increases quickly after rainfall (1).\n• High peak discharge — most rainfall becomes surface runoff rather than being stored, increasing the volume reaching the channel (1).\n• Steep falling/recession limb — little water is stored in the ground to sustain base flow, so discharge falls quickly after the storm (1).\n(Sketch should show a narrow, peaked hydrograph compared to a broader rural one.)`
      },
      {
        q: 'Explain the role of the oceans in the global carbon cycle.',
        marks: 4,
        marks_scheme: '1 mark: oceans are largest active carbon sink (~25-30% of anthropogenic CO₂). 1 mark: biological pump — phytoplankton photosynthesis using dissolved CO₂. 1 mark: thermohaline circulation transfers carbon to deep ocean for long-term storage. 1 mark: marine organisms form shells/skeletons → carbon stored in sedimentary rock.',
        tier: 'amber',
        modelAnswer: `• The oceans are the largest active carbon sink, absorbing approximately 25-30% of anthropogenic CO₂ emissions (1).\n• CO₂ dissolves in surface water and is used by phytoplankton in photosynthesis, forming the biological pump (1).\n• Thermohaline circulation transfers dissolved carbon to the deep ocean, storing it for centuries (1).\n• Marine organisms incorporate carbon into shells and skeletons; when they die, carbon settles to the ocean floor and may form sedimentary rock over geological time (1).`
      },
      {
        q: 'Explain how human activity has altered the balance of the global carbon cycle since industrialisation.',
        marks: 5,
        marks_scheme: '1 mark: burning fossil fuels releases geological carbon as CO₂. 1 mark: deforestation reduces biosphere sink and releases stored carbon. 1 mark: agriculture — methane from livestock/rice paddies, soil carbon from ploughing. 1 mark: cement production releases CO₂ from limestone. 1 mark: net result — CO₂ risen from ~280 ppm to 420+ ppm, driving climate change.',
        tier: 'amber',
        modelAnswer: `• Burning fossil fuels — transfers carbon from geological stores to the atmosphere as CO₂, at rates far exceeding natural processes (1).\n• Deforestation — reduces the capacity of the biosphere to absorb CO₂, while also releasing stored carbon through burning and decomposition (1).\n• Agriculture — rice paddies and livestock produce methane; ploughing releases soil carbon (1).\n• Cement production — releases CO₂ from heating limestone (1).\n• The net effect is a significant increase in atmospheric CO₂ from ~280 ppm pre-industrial to over 420 ppm, driving climate change (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the effectiveness of different strategies to manage the carbon cycle and reduce atmospheric CO₂.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced evaluation of multiple strategies with well-supported judgement on overall effectiveness. Level 2 (3-4 marks): explains strengths and/or weaknesses of strategies with some comparison. Level 1 (1-2 marks): describes strategies with limited evaluation. Credit: afforestation, CCS, renewable energy, international agreements, reduced consumption; limitations of each; conclusion that combination needed.',
        tier: 'red',
        modelAnswer: `• Afforestation — creates new carbon sinks but is limited by land availability, takes decades to mature, and is vulnerable to fire and disease (1).\n• Carbon capture and storage (CCS) — can reduce emissions from power stations but is expensive, energy-intensive, and not yet proven at scale (1).\n• Renewable energy transition — reduces fossil fuel emissions but faces challenges of intermittency, infrastructure costs, and political resistance (1).\n• International agreements (Paris Agreement) — set targets but enforcement is weak and compliance varies (1).\n• Reducing consumption — effective but politically difficult and requires global cooperation (1).\n• Conclusion: no single strategy is sufficient; a combination is needed, but the scale and urgency of the challenge mean current efforts are likely insufficient (1).`
      },
      {
        q: 'To what extent is the water cycle a closed system at the global scale? Discuss with reference to human impacts.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): nuanced discussion of closed vs open system distinction with specific human impacts and evaluative conclusion. Level 2 (3-4 marks): explains the closed/open system concept and gives relevant human impacts. Level 1 (1-2 marks): basic description of the water cycle or human impacts. Credit: global scale = closed (no water lost to space); basin scale = open; dams, abstraction, urbanisation, climate change altering store distribution.',
        tier: 'red',
        modelAnswer: `• At the global scale, the water cycle is considered closed because no significant water enters or leaves the Earth system — the total volume remains constant (1).\n• Energy from the sun drives transfers between stores (evaporation, precipitation), but the matter (water) stays within the system boundary (1).\n• However, human activities alter the distribution between stores — dams redistribute storage; abstraction depletes aquifers; urbanisation changes runoff patterns (1).\n• At the drainage basin scale, the system is open — water enters as precipitation and leaves as river discharge or evapotranspiration (1).\n• Climate change alters the balance of stores — ice melt transfers water from the cryosphere to the oceans, changing sea levels (1).\n• Conclusion: while technically closed globally (no water lost to space), human disruption of stores and flows means the cycle's behaviour is increasingly modified by anthropogenic activity (1).`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 1.2 */
  '1.2': {
    green: [
      {
        q: 'State three types of coastal erosion.',
        marks: 3,
        marks_scheme: '1 mark each for any three: hydraulic action (wave compression of air into cracks), abrasion (sediment scraping rock), attrition (sediment particles colliding), corrosion/solution (chemical dissolving).',
        tier: 'green',
        modelAnswer: `• Hydraulic action — the force of waves compressing air into rock cracks, widening them (1).\n• Abrasion — rocks carried by waves scraping against cliff faces and shore platforms (1).\n• Attrition — rocks carried by waves colliding with each other, becoming smaller and rounder (1).\n(Also accept: corrosion/solution — dissolving of rock by weak acids in seawater.)`
      },
      {
        q: 'State two differences between constructive and destructive waves.',
        marks: 2,
        marks_scheme: '1 mark: constructive = strong swash/weak backwash → deposition; destructive = weak swash/strong backwash → erosion. 1 mark: constructive = low, long, less frequent (6-8/min); destructive = tall, steep, more frequent (10-14/min).',
        tier: 'green',
        modelAnswer: `• Constructive waves have a strong swash and weak backwash, leading to net deposition; destructive waves have a weak swash and strong backwash, leading to net erosion (1).\n• Constructive waves are low, long, and less frequent (6-8 per minute); destructive waves are tall, steep, and more frequent (10-14 per minute) (1).`
      },
      {
        q: 'State what is meant by longshore drift.',
        marks: 2,
        marks_scheme: '1 mark: movement of sediment along a coastline. 1 mark: waves approach at angle (swash), backwash returns perpendicular under gravity → zigzag sediment movement.',
        tier: 'green',
        modelAnswer: `Longshore drift is the movement of sediment along a coastline (1). Waves approach at an angle determined by the prevailing wind, carrying sediment up the beach at that angle (swash), while backwash pulls material straight back down under gravity, resulting in a zigzag movement along the shore (1).`
      },
      {
        q: 'Identify two features of coastal deposition and state where they form.',
        marks: 2,
        marks_scheme: '1 mark each for any two feature + location pairs: spit (coastline changes direction, sediment extends into open water); bar (spit extends across bay); tombolo (spit connects island to mainland); beach (sheltered bay).',
        tier: 'green',
        modelAnswer: `• Spit — forms where the coastline changes direction; longshore drift continues to deposit sediment into open water (1).\n• Bar — forms when a spit grows across a bay, connecting two headlands and enclosing a lagoon (1).\n(Also accept: tombolo, beach, salt marsh.)`
      },
    ],
    amber: [
      {
        q: 'Explain the formation of caves, arches, stacks, and stumps from a headland.',
        marks: 4,
        marks_scheme: '1 mark: hydraulic action/abrasion attacks weaknesses → cave. 1 mark: cave erodes through headland → arch. 1 mark: arch roof collapses → stack. 1 mark: stack base eroded and collapses → stump (visible at low tide).',
        tier: 'amber',
        diagram: true,
        modelAnswer: `• Weaknesses (joints/faults) in the headland are attacked by hydraulic action and abrasion, forming a cave (1).\n• Continued erosion enlarges the cave until it breaks through the headland to form an arch (1).\n• The roof of the arch is undercut and weakened by erosion and weathering until it collapses, leaving an isolated column of rock — a stack (1).\n• The stack is further eroded at its base and eventually collapses to form a stump, visible only at low tide (1).\n(Diagram should show the sequence from headland → cave → arch → stack → stump.)`
      },
      {
        q: 'Explain why wave refraction concentrates erosion on headlands and deposition in bays.',
        marks: 4,
        marks_scheme: '1 mark: waves reach shallower water near headlands first. 1 mark: friction slows wave → bends/refracts around headland. 1 mark: energy concentrated on headland from multiple angles → increased erosion. 1 mark: energy spread over wider bay area → reduced power → deposition/beach.',
        tier: 'amber',
        modelAnswer: `• As waves approach an irregular coastline, they reach the shallower water near headlands first (1).\n• Friction with the seabed slows the wave, causing it to bend (refract) and wrap around the headland (1).\n• This concentrates wave energy on the headland from multiple angles, increasing erosion (1).\n• In the bays between headlands, wave energy is spread over a wider area, reducing its power and allowing deposition to occur, forming beaches (1).`
      },
      {
        q: 'Describe how a coastal sediment cell operates as a system.',
        marks: 4,
        marks_scheme: '1 mark: self-contained section where sediment movement is independent of adjacent cells. 1 mark: inputs — cliff erosion, river deposition, offshore sources. 1 mark: transfers — longshore drift, tidal currents, wind. 1 mark: outputs — deep-water deposition, landform storage; balance of inputs/outputs determines erosion or accretion.',
        tier: 'amber',
        modelAnswer: `• A sediment cell is a self-contained section of coast where sediment movement is largely independent of adjacent cells (1).\n• Inputs include sediment from cliff erosion, river deposition, and offshore sources (1).\n• Transfers include longshore drift, tidal currents, and wind transport moving sediment within the cell (1).\n• Outputs include sediment deposited in deep water, permanently stored in landforms, or lost to adjacent cells; the balance between inputs and outputs determines whether the coast is eroding or accreting (1).`
      },
      {
        q: 'Explain the factors that influence the rate of coastal cliff recession.',
        marks: 5,
        marks_scheme: '1 mark: rock type — weak rocks (clay) erode faster than resistant rocks (granite). 1 mark: geological structure — joints/faults provide weaknesses for erosion. 1 mark: wave energy — longer fetch/stronger winds increase erosion rates. 1 mark: sub-aerial processes — weathering and mass movement weaken cliffs. 1 mark: human activity — coastal defences, drainage, vegetation removal.',
        tier: 'amber',
        modelAnswer: `• Rock type — weak rocks like clay erode much faster than resistant rocks like granite (1).\n• Geological structure — joints, faults, and bedding planes provide weaknesses exploited by erosion (1).\n• Wave energy — longer fetch, stronger winds, and exposure to prevailing waves increase erosion rates (1).\n• Sub-aerial processes — weathering and mass movement weaken cliff faces, making them more vulnerable to wave attack (1).\n• Human activity — coastal defences, drainage, and vegetation removal can accelerate or reduce recession (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the advantages and disadvantages of hard and soft engineering approaches to coastal management.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced evaluation of both approaches with supported conclusion on integrated management. Level 2 (3-4 marks): explains advantages and disadvantages of each approach. Level 1 (1-2 marks): describes approaches with limited evaluation. Credit: sea walls (effective but costly, reflects energy); groynes (traps sediment but starves downdrift); beach nourishment (natural appearance but costly maintenance); managed retreat (sustainable but land loss/contentious).',
        tier: 'red',
        modelAnswer: `Hard engineering:\n• Sea walls provide effective protection but are expensive (£5000-10000/m), can be visually intrusive, and reflect wave energy (1).\n• Groynes trap sediment locally but starve downdrift areas of material, transferring the problem (1).\n• Rock armour absorbs wave energy but is expensive to transport and can be visually unattractive (1).\n\nSoft engineering:\n• Beach nourishment maintains natural appearance and tourism value but requires repeated replenishment and is costly over time (1).\n• Managed retreat works with natural processes and creates habitats but involves loss of land and is politically contentious for affected residents (1).\n• Conclusion: neither approach alone is ideal; integrated coastal zone management combining both, with consideration of the whole sediment cell, offers the most sustainable approach (1).`
      },
      {
        q: 'To what extent is climate change the greatest threat to UK coastal landscapes?',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): evaluates climate change against other threats with nuanced conclusion. Level 2 (3-4 marks): explains climate change threat and at least one other factor. Level 1 (1-2 marks): describes climate change impacts with limited comparison. Credit for: sea level rise, increased storm intensity, sub-aerial weathering; counter: geology as primary control, human development, hard engineering effects.',
        tier: 'red',
        modelAnswer: `Arguments for:\n• Sea level rise increases flood risk and accelerates cliff erosion by raising the base of wave attack (1).\n• Increased storm frequency and intensity may increase wave energy and damage from storm surges (1).\n• Changed precipitation patterns may increase sub-aerial weathering and mass movement on coastal cliffs (1).\n\nArguments against:\n• Geological factors (rock type and structure) have always been the primary control on coastal erosion rates (1).\n• Human activities (coastal development, sediment extraction, hard engineering) significantly alter natural coastal processes (1).\n• Conclusion: climate change is a significant and growing threat but operates alongside, and often exacerbates, existing geological and human factors — its relative importance varies along different stretches of coast (1).`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 1.3 */
  '1.3': {
    green: [
      {
        q: 'State two primary effects and two secondary effects of a volcanic eruption.',
        marks: 2,
        marks_scheme: '1 mark: any one valid primary effect (pyroclastic flows, lava flows, ash fall roof collapse). 1 mark: any one valid secondary effect (lahars, crop failure, respiratory illness, air travel disruption).',
        tier: 'green',
        modelAnswer: `Primary effects: pyroclastic flows destroying settlements; lava flows burying land; ash fall collapsing roofs (any 1 for 1 mark).\nSecondary effects: lahars from melting snow/ice mixing with ash; crop failure from ash covering farmland; respiratory illness from ash inhalation; disruption to air travel (any 1 for 1 mark).`
      },
      {
        q: 'State the difference between the focus and epicentre of an earthquake.',
        marks: 2,
        marks_scheme: '1 mark: focus = point within crust where earthquake originates / rock fractures. 1 mark: epicentre = point on surface directly above the focus / where shaking typically strongest.',
        tier: 'green',
        modelAnswer: `• The focus is the point within the Earth's crust where the earthquake originates — where rock fractures and energy is released (1).\n• The epicentre is the point on the Earth's surface directly above the focus — typically where shaking is strongest (1).`
      },
      {
        q: 'State three conditions necessary for the formation of a tropical cyclone.',
        marks: 3,
        marks_scheme: '1 mark each for any three: SST ≥26.5°C to ~60m depth; latitude >5° from equator (Coriolis effect); low wind shear in upper atmosphere; atmospheric instability; moist air; pre-existing low-pressure disturbance.',
        tier: 'green',
        modelAnswer: `• Sea surface temperatures of at least 26.5°C to a depth of ~60m to provide energy through evaporation (1).\n• Sufficient distance from the equator (typically >5° latitude) so that the Coriolis effect can cause rotation (1).\n• Low wind shear in the upper atmosphere to allow the storm structure to develop vertically (1).\n(Also accept: atmospheric instability, moist air, pre-existing low-pressure disturbance.)`
      },
      {
        q: 'State what is meant by the hazard risk equation.',
        marks: 2,
        marks_scheme: '1 mark: Risk = Hazard × Vulnerability ÷ Capacity to cope (correct formula). 1 mark: explanation — risk greater where hazards severe, populations vulnerable, and coping capacity low.',
        tier: 'green',
        modelAnswer: `Risk = Hazard × Vulnerability ÷ Capacity to cope (1). This means that risk is greater where hazards are severe, populations are vulnerable, and the ability to prepare and respond is limited (1).`
      },
    ],
    amber: [
      {
        q: 'Explain why a magnitude 7 earthquake may cause more deaths in a developing country than in a developed country.',
        marks: 4,
        marks_scheme: '1 mark: poor building quality — no earthquake-resistant codes → structural collapse. 1 mark: limited infrastructure — emergency services, hospitals, transport slow rescue. 1 mark: less preparedness — fewer early warning systems, drills, education. 1 mark: fewer economic resources for recovery and reconstruction.',
        tier: 'amber',
        modelAnswer: `• Building quality — developing countries may lack earthquake-resistant building codes, leading to structural collapse (1).\n• Infrastructure — limited emergency services, hospitals, and transport networks slow rescue and recovery (1).\n• Preparedness — less investment in education, early warning systems, and emergency drills means populations are less prepared (1).\n• Economic resources — fewer financial reserves for recovery and reconstruction prolong the disaster's impact (1).\n(Also accept: higher population density in vulnerable areas, corruption, governance issues.)`
      },
      {
        q: 'Explain how the Pressure and Release (PAR) model links vulnerability to disasters.',
        marks: 4,
        marks_scheme: '1 mark: disaster occurs when hazard impacts vulnerable people. 1 mark: root causes — poverty, inequality, poor governance create vulnerability. 1 mark: dynamic pressures — urbanisation, deforestation, population growth increase exposure. 1 mark: unsafe conditions — dangerous locations, fragile buildings, low income; hazard converts these into disaster.',
        tier: 'amber',
        modelAnswer: `• The PAR model shows that disasters occur when a natural hazard impacts vulnerable people (1).\n• Root causes — underlying political and economic structures (e.g. poverty, inequality, poor governance) create vulnerability (1).\n• Dynamic pressures — urbanisation, deforestation, population growth, and lack of training increase exposure (1).\n• Unsafe conditions — dangerous locations, fragile buildings, low income, and limited preparedness result from these pressures; when the hazard strikes, these conditions turn the event into a disaster (1).`
      },
      {
        q: 'Describe the characteristics and hazards associated with different types of plate boundary.',
        marks: 5,
        marks_scheme: '1 mark: constructive — plates diverge, basaltic magma, shield volcanoes, shallow earthquakes. 1 mark: destructive — subduction, explosive composite volcanoes, deep trenches, powerful earthquakes. 1 mark: collision — no subduction, fold mountains, no volcanism, shallow earthquakes. 1 mark: conservative — plates slide past, no volcanism, shallow powerful earthquakes (e.g. San Andreas). 1 mark: range of hazards named (earthquakes, tsunamis, pyroclastic flows, lahars, ash fall, lava flows).',
        tier: 'amber',
        diagram: true,
        modelAnswer: `• Constructive (divergent) — plates move apart; basaltic magma rises to fill the gap; produces shield volcanoes with effusive eruptions and shallow earthquakes (1).\n• Destructive (convergent) — oceanic plate subducts beneath continental; produces explosive composite volcanoes, deep ocean trenches, and powerful earthquakes at various depths (1).\n• Collision — two continental plates collide; no subduction, so no volcanism; produces fold mountains and powerful shallow earthquakes (1).\n• Conservative (transform) — plates slide past each other; no volcanism; produces shallow but powerful earthquakes (e.g. San Andreas Fault) (1).\n• Hazards: earthquakes, tsunamis, volcanic eruptions (pyroclastic flows, lahars, ash fall, lava flows) depending on boundary type (1).\n(Diagram should show cross-sections of at least two boundary types.)`
      },
      {
        q: 'Explain how monitoring and prediction can reduce the impact of volcanic eruptions.',
        marks: 4,
        marks_scheme: '1 mark: seismometers detect increased earthquakes indicating magma movement. 1 mark: tiltmeters/GPS measure ground deformation as magma chamber swells. 1 mark: gas monitoring detects SO₂/CO₂ increases preceding eruptions. 1 mark: data enables warnings and evacuation, reducing casualties (though timing/scale remain hard to predict).',
        tier: 'amber',
        modelAnswer: `• Seismometers detect increased earthquake activity beneath the volcano, indicating magma movement (1).\n• Tiltmeters and GPS measure ground deformation as the magma chamber swells (1).\n• Gas monitoring detects increases in SO₂ and CO₂ emissions, which often precede eruptions (1).\n• These data allow authorities to issue warnings and evacuate populations, reducing casualties — though the exact timing and scale of eruptions remain difficult to predict precisely (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the view that human factors are more important than physical factors in determining the impact of natural hazards.',
        marks: 8,
        marks_scheme: 'Level 3 (6-8 marks): evaluates both human and physical factors with comparative examples and supported judgement. Level 2 (3-5 marks): explains human and physical factors with some comparison. Level 1 (1-2 marks): describes factors with limited evaluation. Credit: human — development level, governance, preparedness; physical — magnitude, location, frequency; Haiti vs Christchurch comparison; hazard risk equation.',
        tier: 'red',
        modelAnswer: `Arguments for human factors being more important:\n• Development level — wealthier countries invest in resistant infrastructure, early warning systems, and emergency services, dramatically reducing deaths (1).\n• Governance — effective land-use planning, building codes, and corruption-free institutions reduce vulnerability (1).\n• Preparedness — education and training programmes mean populations respond effectively to warnings (1).\n\nArguments for physical factors:\n• Magnitude — extremely powerful events (e.g. 2011 Japan tsunami, magnitude 9) overwhelm even the best-prepared societies (1).\n• Location — proximity to population centres and depth of earthquake focus significantly affect impact (1).\n• Frequency — areas experiencing frequent hazards may develop resilience, while rare but catastrophic events catch populations off guard (1).\n\nConclusion:\n• Both factors interact — the 2010 Haiti earthquake (magnitude 7, ~230,000 deaths) vs the 2011 Christchurch earthquake (magnitude 6.3, 185 deaths) illustrates how human factors amplify or reduce physical impacts (1).\n• Neither set of factors can be considered in isolation; the hazard risk equation (Risk = Hazard × Vulnerability / Capacity) demonstrates their interdependence (1).`
      },
      {
        q: 'Discuss the extent to which it is possible to live safely in areas at risk from tectonic hazards.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced discussion of arguments for and against safe living with evaluative conclusion. Level 2 (3-4 marks): explains at least two arguments on each side. Level 1 (1-2 marks): describes hazards or mitigation with limited discussion. Credit: earthquake-resistant buildings, monitoring/evacuation, early warning systems; unpredictability of earthquakes, mega-events overwhelming defences, economic necessity forcing hazardous living.',
        tier: 'red',
        modelAnswer: `Arguments that safe living is possible:\n• Earthquake-resistant building design (base isolation, cross-bracing) significantly reduces structural collapse and deaths (1).\n• Monitoring technology allows volcanic eruptions to be forecast with increasing accuracy, enabling evacuation (1).\n• Education, drills, and early warning systems (e.g. Japan tsunami warning system) save lives (1).\n\nArguments that risk cannot be eliminated:\n• Earthquakes remain unpredictable in timing and precise location, limiting evacuation options (1).\n• Mega-events can overwhelm any preparation — the 2011 Japan tsunami breached flood defences designed for smaller events (1).\n• Many people live in hazardous areas out of economic necessity, cultural attachment, or lack of alternatives — the choice is not always rational or free (1).\n\n(Credit any well-supported evaluative conclusion.)`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 2.1 */
  '2.1': {
    green: [
      {
        q: 'State two differences between insider and outsider perspectives on a place.',
        marks: 2,
        marks_scheme: '1 mark: insiders have direct personal/emotional experience; outsiders experience secondarily through media or brief visits. 1 mark: insiders have nuanced knowledge; outsiders rely on stereotypes or simplified representations.',
        tier: 'green',
        modelAnswer: `• Insiders have direct, personal, everyday experience of a place and emotional attachment; outsiders experience it secondarily through media, books, or brief visits (1).\n• Insiders may have more nuanced and detailed knowledge; outsiders may rely on stereotypes or simplified representations (1).`
      },
      {
        q: 'State what is meant by "sense of place".',
        marks: 2,
        marks_scheme: '1 mark: subjective personal feelings/meanings/emotions associated with a location. 1 mark: shaped by personal experience, memory, culture, and physical characteristics of environment.',
        tier: 'green',
        modelAnswer: `Sense of place refers to the subjective, personal feelings, meanings, and emotions that individuals or communities associate with a particular location (1). It is shaped by personal experiences, memories, culture, and the physical characteristics of the environment (1).`
      },
      {
        q: 'Identify three factors that shape the identity of a place.',
        marks: 3,
        marks_scheme: '1 mark each for any three: physical geography (landscape/climate), socio-economic characteristics (employment/housing/services), cultural factors (ethnicity/religion/traditions), historical events, architecture, political governance, media representation, demographic profile.',
        tier: 'green',
        modelAnswer: `• Physical geography — landscape, climate, and natural features (1).\n• Socio-economic characteristics — employment, income levels, housing, and services (1).\n• Cultural factors — ethnicity, religion, traditions, and community networks (1).\n(Also accept: historical events, architecture, political governance, media representation, demographic profile.)`
      },
      {
        q: 'State two types of quantitative data and two types of qualitative data used in place studies.',
        marks: 2,
        marks_scheme: '1 mark: any two quantitative types (census data, house prices, unemployment rates, crime statistics). 1 mark: any two qualitative types (interviews, photographs, artistic representations, oral histories, diaries).',
        tier: 'green',
        modelAnswer: `Quantitative: census population data; average house prices; unemployment rates; crime statistics (any 2 for 1 mark).\nQualitative: interviews with residents; photographs; artistic representations; oral histories; personal diaries (any 2 for 1 mark).`
      },
    ],
    amber: [
      {
        q: 'Explain how gentrification changes the character and identity of an urban area.',
        marks: 4,
        marks_scheme: '1 mark: physical improvement — renovated buildings, new cafes/shops/galleries. 1 mark: demographic change — wealthier younger professionals move in. 1 mark: economic change — rising property values/rents may displace lower-income residents. 1 mark: cultural identity shift — from original (working-class/multicultural) character to more affluent identity.',
        tier: 'amber',
        modelAnswer: `• Physical improvement — buildings are renovated, new cafes, shops, and galleries open, changing the visual appearance of the area (1).\n• Demographic change — wealthier, often younger professionals move in, changing the social profile of the neighbourhood (1).\n• Economic change — property values and rents rise, potentially displacing lower-income residents who can no longer afford to live there (1).\n• Cultural identity shift — the area's character shifts from its original identity (e.g. working-class, multicultural) towards a more affluent one, which may be celebrated or contested by different groups (1).`
      },
      {
        q: 'Explain how media representations can create positive or negative perceptions of a place.',
        marks: 4,
        marks_scheme: '1 mark: positive coverage (culture/beauty/investment) attracts tourists and businesses. 1 mark: negative portrayals (crime/deprivation) stigmatise places and deter investment. 1 mark: social media amplifies representations rapidly. 1 mark: media is selective — gap between external perception and residents\' lived reality.',
        tier: 'amber',
        modelAnswer: `• Positive media coverage (e.g. highlighting cultural events, scenic beauty, investment) can attract tourists, businesses, and new residents, boosting the local economy (1).\n• Negative media portrayals (e.g. focusing on crime, deprivation, anti-social behaviour) can stigmatise places, discouraging investment and reinforcing stereotypes (1).\n• Social media amplifies representations — viral images or reviews can rapidly shift perceptions for better or worse (1).\n• Media representations are selective and may not reflect the lived reality of residents, creating a gap between external perception and internal experience (1).`
      },
      {
        q: 'Explain why different groups of people may have contrasting experiences of the same place.',
        marks: 5,
        marks_scheme: '1 mark: age — different priorities (nightlife vs safety/services). 1 mark: gender — differing safety perceptions and space use. 1 mark: ethnicity — racism or cultural community shapes attachment. 1 mark: socio-economic status — access to different services and living areas. 1 mark: length of residence — deep attachment vs excitement/alienation of newcomers.',
        tier: 'amber',
        modelAnswer: `• Age — younger people may value nightlife and entertainment; older people may prioritise quiet, safety, and services (1).\n• Gender — women may feel less safe in certain areas at night; men may use different spaces more frequently (1).\n• Ethnicity — ethnic minority groups may experience racism or find cultural community, shaping their attachment to a place differently (1).\n• Socio-economic status — wealthy residents access different services and live in different areas than those in deprivation, experiencing contrasting realities in the same city (1).\n• Length of residence — long-term residents have deep attachment and knowledge; newcomers may experience excitement or alienation (1).`
      },
      {
        q: 'Describe how globalisation has changed the character of a named or located place you have studied.',
        marks: 4,
        marks_scheme: '1 mark: economic — international investment, chain stores replacing independents, new employment patterns. 1 mark: cultural — increased ethnic diversity, new cuisines/languages visible in streetscape. 1 mark: physical — new buildings/infrastructure linked to global investment. 1 mark: social — migration altering demographic profile, new communities forming. Credit any valid named/located example.',
        tier: 'amber',
        modelAnswer: `(Credit any valid named/located example. Generic answer structure:)\n• Economic globalisation — international investment, chain stores replacing independent shops, new employment patterns (1).\n• Cultural globalisation — increased ethnic diversity, new cuisines, languages, and cultural practices visible in the streetscape (1).\n• Physical change — new buildings, infrastructure, or regeneration projects linked to global investment (1).\n• Social change — migration patterns altering demographic profile, new communities forming alongside existing ones (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the extent to which globalisation has created "placelessness" in the UK.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced evaluation of placelessness arguments with reference to theory and supported conclusion. Level 2 (3-4 marks): explains both arguments with some evidence. Level 1 (1-2 marks): describes impacts with limited evaluation. Credit: clone towns/standardised architecture (Relph); local resistance — markets, heritage, independents; Massey\'s progressive sense of place; distinctive local identities surviving.',
        tier: 'red',
        modelAnswer: `Arguments for placelessness:\n• Identical chain stores and branded environments on high streets across the UK create "clone towns" (1).\n• Standardised architecture, shopping centres, and commercial spaces reduce distinctiveness (1).\n• Edward Relph argued that mass culture and globalisation erode authentic sense of place (1).\n\nArguments against:\n• Local communities actively resist placelessness through markets, festivals, heritage conservation, and independent businesses (1).\n• Doreen Massey's "progressive sense of place" argues that global connections can enrich rather than destroy local identity (1).\n• Many places maintain strong distinctive identities rooted in history, landscape, accent, and local culture despite global influences (1).\n\n(Credit any well-supported evaluative conclusion.)`
      },
      {
        q: 'Discuss the extent to which quantitative data alone can accurately represent the character of a place.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): evaluates strengths and limitations of quantitative data with conclusion advocating mixed methods. Level 2 (3-4 marks): explains strengths and limitations with some comparison to qualitative. Level 1 (1-2 marks): describes quantitative data with limited evaluation. Credit: census objectivity, spatial analysis, replicability; cannot capture emotional/cultural dimensions; qualitative methods reveal lived experience and contested meanings.',
        tier: 'red',
        modelAnswer: `Strengths of quantitative data:\n• Census data provides objective, comparable information on population, employment, and housing (1).\n• Statistics enable spatial analysis, mapping, and identification of trends over time (1).\n• Quantitative data is replicable and can be statistically tested (1).\n\nLimitations:\n• Numbers cannot capture the emotional, cultural, and experiential dimensions of a place — the "feel" and "atmosphere" (1).\n• Qualitative methods (interviews, photographs, oral histories) reveal diverse lived experiences and contested meanings that statistics miss (1).\n• Conclusion: quantitative data provides an essential foundation but only gives a partial picture; combining it with qualitative approaches creates a more holistic and authentic understanding of place character (1).`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 2.2 */
  '2.2': {
    green: [
      {
        q: 'State two characteristics of the Central Business District (CBD).',
        marks: 2,
        marks_scheme: '1 mark: highest land values/building density with high-rise offices. 1 mark: major retail/commercial/entertainment functions with high pedestrian and traffic flows.',
        tier: 'green',
        modelAnswer: `• Highest land values and building density, with many high-rise buildings and offices (1).\n• Major retail, commercial, and entertainment functions, with high pedestrian and traffic flows during working hours (1).`
      },
      {
        q: 'State what is meant by the "urban heat island" effect.',
        marks: 2,
        marks_scheme: '1 mark: urban areas are significantly warmer than surrounding rural areas. 1 mark: caused by heat-absorbing surfaces, waste heat from vehicles/buildings, reduced vegetation, canyon effect trapping heat.',
        tier: 'green',
        modelAnswer: `The urban heat island effect is the phenomenon where urban areas are significantly warmer than surrounding rural areas (1). This is caused by heat-absorbing dark surfaces, heat released by vehicles, industry, and buildings, reduced vegetation, and the canyon effect of buildings trapping heat (1).`
      },
      {
        q: 'Identify three differences between brownfield and greenfield development sites.',
        marks: 3,
        marks_scheme: '1 mark: brownfield = previously developed; greenfield = not built on before. 1 mark: brownfield may need expensive decontamination; greenfield cheaper to prepare. 1 mark: brownfield reuses infrastructure and reduces sprawl; greenfield consumes countryside and increases car dependency.',
        tier: 'green',
        modelAnswer: `• Brownfield sites are previously developed land; greenfield sites have not been built on before (1).\n• Brownfield sites may require expensive decontamination; greenfield sites are generally cheaper to prepare (1).\n• Brownfield development reuses existing infrastructure and reduces urban sprawl; greenfield development consumes countryside and may increase car dependency (1).`
      },
      {
        q: 'State two causes of urban sprawl.',
        marks: 2,
        marks_scheme: '1 mark: population growth increasing housing demand (especially larger properties). 1 mark: improved transport (motorways/rail) making commuting from urban fringe viable. Accept: preference for suburban living, land availability, planning policy.',
        tier: 'green',
        modelAnswer: `• Population growth and increasing demand for housing, particularly larger properties with gardens (1).\n• Improved transport links (motorways, rail) making commuting from the urban fringe viable (1).\n(Also accept: preference for suburban living, land availability, planning policy.)`
      },
    ],
    amber: [
      {
        q: 'Explain how sustainable urban drainage systems (SUDS) can reduce flood risk in cities.',
        marks: 4,
        marks_scheme: '1 mark: permeable paving allows infiltration rather than runoff. 1 mark: green roofs absorb rainfall and slow runoff. 1 mark: swales/retention ponds store excess water and release slowly. 1 mark: mimic natural drainage, reducing peak flow and filtering pollutants.',
        tier: 'amber',
        modelAnswer: `• Permeable paving allows rainwater to infiltrate into the ground rather than running off impermeable surfaces (1).\n• Green roofs absorb rainfall, reducing and slowing runoff reaching drains and rivers (1).\n• Swales and retention ponds store excess water temporarily, releasing it slowly to prevent overwhelming drainage systems (1).\n• By mimicking natural drainage processes, SUDS reduce peak flow in urban rivers and drains, lowering flood risk while also filtering pollutants and creating habitats (1).`
      },
      {
        q: 'Explain how the Burgess and Hoyt models describe urban land use patterns.',
        marks: 4,
        marks_scheme: '1 mark: Burgess — concentric zones outward from CBD (transition, working-class, middle-class suburbs, commuter). 1 mark: Burgess assumes equal access; land values decrease with distance from CBD. 1 mark: Hoyt — sectors/wedges along transport routes; industry follows railways/rivers, high-income extends outward. 1 mark: both are simplifications; developed for early 20th-century cities; modern cities more varied and polycentric.',
        tier: 'amber',
        diagram: true,
        modelAnswer: `• Burgess concentric zone model — cities grow outward from the CBD in concentric rings: inner zone of transition (industry/poor housing), working-class housing, middle-class suburbs, and commuter zone (1).\n• This model assumes equal access in all directions and land values decreasing with distance from the CBD (1).\n• Hoyt sector model — land use develops in sectors (wedges) along transport routes rather than concentric rings; industry follows railways and rivers, while high-income housing extends along preferred routes (1).\n• Both models are simplifications of complex reality and were developed for early 20th-century US/UK cities; modern cities are more varied and polycentric (1).`
      },
      {
        q: 'Explain how urban regeneration can transform a post-industrial area.',
        marks: 5,
        marks_scheme: '1 mark: physical transformation — derelict factories converted to housing/offices/cultural venues. 1 mark: economic change — new industries (creative/tech/service) replace manufacturing. 1 mark: social improvement — better housing/public spaces/services. 1 mark: flagship projects attract investment and media attention. 1 mark: risk of gentrification displacing original communities / widening inequality.',
        tier: 'amber',
        modelAnswer: `• Physical transformation — derelict factories and warehouses are demolished or converted into new housing, offices, and cultural venues (1).\n• Economic change — new industries (creative, tech, service sector) replace manufacturing, creating different employment opportunities (1).\n• Social improvement — better housing, public spaces, and services can improve quality of life for residents (1).\n• Flagship projects — iconic buildings or developments (e.g. London Olympic Park, Salford Quays) attract investment and media attention (1).\n• However, regeneration can lead to gentrification, displacing original communities and widening inequality rather than addressing it (1).`
      },
      {
        q: 'Explain how urban areas can reduce their environmental impact through waste management strategies.',
        marks: 4,
        marks_scheme: '1 mark: recycling/composting reduces landfill volume and methane emissions. 1 mark: waste-to-energy incineration generates electricity and reduces landfill. 1 mark: reducing consumption/circular economy decreases total waste generation. 1 mark: improved collection, public education, and producer responsibility schemes increase recycling rates.',
        tier: 'amber',
        modelAnswer: `• Recycling and composting reduce the volume of waste sent to landfill, conserving resources and reducing methane emissions (1).\n• Waste-to-energy incineration can generate electricity while reducing landfill volume, though air pollution must be controlled (1).\n• Reducing consumption and promoting reuse through circular economy initiatives decreases total waste generation (1).\n• Improved collection systems, public education, and producer responsibility schemes (e.g. packaging levies) drive behaviour change and increase recycling rates (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the extent to which urban regeneration schemes in the UK have successfully reduced socio-economic inequality.',
        marks: 8,
        marks_scheme: 'Level 3 (6-8 marks): evaluates success and failure with named examples and supported judgement. Level 2 (3-5 marks): explains arguments for and against with some evidence. Level 1 (1-2 marks): describes regeneration with limited evaluation. Credit: improved environment, new jobs, flagship investment (Salford Quays, Docklands); job mismatch, gentrification displacing communities, spatial inequality, profit-driven development.',
        tier: 'red',
        modelAnswer: `Arguments for success:\n• Physical environments are improved — new housing, public spaces, and infrastructure replace derelict areas (1).\n• New employment opportunities are created in construction, retail, and service industries (1).\n• Flagship projects like Salford Quays and London Docklands have attracted billions in investment and thousands of jobs (1).\n\nArguments against:\n• Jobs created may not match the skills of existing residents, who may be displaced by rising property values (1).\n• Gentrification can widen inequality — new residents are often wealthier, while original communities are priced out (1).\n• Benefits may be concentrated spatially, with adjacent deprived areas seeing little improvement — a "trickle-down" effect often does not materialise (1).\n• Regeneration is often driven by property developers whose primary motive is profit, not equity (1).\n\nConclusion: regeneration improves physical environments but has a mixed record on inequality — without targeted social policies, it risks reinforcing rather than reducing deprivation (1).`
      },
      {
        q: 'Discuss whether sustainable urban living is achievable in major cities.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced discussion with named examples and evaluative conclusion. Level 2 (3-4 marks): explains arguments for and against with some evidence. Level 1 (1-2 marks): describes sustainable measures with limited discussion. Credit: green transport/compact design, green infrastructure, Freiburg/Curitiba examples; legacy infrastructure, growing populations, consumption-driven economic models.',
        tier: 'red',
        modelAnswer: `Arguments for achievability:\n• Green transport (cycling, electric buses, metro systems), compact design, and mixed-use development can significantly reduce emissions (1).\n• Green infrastructure (parks, green roofs, SUDS) manages water, reduces heat islands, and supports biodiversity (1).\n• Examples like Freiburg (Germany) and Curitiba (Brazil) demonstrate that sustainable design is possible with political will (1).\n\nArguments against:\n• Major cities face legacy infrastructure, car dependency, and political constraints that slow change (1).\n• Growing populations increase resource demand, waste, and congestion despite efficiency gains (1).\n• True sustainability may be incompatible with the consumption-driven economic models that underpin urban economies (1).\n\n(Credit any well-supported evaluative conclusion.)`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 2.3 */
  '2.3': {
    green: [
      {
        q: 'State two differences between Malthus and Boserup theories of population and resources.',
        marks: 2,
        marks_scheme: '1 mark: Malthus — population outstrips food supply → famine; Boserup — population growth stimulates innovation to increase food production. 1 mark: Malthus — resources are a fixed limit; Boserup — human ingenuity can expand the resource base.',
        tier: 'green',
        modelAnswer: `• Malthus argued that population grows faster than food supply, leading inevitably to famine and population checks; Boserup argued that population growth stimulates innovation to increase food production (1).\n• Malthus saw resources as a fixed limit; Boserup saw human ingenuity as capable of expanding the resource base (1).`
      },
      {
        q: 'State what is meant by "carrying capacity".',
        marks: 2,
        marks_scheme: '1 mark: maximum population an environment can sustain indefinitely. 1 mark: determined by available resources, technology, and waste-absorbing capacity.',
        tier: 'green',
        modelAnswer: `Carrying capacity is the maximum population that an environment or area can sustain indefinitely (1) given the available resources, technology, and waste-absorbing capacity (1).`
      },
      {
        q: 'Identify three characteristics of Stage 1 of the Demographic Transition Model.',
        marks: 3,
        marks_scheme: '1 mark: high birth rate (lack of contraception, high infant mortality, child labour). 1 mark: high death rate (disease, famine, poor sanitation, lack of medical care). 1 mark: low and fluctuating total population (births and deaths roughly balance).',
        tier: 'green',
        modelAnswer: `• High birth rate — due to lack of contraception, high infant mortality, and need for child labour (1).\n• High death rate — due to disease, famine, poor sanitation, and lack of medical care (1).\n• Low and fluctuating total population — births and deaths roughly balance with occasional crises (1).`
      },
      {
        q: 'State what is meant by the "dependency ratio".',
        marks: 2,
        marks_scheme: '1 mark: proportion of non-working-age population (under 15 and over 65) relative to working-age (15-64). 1 mark: high ratio = fewer workers supporting more dependents → pressure on services and economy.',
        tier: 'green',
        modelAnswer: `The dependency ratio is the proportion of the population that is not of working age (under 15 and over 65) relative to the working-age population (15-64) (1). A high ratio means fewer workers supporting more dependents, putting pressure on services and the economy (1).`
      },
    ],
    amber: [
      {
        q: 'Explain how population growth affects food security in developing countries.',
        marks: 4,
        marks_scheme: '1 mark: increased demand strains agricultural systems already at capacity. 1 mark: land pressure → expansion into marginal lands → deforestation and soil degradation. 1 mark: water stress — irrigation depletes aquifers and rivers. 1 mark: lack of capital to invest in technology, storage, and distribution infrastructure.',
        tier: 'amber',
        modelAnswer: `• Increased demand — more people require more food, straining agricultural systems that may already be at capacity (1).\n• Land pressure — population growth drives expansion into marginal lands, leading to deforestation, soil degradation, and reduced long-term productivity (1).\n• Water stress — growing populations increase demand for irrigation, depleting aquifers and rivers (1).\n• Economic constraints — developing countries may lack the capital to invest in agricultural technology, storage, and distribution infrastructure needed to feed growing populations (1).`
      },
      {
        q: 'Explain the causes and consequences of an ageing population in a developed country.',
        marks: 5,
        marks_scheme: '1 mark: declining birth rates (contraception, career focus, high living costs). 1 mark: increasing life expectancy (better healthcare, nutrition, living standards). 1 mark: increased healthcare/social care costs. 1 mark: higher pension costs with smaller working-age population funding more retirees. 1 mark: labour shortages reducing economic output (unless offset by immigration/automation/later retirement).',
        tier: 'amber',
        diagram: true,
        modelAnswer: `Causes:\n• Declining birth rates — due to contraception, career focus, and high living costs (1).\n• Increasing life expectancy — due to improved healthcare, nutrition, and living standards (1).\n(Population pyramid should show a narrow base and wide top.)\n\nConsequences:\n• Increased healthcare and social care costs — elderly populations require more medical services and residential care (1).\n• Higher pension costs — a smaller working-age population must fund a growing number of retirees (1).\n• Labour shortages — fewer workers may reduce economic output unless offset by immigration, automation, or raising the retirement age (1).`
      },
      {
        q: 'Explain how the ecological footprint measures the sustainability of human activity.',
        marks: 4,
        marks_scheme: '1 mark: area of biologically productive land/water required to produce resources consumed and absorb waste. 1 mark: compared against biocapacity (Earth\'s available productive area) to determine sustainability. 1 mark: if footprint exceeds biocapacity → living unsustainably, depleting natural capital. 1 mark: wealthy nations have much larger per-capita footprints, highlighting global inequality in resource consumption.',
        tier: 'amber',
        modelAnswer: `• The ecological footprint measures the area of biologically productive land and water required to produce the resources consumed and absorb the waste generated by a population (1).\n• It is compared against biocapacity — the Earth's available biological productive area — to determine sustainability (1).\n• If a population's ecological footprint exceeds available biocapacity, it is living unsustainably and depleting natural capital (1).\n• Wealthy nations typically have much larger per-capita footprints than developing nations, highlighting global inequality in resource consumption (1).`
      },
      {
        q: 'Explain the environmental consequences of intensive agriculture on the global carbon and water cycles.',
        marks: 4,
        marks_scheme: '1 mark: carbon emissions from machinery, fertiliser production, and livestock (CO₂, methane, nitrous oxide). 1 mark: soil carbon loss from ploughing exposing organic matter to oxidation. 1 mark: water cycle disruption — irrigation depletes rivers/aquifers; deforestation reduces transpiration. 1 mark: water pollution — fertiliser runoff (eutrophication), pesticides contaminate groundwater.',
        tier: 'amber',
        modelAnswer: `• Carbon emissions — machinery, fertiliser production, and livestock release significant greenhouse gases (CO₂, methane, nitrous oxide) (1).\n• Soil carbon loss — ploughing exposes soil organic matter to oxidation, releasing stored carbon (1).\n• Water cycle disruption — irrigation depletes rivers and aquifers; deforestation for farmland reduces transpiration and changes local rainfall patterns (1).\n• Water pollution — fertiliser runoff causes eutrophication, while pesticides contaminate groundwater and surface water (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the extent to which Malthusian theory remains relevant to understanding 21st-century population-resource challenges.',
        marks: 8,
        marks_scheme: 'Level 3 (6-8 marks): evaluates Malthus\'s relevance with evidence for and against, reaching a nuanced conclusion. Level 2 (3-5 marks): explains arguments for and against with some evidence. Level 1 (1-2 marks): describes Malthusian theory with limited evaluation. Credit: population growth, climate threats, water/soil limits (for); Green Revolution, demographic transition, distribution vs production (against); conclusion on environmental limits vs food production.',
        tier: 'red',
        modelAnswer: `Arguments for relevance:\n• Global population continues to grow (approaching 10 billion by 2050), increasing pressure on finite resources (1).\n• Climate change threatens food production, echoing Malthus's warnings about resource limits (1).\n• Water scarcity, soil degradation, and biodiversity loss suggest environmental limits are being approached (1).\n\nArguments against:\n• The Green Revolution and technological innovation have vastly increased food production, as Boserup predicted (1).\n• Global famine has not occurred on the scale Malthus predicted — distribution problems, not production, cause most food insecurity (1).\n• Demographic transition shows that birth rates fall with development, meaning population growth is slowing in most regions (1).\n\nConclusion:\n• Malthus underestimated human innovation but correctly identified that resources are finite — the question is whether technology can keep pace with consumption (1).\n• The concept is most relevant when considering environmental limits (climate, biodiversity) rather than food production alone (1).`
      },
      {
        q: 'Discuss whether population policies or technological solutions are more effective in addressing the population-resource balance.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced comparison of both approaches with supported conclusion. Level 2 (3-4 marks): explains both approaches with some evaluation. Level 1 (1-2 marks): describes one or both approaches with limited comparison. Credit: anti-natalist policies (ethical concerns), female education (most effective/ethical), slow demographic effect; GM crops/precision agriculture/renewables (expand resource base), addresses symptoms not causes, unintended environmental consequences.',
        tier: 'red',
        modelAnswer: `Population policies:\n• Anti-natalist policies (e.g. China's one-child policy) can reduce population growth but raise ethical concerns about reproductive rights and coercion (1).\n• Education and empowerment of women is the most effective and ethical way to reduce birth rates voluntarily (1).\n• Policies take decades to have a significant demographic effect (1).\n\nTechnological solutions:\n• GM crops, precision agriculture, desalination, and renewable energy can expand the resource base (1).\n• Technology addresses symptoms (production) rather than root causes (consumption and inequality) (1).\n• Technological solutions may have unintended environmental consequences (1).\n\n(Credit any well-supported evaluative conclusion comparing the two approaches.)`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 2.4 */
  '2.4': {
    green: [
      {
        q: 'State two differences between renewable and non-renewable energy resources.',
        marks: 2,
        marks_scheme: '1 mark: renewable (solar/wind/hydro) naturally replenished and inexhaustible; non-renewable (coal/oil/gas) finite and will be exhausted. 1 mark: renewables produce little/no greenhouse gases during operation; fossil fuels release significant CO₂ when burned.',
        tier: 'green',
        modelAnswer: `• Renewable resources (e.g. solar, wind, hydro) are naturally replenished and will not run out; non-renewable resources (e.g. coal, oil, gas) are finite and will eventually be exhausted (1).\n• Renewable resources generally produce little or no greenhouse gas emissions during operation; non-renewable fossil fuels release significant CO₂ when burned (1).`
      },
      {
        q: 'State what is meant by "energy security".',
        marks: 2,
        marks_scheme: '1 mark: uninterrupted availability of energy sources at an affordable price. 1 mark: reliable access to sufficient energy without excessive import dependence or vulnerability to supply disruptions.',
        tier: 'green',
        modelAnswer: `Energy security is the uninterrupted availability of energy sources at an affordable price (1). A country has energy security when it can reliably access sufficient energy to meet current and future demand without excessive dependence on imports or vulnerability to supply disruptions (1).`
      },
      {
        q: 'Identify three factors that affect the global distribution of water resources.',
        marks: 3,
        marks_scheme: '1 mark each for any three: climate (rainfall patterns — arid regions receive less); physical geography (mountains, aquifer geology, river systems); population/demand (high density increases demand); economic development; infrastructure; pollution; seasonal variation.',
        tier: 'green',
        modelAnswer: `• Climate — rainfall patterns determine water availability; arid regions receive far less precipitation (1).\n• Physical geography — mountains, aquifer geology, and river systems affect where water is stored and accessible (1).\n• Population and demand — high population density increases demand relative to supply (1).\n(Also accept: economic development, infrastructure, pollution, seasonal variation.)`
      },
      {
        q: 'State what is meant by "virtual water" and give one example.',
        marks: 2,
        marks_scheme: '1 mark: total volume of freshwater used to produce a good or service throughout its supply chain. 1 mark: valid example, e.g. 1 kg of beef ≈ 15,000 litres of virtual water.',
        tier: 'green',
        modelAnswer: `Virtual water is the total volume of freshwater used to produce a good or service throughout its supply chain (1). Example: producing 1 kg of beef requires approximately 15,000 litres of virtual water for feed crops, drinking water, and processing (1).`
      },
    ],
    amber: [
      {
        q: 'Explain how geopolitical factors affect energy security.',
        marks: 4,
        marks_scheme: '1 mark: concentration of supply in politically unstable regions (Middle East, Russia) creates supply risk. 1 mark: political tensions/sanctions/conflicts disrupt supply (e.g. EU moves to cut Russian gas imports post-2022). 1 mark: transit dependency through chokepoints (Strait of Hormuz) vulnerable to disruption. 1 mark: resource nationalism — governments restrict exports or nationalise industries.',
        tier: 'amber',
        modelAnswer: `• Concentration of supply — major oil and gas reserves are concentrated in politically unstable regions (Middle East, Russia), creating supply risk (1).\n• Political tensions — sanctions, conflicts, and trade disputes can disrupt supply or restrict access (e.g. the EU cutting Russian gas imports after 2022) (1).\n• Transit dependency — pipelines and shipping routes pass through chokepoints (e.g. Strait of Hormuz) that could be disrupted (1).\n• Resource nationalism — governments may restrict exports or nationalise energy industries, reducing availability for importing countries (1).`
      },
      {
        q: 'Explain the environmental impacts of fossil fuel extraction and use.',
        marks: 5,
        marks_scheme: '1 mark: climate change — burning releases CO₂/GHGs driving global warming. 1 mark: air pollution — particulates, SO₂, NOx cause respiratory disease and acid rain. 1 mark: water pollution — oil spills, fracking fluid, coal mine runoff pollute waterways. 1 mark: habitat destruction — mining/drilling/pipelines destroy ecosystems. 1 mark: landscape scarring from open-cast mining and extraction infrastructure.',
        tier: 'amber',
        modelAnswer: `• Climate change — burning fossil fuels releases CO₂ and other greenhouse gases, driving global warming (1).\n• Air pollution — combustion produces particulates, SO₂, and NOx, causing respiratory disease and acid rain (1).\n• Water pollution — oil spills, fracking fluid contamination, and coal mine runoff pollute waterways and groundwater (1).\n• Habitat destruction — mining, drilling, and pipeline construction destroy ecosystems and displace wildlife (1).\n• Landscape scarring — open-cast mining and oil extraction infrastructure permanently alter landscapes (1).`
      },
      {
        q: 'Explain the challenges facing the global transition from fossil fuels to renewable energy.',
        marks: 4,
        marks_scheme: '1 mark: intermittency — solar/wind weather-dependent; storage technology still developing and costly. 1 mark: infrastructure — existing grids/vehicles/heating designed for fossil fuels; transition requires massive investment. 1 mark: economic/political resistance — fossil fuel industries employ millions and have political influence. 1 mark: scale — global demand is enormous; renewables currently supply only a fraction.',
        tier: 'amber',
        modelAnswer: `• Intermittency — solar and wind energy are weather-dependent; large-scale storage technology is still developing and expensive (1).\n• Infrastructure — existing energy systems (grids, vehicles, heating) are designed around fossil fuels; transitioning requires massive investment (1).\n• Economic and political resistance — fossil fuel industries employ millions and have significant political influence; transition threatens jobs and profits (1).\n• Scale — global energy demand is enormous and growing; renewables currently supply only a fraction, making full replacement a multi-decade challenge (1).`
      },
      {
        q: 'Explain the concept of the "resource curse" with reference to a named example.',
        marks: 4,
        marks_scheme: '1 mark: resource-rich countries often experience slower growth, inequality, and weaker governance. 1 mark: resource revenue leads to corruption — elites capture wealth rather than investing in development. 1 mark: Dutch disease — resource sector crowds out other industries by inflating currency. 1 mark: named example, e.g. Nigeria — vast oil wealth but widespread poverty, corruption, Niger Delta environmental degradation.',
        tier: 'amber',
        modelAnswer: `• The resource curse (or paradox of plenty) describes how countries rich in natural resources often experience slower economic growth, greater inequality, and weaker governance (1).\n• Revenue from resource extraction can lead to corruption, as elites capture wealth rather than investing in development (1).\n• Resource wealth can cause "Dutch disease" — the resource sector crowds out other industries by inflating the currency, making exports uncompetitive (1).\n• Example: Nigeria — despite vast oil wealth, much of the population lives in poverty due to corruption, environmental degradation in the Niger Delta, and dependence on oil revenues with little economic diversification (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the extent to which renewable energy can achieve global energy security.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced evaluation with evidence and conclusion on diversified energy mix. Level 2 (3-4 marks): explains arguments for and against with some evidence. Level 1 (1-2 marks): describes renewables with limited evaluation. Credit: inexhaustible/domestic supply, falling costs, low emissions; intermittency/storage limitations, scale of transition, regions lacking renewable resources or investment capacity.',
        tier: 'red',
        modelAnswer: `Arguments for:\n• Renewables are inexhaustible and domestically available, reducing dependence on imports and geopolitical risk (1).\n• Costs have fallen dramatically — solar and wind are now cheaper than fossil fuels in many regions (1).\n• They produce negligible greenhouse gas emissions during operation, addressing climate change (1).\n\nArguments against:\n• Intermittency and storage challenges mean renewables alone cannot currently provide reliable baseload power (1).\n• The scale of transition required is enormous — existing infrastructure, political interests, and investment patterns create inertia (1).\n• Some regions lack suitable renewable resources or the economic capacity to invest in the transition (1).\n\n(Credit any well-supported evaluative conclusion acknowledging that a diversified energy mix is likely needed.)`
      },
      {
        q: 'Discuss whether resource scarcity will inevitably lead to conflict in the 21st century.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced discussion with examples and evaluative conclusion rejecting or qualifying inevitability. Level 2 (3-4 marks): explains arguments for and against with some evidence. Level 1 (1-2 marks): describes resource conflicts with limited discussion. Credit: water/energy/mineral competition intensifying, climate reducing availability, historical precedent; international cooperation/trade frameworks, technology reducing scarcity, peaceful negotiation examples (Mekong River Commission).',
        tier: 'red',
        modelAnswer: `Arguments for inevitable conflict:\n• Competition for water (e.g. Nile Basin, Middle East), energy, and minerals is intensifying as demand grows (1).\n• Climate change is reducing resource availability in already-stressed regions, increasing tensions (1).\n• Historical precedent — resource competition has contributed to many conflicts (1).\n\nArguments against:\n• International cooperation, trade agreements, and institutions (UN, WTO) provide frameworks for peaceful resource sharing (1).\n• Technology can reduce scarcity through efficiency, substitution, and new sources (e.g. desalination, renewables) (1).\n• Many resource-stressed regions have resolved disputes peacefully through negotiation (e.g. Mekong River Commission) (1).\n\n(Credit any well-supported evaluative conclusion.)`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 2.5 */
  '2.5': {
    green: [
      {
        q: 'State two dimensions of globalisation.',
        marks: 2,
        marks_scheme: '1 mark each for any two valid flows: capital (FDI, portfolio investment, remittances); labour (migration); products (goods); services (finance, tourism, offshored work); information (data, ideas, media).',
        tier: 'green',
        modelAnswer: `• Flows of capital — foreign direct investment, portfolio investment and remittances moving between countries (1).\n• Flows of labour — economic migrants, skilled professionals and seasonal workers moving between countries (1).\n(Also accept: products, services, information.)`
      },
      {
        q: 'State what is meant by a "transnational corporation".',
        marks: 2,
        marks_scheme: '1 mark: a firm that owns or controls operations in more than one country. 1 mark: typically with headquarters/R&D in one country and production, assembly or services in others.',
        tier: 'green',
        modelAnswer: `A transnational corporation is a firm that owns or controls production, service or research operations in more than one country (1). Typically its headquarters and research functions are located in a high-income country while manufacturing and assembly take place in lower-cost economies (1).`
      },
      {
        q: 'Identify three barriers that limit developing countries\' access to global markets.',
        marks: 3,
        marks_scheme: '1 mark each for any three: tariffs (with peaks on agriculture and textiles); tariff escalation; quotas and non-tariff barriers such as standards and certification; subsidies to HIC producers; common external tariffs of trade blocs; weak infrastructure or landlocked geography.',
        tier: 'green',
        modelAnswer: `• Tariffs — taxes on imports, with peaks concentrated on agricultural goods and textiles, which are exactly what many developing countries export (1).\n• Tariff escalation — duties rise with the level of processing, discouraging value-adding at source (1).\n• Non-tariff barriers — safety, labelling and sustainability standards that are costly for small producers to certify against (1).\n(Also accept: HIC subsidies, trade bloc external tariffs, weak infrastructure.)`
      },
      {
        q: 'State what is meant by the "global commons" and name two of them.',
        marks: 2,
        marks_scheme: '1 mark: resource domains lying outside the political reach of any single state, to which all nations have a legal right of access. 1 mark: any two of the high seas, the atmosphere, Antarctica, outer space.',
        tier: 'green',
        modelAnswer: `The global commons are resource domains that lie outside the political reach of any single state and to which all nations have a legal right of access (1). Two examples are Antarctica and the high seas (1).`
      },
    ],
    amber: [
      {
        q: 'Explain how the structure of a transnational corporation\'s supply chain affects the countries in which it operates.',
        marks: 4,
        marks_scheme: '1 mark: HQ/R&D concentrated in HICs so high-value functions and profit stay there. 1 mark: assembly located where labour costs are lower, creating employment. 1 mark: backward linkages to local suppliers generate a multiplier where sourced locally, but little benefit where components are imported. 1 mark: intra-firm transfers and transfer pricing shift declared profit to low-tax jurisdictions, or mobility — the TNC can relocate faster than host communities can adjust.',
        tier: 'amber',
        modelAnswer: `• Headquarters, design and research remain in high-income countries, so the highest-value functions and most of the profit are captured there (1).\n• Assembly is located where labour costs are lower, creating large-scale employment — Foxconn's Zhengzhou campus employs well over 100,000 workers at peak production (1).\n• Backward linkages to local component suppliers create a multiplier effect, but where components are imported the host country gains only wages (1).\n• Much of the resulting trade is intra-firm, and transfer pricing can shift declared profit into low-tax jurisdictions; TNCs are also highly mobile, as Apple's shift of assembly towards India and Vietnam since 2020 shows (1).`
      },
      {
        q: 'Explain why unequal flows within global systems can cause inequality as well as promote growth.',
        marks: 4,
        marks_scheme: '1 mark: FDI brings capital, jobs and technology. 1 mark: but investment is highly concentrated — the top 20 host economies took over 80% of global FDI in 2025. 1 mark: migration fills labour shortages and generates remittances (about $685bn to LMICs in 2024). 1 mark: but can strip origin countries of skilled workers (brain drain), and profits are often repatriated rather than reinvested.',
        tier: 'amber',
        modelAnswer: `• Foreign direct investment brings capital, employment and technology transfer to host economies (1).\n• However, it is highly concentrated: in 2025 the top 20 host economies attracted more than 80% of global FDI, and developing-economy inflows grew only 2% against 11% for developed economies (UNCTAD, 2026) (1).\n• Labour migration fills shortages in destination countries and generates remittances — around $685 billion to low- and middle-income countries in 2024, exceeding both FDI and aid (1).\n• But the same flow can strip origin countries of skilled workers, such as health professionals leaving sub-Saharan Africa for the UK and Gulf states, and TNC profits are frequently repatriated rather than reinvested (1).`
      },
      {
        q: 'Explain how the Antarctic Treaty System protects Antarctica as a global common.',
        marks: 5,
        marks_scheme: '1 mark: the 1959 Treaty reserves Antarctica for peaceful purposes and prohibits nuclear activity. 1 mark: Article IV freezes territorial claims, preventing sovereignty conflict. 1 mark: Article VII allows any Consultative Party to inspect any station or ship at any time without notice. 1 mark: the 1991 Madrid Protocol bans mineral resource activity other than research. 1 mark: CCAMLR manages Southern Ocean fisheries by an ecosystem approach and agreed the 1.55 million km² Ross Sea MPA.',
        tier: 'amber',
        modelAnswer: `• The 1959 Antarctic Treaty reserves the continent south of 60°S for peaceful purposes and prohibits nuclear explosions and radioactive waste disposal (1).\n• Article IV freezes all territorial claims — neither recognising nor denying the seven existing claims and barring new ones — which has prevented sovereignty conflict for over sixty years (1).\n• Article VII gives every Consultative Party the right to inspect any station, installation or ship at any time without advance notice, which is unusually strong enforcement for an international treaty (1).\n• The 1991 Madrid Protocol (in force 1998) designates Antarctica a natural reserve devoted to peace and science and prohibits any mineral resource activity other than scientific research (1).\n• CCAMLR (1980) manages Southern Ocean fishing using an ecosystem approach and agreed the Ross Sea region MPA in 2016 — at 1.55 million km² the largest marine protected area in the world (1).`
      },
      {
        q: 'Explain why the governance of the high seas changed in 2026, and why it was needed.',
        marks: 4,
        marks_scheme: '1 mark: the BBNJ (High Seas) Treaty entered into force on 17 January 2026 after reaching 60 ratifications in September 2025. 1 mark: UNCLOS gave rights over the high seas but created no mechanism for protected areas or environmental impact assessment there. 1 mark: the new agreement allows high-seas MPAs, requires EIA and shares benefits from marine genetic resources. 1 mark: about two-thirds of the ocean lies beyond national jurisdiction, so the 30% by 2030 protection target was unreachable without it.',
        tier: 'amber',
        modelAnswer: `• The Agreement on Marine Biodiversity of Areas Beyond National Jurisdiction (the High Seas Treaty) reached its 60-ratification threshold on 19 September 2025 and entered into force on 17 January 2026 (1).\n• It was needed because UNCLOS (1982) granted freedoms on the high seas but created no mechanism for establishing protected areas there, no requirement for environmental impact assessment, and no rules on sharing the benefits of marine genetic resources (1).\n• The new agreement provides all three, plus capacity-building and technology transfer for developing states (1).\n• Roughly two-thirds of the ocean lies beyond national jurisdiction, so the Kunming-Montreal target of protecting 30% of the ocean by 2030 could not have been met without a high-seas mechanism (1).`
      },
    ],
    red: [
      {
        q: 'Assess the effectiveness of global governance in managing the global commons.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced assessment across more than one commons with dated evidence and an evaluative conclusion distinguishing threat types. Level 2 (3-4 marks): explains strengths and weaknesses with some evidence. Level 1 (1-2 marks): describes institutions with limited assessment. Credit: Antarctic Treaty demilitarisation/frozen claims/mining ban/open inspection, Ross Sea MPA, Montreal Protocol, BBNJ entry into force 2026; against — consensus vetoes at CCAMLR, narrow Consultative Party group, weak enforcement over vast areas, powerlessness against externally driven climate change.',
        tier: 'red',
        modelAnswer: `Arguments that governance is effective:\n• The Antarctic Treaty has demilitarised a continent, frozen seven conflicting territorial claims and survived over sixty years, with open inspection genuinely exercised (1).\n• The Madrid Protocol's mining ban has held through periods of high commodity prices, and CCAMLR agreed the 1.55 million km² Ross Sea MPA in 2016 (1).\n• The High Seas Treaty entered into force on 17 January 2026, closing a gap UNCLOS left open for four decades; the Montreal Protocol shows an atmospheric commons can be repaired (1).\n\nArguments that it is ineffective:\n• Consensus decision-making gives every party a veto — Russia and China again blocked the Weddell Sea, East Antarctic and Peninsula MPAs at CCAMLR in October 2025 (1).\n• Enforcement across vast, remote areas is thin: the Area 48 krill trigger limit of 620,000 tonnes was reached for the first time in 2025, and IUU fishing persists (1).\n• Membership is voluntary and instruments bind only their parties — Japan left the IWC in 2019 — and no Antarctic instrument can slow warming driven from outside the region (1).\n\n(Credit an evaluative conclusion distinguishing threats the system was designed for from threats that are external or newly emerging.)`
      },
      {
        q: 'Discuss the extent to which international trade rules work in the interests of developing countries.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced discussion using named mechanisms and dated evidence, with an evaluative conclusion. Level 2 (3-4 marks): explains arguments both ways with some evidence. Level 1 (1-2 marks): describes trade with limited discussion. Credit: WTO membership gives rules-based access and dispute settlement, tariffs have fallen, export-led growth reduced poverty; against — tariff escalation, HIC subsidies, paralysed Appellate Body since 2019, cost of compliance with standards, commodity price volatility.',
        tier: 'red',
        modelAnswer: `Arguments that trade rules help:\n• WTO membership gives 166 members, covering about 98% of world trade, predictable rules-based access to markets rather than dependence on bilateral power (1).\n• Average tariffs have fallen substantially since 1947, and export-led growth in East and South-East Asia drove the largest reduction in extreme poverty in history (1).\n• Dispute settlement allows a small state to bring a case against a large one, and 61 members now use the MPIA to keep appeals functioning (1).\n\nArguments that they do not:\n• Tariff escalation raises duties with each stage of processing, keeping cocoa producers such as Côte d'Ivoire and Ghana exporting beans rather than chocolate (1).\n• Subsidies to EU and US farmers allow their producers to undercut unsubsidised competitors, and non-tariff standards impose certification costs that fall hardest on smallholders (1).\n• The WTO Appellate Body has been paralysed since December 2019 because the United States blocks appointments, weakening precisely the mechanism weaker states rely on (1).\n\n(Credit an evaluative conclusion recognising that the rules provide real protection but were largely written by, and continue to favour, the wealthiest members.)`
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── 3.1 */
  '3.1': {
    green: [
      {
        q: 'State two advantages of systematic sampling over random sampling.',
        marks: 2,
        marks_scheme: '1 mark: ensures even coverage of study area by selecting at regular intervals. 1 mark: straightforward to carry out in the field; avoids over- or under-representation of areas.',
        tier: 'green',
        modelAnswer: `• Systematic sampling ensures even coverage of the study area by selecting samples at regular intervals (1).\n• It is straightforward to carry out in the field and ensures no areas are over- or under-represented (1).`
      },
      {
        q: 'State what is meant by a "hypothesis" in a geographical investigation.',
        marks: 2,
        marks_scheme: '1 mark: a testable statement or prediction about the expected outcome of an investigation. 1 mark: linked to geographical theory and states the expected relationship between variables.',
        tier: 'green',
        modelAnswer: `A hypothesis is a testable statement or prediction about the expected outcome of an investigation (1). It should be clearly linked to geographical theory and state the expected relationship between variables (1).`
      },
      {
        q: 'Identify three types of data presentation technique used in geographical investigations.',
        marks: 3,
        marks_scheme: '1 mark each for any three: choropleth maps, scatter graphs, bar charts, line graphs, pie charts, proportional symbols, GIS maps, box plots, histograms.',
        tier: 'green',
        modelAnswer: `• Choropleth maps — using shading to show spatial variation in data (1).\n• Scatter graphs — showing the relationship between two variables (1).\n• Bar charts — comparing quantities across categories (1).\n(Also accept: line graphs, pie charts, proportional symbols, GIS maps, box plots, histograms.)`
      },
      {
        q: 'State two ways a student can ensure the accuracy of their primary data collection.',
        marks: 2,
        marks_scheme: '1 mark: calibrate equipment and follow standardised measurement procedures. 1 mark: take repeated measurements at each sample point to reduce individual errors. Accept: appropriate equipment, careful recording, pilot study.',
        tier: 'green',
        modelAnswer: `• Calibrating equipment correctly before use and following standardised measurement procedures (1).\n• Taking repeated measurements at each sample point to reduce the impact of individual errors (1).\n(Also accept: using appropriate equipment, recording data carefully, conducting a pilot study.)`
      },
    ],
    amber: [
      {
        q: 'Explain how the choice of sampling strategy can affect the reliability of fieldwork conclusions.',
        marks: 4,
        marks_scheme: '1 mark: random sampling avoids bias but may miss variations or cluster unrepresentatively. 1 mark: systematic sampling gives even coverage but may coincide with regular patterns skewing results. 1 mark: stratified sampling ensures all sub-groups/zones proportionally represented. 1 mark: inappropriate strategy produces unrepresentative data → inaccurate conclusions; selecting the right strategy is critical.',
        tier: 'amber',
        modelAnswer: `• Random sampling avoids researcher bias in site selection but may miss important variations or cluster in unrepresentative areas (1).\n• Systematic sampling provides even coverage but may coincide with patterns that skew results (e.g. sampling every 10m on a regularly-spaced feature) (1).\n• Stratified sampling ensures all sub-groups or zones are proportionally represented, improving representativeness (1).\n• An inappropriate sampling strategy can produce unrepresentative data, leading to inaccurate conclusions that do not reflect the true pattern — selecting the right strategy for the investigation is critical (1).`
      },
      {
        q: 'Explain the purpose and application of the Spearman rank correlation coefficient in geographical fieldwork.',
        marks: 4,
        marks_scheme: '1 mark: measures strength and direction of relationship between two ranked variables (-1 to +1). 1 mark: +1 = perfect positive correlation (close to +1 = strong positive); -1 = perfect negative; 0 = no correlation. 1 mark: tests hypotheses about relationships between variables (e.g. distance from coast vs temperature). 1 mark: result compared against critical values at chosen significance level (e.g. 0.05) to determine statistical significance.',
        tier: 'amber',
        modelAnswer: `• It measures the strength and direction of the relationship between two ranked variables, producing a value between -1 and +1 (1).\n• Values close to +1 indicate a strong positive correlation; close to -1 indicate a strong negative correlation; close to 0 indicate no correlation (1).\n• It is used to test hypotheses about relationships (e.g. does distance from the coast correlate with temperature?) (1).\n• The result is compared against critical values at a chosen significance level (e.g. 0.05) to determine whether the relationship is statistically significant or could have occurred by chance (1).`
      },
      {
        q: 'Explain why evaluating the limitations of a fieldwork investigation is important.',
        marks: 4,
        marks_scheme: '1 mark: acknowledging limitations shows what data can and cannot show, adding credibility. 1 mark: identifies potential sources of error (equipment, timing, sample size) that may have affected results. 1 mark: demonstrates critical thinking about methodology and suggests improvements. 1 mark: allows readers to judge reliability/validity and places conclusions in appropriate context rather than over-claiming.',
        tier: 'amber',
        modelAnswer: `• Acknowledging limitations demonstrates understanding of what the data can and cannot show, adding credibility to conclusions (1).\n• It helps identify potential sources of error (equipment, timing, sample size) that may have affected results (1).\n• Evaluation shows critical thinking about methodology and suggests how the investigation could be improved (1).\n• It allows the reader to judge the reliability and validity of findings, and places conclusions in appropriate context rather than over-claiming (1).`
      },
      {
        q: 'Explain how GIS can enhance the presentation and analysis of geographical fieldwork data.',
        marks: 4,
        marks_scheme: '1 mark: multiple data layers overlaid on digital maps to reveal spatial patterns and relationships. 1 mark: choropleth maps, dot distribution maps, heat maps make patterns visually clear. 1 mark: spatial analysis (proximity, density mapping, buffering) enables hypothesis testing. 1 mark: comparison with secondary data (census, land use) on same platform enriches investigation.',
        tier: 'amber',
        modelAnswer: `• GIS allows multiple data layers to be overlaid on digital maps, revealing spatial patterns and relationships that may not be visible in individual datasets (1).\n• Data can be presented as choropleth maps, dot distribution maps, or heat maps, making patterns clear and visually engaging (1).\n• GIS enables spatial analysis such as proximity analysis, density mapping, and buffering to test hypotheses (1).\n• It allows comparison with secondary data (e.g. census data, land use data) on the same platform, enriching the investigation (1).`
      },
    ],
    red: [
      {
        q: 'Evaluate the extent to which fieldwork evidence can reliably support geographical hypotheses.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): balanced evaluation of strengths and limitations with conclusion on partial but valuable evidence. Level 2 (3-4 marks): explains strengths and limitations with some comparison. Level 1 (1-2 marks): describes fieldwork with limited evaluation. Credit: first-hand data, systematic methods, statistical testing, mixed approaches; small sample sizes, limited time, researcher bias, inability to generalise from single locations.',
        tier: 'red',
        modelAnswer: `Strengths:\n• First-hand data provides direct evidence of geographical processes in specific locations (1).\n• Systematic methods and statistical testing can demonstrate significant relationships (1).\n• Combining quantitative and qualitative approaches strengthens the evidence base (1).\n\nLimitations:\n• Small sample sizes, limited time, and restricted access may produce unrepresentative data (1).\n• Researcher bias in site selection, data collection, and interpretation can distort findings (1).\n• Conclusions from a single study location cannot necessarily be generalised to wider processes (1).\n\n(Credit any well-supported evaluative conclusion acknowledging that fieldwork provides valuable but necessarily partial evidence.)`
      },
      {
        q: 'Discuss the ethical challenges of conducting human geography fieldwork and how they can be addressed.',
        marks: 6,
        marks_scheme: 'Level 3 (5-6 marks): discusses multiple challenges and corresponding mitigations with evaluative conclusion. Level 2 (3-4 marks): explains at least two challenges and some mitigations. Level 1 (1-2 marks): describes one challenge with limited discussion. Credit: informed consent (power dynamics), privacy/sensitive data, researcher positionality/bias; mitigations — consent forms, anonymisation/data protection, reflexivity in write-up.',
        tier: 'red',
        modelAnswer: `Challenges:\n• Informed consent — participants must understand and agree to involvement, but power dynamics (e.g. student-adult) may complicate this (1).\n• Privacy — questionnaires and interviews may reveal personal or sensitive information that must be protected (1).\n• Representation — the researcher's own background and biases shape what questions are asked and how responses are interpreted (1).\n\nMitigation strategies:\n• Clear consent forms explaining the purpose of research and how data will be used and stored (1).\n• Anonymisation of all data and responsible storage in compliance with data protection principles (1).\n• Reflexivity — the researcher should reflect on how their own positionality affects the investigation and acknowledge this in their write-up (1).`
      },
    ],
  },
  '1.4': {
    name: "Hot Desert Systems & Landscapes",
    green: [
      { q: "State what is meant by the term 'aridity index' and give the value below which an area is hyper-arid.", marks: 2, tier: "green", modelAnswer: "• Precipitation divided by potential evapotranspiration (1)\n• Below 0.05 (1)" },
      { q: "State three ways in which wind transports sediment.", marks: 3, tier: "green", modelAnswer: "• Suspension: fine material carried in the air (1)\n• Saltation: sand grains bouncing along (1)\n• Surface creep: larger grains rolled or pushed along (1)" },
      { q: "Describe two ways in which desert plants are adapted to a lack of water.", marks: 2, tier: "green", modelAnswer: "• Succulents such as cacti store water in their stems (1)\n• Deep roots reach the water table, or wide shallow roots collect rain quickly (1)" },
      { q: "State three human causes of desertification.", marks: 3, tier: "green", modelAnswer: "• Overgrazing (1)\n• Overcultivation / no fallow (1)\n• Deforestation, or poor irrigation that leads to salinisation (1)" },
    ],
    amber: [
      { q: "Explain the formation of a barchan.", marks: 4, tier: "amber", modelAnswer: "• Wind from one main direction meets an obstacle or rough ground, slows and drops sand (1)\n• Sand moves up the gentle windward slope by saltation and surface creep (1)\n• It reaches the crest and slides down the steep slip face at about 34° (1)\n• The edges have less sand and move faster, so horns form that point downwind (1)" },
      { q: "Explain two causes of aridity in low latitude deserts.", marks: 4, tier: "amber", modelAnswer: "• Air that rose at the Equator sinks at about 30° (1)\n• It warms and becomes drier, so clouds and rain do not form (1)\n• Cold ocean currents cool the air above them (1)\n• This makes the air stable, so there is fog but little rain on the coast (1)" },
      { q: "Explain how flash floods form an alluvial fan and how a bahada develops from it.", marks: 4, tier: "amber", modelAnswer: "• An intense storm produces rapid runoff, and the flood carries a large load down a wadi (1)\n• Where the wadi leaves the mountains the water spreads out and slows (1)\n• It drops its load, with the largest material first, to build a cone (1)\n• Fans from neighbouring wadis grow and join to make a bahada (1)" },
      { q: "Explain how zaï pits and stone lines have helped farmers in Yatenga, Burkina Faso.", marks: 4, tier: "amber", modelAnswer: "• Zaï pits collect water and hold manure close to the plant (1)\n• so crops can grow on crusted ground, with higher yields (1)\n• Stone lines slow runoff, so more water soaks in (1)\n• and sediment is trapped, which rebuilds the soil / raises the water table (1)" },
    ],
    red: [
      { q: "Evaluate the relative importance of wind and water in forming hot desert landscapes.", marks: 6, tier: "red", modelAnswer: "• Wind forms dunes, such as barchans and seifs, and erodes yardangs and ventifacts (1)\n• It is most effective where there is loose sand and few plants (1)\n• Sand covers only about a fifth to a quarter of deserts, so wind landforms do not dominate most areas (1)\n• Flash floods cut wadis and build fans, bahadas and playas (1)\n• Single events, such as the 2023 flood in Death Valley, can move huge loads, though many water landforms are relict (1)\n• Conclusion: water is more important in mountain and basin deserts and wind in sand seas, and the two work together (1)" },
      { q: "Assess how far human activity is responsible for desertification in a place you have studied.", marks: 6, tier: "red", modelAnswer: "• In Yatenga the population doubled between 1930 and 1975, and poor land was brought into use (1)\n• Fallow was given up on about 80% of farmland, and livestock numbers rose (1)\n• This left bare, crusted soil that could be eroded (1)\n• Rainfall also fell from about 720 mm to about 440 mm, with severe droughts (1)\n• Climate and human causes strengthened each other through positive feedback (1)\n• Conclusion: human activity was a major cause but became so damaging because of drought; people have also restored the land (1)" },
    ],
  },
  '1.5': {
    name: "Glacial Systems & Landscapes",
    green: [
      { q: "Define the terms 'accumulation' and 'ablation'.", marks: 2, tier: "green", modelAnswer: "• Accumulation: the gain of snow and ice by a glacier (1)\n• Ablation: the loss of ice by melting, evaporation, sublimation or calving (1)" },
      { q: "State three differences between glacial till and fluvioglacial deposits.", marks: 3, tier: "green", modelAnswer: "• Till is unsorted; fluvioglacial deposits are sorted (1)\n• Till has no layers; fluvioglacial deposits are layered (1)\n• Till is angular; fluvioglacial deposits are rounded (1)" },
      { q: "Describe the difference between plucking and abrasion.", marks: 2, tier: "green", modelAnswer: "• Plucking: ice freezes onto cracked rock and pulls pieces away (1)\n• Abrasion: rock held in the base of the ice scrapes and polishes the bed (1)" },
      { q: "Name three periglacial landforms.", marks: 3, tier: "green", modelAnswer: "• Any three for one mark each: patterned ground, ice wedges, pingos (1)\n• blockfields, solifluction lobes (1)\n• terracettes, thermokarst (1)" },
    ],
    amber: [
      { q: "Explain the formation of a corrie.", marks: 4, tier: "amber", modelAnswer: "• Snow collects in a sheltered, north- to east-facing hollow, and nivation makes it larger (1)\n• Snow turns to ice, and plucking steepens the back wall (1)\n• Rotational flow and abrasion deepen the floor (1)\n• Erosion is weaker at the front, where the ice is thinner, so a rock lip is left (1)" },
      { q: "Explain why warm-based glaciers erode more than cold-based glaciers.", marks: 4, tier: "amber", modelAnswer: "• Their base is at the pressure melting point, so there is meltwater (1)\n• Meltwater allows basal sliding, so they move faster (1)\n• Sliding with debris in the base causes abrasion, and freezing of meltwater causes plucking (1)\n• Cold-based glaciers are frozen to the bed and move only by internal deformation (1)" },
      { q: "Explain how a closed-system pingo forms.", marks: 4, tier: "amber", modelAnswer: "• A lake in an area of continuous permafrost fills with sediment or drains (1)\n• The ground below is no longer kept warm, so permafrost grows into it from the sides and above (1)\n• Water in the ground is trapped and put under pressure (1)\n• It freezes, expands and pushes the ground up into a hill with an ice core (1)" },
      { q: "Explain two ways in which climate change affects people in cold environments.", marks: 4, tier: "amber", modelAnswer: "• Permafrost thaws (1)\n• so buildings, roads and pipelines sink or crack (1)\n• Slopes become less stable or snowfall changes (1)\n• so there are more landslides and avalanches, as in Longyearbyen in 2015 (1)" },
    ],
    red: [
      { q: "Evaluate the relative importance of erosion and deposition in the development of a glaciated landscape you have studied.", marks: 6, tier: "red", modelAnswer: "• In Cwm Idwal, rotational flow and plucking made a deep corrie with steep walls (1)\n• The Nant Ffrancon trough and its hanging valleys were made by erosion (1)\n• These are the largest features and control the shape of the landscape (1)\n• Deposition left moraine mounds by Llyn Idwal, which are small but show the last stage of ice (1)\n• Periglacial and present processes have added scree and lake sediment (1)\n• Conclusion: erosion dominates in uplands, but in lowlands such as East Anglia till plains show that deposition can dominate (1)" },
      { q: "Assess how successfully people have responded to the challenges of living in a cold environment.", marks: 6, tier: "red", modelAnswer: "• In Svalbard, buildings are on piles so their heat does not thaw the ground (1)\n• After the 2015 avalanche, homes were moved and barriers were built (1)\n• The economy has changed from coal to tourism and research (1)\n• Most of the land is protected, and ship and landing rules were made stricter in 2025 (1)\n• The measures are expensive and depend on Norway's wealth, and warming continues (1)\n• Conclusion: responses have reduced risk in the short term, but the long-term future depends on global emissions (1)" },
    ],
  },
  '1.6': {
    name: "Ecosystems Under Stress",
    green: [
      { q: "Define the terms 'biodiversity' and 'biome'.", marks: 2, tier: "green", modelAnswer: "• Biodiversity: the variety of life in an area, including species, genes and habitats (1)\n• Biome: a very large ecosystem that covers a region with a similar climate, vegetation and soil (1)" },
      { q: "State the three main stores in the nutrient cycle of an ecosystem.", marks: 3, tier: "green", modelAnswer: "• Biomass (1)\n• Litter (1)\n• Soil (1)" },
      { q: "Describe the difference between primary and secondary succession.", marks: 2, tier: "green", modelAnswer: "• Primary: starts on bare ground with no soil (1)\n• Secondary: starts where there is already soil, for example after a fire (1)" },
      { q: "Give three conditions that coral reefs need.", marks: 3, tier: "green", modelAnswer: "• Any three for one mark each: warm water of about 23 to 29 °C, clear and shallow water (1)\n• salinity of about 32 to 42 parts per thousand, clean water with little sediment (1)\n• moving water, a hard surface to attach to (1)" },
    ],
    amber: [
      { q: "Explain why the biomass store is large but the soil store is small in a tropical rainforest.", marks: 4, tier: "amber", modelAnswer: "• Warm, wet conditions all year let plants grow all the time, so biomass is large (1)\n• Litter decays quickly (1)\n• Roots take up the nutrients almost at once (1)\n• Heavy rain leaches any nutrients that are left in the soil (1)" },
      { q: "Explain two ways in which plants are adapted to savanna conditions.", marks: 4, tier: "amber", modelAnswer: "• Baobabs store water in thick trunks (1)\n• so they survive the long dry season (1)\n• Grasses grow from the base (1)\n• so they can grow again after fire or grazing (1)" },
      { q: "Explain how a hydrosere develops from open water to marsh.", marks: 4, tier: "amber", modelAnswer: "• Floating plants die and, with sediment, build up on the bed (1)\n• The water gets shallower, so rooted plants such as water lilies can grow (1)\n• Reeds trap more sediment (1)\n• The surface rises above the water, and sedges form a marsh or fen (1)" },
      { q: "Explain how farming in a drainage basin can damage a coral reef.", marks: 4, tier: "amber", modelAnswer: "• Clearing land or overgrazing leads to soil erosion, and rivers carry sediment to the sea (1)\n• Sediment blocks light or covers the coral (1)\n• Fertiliser is washed into the sea and makes algae grow (1)\n• Algae take space and light, or feed young crown-of-thorns starfish, which eat coral (1)" },
    ],
    red: [
      { q: "Assess how far human activity is the main threat to a named coral reef.", marks: 6, tier: "red", modelAnswer: "• On the Great Barrier Reef, heat has caused mass bleaching several times since 1998 (1)\n• This is partly natural, but warming caused by people makes it more common (1)\n• Farm runoff brings sediment and fertiliser to the reef (1)\n• Cyclones and crown-of-thorns starfish also kill coral, and these are partly natural (1)\n• Local threats such as fishing are limited by zoning, which covers about a third of the park (1)\n• Judgement: people are the main threat, mostly through climate change, which local management cannot stop (1)" },
      { q: "Evaluate the success of management in a local ecosystem you have studied.", marks: 6, tier: "red", modelAnswer: "• At Studland Heath, cattle have been brought back to stop scrub from spreading (1)\n• Fences have been removed, so animals can graze about 1370 ha as one area (1)\n• This is a strength, because open heath had fallen to about 2% of the area (1)\n• Rare species such as the sand lizard need open ground, so they should benefit (1)\n• Problems remain: visitors, dogs, fires and cost (1)\n• Judgement: a good start, but heath is a plagioclimax, so management can never stop (1)" },
    ],
  },
};
