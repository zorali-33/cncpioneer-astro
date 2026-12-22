import { parse, walkSync, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';

const automation = '/industries/automation-equipment';
const cases = '/resources/case-studies/';
const edits = {
  '3-axis-cnc-machining-design-guide': [
    ['Tell the shop which holes locate a pin', ' For <a href="' + automation + '">custom automation fixtures</a>, review the locating pattern and mating base together before releasing the drawings.'],
    ['Take a pocketed aluminum plate', ' The <a href="' + cases + 'dual-pocket-fixture-plate">fixture plate machining example</a> shows how pocket depth and installed tooling clearance can interact.'],
  ],
  '3-axis-vs-5-axis-cnc-machining': [
    ['Pick up the drawing at the assembly interface', ' On a <a href="' + automation + '">special-purpose machine build</a>, group the parts by their required machining features and shared assembly references.'],
    ['A mounting plate with a pocket and four holes', ' See the <a href="' + cases + 'gripper-mounting-plate">gripper mounting plate example</a> for a locating pattern and seating face that must work together.'],
  ],
  'cnc-locating-pins': [
    ['For a custom locating component', ' On a removable <a href="' + automation + '">automation equipment fixture</a>, the fixed end of the pin and the removable locating end can require different fits.'],
    ['The diamond locating pin represents', ' The <a href="' + cases + 'shoulder-locating-pin">shoulder locating pin example</a> shows how to calculate clearance and diagnose spacing-related binding.'],
  ],
  'cnc-drilling': [
    ['On a fixture plate, drill and mill accessible features', ' When ordering <a href="' + automation + '">machined fixtures for automation equipment</a>, identify the dowel holes separately from the fastener holes.'],
    ['Engineers design the part in CAD software', ' A <a href="' + cases + 'gripper-mounting-plate">gripper adapter plate</a> illustrates the difference between checking hole size and verifying the complete locating pattern.'],
  ],
  'cnc-boring': [
    ['Boring differs fundamentally from drilling', ' For a <a href="' + automation + '">custom machine support assembly</a>, the bearing bore must also relate to the installed mounting datum.'],
    ['For a component example, review the drawing requirements for custom bearing housings', ' The <a href="' + cases + 'precision-bearing-support-housing">bearing housing inspection example</a> calculates how two acceptable individual center heights can still create alignment error.'],
  ],
  'cnc-precision-parts': [
    ['An inspection plan should connect each critical feature', ' For <a href="' + automation + '">precision automation machine components</a>, agree whether critical fits are checked on individual drawings or together in the assembly.'],
    ['The responsible designer should identify which features are critical', ' A <a href="' + cases + 'press-fit-guide-bushing">guide bushing inspection example</a> illustrates why the installed bore can govern acceptance.'],
  ],
  'cnc-machining-costs': [
    ['Request separate prices for the prototype quantity', ' For <a href="' + automation + '">a custom automation equipment BOM</a>, list each part number and quantity separately so setup, machining and inspection costs can be evaluated for the complete order.'],
  ],
  'low-volume-cnc-machining': [
    ['For small batches with turned and milled features', ' For builders buying <a href="' + automation + '">small batches of custom machine parts</a>, coordinate the quantities and drawing revisions on the BOM before quoting.'],
  ],
  'cnc-machining-robot-parts': [
    ['That leaves CNC machining', ' For robot installation and end-of-arm tooling, the custom-machined portion of an <a href="' + automation + '">automation equipment assembly</a> often includes mounting plates, gripper fingers and locating hardware.'],
  ],
  'cnc-machining-quality-testing': [
    ['For a component example, review the drawing requirements for machined pins', ' For <a href="' + automation + '">custom automation parts</a>, the inspection plan should identify mating dimensions and mounted conditions. The <a href="' + cases + 'shoulder-locating-pin">locating pin inspection example</a> compares the two fits and the projection height.'],
  ],
  'automation-parts-supplied-inspected-as-sets': [
    ['A finger pair can be checked for its contact', ' See the <a href="' + cases + 'matched-custom-gripper-fingers">matched gripper finger example</a> for a worked pickup-center calculation.'],
    ['The bore report should state the fasteners', ' The <a href="' + cases + 'precision-bearing-support-housing">bearing support example</a> shows how the bore axes should be compared relative to the assembly datum.'],
  ],
  'automation-parts-one-supplier-or-several': [
    ['Start with the assembly drawing', ' The <a href="' + cases + 'press-fit-guide-bushing">press-fit bushing example</a> illustrates why installation can change the final bore size.'],
  ],
  'parts-suitable-for-3-axis-cnc-machining': [
    ['The tray sits on pads inside a shallow pocket', ' A <a href="' + cases + 'dual-pocket-fixture-plate">worked fixture plate example</a> compares the pocket depth tolerance with installed tool clearance.'],
  ],
  'spm-machined-vs-bought-parts': [
    ['Most of them fall into a few groups', ' A <a href="' + cases + 'gripper-mounting-plate">gripper mounting plate</a> is one example of a drawing-defined interface between standard and custom parts.'],
  ],
};

const plainText = node => node.type === TEXT_NODE ? node.value : (node.children || []).map(plainText).join('');

export function applyAutomationEditorialLinks(html, slug) {
  const changes = edits[slug];
  if (!changes) return html;
  const paragraphs = [];
  walkSync(parse(html), node => {
    if (node.type === ELEMENT_NODE && node.name === 'p') paragraphs.push(node);
  });
  const insertions = [];
  for (const [prefix, addition] of changes) {
    if (html.includes(addition)) continue;
    const matches = paragraphs.filter(node => plainText(node).trim().startsWith(prefix));
    if (matches.length !== 1 || !matches[0].loc?.[1]) throw new Error('Automation editorial link needs review: ' + slug + ' — ' + prefix);
    insertions.push({ offset:matches[0].loc[1].start, addition });
  }
  for (const {offset,addition} of insertions.sort((a,b) => b.offset-a.offset)) html = html.slice(0,offset) + addition + html.slice(offset);
  return html;
}

export const automationEditedBlogSlugs = Object.keys(edits);
