// Single source of truth for the International Program menu and its pages.
// Each entry becomes a route at /international/:slug and a link in the navbar.
// Content is a structured first version: replace summary, glance, covers, eligibility
// and steps with the official Office of International Affairs details when they are ready.

export const internationalPrograms = [
  {
    slug: 'iisma',
    name: 'IISMA',
    full: 'Indonesian International Student Mobility Awards',
    tagline: 'A government-funded semester at a partner university abroad.',
    summary: [
      'IISMA is a national scholarship for undergraduate students to study for one semester at a university overseas. Students take courses abroad and the credits are recognised towards their degree at UHO.',
      'UHO students apply through the national selection and, once awarded, are supported by the Office of International Affairs with nomination letters, learning agreements and pre-departure preparation.',
    ],
    glance: [
      ['Level', 'Undergraduate (S1)'],
      ['Duration', 'One semester'],
      ['Funding', 'Scholarship, normally covering tuition and living support'],
      ['Destination', 'Partner universities listed in the national programme'],
      ['Intake', 'Announced by the national programme each year'],
    ],
    covers: [
      { title: 'Courses abroad', desc: 'A full semester of coursework selected with an academic advisor and approved before departure.' },
      { title: 'Credit recognition', desc: 'Credits earned abroad are converted into UHO credits through the learning agreement.' },
      { title: 'Cultural programme', desc: 'Orientation, buddy support and community activities arranged by the host university.' },
    ],
    eligibility: [
      'Active UHO undergraduate student with good academic standing',
      'Meets the minimum GPA and English proficiency set by the national call',
      'Approved by the study programme and faculty',
    ],
    steps: [
      'Follow the national call and prepare the required documents',
      'Request a recommendation and nomination from your faculty',
      'Submit the application through the official IISMA portal',
      'Join the selection stages and wait for the announcement',
      'Attend the pre-departure briefing and complete the learning agreement',
    ],
  },
  {
    slug: 'ict',
    name: 'ICT',
    full: 'International Credit Transfer',
    tagline: 'Credits earned abroad that count towards your UHO degree.',
    summary: [
      'International Credit Transfer lets UHO students take courses at a partner institution and have those credits recognised in their UHO transcript.',
      'The programme works through a learning agreement agreed between the student, the home study programme and the host university before the course begins.',
    ],
    glance: [
      ['Level', 'Undergraduate and postgraduate'],
      ['Duration', 'Follows the host course, from weeks to one semester'],
      ['Funding', 'Self-funded or through available scholarships'],
      ['Destination', 'Partner universities with an agreement in force'],
      ['Intake', 'Per semester'],
    ],
    covers: [
      { title: 'Course matching', desc: 'Host courses are compared with the UHO curriculum so the learning outcomes line up.' },
      { title: 'Learning agreement', desc: 'A signed plan that states which courses are taken and how many credits are recognised.' },
      { title: 'Transcript conversion', desc: 'Grades from the host university are converted and recorded on return.' },
    ],
    eligibility: [
      'Active UHO student approved by the study programme',
      'Host course accepted by the home faculty',
      'Meets the language and academic requirements of the host university',
    ],
    steps: [
      'Choose a partner university and the courses you want to take',
      'Agree the course list with your academic advisor',
      'Sign the learning agreement with the faculty and host university',
      'Study at the host university',
      'Submit the host transcript for credit conversion at UHO',
    ],
  },
  {
    slug: 'sea-teacher',
    name: 'SEA Teacher',
    full: 'Southeast Asia Teacher Exchange',
    tagline: 'Teaching practice for student teachers in Southeast Asia.',
    summary: [
      'SEA Teacher is a regional exchange in which student teachers do a short teaching practicum in a partner school or university in another Southeast Asian country.',
      'It is open to students of the teacher education faculty and builds classroom experience in a different language and curriculum setting.',
    ],
    glance: [
      ['Level', 'Undergraduate, teacher education'],
      ['Duration', 'Short practicum period'],
      ['Funding', 'Varies by host and programme year'],
      ['Destination', 'Partner institutions in Southeast Asia'],
      ['Intake', 'Announced by the faculty and the programme'],
    ],
    covers: [
      { title: 'Teaching practicum', desc: 'Supervised classroom teaching in a host school with a mentor teacher.' },
      { title: 'Cultural exchange', desc: 'Time with local students, teachers and host families to learn the education system.' },
      { title: 'Reflection and report', desc: 'A practicum report that is assessed by the home study programme.' },
    ],
    eligibility: [
      'Student of the teacher education faculty (FKIP)',
      'Has completed the required teaching courses',
      'Recommended by the study programme',
    ],
    steps: [
      'Watch for the call from the faculty and the International Office',
      'Submit your application with the required documents',
      'Join the selection and language interview',
      'Complete the pre-departure briefing',
      'Teach at the host school and submit your practicum report',
    ],
  },
  {
    slug: 'joint-dual-degree',
    name: 'Joint / Dual Degree',
    full: 'Joint and Dual Degree Programme',
    tagline: 'Study at two universities and graduate with an international qualification.',
    summary: [
      'In a dual degree students complete part of their study at UHO and part at a partner university, and receive a degree from each. A joint degree results in one shared qualification from both institutions.',
      'Each pathway is defined in a specific agreement between UHO and the partner, including the curriculum, the time spent at each campus and tuition arrangements.',
    ],
    glance: [
      ['Level', 'Master and doctoral, selected undergraduate pathways'],
      ['Duration', 'Set by the agreement, normally longer than a single degree'],
      ['Funding', 'Self-funded or through scholarships'],
      ['Destination', 'Partners with a signed degree agreement'],
      ['Intake', 'Per pathway'],
    ],
    covers: [
      { title: 'Shared curriculum', desc: 'A study plan that lists which courses are taken at UHO and which at the partner.' },
      { title: 'Two qualifications', desc: 'Dual degrees award a certificate from each university; joint degrees award one shared certificate.' },
      { title: 'Joint supervision', desc: 'Research students are guided by supervisors from both institutions.' },
    ],
    eligibility: [
      'Admitted to a study programme covered by a dual or joint degree agreement',
      'Meets the entry requirements of both universities',
      'Meets the English proficiency requirement of the partner',
    ],
    steps: [
      'Check which study programmes have an active degree agreement',
      'Apply to UHO and to the partner university',
      'Receive approval from both institutions',
      'Study at UHO and at the partner according to the study plan',
      'Complete both degrees and collect the certificates',
    ],
  },
  {
    slug: 'student-exchange',
    name: 'Student Exchange',
    full: 'Student Exchange Programme',
    tagline: 'One or two semesters abroad, with credits transferred home.',
    summary: [
      'Student Exchange sends UHO students to partner universities for one or two semesters, and welcomes students from those partners to UHO. Tuition is usually paid at the home university.',
      'It is the most direct way to use the bilateral agreements listed under Partnership, and credits are transferred through a learning agreement.',
    ],
    glance: [
      ['Level', 'Undergraduate and postgraduate'],
      ['Duration', 'One to two semesters'],
      ['Funding', 'Self-funded or through scholarships; tuition normally at home university'],
      ['Destination', 'Partner universities under bilateral agreements'],
      ['Intake', 'September and February'],
    ],
    covers: [
      { title: 'Outbound exchange', desc: 'UHO students study at a partner university for a semester or a year.' },
      { title: 'Inbound exchange', desc: 'Partner students join UHO courses with buddy support and an orientation programme.' },
      { title: 'Credit transfer', desc: 'Courses are agreed beforehand and recorded on return.' },
    ],
    eligibility: [
      'Active UHO student who has finished at least two semesters',
      'Minimum GPA set by the faculty and the host university',
      'Nominated by the faculty to the host university',
    ],
    steps: [
      'Choose a partner university from the agreement list',
      'Submit the application with transcript and motivation letter',
      'Receive nomination and acceptance from the host',
      'Apply for the visa and prepare accommodation',
      'Study abroad, then transfer your credits at UHO',
    ],
  },
  {
    slug: 'short-program',
    name: 'Short Program',
    full: 'Short Program, Summer and Winter School',
    tagline: 'Two to four weeks of study, research and fieldwork.',
    summary: [
      'Short Programs are intensive courses that run for a few weeks, in the break between semesters. Themes include marine research, Wallacea biodiversity, coastal development and language and culture.',
      'They suit students who cannot leave for a full semester, and they are open to both UHO students going abroad and international students coming to Kendari.',
    ],
    glance: [
      ['Level', 'Undergraduate and postgraduate'],
      ['Duration', 'Two to four weeks'],
      ['Funding', 'Programme fee, with scholarships in some years'],
      ['Destination', 'UHO and partner universities'],
      ['Intake', 'June and December'],
    ],
    covers: [
      { title: 'Expert lectures', desc: 'Short courses taught by UHO and partner lecturers on a set theme.' },
      { title: 'Fieldwork', desc: 'Site visits and field research in Southeast Sulawesi, including coastal and forest areas.' },
      { title: 'Certificate', desc: 'A certificate of completion, with credit recognition where agreed.' },
    ],
    eligibility: [
      'Active university student',
      'Basic English proficiency for the chosen programme',
      'Approval from the home study programme if credits are requested',
    ],
    steps: [
      'Pick a programme from the current announcement',
      'Register online and submit the required documents',
      'Receive the confirmation and pay the programme fee, if any',
      'Join the programme',
      'Collect your certificate and, if needed, credit recognition',
    ],
  },
  {
    slug: 'kkn-international',
    name: 'KKN International',
    full: 'International Community Service Programme',
    tagline: 'Community service that brings students from different countries together.',
    summary: [
      'KKN International is a community service programme in which UHO students work together with students from partner universities in villages and coastal communities.',
      'Teams plan and carry out projects with local partners, such as education, health awareness, environmental restoration and small enterprise support.',
    ],
    glance: [
      ['Level', 'Undergraduate'],
      ['Duration', 'Several weeks, following the KKN schedule'],
      ['Funding', 'Programme fee and available support'],
      ['Destination', 'Villages in Southeast Sulawesi or partner locations'],
      ['Intake', 'Announced with each KKN period'],
    ],
    covers: [
      { title: 'Mixed teams', desc: 'Students from different universities and countries work in one team in the same village.' },
      { title: 'Community projects', desc: 'Projects are planned with village leaders and follow local needs.' },
      { title: 'KKN credit', desc: 'Participation is recognised as the mandatory KKN course.' },
    ],
    eligibility: [
      'UHO student who is eligible to take KKN',
      'International students from partner universities',
      'Willing to live and work in a community setting',
    ],
    steps: [
      'Register for the international KKN track',
      'Join the team formation and briefing',
      'Prepare the project plan with the supervisor',
      'Live and work in the community',
      'Present the final report and results',
    ],
  },
  {
    slug: 'thesis-co-supervision',
    name: 'Thesis Co-supervision',
    full: 'International Thesis Co-supervision',
    tagline: 'A thesis or dissertation guided by a UHO and an overseas supervisor.',
    summary: [
      'Thesis Co-supervision adds a supervisor from a partner university to a UHO student\'s thesis or dissertation committee. The overseas supervisor advises on method, writing and publication.',
      'Students can work remotely with the co-supervisor or travel for a research visit, depending on the agreement and the available funding.',
    ],
    glance: [
      ['Level', 'Master and doctoral'],
      ['Duration', 'Follows the thesis or dissertation timeline'],
      ['Funding', 'Research grants or self-funded; some visits supported by partners'],
      ['Destination', 'Remote, or a research visit to the partner'],
      ['Intake', 'At any time, after the topic is approved'],
    ],
    covers: [
      { title: 'Co-supervisor', desc: 'A named supervisor from the partner university joins the committee.' },
      { title: 'Research visit', desc: 'An optional stay at the partner laboratory or library for data collection and writing.' },
      { title: 'Joint publication', desc: 'The aim is an international journal article co-authored with the supervisors.' },
    ],
    eligibility: [
      'Master or doctoral student with an approved research topic',
      'Main supervisor agrees to the co-supervision',
      'The partner university has an agreement or agrees to a letter of invitation',
    ],
    steps: [
      'Discuss the idea with your main supervisor',
      'Identify a co-supervisor at a partner university',
      'Submit the request to the faculty and the International Office',
      'Receive the formal appointment letter',
      'Work with both supervisors and plan any research visit',
    ],
  },
]

export const getProgram = (slug) => internationalPrograms.find((p) => p.slug === slug)
