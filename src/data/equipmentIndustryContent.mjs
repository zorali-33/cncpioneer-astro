const image = name => '/assets/images/' + name + '.webp';
const part = (title, photo, href, text) => ({title, image:image(photo), href, text});

export const equipmentIndustries = {
  'industrial-machinery': {
    name:'Industrial Machinery',
    title:'CNC Machining for Industrial Machinery',
    description:'Custom mounting plates, brackets, bushings, bearing housings and mechanical hardware for machine builders. Send drawings for prototype or repeat orders.',
    image:image('automation-fixture-set-packing'),
    imageAlt:'Representative machined plate, support block and threaded hardware packed as a machine part set',
    intro:'Machine builders often need different components in the same order: a mounting plate, several support blocks, threaded inserts and the hardware that locates them. Send the individual drawings or a BOM so we can review the machining requirements for each part.',
    parts:[
      part('Mounting Plates','automation-base-plates','/custom-cnc-parts?type=structures','Bolt and dowel patterns, pocket depths and flatness relative to the mounting face.'),
      part('Support Brackets','automation-motor-mounts','/services/3-axis-cnc-machining','Review hole spacing, perpendicular faces and access for fasteners.'),
      part('Bearing Support Housings','automation-bearing-housings','/custom-cnc-parts/bearing-housing','Specify bore size, shoulders, locating faces and the required mating fit.'),
      part('Bushings & Threaded Hardware','automation-pins-bushings','/custom-cnc-parts/threaded-bushing','Define thread engagement, locating diameters, end faces and finish allowances.'),
    ],
    checks:[
      ['Mating features','Start with the common mounting datum. Specify the hole pattern and the relationship between mating surfaces.'],
      ['Replacement parts','Provide the latest approved drawing and identify worn interfaces. Review changes in fit or finish before duplicating a part.'],
      ['Repeat orders','Record drawing revisions, inspection requirements and quantities for each part number so the next batch fits the same assembly.'],
    ],
    faqs:[
      ['Can you quote several different machine parts together?','Yes. Share a BOM with individual drawings, quantities and revisions. We review each machined line and agree delivery grouping.'],
      ['Can you machine maintenance or replacement components?','Send an approved drawing with dimensions, material, finish and mating interfaces. We review the specific part and any manufacturing constraints.'],
      ['How should I specify flatness or perpendicularity?','Define the mounting and locating surfaces on the drawing. Identify the features that control assembly fit and agree the appropriate inspection method.'],
    ],
  },
  'consumer-electronics': {
    name:'Consumer Electronics Equipment',
    title:'CNC Machining for Electronics Production Equipment',
    description:'Custom machined fixtures, nests, probe mounts and enclosures for electronics assembly and testing equipment. Review locating features and mating interfaces.',
    image:image('automation-equipment-test-fixture'),
    imageAlt:'Representative mechanical clamping and positioning fixture on a production station',
    intro:'Electronics assembly and inspection equipment depends on predictable positioning. A fixture must locate the workpiece, provide access to its connectors or test points and allow the operator to load it consistently. We review the mechanical parts from your equipment drawings.',
    parts:[
      part('Assembly & Test Nests','automation-fixtures','/custom-cnc-parts?type=structures','Review workpiece support, clearances, locating faces and contact surfaces.'),
      part('Probe Mounting Hardware','custom-semiconductor-probe-pins','/custom-cnc-parts/semiconductor-probe-pin','Specify locating geometry, spacing and access for probe replacement.'),
      part('Locating Pins & Bushings','automation-pins-bushings','/custom-cnc-parts/cnc-machined-pins','Define fits, shoulder position and the insertion direction.'),
      part('Equipment Enclosures','cnc-metal-enclosures','/custom-cnc-parts/metal-enclosures','Specify mounting faces, cable openings, fastening features and finish.'),
    ],
    checks:[
      ['Fixture repeatability','Identify the datums that locate the electronic assembly. Review clearance for loading and unloading.'],
      ['Contact surfaces','Choose materials and edge conditions around the workpiece. Specify any electrical or electrostatic requirements with the drawing.'],
      ['Changeover and replacement','Keep removable fixture nests and mounting hardware under controlled revisions. Agree the checks needed for interchangeable sets.'],
    ],
    faqs:[
      ['Can you machine mechanical parts for electronics assembly fixtures?','Yes. Submit the fixture drawings, material specification, quantities and the locating or clearance requirements.'],
      ['Can a plastic nest and aluminum base be quoted together?','Send both drawings and show the locating relationship. We review the individual materials, dimensions and mating fit together.'],
      ['Which inspection information should I include?','Identify critical hole patterns, mounting planes, clearances and fit dimensions, and specify the dimensional records needed.'],
    ],
  },
  medical: {
    name:'Medical Equipment',
    title:'CNC Machining for Medical Equipment',
    description:'Drawing-based CNC machining of mechanical supports, mounting plates, bushes, pins and instrument housing parts for medical equipment manufacturing.',
    image:image('medical-device-assembly-scene'),
    imageAlt:'Representative medical equipment mechanical assembly with machined mounting and locating components',
    intro:'Medical and laboratory equipment uses machined mechanical parts to support, position and protect instrument assemblies. We review equipment hardware from approved drawings, including the mounting interfaces, material identification and inspection records required for the order.',
    parts:[
      part('Instrument Mounting Plates','automation-base-plates','/services/3-axis-cnc-machining','Review locating holes, reference surfaces and assembly fixing patterns.'),
      part('Mechanical Support Brackets','automation-motor-mounts','/custom-cnc-parts?type=structures','Specify the interface geometry, fastening access and datum relationships.'),
      part('Guide Bushings & Sleeves','automation-pins-bushings','/custom-cnc-parts/stainless-steel-bushing','Identify the mating diameter, sliding fit, bore finish and cleaning requirements.'),
      part('Instrument Housings','aluminum-sensor-housings-white-v1','/custom-cnc-parts/sensor-housings','Review internal clearance, wall thickness, threaded features and protected surfaces.'),
    ],
    checks:[
      ['Drawing and material control','State the exact grade, material condition and approved drawing revision. Agree the material and dimensional records for each part.'],
      ['Assembly interfaces','Identify guiding, locating and mounting surfaces. Specify where coating, edge breaks or cleaning affects fit.'],
      ['Inspection and handling','Agree critical dimensions, report coverage and packaging before production. Equipment-level validation is defined by the equipment manufacturer.'],
    ],
    faqs:[
      ['What medical equipment parts can I send for review?','Send mechanical plates, mounting brackets, guides, bushes, protective housings and related support hardware with complete drawings.'],
      ['Can you supply material identification and dimensional reports?','Specify the documentation in the RFQ. We confirm the record content, measurement method and inspection scope before order acceptance.'],
      ['How are finish and cleaning requirements handled?','Specify the process, surfaces, final dimensional condition and acceptance requirements. We review the requested scope before quoting.'],
    ],
  },
};
