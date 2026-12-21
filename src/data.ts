import { Microscope, ShieldCheck, FileCheck2, Sprout, ScanFace, Fingerprint, BookOpen, UsersRound, Layers3, Smartphone, Palette, BrainCircuit, Sparkles, WandSparkles, Gem } from 'lucide-react';

export const links = {
  linkedin: 'https://www.linkedin.com/in/rebecca-ssesanga-042935187/',
  github: 'https://github.com/rebecca-ssesanga',
  instagram: 'https://www.instagram.com/nalybecks.hairstyles/',
  corn: 'https://github.com/rebecca-ssesanga/CornFAWDetector',
  hair: 'https://github.com/rebecca-ssesanga/nalybecks-afrofuturistic-ai',
};

export type Detail = { title: string; category: string; status?: string; summary: string; sections: { heading: string; body: string }[]; link?: string; linkLabel?: string; videoUrl?: string; };
export const research = [
  {
    title: 'AFRI-RISK',
    category: 'Frontier AI risk research',
    status: 'Research in progress',
    icon: Microscope, theme: 'teal',
    summary: 'Exploring African experts’ perspectives on frontier AI risks, priorities and governance capacity.',
    sections: [
      {heading:'Research focus',body:'AFRI-RISK examines how African AI researchers, policymakers and practitioners prioritise emerging and frontier AI risks, and what interventions and institutional capacities are needed to address them.'},
      {heading:'My contribution',body:'As a Governance-track fellow with BASE Research, I contributed to the literature review, survey design and piloting, expert recruitment, ethical data handling, and collaborative research preparation and presentation.'},
      {heading:'Current stage',body:'The research remains ongoing. The survey and presentation poster are part of the collaborative project; final analysis and publication are not yet represented as completed outcomes.'},
    ],
  },
  {
    title: 'AI for agriculture',
    category: 'Master’s research',
    status: 'Research completed',
    icon: Sprout, theme:'green',
    summary: 'A mobile machine learning application for detecting fall armyworm pest damage in maize leaves.',
    sections:[
      {heading:'Research question',body:'How can mobile machine learning support the identification of fall armyworm damage in maize leaves, including in agricultural contexts where resources and connectivity can be limited?'},
      {heading:'Method',body:'A dataset of 2,868 maize leaf images was used to compare VGG16, InceptionV3 and MobileNetV2. MobileNetV2 was selected and converted to TensorFlow Lite for an Android application.'},
      {heading:'Results and limitations',body:'The selected model achieved 99.65% accuracy on the held-out test set in the thesis experiments. Field validation included 300 maize leaves and an additional out-of-distribution evaluation using 50 non-maize images. High test accuracy does not guarantee comparable performance across all field environments.'}
    ],
    link: links.corn,linkLabel:'View repository',
  }
];

export const governance = [
  {
    title:'AI Impact Assessment',
    category:'Responsible AI • Case study 002',
    icon:FileCheck2,theme:'teal',
    summary:'A practical assessment of an AI-enabled recruitment system, examining potential impacts, affected stakeholders and safeguards.',
    sections:[
      {heading:'Scenario',body:'An organisation introduces an AI-enabled recruitment screening system. An impact assessment helps evaluate potential benefits, adverse impacts and the people affected before deployment.'},
      {heading:'Governance questions',body:'What decisions will the system influence? What data will be used? Who could experience unfair exclusion? Who is responsible for oversight, monitoring, and redress?'},
      {heading:'Practical approach',body:'Map stakeholders, evaluate potential risks and impacts, identify controls and accountability, and establish appropriate monitoring and escalation mechanisms. The assessment is a case study, not a claim that a real recruitment system has been audited.'}
    ],link:links.github,linkLabel:'Explore my GitHub portfolio',
  },
  {
    title:'AI Governance in Practice',
    category:'Educational series',
    icon:BookOpen,theme:'gold',
    summary:'Making AI governance practical through accessible scenarios, risk assessments and discussions about responsibility.',
    sections:[
      {heading:'The series',body:'AI Governance in Practice explores how principles of responsible AI become decisions, documentation, oversight and action across the AI lifecycle.'},
      {heading:'Topics',body:'The series covers AI accountability, AI impact assessment in recruitment, risk management, human oversight and practical governance artifacts.'},
      {heading:'Why it matters',body:'A useful governance process is not only about compliance documentation. It should help teams identify and respond to real impacts on people.'}
    ],link:links.linkedin,linkLabel:'Follow the series on LinkedIn',
  },
  {
    title:'Data protection & digital governance',
    category:'Professional practice',
    icon:ShieldCheck,theme:'navy',
    summary:'Data protection compliance, staff awareness and secure digital transformation in an NGO context.',
    sections:[
      {heading:'Professional context',body:'As ICT & Digital Officer and Data Protection Officer at Living Earth Uganda, I have supported data protection compliance, registration and reporting, consent processes and staff awareness.'},
      {heading:'Digital transformation',body:'My experience also includes the requirements, testing, deployment and onboarding of a management information system, and day-to-day ICT service and collaboration support.'},
    ]
  },
];

