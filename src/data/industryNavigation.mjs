export const industryCards = [
  {label:'Automation Equipment',slug:'automation-equipment',image:'automation-parts-hero',text:'Custom fixtures, locating components and mounting parts for special-purpose machine builders.'},
  {label:'Industrial Robotics',slug:'robotics',image:'cnc-machining-robotics',text:'Gripper fingers, brackets, bearing interfaces and mechanical mounting hardware.'},
  {label:'Semiconductor Equipment',slug:'semiconductor',image:'semiconductor-industry',text:'Precision mounting, handling and locating components for process and inspection equipment.'},
  {label:'Consumer Electronics Equipment',slug:'consumer-electronics',image:'automation-equipment-test-fixture',text:'Assembly nests, test fixtures, probe mounts and equipment enclosures.'},
  {label:'Medical Equipment',slug:'medical',image:'medical-device-assembly-scene',text:'Mechanical support, positioning, guiding and connection parts for equipment assemblies.'},
  {label:'Industrial Machinery',slug:'industrial-machinery',image:'automation-fixture-set-packing',text:'Machine mounting plates, support blocks, bushings and custom mechanical hardware.'},
].map(industry => ({...industry,href:'/industries/'+industry.slug}));

export const industryNavigation = [
  {label:'Automation & Robotics',children:industryCards.slice(0,2)},
  {label:'Electronics Equipment',children:industryCards.slice(2,4)},
  {label:'Medical & Industrial Equipment',children:industryCards.slice(4,6)},
];
