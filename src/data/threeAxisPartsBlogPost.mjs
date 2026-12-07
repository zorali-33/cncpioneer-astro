export const threeAxisPartsBlogPost = {
  slug: 'parts-suitable-for-3-axis-cnc-machining',
  title: 'Parts Suitable for 3-Axis CNC Machining: Plates, Fixtures and Frames',
  seoTitle: 'Parts Suitable for 3-Axis CNC Machining',
  description: 'Follow a tray-loading station to see why its sensor plate, removable nest and U-shaped frame suit 3-axis milling, and what would change the setup.',
  published: '2026-12-07T09:00:00+08:00',
  authorSlug: 'cncpioneer-editorial',
  authorName: 'CNCPioneer Editorial Team',
  image: '/assets/images/three-axis-guides/three-axis-parts-automation-hardware.webp',
  imageWidth: 1200,
  imageHeight: 800,
  articleHtml: `
<p>At a tray-loading station, a sensor confirms that the tray is seated, a removable nest holds it, and a gripper reaches through a U-shaped frame to pick it up. Each of those parts has a drawing. The sensor needs an adjustment slot, the nest has to return to its original location after removal, and the frame must leave room for the gripper throughout its travel.</p>
<p>Most features on these <a href="/services/3-axis-cnc-machining#part-examples">plates, nests and open frames</a> are reachable from above. A flip or side setup gives the cutter access to the remaining faces. The drawing needs to show which features must line up once the parts are installed.</p>
<figure>
  <img src="/assets/images/three-axis-guides/three-axis-parts-automation-hardware.webp" width="1200" height="800" alt="Mounting plate, fixture plate and open aluminum equipment frame on a workbench" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Plate, nest and frame geometries like those used in the tray station example. AI-generated illustration.</figcaption>
</figure>
<h2 id="mounting-plates">The sensor plate needs room for adjustment</h2>
<p>The sensor must see the edge of a seated tray without standing in the gripper's path. A flat plate with a slot, counterbores and a machined seating face is a good candidate for 3-axis milling. Put the useful adjustment travel on the drawing. Check the travel with the screw head and washer in place, since the usable range can be shorter than the slot looks in CAD.</p>
<p>Decide what a technician replaces. If the sensor alone can be adjusted during commissioning, the slot can provide that travel. If the entire plate must come off and go back in the same position, add a repeatable reference to the plate-to-frame interface. Inspect that reference from the mounting face and check the sensor's switching position with a tray in the nest during commissioning. Those checks answer different questions.</p>
<h2 id="fixture-plates">The nest has to sit in the same place after a changeover</h2>
<p>The tray sits on pads inside a shallow pocket. A separate locating pattern underneath puts the nest back on the base after changeover. The mill can reach the open pocket and pads from above, then reach the underside features after a flip. The drawing should tie the tray seating surfaces to the locations that register the nest on the base. Otherwise the pocket can measure correctly on its own and still put the tray in the wrong place for the gripper.</p>
<p>One way to locate a removable nest uses a round pin to set position and a diamond pin to control rotation. The diamond pin leaves clearance along the line between the two holes, so slight variation in hole spacing is less likely to make the nest bind. The fasteners hold the nest down against the seating surface. Review the pin fits and relief direction for the actual layout. Carr Lane illustrates the arrangement in its <a href="https://www.carrlane.com/engineering-resources/technical-information/manual-workholding/locating-devices/locating-pins">locating pin guide</a>.</p>
<figure>
  <img src="/assets/images/three-axis-guides/three-axis-parts-locating-plate.webp" width="1200" height="800" alt="Milled fixture plate with locating pins, a clamp and a workpiece" loading="lazy" decoding="async">
  <figcaption>A fixture showing the separate jobs of locating and clamping. AI-generated illustration.</figcaption>
</figure>
<p>A nest <a href="/blog/automation-parts-supplied-inspected-as-sets">fitted and checked with one specific base</a> can pass the assembly test there and still be a poor spare. If the spare must fit every station built from that revision, put the common locating pattern and its acceptance check on the order.</p>
<h2 id="equipment-frames">The U-shaped frame has to clear the gripper</h2>
<p>The open center can be profiled from above, along with the holes and pads on the arms. Support matters once those arms get long and thin. A frame that sits flat under clamp load can move when released. Identify which pads must lie in the same plane and specify the support condition when checking them. If clearance is defined with the frame bolted down, include that assembly check as well.</p>
<figure>
  <img src="/assets/images/three-axis-guides/three-axis-parts-equipment-frame.webp" width="1200" height="800" alt="Open U-shaped aluminum equipment frame with radiused corners and drilled mounting holes" loading="lazy" decoding="async">
  <figcaption>The inside contour is accessible from above. The two arms need support during the cut. AI-generated illustration.</figcaption>
</figure>
<h2 id="when-to-change-route">The change that can add a setup</h2>
<p>Suppose the sensor cable has to pass through the side of the frame. A perpendicular hole in an accessible face might only need a side setup. If an angled bore has to line up with a locating feature on the top face, compare <a href="/blog/3-axis-vs-5-axis-cnc-machining#drawing-first">an angle fixture with an indexed setup</a>. The position of the bore relative to the locator is what you need to check on either route.</p>
<p>Start with turning for the locating pins and guide sleeves when their working features are cylindrical. A connector with a turned diameter and wrench flats or a cross hole can use <a href="/services/cnc-turning-and-milling">turning and milling</a> to make both features to drawing.</p>
<p>If you are sourcing <a href="/industries/automation-equipment">the machined parts for the whole station</a>, send an assembly view showing the sensor position, nest references and gripper clearance. Mark the replacements that must fit without rework.</p>
`,
};