export const technical = [
  {
    title:'Corn FAW Detector',
    category:'Applied machine learning',
    icon:Sprout,theme:'green',
    summary:'Android-based maize leaf pest damage detection using MobileNetV2 and TensorFlow Lite.',
    sections:research[1].sections,
    link:links.corn,linkLabel:'View code on GitHub',
    tags:['Python','TensorFlow Lite','Android','MobileNetV2'],
  },
  {
    title:'Machine learning in cybersecurity',
    category:'Exploratory technical work',
    icon:Fingerprint,theme:'navy',
    summary:'Experiments in email phishing classification and network intrusion anomaly detection.',
    sections:[
      {heading:'Phishing classification',body:'Explored TF-IDF text representations and logistic regression and naive Bayes classifiers on a small experimental dataset.'},
      {heading:'Network anomalies',body:'Compared Isolation Forest with Local Outlier Factor using the UNSW-NB15 dataset and explored principal component analysis.'},
      {heading:'Scope',body:'These experiments are learning and exploratory projects; they are not production security systems or independently validated performance guarantees.'},
    ],link:links.github,linkLabel:'Explore my GitHub profile',
    tags:['Python','scikit-learn','NLP','Anomaly detection'],
  },
  {
    title:'Nalybecks Afrofuturistic AI',
    category:'Available prototype · In development',
    icon:ScanFace,theme:'gold',
    summary:'An experimental virtual hairstyle try-on prototype by Nalybecks Hairstyles, connecting natural hairstyling, African creativity and computer vision.',
    sections:[
      {heading:'Prototype',body:'The initial Streamlit prototype uses MediaPipe FaceMesh to support hairstyle visualisation through face-aware overlays.'},
      {heading:'Future direction',body:'Improved hair segmentation and a mobile experience are planned explorations, not completed features.'},
      {heading:'The bigger picture',body:'Nalybecks Hairstyles has operated as a mobile natural hair salon since August 2016. Active client services were paused in 2023, and this released prototype is an early step in its ongoing creative technology repositioning. Most planned technology capabilities remain in development or exploration.'},
    ],link:links.hair,linkLabel:'View prototype repository',
    tags:['Streamlit','MediaPipe','Computer vision'],
  },
];

export const vision = [
 {icon:Palette,title:'Natural hair mastery',body:'Building on years of mobile natural hairstyling and a commitment to the craft and care of African textured hair.'},
 {icon:Sparkles,title:'Afrofuturistic hairstyling',body:'Exploring and developing original, sculptural designs that look forward while honouring African identity.'},
 {icon:Layers3,title:'Hair art & commissions',body:'Planned custom hair art boards, physical prints, installations and digital collectibles, including NFTs.'},
 {icon:Gem,title:'Smart hair accessories',body:'A future exploration of wearable technology and functional, design-led hair accessories.'},
 {icon:BrainCircuit,title:'Hair technology',body:'Nalybecks Afrofuturistic AI is available as an early prototype; further digital design and beauty technology experiments are planned.'},
 {icon:UsersRound,title:'Project-based studio',body:'A future direction for selected client commissions, original collections, exhibitions and creative collaborations.'},
];

export const insights: Detail[] = [
  {title:'Who Is Accountable When AI Gets It Wrong?', category:'AI Governance in Practice • Episode 01',summary:'A hiring example that makes the relationship between automated decisions and accountability tangible.',
    sections:[{heading:'The scenario',body:'An AI-enabled hiring system screens out a candidate. Who is accountable for the decision: the developer, the employer, the system operator, or some combination of them?'},{heading:'The governance lesson',body:'AI systems do not remove the responsibility of the people and organisations that design, select, deploy and oversee them. Clear roles, human oversight, documentation and routes to challenge decisions are important practical safeguards.'}],link:links.linkedin,linkLabel:'Follow on LinkedIn',videoUrl:'https://www.youtube.com/watch?v=Ky1OPGKdZRA'},
  {title:'Data Privacy Is Not the Same as AI Safety',category:'AI Governance in Practice • Episode 02',summary:'Exploring the distinction between protecting personal data and addressing the broader risks of AI systems.',sections:[],videoUrl:'https://www.youtube.com/watch?v=eHtDvDsejQw'},
  {title:'AI Governance in Recruitment: AI Impact Assessment',category:'AI Governance in Practice • Episode 03',summary:'How an impact assessment can help organisations anticipate and address harms before deploying recruitment AI.',
    sections:[{heading:'Why assess impact?',body:'Recruitment systems can affect livelihoods and access to opportunity. An impact assessment asks how an AI system may affect people and rights, not only whether the model performs well.'},{heading:'What to consider',body:'Consider the intended purpose, affected groups, data, potential discrimination, oversight, transparency and redress. Record decisions and revisit them when the system or use context changes.'}],link:links.github,linkLabel:'Explore governance artifacts',videoUrl:'https://www.youtube.com/watch?v=erxAsGaz8jA'},
];

export const experience = [
 {period:'Aug 2021 – Present',role:'ICT & Digital Officer / Data Protection Officer',org:'Living Earth Uganda',body:'Digital transformation, management information systems, ICT services, and institutional data protection compliance.'},
 {period:'Sep – Dec 2026',role:'AI Safety & Ethics Research Fellow · Governance track',org:'BASE Research',body:'Selected from 1,200+ applicants; contributing to the ongoing AFRI-RISK collaborative research project.'},
 {period:'Aug 2016 – Present',role:'Founder & Creative Innovator',org:'Nalybecks Hairstyles',body:'Founded a mobile natural hair salon; paused active client services in 2023 and shifted towards online presence, Afrofuturistic hair artistry and creative technology development.'},
 {period:'Nov 2018 – Nov 2019',role:'Temporary Systems Officer (WAN)',org:'National Information Technology Authority – Uganda',body:'Government network connectivity, service acceptance, SLA coordination and implementation support.'},
];
export const education = [
 {degree:'MSc, Technology Innovation & Industrial Development',school:'Makerere University',date:'2025'},
 {degree:'BSc, Software Engineering',school:'Makerere University',date:'2017'}
];
