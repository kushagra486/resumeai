/* js/data.js — Static data: field-to-skills map, templates, constants */

const FIELD_SKILLS = {
  cse:   ['C++','Python','Java','Data Structures','Algorithms','Operating Systems','DBMS','Computer Networks','Git','Linux','React','Node.js','SQL','Docker','REST APIs','System Design'],
  it:    ['Python','JavaScript','React','Node.js','SQL','MongoDB','Git','Docker','Cloud Computing','Networking','Cybersecurity','Linux','TypeScript'],
  ece:   ['Embedded C','Arduino','VHDL','Signal Processing','MATLAB','PCB Design','IoT','Python','Microcontrollers','FPGA','Raspberry Pi','Sensor Integration'],
  mech:  ['AutoCAD','SolidWorks','MATLAB','FEM Analysis','Thermodynamics','Manufacturing Processes','Python','ANSYS','CNC Programming','Product Design'],
  media: ['Video Editing','Adobe Premiere Pro','After Effects','Photoshop','Copywriting','Journalism','SEO','Social Media Marketing','Content Strategy','Scriptwriting','Final Cut Pro','DaVinci Resolve'],
  bca:   ['Python','Java','Web Development','SQL','PHP','JavaScript','HTML/CSS','OOP','DBMS','Android Development','Bootstrap'],
  mba:   ['Financial Modeling','Excel','PowerPoint','Market Research','Leadership','Project Management','Tableau','Business Analysis','CRM','Data Analytics','Strategic Planning'],
  design:['Figma','Adobe XD','Sketch','Illustrator','Photoshop','UI/UX Design','Prototyping','User Research','Typography','Accessibility','Wireframing','Motion Design'],
  data:  ['Python','R','TensorFlow','PyTorch','SQL','Pandas','NumPy','Machine Learning','Deep Learning','Power BI','Tableau','Statistics','NLP','Computer Vision','Scikit-learn'],
  other: ['Communication','Problem Solving','Microsoft Office','Project Management','Teamwork','Critical Thinking','Time Management','Leadership']
};

const TOOL_SKILLS = new Set([
  'React','Node.js','Docker','Git','FastAPI','TensorFlow','PyTorch','Figma',
  'Adobe Premiere Pro','After Effects','Next.js','Vue','Angular','Spring','Laravel',
  'Bootstrap','Tailwind','MongoDB','Redis','Kubernetes','AWS','Azure','GCP',
  'Illustrator','Photoshop','Adobe XD','Sketch','SolidWorks','AutoCAD','MATLAB','ANSYS'
]);

const TEMPLATES = [
  { name: 'Classic',   accent: '#1a56db', style: 'classic'   },
  { name: 'Modern',    accent: '#0f766e', style: 'modern'    },
  { name: 'Minimal',   accent: '#111827', style: 'minimal'   },
  { name: 'Executive', accent: '#7c3aed', style: 'executive' },
  { name: 'Tech',      accent: '#b91c1c', style: 'tech'      }
];

const ACTION_VERBS = [
  'built','led','designed','developed','implemented','reduced','increased','created',
  'optimized','managed','launched','deployed','automated','improved','delivered',
  'engineered','architected','integrated','streamlined','collaborated'
];

const ATS_KEYWORDS = [
  'python','javascript','react','sql','git','docker','agile','leadership',
  'communication','excel','machine learning','data','api','cloud','aws',
  'azure','node','typescript','java','c++','project management','teamwork'
];
