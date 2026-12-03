// T2 reviewed product scope, 2026-10-23. User confirmed: components only; no large structural flanges.
import { isRemovedProductRoute } from './productRemovals.mjs';
export const productScopeCorrections = {
  "ev-charging-gun": {
    "title": "EV Charging Gun Contact Pins",
    "h1": "EV Charging Gun Contact Pins",
    "label": "EV Charging Gun Contact Pins",
    "hero": "/wp-content/uploads/2026/08/ev-charging-gun-cucrzr-dc-contact-pin-swiss-machining.jpg",
    "heroAlt": "Individual machined contact component examples",
    "heroDescription": "Custom machined contact pins for charging-gun assemblies. Review contact profiles, locating shoulders, cable-side termination features and plating requirements.",
    "overviewTitle": "Contact Pins for Cable-Side Charging Guns",
    "overview": [
      "A charging-gun contact pin has three drawing zones: the front that mates, the shoulder that locates it in the carrier, and the rear that connects to the cable. Send the pin drawing with the relevant section of the carrier or mating socket when those interfaces control acceptance.",
      "We quote individual machined pins for charging guns. The charging-gun manufacturer is responsible for assembly performance, including electrical rating, temperature rise and sealing."
    ],
    "overviewImage": "/wp-content/uploads/2026/08/ev-charging-gun-cucrzr-dc-contact-pin-swiss-machining.jpg",
    "overviewImageAlt": "Individual machined contact component examples",
    "overviewPoints": [
      {
        "title": "Contact profile",
        "text": "Define the contact length, leading geometry and diameters from the mating assembly."
      },
      {
        "title": "Location in the carrier",
        "text": "Dimension shoulders, grooves and retention features from a common datum."
      },
      {
        "title": "Rear termination",
        "text": "Specify the cable-side hole, thread or joining interface; identify any assembly operation separately."
      },
      {
        "title": "Plated condition",
        "text": "State which contact surfaces are plated and how final dimensions will be accepted."
      }
    ],
    "benefitsTitle": "From the Contact Nose to the Cable Termination",
    "benefitsIntro": "Define the datum and acceptance condition for each feature before comparing a pin quotation.",
    "benefits": [
      {
        "title": "Contact nose",
        "text": "Specify the lead-in, contact length and mating diameter. Identify the exact length over which the mating diameter is controlled."
      },
      {
        "title": "Carrier seating shoulder",
        "text": "Locate the shoulder and any retention groove from the reference end or datum on the drawing. Confirm the allowed edge condition where a clip or carrier seats."
      },
      {
        "title": "Cable-side recess or thread",
        "text": "Give the depth, diameter and entry geometry for the rear feature. State whether joining or crimping trials are assigned to the assembly customer."
      },
      {
        "title": "Power and pilot pin separation",
        "text": "Keep pin variants on separate drawing revisions or item lines. Identify how visually similar pins should be distinguished in the inspection report and packaging."
      }
    ],
    "heroTrust": [
      "Swiss machining and CNC turning/milling",
      "Machined components to an approved drawing",
      "Critical features and finish reviewed per order",
      "Inspection and delivery scope agreed before production"
    ],
    "portfolioTitle": "Component Examples to Specify",
    "portfolioIntro": "Examples illustrate individual machined parts. The accepted drawing defines the supplied item and its inspection requirements.",
    "portfolio": [
      {
        "title": "Power contact pins",
        "text": "Specify the contact profile, locating shoulder and rear termination on the individual pin drawing.",
        "image": "/wp-content/uploads/2026/08/ev-charging-gun-ac-contact-pins.jpg",
        "illustration": false
      },
      {
        "title": "Stepped contact pins",
        "text": "Identify changes in diameter, retention features and any internal bore before choosing the machining route.",
        "image": "/wp-content/uploads/2026/08/ev-charging-gun-dc-power-pins.jpg",
        "illustration": false
      },
      {
        "title": "Pilot and signal pins",
        "text": "Define small-diameter features, edge conditions and inspection access; the electrical function belongs to the assembly specification.",
        "image": "/wp-content/uploads/2026/08/ev-charging-gun-signal-contacts.jpg",
        "illustration": false
      }
    ],
    "applications": [
      {
        "title": "EV Charging Equipment Applications",
        "industry": "Automotive",
        "href": "/industries/automotive",
        "image": "/wp-content/uploads/2026/08/ev-charging-gun.jpg",
        "text": "Machined components are integrated into charging assemblies by the equipment manufacturer. The component drawing and quotation define our supply scope.",
        "imageAlt": "EV charging equipment application context",
        "linkLabel": "Explore automotive component machining"
      }
    ],
    "applicationsIntro": "Application images show the assembly environment. The supply scope is the individual machined component defined in the quotation.",
    "materialsTitle": "Copper Alloy and Stock Condition for Pins",
    "materialsIntro": "Provide the alloy specification and temper on the pin drawing. Identify any drawing-controlled bar-stock condition and the material records required for the contact lot.",
    "materials": [
      {
        "title": "Copper and specified copper alloys",
        "text": "Provide the exact alloy and condition selected for the contact or terminal. Include the finish stack and required material records.",
        "href": "/materials/copper-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Brass",
        "text": "Specify the grade, contact or mechanical function, and any plating requirements. Confirm the material selection against the assembly design.",
        "href": "/materials/brass-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Stainless steel",
        "text": "For specified mechanical sleeves, locating parts or fasteners, identify the grade, fit and required surface condition.",
        "href": "/materials/stainless-steel-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      }
    ],
    "finishesTitle": "Plating and Edge Requirements for Contact Pins",
    "finishesIntro": "Mark the front contact zone and rear termination separately on the finish drawing. State which diameters the shop must inspect in the plated condition.",
    "finishes": [
      {
        "title": "Contact band plating",
        "summary": "Define the coating stack on the portion of the pin that mates with the socket. Delimit the band from the same reference used for locating the shoulder.",
        "category": "Drawing requirement",
        "use": "Front mating surface",
        "specify": "Contact band length, finish stack and post-plating diameter",
        "tone": "blue"
      },
      {
        "title": "Rear termination masking",
        "summary": "Call out protected threads, cable recesses or joining areas individually. If the transition has an allowed band, show its position and limits.",
        "category": "Drawing requirement",
        "use": "Cable-side attachment",
        "specify": "Mask boundary and acceptable transition",
        "tone": "blue"
      },
      {
        "title": "Lead-in and groove edges",
        "summary": "Show the intended contact lead-in and the edge condition at the retention groove. Verify burr limits where these features can affect insertion.",
        "category": "Drawing requirement",
        "use": "Pin nose and carrier retention",
        "specify": "Lead-in form, groove edge and burr limit",
        "tone": "blue"
      }
    ],
    "capacityTitle": "Submission and Repeat Orders for Pin Families",
    "capacityIntro": "Group quantities by contact-pin item and finish. Provide the approved sample or current drawing revision for each repeat order so the shop can keep the variants distinct.",
    "stats": [
      [
        "DFM",
        "Drawing and process review"
      ],
      [
        "Drawing",
        "Feature limits"
      ],
      [
        "QC",
        "Inspection plan"
      ],
      [
        "RFQ",
        "Quantity and delivery review"
      ]
    ],
    "qualityTitle": "Contact Pin Inspection Before Release",
    "qualityIntro": "Agree which dimensions establish the mating fit and where the pin is located in its carrier. Link the inspection results to the pin item and finish lot.",
    "qualityMetrics": [
      {
        "value": "Drawing",
        "label": "Feature-specific limits"
      },
      {
        "value": "Agreed",
        "label": "Inspection coverage"
      }
    ],
    "qualityStandards": [],
    "qualityReferenceNote": "No universal tolerance or certification is implied. Supplier qualification, material records and inspection requirements must be confirmed for the specific order.",
    "controls": [
      {
        "title": "Mating diameter",
        "check": "Contact diameter and specified length of the mating band.",
        "verify": "Measure at the defined locations in the required finish condition.",
        "record": "Diameter results tied to drawing revision and item."
      },
      {
        "title": "Seating from the datum",
        "check": "Distance to the shoulder and groove width or position.",
        "verify": "Use the drawing datum and verify the feature with suitable access.",
        "record": "Shoulder and groove results on the agreed dimensional report."
      },
      {
        "title": "Rear cable interface",
        "check": "Termination recess depth, rear thread or other cable-side detail.",
        "verify": "Use the depth measurement or thread check agreed during review.",
        "record": "Recorded termination feature results."
      },
      {
        "title": "Pin variation",
        "check": "Match the power, pilot and signal pin variants to the order.",
        "verify": "Check quantity and segregation against the packing plan.",
        "record": "Pin item and lot identification for each pack."
      }
    ],
    "faqs": [
      {
        "question": "Do you supply complete charging equipment?",
        "answer": "CNCPioneer supplies individual CNC-machined parts for charging equipment. Complete charging guns, plug assemblies, vehicle inlets and charging stations are outside this supply scope.",
        "points": []
      },
      {
        "question": "Which contact-pin dimensions should be checked after plating?",
        "answer": "Mark the mating diameter and any other final-contact features that the coating can change. Define their acceptance condition on the pin drawing.",
        "points": []
      },
      {
        "question": "Can I quote power and pilot pins together?",
        "answer": "Yes. Send a drawing, quantity and finish requirement for each item, and tell us how the different pins should be identified at delivery.",
        "points": []
      },
      {
        "question": "Does a machined component have an electrical or sealing rating?",
        "answer": "The equipment designer or integrator defines and validates electrical rating, temperature rise, mating performance, sealing and system compliance. A machined part or dimensional report does not establish those assembly ratings.",
        "points": []
      }
    ],
    "faqTitle": "EV Charging Gun Contact Pins Questions",
    "relatedSlugs": [
      "ev-charging-plug",
      "ev-charging-connector",
      "ev-charger-manufacturing"
    ],
    "procurement": {
      "intro": "Send the pin drawing together with the male or female mating interface where needed for judging fit.",
      "items": [
        "Dimensioned pin drawing and any matching model, with power and pilot pin versions identified.",
        "Mating diameter, contact band length, shoulder position and cable-side termination dimensions.",
        "Material specification and temper, plating boundaries and acceptance dimensions after coating.",
        "Quantity per pin item and the required dimensional, finish or material records."
      ],
      "links": [
        {
          "href": "/services/swiss-machining",
          "label": "Swiss machining for small bar-stock parts"
        },
        {
          "href": "/services/cnc-turning-and-milling",
          "label": "CNC turning and milling for combined features"
        },
        {
          "href": "/industries/automotive-swiss-machining",
          "label": "Automotive component applications"
        }
      ]
    },
    "ctaTitle": "Request a Component Machining Quote",
    "ctaDescription": "Share the pin drawing, material and finish specification. Flag the front contact band, carrier shoulder and rear cable feature that determine the quote.",
    "ctaTrustLine": "Drawing Review → Component Machining Plan → Agreed Inspection and Delivery",
    "sourceUrl": "https://www.cncpioneer.com/custom-cnc-parts/ev-charging-gun"
  },
  "ev-charging-plug": {
    "title": "EV Charging Plug Contact Components",
    "h1": "EV Charging Plug Contact Components",
    "label": "EV Charging Plug Contact Components",
    "hero": "/wp-content/uploads/2026/08/ev-charging-cucrzr-dc-contact-pin-swiss-cnc.jpg",
    "heroAlt": "Individual machined contact component examples",
    "heroDescription": "CNC-machined contact components for EV charging plugs, reviewed around mating dimensions, insertion depth, termination geometry and final plated condition.",
    "overviewTitle": "Plug-Side Contact Fit and Insertion Depth",
    "overview": [
      "This page covers individual machined contacts whose acceptance is defined by how they seat and mate in a charging plug. Start with the plug interface drawing and identify the stop face, the exposed engagement length and the mating feature that sets the final fit.",
      "Give the mating-component revision or an agreed gauge when the requirement depends on a fitted condition. The equipment builder validates the complete plug assembly and its electrical and sealing performance."
    ],
    "overviewImage": "/wp-content/uploads/2026/08/ev-charging-cucrzr-dc-contact-pin-swiss-cnc.jpg",
    "overviewImageAlt": "Individual machined contact component examples",
    "overviewPoints": [
      {
        "title": "Mating-part information",
        "text": "Include the mating contact drawing or controlled interface specification alongside the part drawing."
      },
      {
        "title": "Insertion and retention",
        "text": "Define the shoulder-to-tip distance, engagement length and retention features from clear datums."
      },
      {
        "title": "Assembly allocation",
        "text": "Separate tolerances on the machined part from variation introduced by carriers, plating and assembly."
      },
      {
        "title": "Acceptance method",
        "text": "Agree dimensions, gauges or sample-fit checks without treating a sample fit as complete electrical validation."
      }
    ],
    "benefitsTitle": "Establish the Mating Position Before Inspection",
    "benefitsIntro": "A dimensional report is easiest to compare when the component drawing uses the same reference as its plug interface.",
    "benefits": [
      {
        "title": "Insertion stop",
        "text": "Identify the face or shoulder that seats against the plug carrier. Reference the contact projection to that stop in the installed position."
      },
      {
        "title": "Mating depth",
        "text": "State the required engagement length and where it is measured. If the drawing calls for a fit check, supply the specified master part or gauge details."
      },
      {
        "title": "Clocking and retention",
        "text": "Show flats, slots and locking features in relation to the insertion direction. Define the orientation used during the check."
      },
      {
        "title": "Replacement fit",
        "text": "If contacts must interchange across plug variants, identify the applicable interface revisions and the acceptance method for each."
      }
    ],
    "heroTrust": [
      "Swiss machining and CNC turning/milling",
      "Machined components to an approved drawing",
      "Critical features and finish reviewed per order",
      "Inspection and delivery scope agreed before production"
    ],
    "portfolioTitle": "Component Examples to Specify",
    "portfolioIntro": "Examples illustrate individual machined parts. The accepted drawing defines the supplied item and its inspection requirements.",
    "portfolio": [
      {
        "title": "Power contact mating profiles",
        "text": "Review tip geometry, contact diameters and the final condition used for fit inspection.",
        "image": "/wp-content/uploads/2026/08/ev-charging-dc-power-contact-pins.jpg",
        "illustration": false
      },
      {
        "title": "Shouldered plug contacts",
        "text": "Control the relationship between the locating shoulder, exposed contact section and rear interface.",
        "image": "/wp-content/uploads/2026/08/ev-charging-ac-contact-pins.jpg",
        "illustration": false
      },
      {
        "title": "Pilot contact interfaces",
        "text": "Identify the fine features and protrusion length that must be checked against the assembly drawing.",
        "image": "/wp-content/uploads/2026/08/ev-charging-pilot-contact-pins.jpg",
        "illustration": false
      }
    ],
    "applications": [
      {
        "title": "EV Charging Equipment Applications",
        "industry": "Automotive",
        "href": "/industries/automotive",
        "image": "/wp-content/uploads/2026/08/ev-charging-plug-oem-components.jpg",
        "text": "Machined components are integrated into charging assemblies by the equipment manufacturer. The component drawing and quotation define our supply scope.",
        "imageAlt": "EV charging equipment application context",
        "linkLabel": "Explore automotive component machining"
      }
    ],
    "applicationsIntro": "Application images show the assembly environment. The supply scope is the individual machined component defined in the quotation.",
    "materialsTitle": "Plug Contact Material and Finish Callouts",
    "materialsIntro": "Specify the substrate and finish with the plug interface drawing. Keep any material differences between stationary and replaceable contacts tied to their individual item numbers.",
    "materials": [
      {
        "title": "Copper and specified copper alloys",
        "text": "Provide the exact alloy and condition selected for the contact or terminal. Include the finish stack and required material records.",
        "href": "/materials/copper-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Brass",
        "text": "Specify the grade, contact or mechanical function, and any plating requirements. Confirm the material selection against the assembly design.",
        "href": "/materials/brass-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Stainless steel",
        "text": "For specified mechanical sleeves, locating parts or fasteners, identify the grade, fit and required surface condition.",
        "href": "/materials/stainless-steel-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      }
    ],
    "finishesTitle": "Measure the Plug Interface in Its Final Condition",
    "finishesIntro": "Flag the faces that define insertion and seating. Set the acceptance condition before the shop quotes coating or other finishing work.",
    "finishes": [
      {
        "title": "Lead-in into the plug carrier",
        "summary": "Show the entry geometry that guides contact insertion. Mark the edges where an uncontrolled break can change the handoff to the mating feature.",
        "category": "Drawing requirement",
        "use": "Carrier entry",
        "specify": "Lead-in profile and edge limit",
        "tone": "blue"
      },
      {
        "title": "Coated mating surfaces",
        "summary": "Mark the specified contact surfaces and finish transition. Keep the final fit dimension on the drawing so the report can address it in the correct condition.",
        "category": "Drawing requirement",
        "use": "Plug mating interface",
        "specify": "Finish coverage and final fit limit",
        "tone": "blue"
      },
      {
        "title": "Seating face condition",
        "summary": "Name the stop face where the contact seats and define its finish. If coating treatment on the face differs from the contact area, show the boundary.",
        "category": "Drawing requirement",
        "use": "Contact seat",
        "specify": "Stop-face surface condition and masking note",
        "tone": "blue"
      }
    ],
    "capacityTitle": "Lots by Plug Interface Revision",
    "capacityIntro": "For production or service orders, identify which contacts share the same plug revision. Separate the sample lot from repeat releases when gauge or fit approval is still pending.",
    "stats": [
      [
        "DFM",
        "Drawing and process review"
      ],
      [
        "Drawing",
        "Feature limits"
      ],
      [
        "QC",
        "Inspection plan"
      ],
      [
        "RFQ",
        "Quantity and delivery review"
      ]
    ],
    "qualityTitle": "Plug Contact Fit and Acceptance Records",
    "qualityIntro": "Use the agreed interface datum when reporting insertion-related features. If a trial fit is part of the order, record the specific mating component or gauge used.",
    "qualityMetrics": [
      {
        "value": "Drawing",
        "label": "Feature-specific limits"
      },
      {
        "value": "Agreed",
        "label": "Inspection coverage"
      }
    ],
    "qualityStandards": [],
    "qualityReferenceNote": "No universal tolerance or certification is implied. Supplier qualification, material records and inspection requirements must be confirmed for the specific order.",
    "controls": [
      {
        "title": "Installed projection",
        "check": "Reference stop face and the length of the exposed contact feature.",
        "verify": "Check from the agreed datum with a method suited to the geometry.",
        "record": "Projection dimension and datum reference."
      },
      {
        "title": "Mating interface",
        "check": "Insertion depth and clearance at the installed position.",
        "verify": "Use the designated gauge or mating part if required by the order.",
        "record": "Gauge or mating-part revision and pass criteria."
      },
      {
        "title": "Locking orientation",
        "check": "Clocking feature position relative to the seating and mating references.",
        "verify": "Inspect in the orientation defined by the interface drawing.",
        "record": "Clocking or retention geometry to the agreed limits."
      },
      {
        "title": "Finish-state fit",
        "check": "Contact and seating dimensions controlled after final treatment.",
        "verify": "Check the drawing-defined condition and note any masking requirement.",
        "record": "Final fit results for the dispatched contact lot."
      }
    ],
    "faqs": [
      {
        "question": "Do you supply complete charging equipment?",
        "answer": "CNCPioneer supplies individual CNC-machined parts for charging equipment. Complete charging guns, plug assemblies, vehicle inlets and charging stations are outside this supply scope.",
        "points": []
      },
      {
        "question": "What should the plug drawing show for insertion depth?",
        "answer": "Identify the contact stop face, the installed projection and the mating-depth requirement. State the datum and any gauge or mating part used to accept it.",
        "points": []
      },
      {
        "question": "Can you check replacement contacts against our plug gauge?",
        "answer": "Include the gauge drawing, revision and pass criteria with the RFQ. If supplied, identify the sample or gauge and agree how it will be checked and recorded.",
        "points": []
      },
      {
        "question": "Does a machined component have an electrical or sealing rating?",
        "answer": "The equipment designer or integrator defines and validates electrical rating, temperature rise, mating performance, sealing and system compliance. A machined part or dimensional report does not establish those assembly ratings.",
        "points": []
      }
    ],
    "faqTitle": "EV Charging Plug Contact Components Questions",
    "relatedSlugs": [
      "ev-charging-gun",
      "ev-charging-connector",
      "ev-charger-manufacturing"
    ],
    "procurement": {
      "intro": "Submit the component drawing and the plug-side mating section when the installed fit affects acceptance.",
      "items": [
        "Contact drawing, mating interface revision and matching model where available.",
        "Insertion stop, exposed projection, mating depth and orientation of retention features.",
        "Final surface condition, post-finish tolerances and any reference gauge.",
        "First-article fit evidence, lot quantity and replacement interchangeability requirements."
      ],
      "links": [
        {
          "href": "/services/swiss-machining",
          "label": "Swiss machining for small bar-stock parts"
        },
        {
          "href": "/services/cnc-turning-and-milling",
          "label": "CNC turning and milling for combined features"
        },
        {
          "href": "/industries/automotive-swiss-machining",
          "label": "Automotive component applications"
        }
      ]
    },
    "ctaTitle": "Request a Component Machining Quote",
    "ctaDescription": "Send the contact and mating-interface drawings. Include the insertion stop, reference gauge if required, and any acceptance checks after plating.",
    "ctaTrustLine": "Drawing Review → Component Machining Plan → Agreed Inspection and Delivery",
    "sourceUrl": "https://www.cncpioneer.com/custom-cnc-parts/ev-charging-plug"
  },
  "ev-charging-connector": {
    "title": "EV Connector Sleeves and Inserts",
    "h1": "EV Connector Sleeves and Inserts",
    "label": "EV Connector Sleeves and Inserts",
    "hero": "/wp-content/uploads/2026/09/custom-ev-charging-contact-pins.jpg",
    "heroAlt": "Individual machined contact component examples",
    "heroDescription": "Machined sleeves, receptacle inserts and locating components for EV connectors. Define bore-to-diameter relationships, shoulders, retention details and finish.",
    "overviewTitle": "Sleeves and Receptacle Inserts for EV Connectors",
    "overview": [
      "A connector sleeve can fit around one component while locating a second component in its bore. Identify both the internal bore and external fit on the same released drawing. The relationship between the two may control alignment even when each diameter passes by itself.",
      "Our quotation covers individual sleeves, inserts and locating bodies. The connector integrator defines assembly retention, sealing and electrical validation."
    ],
    "overviewImage": "/wp-content/uploads/2026/09/custom-ev-charging-contact-pins.jpg",
    "overviewImageAlt": "Individual machined contact component examples",
    "overviewPoints": [
      {
        "title": "Internal and external fits",
        "text": "Specify the bore, outside diameter and datum relationship; include the mating contact and carrier information."
      },
      {
        "title": "Retention and location",
        "text": "Identify shoulders, grooves, threads and locating faces used in the connector assembly."
      },
      {
        "title": "Thin sections and access",
        "text": "Review wall thickness, bore depth, tool access and burr-sensitive internal edges."
      },
      {
        "title": "Component acceptance",
        "text": "Define final dimensions and records; contact force and connector sealing require assembly-level validation."
      }
    ],
    "benefitsTitle": "Define Both Sleeve Interfaces on the Drawing",
    "benefitsIntro": "Show the bore, outside diameter and locating shoulder together. Add any requirement that ties their axes or end positions together.",
    "benefits": [
      {
        "title": "Internal bore",
        "text": "Show the bore profile, depth and entry relief. Identify any blind section or small internal groove that affects tool and measurement access."
      },
      {
        "title": "External fit",
        "text": "Specify the diameter and length of the locating land that enters the connector body. State whether its final fit is evaluated in the finished condition."
      },
      {
        "title": "Bore and OD relationship",
        "text": "Use the relevant datum and geometric tolerance where the bore and outside fit have to align. A nominal bore size alone leaves this relationship undefined."
      },
      {
        "title": "Axial retention details",
        "text": "Dimension grooves, shoulders or threads from the installed face. Mark any short edge break that can affect the seat for a retaining feature."
      }
    ],
    "heroTrust": [
      "Swiss machining and CNC turning/milling",
      "Machined components to an approved drawing",
      "Critical features and finish reviewed per order",
      "Inspection and delivery scope agreed before production"
    ],
    "portfolioTitle": "Component Examples to Specify",
    "portfolioIntro": "Examples illustrate individual machined parts. The accepted drawing defines the supplied item and its inspection requirements.",
    "portfolio": [
      {
        "title": "Contact sleeves and inserts",
        "text": "Review the internal profile, wall thickness and final dimensional condition on the supplied component.",
        "image": "/wp-content/uploads/2026/08/ev-charging-contact-pin-sleeve.jpg",
        "illustration": false
      },
      {
        "title": "Stepped receptacle components",
        "text": "Locate internal features relative to the external shoulder and carrier interface. Confirm bore and edge inspection access.",
        "image": "/wp-content/uploads/2026/09/ev-charging-connector-terminals.jpg",
        "illustration": false
      }
    ],
    "applications": [
      {
        "title": "EV Charging Equipment Applications",
        "industry": "Automotive",
        "href": "/industries/automotive",
        "image": "/wp-content/uploads/2026/08/ev-oem-vehicle-inlet-housing.jpg",
        "text": "Machined components are integrated into charging assemblies by the equipment manufacturer. The component drawing and quotation define our supply scope.",
        "imageAlt": "EV charging equipment application context",
        "linkLabel": "Explore automotive component machining"
      }
    ],
    "applicationsIntro": "Application images show the assembly environment. The supply scope is the individual machined component defined in the quotation.",
    "materialsTitle": "Material Selection for Sleeves and Inserts",
    "materialsIntro": "Keep the material on each drawing tied to the sleeve function. A receptacle insert, mechanical locating body and threaded retaining sleeve may use different specified alloys or stock conditions.",
    "materials": [
      {
        "title": "Copper and specified copper alloys",
        "text": "Provide the exact alloy and condition selected for the contact or terminal. Include the finish stack and required material records.",
        "href": "/materials/copper-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Brass",
        "text": "Specify the grade, contact or mechanical function, and any plating requirements. Confirm the material selection against the assembly design.",
        "href": "/materials/brass-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Stainless steel",
        "text": "For specified mechanical sleeves, locating parts or fasteners, identify the grade, fit and required surface condition.",
        "href": "/materials/stainless-steel-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Aluminum",
        "text": "For specified mechanical locating components, provide alloy, temper, coating and final fit requirements.",
        "href": "/materials/aluminum-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      }
    ],
    "finishesTitle": "Finish the Bore and Locating Land to the Drawing",
    "finishesIntro": "Distinguish the ID, OD and face requirements. If a coating reaches the bore, state whether measurements are required after finishing.",
    "finishes": [
      {
        "title": "Internal bore finish",
        "summary": "Label the functional bore length and identify the texture, finish or coating requirements inside it. State how far beyond the entry the condition applies.",
        "category": "Drawing requirement",
        "use": "Internal receptacle bore",
        "specify": "Controlled bore length, texture and final ID",
        "tone": "blue"
      },
      {
        "title": "External locating fit",
        "summary": "Identify any deposited coating on the exterior land and define the final OD limit at the fitted surface.",
        "category": "Drawing requirement",
        "use": "External fit land",
        "specify": "Coated surface boundary and final OD",
        "tone": "blue"
      },
      {
        "title": "Retention groove edges",
        "summary": "Identify the allowed corner break or burr condition at the groove and any mating shoulder.",
        "category": "Drawing requirement",
        "use": "Retention and locating features",
        "specify": "Groove geometry and edge limits",
        "tone": "blue"
      }
    ],
    "capacityTitle": "Sleeve Variants and Inspection Access",
    "capacityIntro": "Report quantities by bore, outside fit and sleeve length. If inspection access depends on a special gauge, include it in the review before the first run.",
    "stats": [
      [
        "DFM",
        "Drawing and process review"
      ],
      [
        "Drawing",
        "Feature limits"
      ],
      [
        "QC",
        "Inspection plan"
      ],
      [
        "RFQ",
        "Quantity and delivery review"
      ]
    ],
    "qualityTitle": "Sleeve Bore, Outside Fit and Retention Checks",
    "qualityIntro": "Record results for the sleeve features that determine the fit inside the connector housing, including the geometric relationship if specified.",
    "qualityMetrics": [
      {
        "value": "Drawing",
        "label": "Feature-specific limits"
      },
      {
        "value": "Agreed",
        "label": "Inspection coverage"
      }
    ],
    "qualityStandards": [],
    "qualityReferenceNote": "No universal tolerance or certification is implied. Supplier qualification, material records and inspection requirements must be confirmed for the specific order.",
    "controls": [
      {
        "title": "Bore size and depth",
        "check": "Internal diameter and depth over the controlled region.",
        "verify": "Check the bore using the agreed access and measurement method.",
        "record": "Bore diameter and depth results at the specified positions."
      },
      {
        "title": "Outside fit and datum",
        "check": "Outside diameter, locating length and nominated datum feature.",
        "verify": "Check the external fit at its functional land.",
        "record": "Reported OD and locating length."
      },
      {
        "title": "Relationship of interfaces",
        "check": "Drawing-defined geometric tolerance between bore and locating land.",
        "verify": "Use the agreed fixture or measurement setup relative to the stated datum.",
        "record": "Feature relationship result with referenced datum."
      },
      {
        "title": "Retention and final finish",
        "check": "Groove or shoulder position, edge limits and any post-finish requirement.",
        "verify": "Check the geometry and specified surface condition before releasing the lot.",
        "record": "Retention dimensions and finish-state checks."
      }
    ],
    "faqs": [
      {
        "question": "Do you supply complete charging equipment?",
        "answer": "CNCPioneer supplies individual CNC-machined parts for charging equipment. Complete charging guns, plug assemblies, vehicle inlets and charging stations are outside this supply scope.",
        "points": []
      },
      {
        "question": "What should I specify besides the sleeve ID and OD?",
        "answer": "Provide the lengths of both fitting surfaces, the shoulder or retaining-feature position, and any geometric relationship between the bore and outside locating land.",
        "points": []
      },
      {
        "question": "Can you check alignment between the bore and outside fit?",
        "answer": "Define the geometric tolerance and datum on the drawing. The quote can then cover the agreed setup and how that relationship is reported.",
        "points": []
      },
      {
        "question": "Does a machined component have an electrical or sealing rating?",
        "answer": "The equipment designer or integrator defines and validates electrical rating, temperature rise, mating performance, sealing and system compliance. A machined part or dimensional report does not establish those assembly ratings.",
        "points": []
      }
    ],
    "faqTitle": "EV Connector Sleeves and Inserts Questions",
    "relatedSlugs": [
      "ev-charging-gun",
      "ev-charging-plug",
      "ev-charger-manufacturing"
    ],
    "procurement": {
      "intro": "Include a section view so the internal bore, exterior locating land and retention features can be reviewed together.",
      "items": [
        "Sleeve or insert drawing and model, with the mating section where fit controls the quote.",
        "Bore size, depth, outer fit and agreed datum relationships.",
        "Retention features, material, bore and exterior finish requirements.",
        "Measurement method or gauge requirements, quantities and inspection records."
      ],
      "links": [
        {
          "href": "/services/swiss-machining",
          "label": "Swiss machining for small bar-stock parts"
        },
        {
          "href": "/services/cnc-turning-and-milling",
          "label": "CNC turning and milling for combined features"
        },
        {
          "href": "/industries/automotive-swiss-machining",
          "label": "Automotive component applications"
        }
      ]
    },
    "ctaTitle": "Request a Component Machining Quote",
    "ctaDescription": "Share the sleeve or insert section drawing with the bore, outside fit, retention detail and the datum that ties them together.",
    "ctaTrustLine": "Drawing Review → Component Machining Plan → Agreed Inspection and Delivery",
    "sourceUrl": "https://www.cncpioneer.com/custom-cnc-parts/ev-charging-connector"
  },
  "ev-charger-manufacturing": {
    "title": "CNC-Machined EV Charger Components",
    "h1": "CNC-Machined EV Charger Components",
    "label": "CNC-Machined EV Charger Components",
    "hero": "/wp-content/uploads/2026/09/custom-ev-charging-contact-pins.jpg",
    "heroAlt": "Individual machined contact component examples",
    "heroDescription": "Custom terminals, threaded connection parts, sleeves and spacers for EV charging equipment. Supply is limited to individual machined components made to your drawing.",
    "overviewTitle": "Machined Hardware Inside EV Charging Equipment",
    "overview": [
      "This page covers small machined parts installed inside a charger: terminals, threaded connection hardware, stand-offs, sleeves and spacers. Identify each component by its BOM item, drawing revision and position in the assembly.",
      "We quote the individual metal parts in the BOM. The equipment manufacturer specifies contact load, insulation clearances and validated ratings for the finished charger."
    ],
    "overviewImage": "/wp-content/uploads/2026/09/custom-ev-charging-contact-pins.jpg",
    "overviewImageAlt": "Individual machined contact component examples",
    "overviewPoints": [
      {
        "title": "Identify the supplied item",
        "text": "Use a component drawing and part number, rather than a whole-station drawing or charger power rating."
      },
      {
        "title": "Connection features",
        "text": "Define contact faces, threads, cable interfaces and locating dimensions required by the equipment design."
      },
      {
        "title": "Mechanical hardware",
        "text": "Dimension sleeves and spacers with their mating fits, mounting faces and edge requirements."
      },
      {
        "title": "Separate system validation",
        "text": "Specify any component tests separately; thermal, electrical and complete-equipment validation remain with the assembly program."
      }
    ],
    "benefitsTitle": "Separate Terminal, Threaded and Spacing Features",
    "benefitsIntro": "A useful hardware BOM identifies the fit or assembly function of every item and groups quantities by drawing and finish.",
    "benefits": [
      {
        "title": "Terminal contact faces",
        "text": "Mark the face that meets the mating conductor and identify its finish and the face dimensions that matter to the connection."
      },
      {
        "title": "Threaded hardware",
        "text": "Provide thread size, length of engagement and any wrench or driver features. State the inspection condition if treatment can affect thread acceptance."
      },
      {
        "title": "Spacers and stand-offs",
        "text": "Dimension the installed height and seating faces separately. Flag face orientation or a locating pilot if it controls the stack."
      },
      {
        "title": "Mixed BOM quantities",
        "text": "Provide per-assembly usage and purchase quantity by part number, and identify which small parts must be packed together at delivery."
      }
    ],
    "heroTrust": [
      "Swiss machining and CNC turning/milling",
      "Machined components to an approved drawing",
      "Critical features and finish reviewed per order",
      "Inspection and delivery scope agreed before production"
    ],
    "portfolioTitle": "Component Examples to Specify",
    "portfolioIntro": "Examples illustrate individual machined parts. The accepted drawing defines the supplied item and its inspection requirements.",
    "portfolio": [
      {
        "title": "Terminal components",
        "text": "Individual machined terminal geometry for a specified connection interface. Include material and contact-face requirements.",
        "image": "/wp-content/uploads/2026/09/ev-charging-connector-terminals.jpg",
        "illustration": false
      },
      {
        "title": "Sleeves and locating parts",
        "text": "Bores, shoulders and mating diameters are reviewed together with the assembly fit and surface condition.",
        "image": "/wp-content/uploads/2026/08/ev-charging-contact-pin-sleeve.jpg",
        "illustration": false
      }
    ],
    "applications": [
      {
        "title": "EV Charging Equipment Applications",
        "industry": "Automotive",
        "href": "/industries/automotive",
        "image": "/wp-content/uploads/2026/08/evse-oem-level-2-wallbox.jpg",
        "text": "Machined components are integrated into charging assemblies by the equipment manufacturer. The component drawing and quotation define our supply scope.",
        "imageAlt": "EV charging equipment application context",
        "linkLabel": "Explore automotive component machining"
      }
    ],
    "applicationsIntro": "Application images show the assembly environment. The supply scope is the individual machined component defined in the quotation.",
    "materialsTitle": "Materials by Charger Hardware Item",
    "materialsIntro": "Put the selected grade on each item drawing rather than one general BOM note. Terminals, fastened connections and spacing hardware can have different material and finish requirements.",
    "materials": [
      {
        "title": "Copper and specified copper alloys",
        "text": "Provide the exact alloy and condition selected for the contact or terminal. Include the finish stack and required material records.",
        "href": "/materials/copper-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Brass",
        "text": "Specify the grade, contact or mechanical function, and any plating requirements. Confirm the material selection against the assembly design.",
        "href": "/materials/brass-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Stainless steel",
        "text": "For specified mechanical sleeves, locating parts or fasteners, identify the grade, fit and required surface condition.",
        "href": "/materials/stainless-steel-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Aluminum",
        "text": "For specified spacers or mechanical hardware, identify the alloy, temper, threads and finish.",
        "href": "/materials/aluminum-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      }
    ],
    "finishesTitle": "Separate Electrical Contact Areas From Mechanical Fits",
    "finishesIntro": "Use one finish callout per functional surface where requirements differ. Follow the project drawing for final acceptance of the hardware.",
    "finishes": [
      {
        "title": "Terminal face condition",
        "summary": "Indicate the specified coating or texture on the face that meets the conductor. Specify protected contact faces at packing where required.",
        "category": "Drawing requirement",
        "use": "Terminal seating face",
        "specify": "Surface condition and packaging protection",
        "tone": "blue"
      },
      {
        "title": "Thread acceptance after treatment",
        "summary": "Define the thread limit and whether it must be checked after the selected plating or finish.",
        "category": "Drawing requirement",
        "use": "Connection hardware",
        "specify": "Thread specification and acceptance condition",
        "tone": "blue"
      },
      {
        "title": "Stack height and bearing faces",
        "summary": "State whether spacer height and the condition of its seating faces must be verified after finishing.",
        "category": "Drawing requirement",
        "use": "Spacer or stand-off",
        "specify": "Installed height and face requirements",
        "tone": "blue"
      }
    ],
    "capacityTitle": "Plan Hardware Orders by Charger BOM Revision",
    "capacityIntro": "Send one released BOM with part-level quantities and any prototype or production release split. List hardware that should be packaged as kits separately from items ordered by the lot.",
    "stats": [
      [
        "DFM",
        "Drawing and process review"
      ],
      [
        "Drawing",
        "Feature limits"
      ],
      [
        "QC",
        "Inspection plan"
      ],
      [
        "RFQ",
        "Quantity and delivery review"
      ]
    ],
    "qualityTitle": "Match Inspection Results to Hardware BOM Items",
    "qualityIntro": "Tie measured items to the drawing and part number. The terminal, threaded item and spacer have different functional checks even if they ship together.",
    "qualityMetrics": [
      {
        "value": "Drawing",
        "label": "Feature-specific limits"
      },
      {
        "value": "Agreed",
        "label": "Inspection coverage"
      }
    ],
    "qualityStandards": [],
    "qualityReferenceNote": "No universal tolerance or certification is implied. Supplier qualification, material records and inspection requirements must be confirmed for the specific order.",
    "controls": [
      {
        "title": "Terminal face and alignment",
        "check": "Contact face size and mounting orientation on the terminal item.",
        "verify": "Measure against the drawing datum in the specified condition.",
        "record": "Terminal face results by part number."
      },
      {
        "title": "Threaded connection",
        "check": "Required thread, engagement feature and driver geometry.",
        "verify": "Check the required threads and tool interface to drawing.",
        "record": "Agreed thread and driver checks linked to the lot."
      },
      {
        "title": "Spacer seating",
        "check": "Spacer height and any relationship between its bearing faces.",
        "verify": "Measure between the defined seating surfaces.",
        "record": "Recorded height and any specified face geometry."
      },
      {
        "title": "BOM release",
        "check": "Part numbers, revisions and counts for mixed hardware shipments.",
        "verify": "Match packaged lots or kits to the released BOM and order.",
        "record": "BOM references and packaging identification."
      }
    ],
    "faqs": [
      {
        "question": "Do you supply complete charging equipment?",
        "answer": "CNCPioneer supplies individual CNC-machined parts for charging equipment. Complete charging guns, plug assemblies, vehicle inlets and charging stations are outside this supply scope.",
        "points": []
      },
      {
        "question": "Can I request several hardware items on one charger BOM?",
        "answer": "Yes. List the drawings, revisions, quantities and finishes by item. Mark the lines that need inspection together or separate identification at delivery.",
        "points": []
      },
      {
        "question": "What dimensions matter on a machined stand-off?",
        "answer": "Define installed height, seating faces and any locating pilot or threads. Include face orientation or final finish requirements wherever those features affect the stack.",
        "points": []
      },
      {
        "question": "Does a machined component have an electrical or sealing rating?",
        "answer": "The equipment designer or integrator defines and validates electrical rating, temperature rise, mating performance, sealing and system compliance. A machined part or dimensional report does not establish those assembly ratings.",
        "points": []
      }
    ],
    "faqTitle": "CNC-Machined EV Charger Components Questions",
    "relatedSlugs": [
      "ev-charging-gun",
      "ev-charging-plug",
      "ev-charging-connector"
    ],
    "procurement": {
      "intro": "Send the released BOM and the individual hardware drawings. Identify any items that are to be checked, packed or ordered as a set.",
      "items": [
        "A BOM with part numbers, revisions, quantities per item and the corresponding drawings.",
        "Terminal contact interfaces, thread requirements and the installed height of spacers or stand-offs.",
        "Part-specific material and finish, with treatment conditions for thread or height verification.",
        "Delivery quantities and packaging or inspection requirements by BOM item."
      ],
      "links": [
        {
          "href": "/services/swiss-machining",
          "label": "Swiss machining for small bar-stock parts"
        },
        {
          "href": "/services/cnc-turning-and-milling",
          "label": "CNC turning and milling for combined features"
        },
        {
          "href": "/industries/automotive-swiss-machining",
          "label": "Automotive component applications"
        }
      ]
    },
    "ctaTitle": "Request a Component Machining Quote",
    "ctaDescription": "Send the released BOM and drawings for the charger’s terminals, threaded hardware and spacers. Include quantities, finishes and inspection requirements by item.",
    "ctaTrustLine": "Drawing Review → Component Machining Plan → Agreed Inspection and Delivery",
    "sourceUrl": "https://www.cncpioneer.com/custom-cnc-parts/ev-charger-manufacturing"
  },
  "robot-shaft-parts": {
    "title": "Custom Robot Shaft Parts",
    "h1": "Custom Robot Shaft Parts",
    "label": "Custom Robot Shaft Parts",
    "hero": "/wp-content/uploads/2026/04/robot-shaft-parts.jpg",
    "heroAlt": "Machined shaft component examples",
    "heroDescription": "Custom robot shafts and pins made to your drawing. Review bearing journals, locating faces, drive interfaces, bores, material condition and inspection requirements.",
    "overviewTitle": "Component Scope and Drawing Review",
    "overview": [
      "Robot shafts locate rotating components and transmit motion through defined interfaces. The manufacturing review should start with bearing seats, locating shoulders, mating features and the assembly datum scheme.",
      "CNCPioneer focuses on Swiss machining and CNC turning and milling. Small bar-stock shafts and parts combining turned diameters with milled features are reviewed for process suitability. The scope is the machined component, not a complete motor, gearbox or robot.",
      "Material, heat treatment, finishing and inspection affect how the shaft is accepted. Required supplier qualifications and documentation must be confirmed for the order."
    ],
    "overviewImage": "/wp-content/uploads/2026/04/robot-shaft-parts.jpg",
    "overviewImageAlt": "Machined shaft component examples",
    "overviewPoints": [
      {
        "title": "Bearing interfaces",
        "text": "Identify journal fits, shoulder locations and the datum axis used to accept the shaft."
      },
      {
        "title": "Runout and geometric controls",
        "text": "Specify the required characteristic and datum references. A single plus/minus size tolerance does not describe every geometric relationship."
      },
      {
        "title": "Drive features",
        "text": "Define flats, slots, threads or other interfaces. Any tooth-form generation, grinding or additional treatment requires separate process review."
      },
      {
        "title": "Hollow sections",
        "text": "Provide bore diameter, depth, wall thickness, straightness requirements and access for inspection."
      }
    ],
    "benefitsTitle": "Plan the Machining and Acceptance Requirements",
    "benefitsIntro": "Review the individual component before confirming the production route, price and schedule.",
    "benefits": [
      {
        "title": "Geometry and access",
        "text": "Review diameters, bores, threads, shoulders and milled features together. Restricted access or thin sections may require changes to the proposed process."
      },
      {
        "title": "Material and condition",
        "text": "State the exact material specification, stock condition and permitted alternatives. Confirm availability and any treatment before ordering."
      },
      {
        "title": "Finish and final dimensions",
        "text": "Identify functional surfaces, masked areas and the condition in which dimensions are accepted. Include any required measurements after finishing."
      },
      {
        "title": "Quantity and documentation",
        "text": "Share initial and repeat quantities, the target date and required records. Inspection coverage and delivery timing are confirmed with the quotation."
      }
    ],
    "heroTrust": [
      "Swiss machining and CNC turning/milling",
      "Machined components to an approved drawing",
      "Critical features and finish reviewed per order",
      "Inspection and delivery scope agreed before production"
    ],
    "portfolioTitle": "Component Examples to Specify",
    "portfolioIntro": "Examples illustrate individual machined parts. The accepted drawing defines the supplied item and its inspection requirements.",
    "portfolio": [
      {
        "title": "Motor interface shafts",
        "text": "Turned journals, shoulders and end features defined by the motor and coupling assembly drawing.",
        "image": "/wp-content/uploads/2026/04/servo-motor-output-shaft.jpg",
        "illustration": false
      },
      {
        "title": "Encoder and locating shafts",
        "text": "Small shafts with defined location and sensing interfaces; critical geometry and finish require drawing review.",
        "image": "/wp-content/uploads/2026/04/encoder-shaft.jpg",
        "illustration": false
      },
      {
        "title": "Hollow shaft components",
        "text": "Bores and external fits considered together, including wall thickness, burr control and inspection access.",
        "image": "/wp-content/uploads/2026/04/hollow-robot-shaft.jpg",
        "illustration": false
      }
    ],
    "applications": [
      {
        "title": "Industrial & Collaborative Robotics",
        "industry": "Robotics",
        "href": "/industries/robotics",
        "image": "/wp-content/uploads/2026/04/collaborative-robots.jpg",
        "linkLabel": "Explore robotics component machining",
        "text": "Shaft components for customer-designed joints, actuators and positioning assemblies. The drawing defines the interfaces and acceptance scope; no customer brand relationship is implied.",
        "imageAlt": "Robotic equipment application context"
      }
    ],
    "applicationsIntro": "Application images show the assembly environment. The supply scope is the individual machined component defined in the quotation.",
    "materialsTitle": "Material Options for Drawing Review",
    "materialsIntro": "Specify the exact grade and condition selected for the component. Availability, finishing compatibility and suitability require project review.",
    "materials": [
      {
        "title": "Stainless steel",
        "text": "Identify the grade and delivery condition, bearing or locating surfaces and any post-machining treatment.",
        "href": "/materials/stainless-steel-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Alloy steel",
        "text": "Specify material condition, heat-treatment requirements and the acceptance stage for critical shaft dimensions.",
        "href": "/materials/alloy-steel-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      },
      {
        "title": "Aluminum",
        "text": "For suitable lightweight shaft or locating applications, confirm the alloy, temper, surface treatment and mating requirements.",
        "href": "/materials/aluminum-cnc-machining",
        "category": "metals",
        "tag": "Grade and condition to drawing"
      }
    ],
    "finishesTitle": "Define the Finish on the Drawing",
    "finishesIntro": "Include the finish specification, surfaces covered, masking and post-process dimensions. Process availability and documentation are confirmed for the order.",
    "finishes": [
      {
        "title": "Defined surface texture",
        "summary": "Identify bearing seats, seal paths and sliding surfaces separately. Specify the texture and the stage at which it will be measured.",
        "category": "Drawing requirement",
        "use": "Functional edges and assembly interfaces",
        "specify": "Burr limits, edge break and protected features",
        "tone": "blue"
      },
      {
        "title": "Heat treatment and coating",
        "summary": "Provide the material condition, treatment specification, masked areas and acceptance sequence. Availability and any secondary processing require quotation review.",
        "category": "Drawing requirement",
        "use": "Specified contact, sealing and mating surfaces",
        "specify": "Surface texture, coating and masking areas",
        "tone": "blue"
      },
      {
        "title": "Edge and bore condition",
        "summary": "Specify burr limits at cross-holes, bore exits and cable-routing edges. Agree how accessible and hidden features will be checked.",
        "category": "Drawing requirement",
        "use": "Parts accepted after treatment",
        "specify": "Acceptance condition and required records",
        "tone": "blue"
      }
    ],
    "capacityTitle": "Production Planning",
    "capacityIntro": "Process selection, batch planning and inspection are reviewed for your drawing. Machine allocation and delivery timing are confirmed with the quotation.",
    "stats": [
      [
        "DFM",
        "Drawing and process review"
      ],
      [
        "Drawing",
        "Feature limits"
      ],
      [
        "QC",
        "Inspection plan"
      ],
      [
        "RFQ",
        "Quantity and delivery review"
      ]
    ],
    "qualityTitle": "Inspection and Order Documentation",
    "qualityIntro": "Agree the features to inspect, the measurement method and the records required for acceptance.",
    "qualityMetrics": [
      {
        "value": "Drawing",
        "label": "Feature-specific limits"
      },
      {
        "value": "Agreed",
        "label": "Inspection coverage"
      }
    ],
    "qualityStandards": [],
    "qualityReferenceNote": "No universal tolerance or certification is implied. Supplier qualification, material records and inspection requirements must be confirmed for the specific order.",
    "controls": [
      {
        "title": "Material and Revision",
        "check": "Drawing revision, material grade and supplied condition.",
        "verify": "Review the purchase specification and agreed material documentation.",
        "record": "Drawing revision and material records required by the order."
      },
      {
        "title": "Critical Geometry",
        "check": "Mating diameters, bores, threads, datums and positional relationships.",
        "verify": "Agree suitable measuring methods and inspection access for each feature.",
        "record": "Specified critical-feature measurements and any first-article report."
      },
      {
        "title": "Finish and Edges",
        "check": "Surface requirements, burr limits and dimensions after treatment.",
        "verify": "Inspect in the acceptance condition defined by the drawing.",
        "record": "Agreed finish and post-process inspection results."
      },
      {
        "title": "Release to Delivery",
        "check": "Quantity, marking, cleanliness, packaging and required records.",
        "verify": "Review the agreed release criteria before shipment.",
        "record": "Inspection and delivery documents included in the quotation."
      }
    ],
    "faqs": [
      {
        "question": "Which robot shaft features can be reviewed?",
        "answer": "Send drawings for journals, shoulders, flats, grooves, bores, threads and drive interfaces. The geometry, material and quantity determine the machining route. Additional grinding, tooth generation or treatment must be confirmed as part of the scope.",
        "points": []
      },
      {
        "question": "What shaft tolerances do you guarantee?",
        "answer": "There is no single tolerance for every shaft. Specify the functional dimensions, datums, runout or other geometric requirements and surface condition. Feasibility and inspection methods are agreed for the individual features before ordering.",
        "points": []
      },
      {
        "question": "Can hollow shafts be considered?",
        "answer": "Yes, submit the bore diameter, depth, wall thickness, external geometry and acceptance requirements for review. Deep bores and thin walls need specific consideration of process and inspection access.",
        "points": []
      },
      {
        "question": "What documents should a robot shaft enquiry include?",
        "answer": "Provide the component drawing, material and heat-treatment condition, mating information, finish, quantity and target date. Include required material records, inspection reports and supplier qualification requirements.",
        "points": []
      },
      {
        "question": "Do you supply complete robotic assemblies?",
        "answer": "This page covers machined shaft components. Motors, reducers and complete robot assemblies are outside this component quotation; assembly design and validation requirements need to be defined by the customer.",
        "points": []
      }
    ],
    "faqTitle": "Custom Robot Shaft Parts Questions",
    "relatedSlugs": [
      "stainless-steel-precision-turning-shaft",
      "cnc-machined-pins",
      "bearing-bushing"
    ],
    "procurement": {
      "intro": "Send the component drawing and clarify the supplied item before requesting pricing.",
      "items": [
        "2D drawing and available 3D CAD with matching revision.",
        "Exact material grade, condition, quantity and repeat-order expectations.",
        "Critical fits, datums, threads, edge limits and finishing requirements.",
        "Inspection records, target date and any component qualification requirements."
      ],
      "links": [
        {
          "href": "/services/swiss-machining",
          "label": "Swiss machining for small bar-stock parts"
        },
        {
          "href": "/services/cnc-turning-and-milling",
          "label": "CNC turning and milling for combined features"
        },
        {
          "href": "/industries/robotics",
          "label": "Robotics component applications"
        }
      ]
    },
    "ctaTitle": "Request a Component Machining Quote",
    "ctaDescription": "Custom robot shafts and pins made to your drawing. Review bearing journals, locating faces, drive interfaces, bores, material condition and inspection requirements. Share the drawing revision, material, quantity, finish and required inspection records.",
    "ctaTrustLine": "Drawing Review → Component Machining Plan → Agreed Inspection and Delivery",
    "sourceUrl": "https://www.cncpioneer.com/custom-cnc-parts/robot-shaft-parts"
  }
};
export const productScopeMetadata = {
  "ev-charging-gun": {
    "title": "EV Charging Gun Contact Pins | CNCPioneer",
    "description": "Custom machined contact pins for charging-gun assemblies. Review contact profiles, locating shoulders, cable-side termination features and plating requirements."
  },
  "ev-charging-plug": {
    "title": "EV Charging Plug Contact Components | CNCPioneer",
    "description": "CNC-machined contact components for EV charging plugs, reviewed around mating dimensions, insertion depth, termination geometry and final plated condition."
  },
  "ev-charging-connector": {
    "title": "EV Connector Sleeves and Inserts | CNCPioneer",
    "description": "Machined sleeves, receptacle inserts and locating components for EV connectors. Define bore-to-diameter relationships, shoulders, retention details and finish."
  },
  "ev-charger-manufacturing": {
    "title": "CNC-Machined EV Charger Components | CNCPioneer",
    "description": "Custom terminals, threaded connection parts, sleeves and spacers for EV charging equipment. Supply is limited to individual machined components made to your drawing."
  },
  "robot-shaft-parts": {
    "title": "Custom Robot Shaft Parts | CNCPioneer",
    "description": "Custom robot shafts and pins made to your drawing. Review bearing journals, locating faces, drive interfaces, bores, material condition and inspection requirements."
  }
};
export function applyProductScopeCorrections(content) {
  for (const slug of Object.keys(content)) if (isRemovedProductRoute(`/custom-cnc-parts/${slug}`)) delete content[slug];
  for (const [slug, product] of Object.entries(productScopeCorrections)) content[slug] = { ...structuredClone(product), scopeReviewed: true };
}
export function applyProductScopeMetadata(pages) {
  for (let i = pages.length - 1; i >= 0; i--) if (isRemovedProductRoute(`/custom-cnc-parts/${pages[i].slug}`)) pages.splice(i, 1);
  for (const page of pages) {
    const product = productScopeCorrections[page.slug]; if (!product) continue;
    Object.assign(page, {
      title: product.h1, description: product.heroDescription, image: product.hero,
      seo: { ...page.seo, ...productScopeMetadata[page.slug], image: product.hero },
      sections: [{ heading: product.overviewTitle, text: product.overview.join(' '), items: product.overviewPoints.map(p => `${p.title}: ${p.text}`), image: product.overviewImage }],
      gallery: product.portfolio.map(p => ({ image: p.image, alt: p.title })), faqs: product.faqs,
    });
  }
}
