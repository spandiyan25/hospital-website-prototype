/* ==========================================================================
   mock-data.js — DEMONSTRATION DATASET
   --------------------------------------------------------------------------
   Every doctor, department write-up, package, article and testimonial in this
   file is FICTIONAL, created for this prototype. Clinical content is written
   to be plausible and generally accurate at a public-information level, but it
   is MARKED AS PENDING CLINICAL REVIEW throughout the UI and must be reviewed
   and signed off by the hospital's own clinicians before any public launch.
   Prices, durations and availability are illustrative.

   Assembled in parts (see the push() calls appended below) purely to keep the
   file maintainable; the end result is one window.MOCK_DATA object.
   ========================================================================== */

window.MOCK_DATA = {

  /* ======================================================================
     SPECIALITIES  (icon keys resolve against ICONS in components.js)
     coe: true  ->  featured as a Centre of Excellence on the homepage
     ====================================================================== */
  specialities: [
    {
      id: 'cardiology',
      name: 'Cardiology',
      nameTa: 'இதயவியல்',
      icon: 'heart',
      coe: true,
      coeOrder: 1,
      short: 'Round-the-clock interventional cardiology, a dedicated cath lab and a chest-pain pathway measured in minutes.',
      shortTa: 'இரவு பகல் இடையீட்டு இதய சிகிச்சை, சிறப்பு கேத் லேப் மற்றும் நெஞ்சுவலி சிகிச்சைப் பாதை.',
      overview: [
        'The Department of Cardiology runs the hospital\'s chest-pain pathway, a 24-hour catheterisation laboratory and a non-invasive diagnostic suite covering echocardiography, stress testing and ambulatory monitoring. A patient arriving with suspected myocardial infarction is triaged, has an ECG recorded and read, and — where primary angioplasty is indicated — moves to the cath lab without waiting for an outpatient referral.',
        'Beyond acute care, the department manages the long conditions that dominate this district: hypertension, diabetic heart disease, heart failure and rheumatic valve disease. Follow-up clinics are deliberately scheduled so that a patient from a surrounding village can complete consultation, investigation and medication collection in a single visit.'
      ],
      conditions: ['Heart attack and acute coronary syndrome', 'Angina and coronary artery disease', 'Heart failure', 'Hypertension', 'Cardiac arrhythmias and palpitations', 'Rheumatic and degenerative valve disease', 'Congenital heart disease in adults', 'Cardiomyopathy'],
      services: ['Coronary angiography and angioplasty (PTCA) with stenting', 'Primary angioplasty for acute heart attack', 'Permanent pacemaker implantation', 'Echocardiography — transthoracic and transoesophageal', 'Treadmill stress testing', 'Holter and ambulatory BP monitoring', 'Heart failure clinic', 'Preventive cardiology and lipid clinic'],
      facilities: ['24-hour catheterisation laboratory with flat-panel imaging', 'Coronary care unit with central monitoring', 'Dedicated cardiac echo suite', 'Cardiac rehabilitation gym'],
      prep: ['For a treadmill test, wear comfortable shoes and loose clothing, and bring previous ECGs.', 'For angiography, you will be asked to fast for about six hours; a relative should accompany you.', 'Bring all current medicines in their original strips — not a written list.', 'Tell the team if you take blood thinners, metformin or herbal preparations.'],
      faqs: [
        { q: 'I have chest pain right now. Should I book an appointment?', a: 'No. Call the emergency number or come directly to the emergency department. Chest pain is assessed immediately and does not require an appointment. An online booking could delay you by hours.' },
        { q: 'Do I need a referral to see a cardiologist?', a: 'No referral is required. If you already have reports from another hospital, bring them — it often avoids repeating tests.' },
        { q: 'How long does an angioplasty admission take?', a: 'A straightforward planned angioplasty is typically a one- to two-night stay, subject to your cardiologist\'s assessment. Emergency cases vary.' },
        { q: 'Is cashless treatment available for cardiac procedures?', a: 'Insurance and TPA desks assist with pre-authorisation. Cover depends entirely on your policy terms, waiting periods and sub-limits — the desk will confirm in writing before a planned procedure.' }
      ],
      related: ['critical-care', 'general-medicine', 'nephrology', 'radiology']
    },
    {
      id: 'orthopaedics',
      name: 'Orthopaedics',
      nameTa: 'எலும்பியல்',
      icon: 'bone',
      coe: true,
      coeOrder: 2,
      short: 'Joint replacement, arthroscopy and trauma fixation, with physiotherapy built into the same pathway.',
      shortTa: 'மூட்டு மாற்று அறுவை சிகிச்சை, ஆர்த்ரோஸ்கோபி மற்றும் எலும்பு முறிவு சிகிச்சை.',
      overview: [
        'Orthopaedics covers three distinct streams: trauma, degenerative joint disease and sports injury. Road-traffic and workplace trauma arrives through the emergency department and is stabilised and fixed by the on-call orthopaedic team. Elective work is dominated by knee and hip replacement — a reflection of how common advanced osteoarthritis is among people who have done physical work for decades.',
        'Arthroscopic surgery allows many knee and shoulder problems to be treated through small portals with a markedly shorter recovery. Every surgical patient is seen by physiotherapy before the operation, not only after it, so rehabilitation targets are set in advance.'
      ],
      conditions: ['Osteoarthritis of the knee and hip', 'Fractures and dislocations', 'Ligament tears — ACL, PCL, meniscus', 'Frozen shoulder and rotator cuff injury', 'Lower back and neck pain', 'Osteoporosis and fragility fractures', 'Club foot and paediatric deformity', 'Sports and overuse injuries'],
      services: ['Total knee replacement', 'Total hip replacement', 'Knee and shoulder arthroscopy', 'Closed and open fracture fixation', 'Spine stabilisation surgery', 'Joint injection and platelet-rich plasma therapy', 'Fracture clinic', 'Pre- and post-operative physiotherapy'],
      facilities: ['Modular orthopaedic theatre with laminar airflow', 'C-arm image intensifier', 'Dedicated plaster and fracture room', 'Physiotherapy and gait-training gym'],
      prep: ['Bring previous X-rays and MRI films, not just reports.', 'For joint replacement assessment, expect blood tests, an ECG and a dental review.', 'Wear or bring loose clothing that lets the joint be examined.', 'If you use a walking stick or frame, bring it to the appointment.'],
      faqs: [
        { q: 'How long before I can walk after a knee replacement?', a: 'Most patients stand and take supported steps within 24 hours, and walk with a frame before discharge. Independent walking usually follows over four to six weeks, guided by physiotherapy.' },
        { q: 'Can a torn ligament heal without surgery?', a: 'Some partial tears respond to physiotherapy and bracing. Complete tears in an active person usually need reconstruction. The decision rests on the MRI findings and how much instability you have.' },
        { q: 'Do you treat children\'s bone problems?', a: 'Yes — paediatric fractures and deformity are managed jointly with the paediatrics department.' }
      ],
      related: ['physiotherapy', 'emergency', 'neurosurgery', 'radiology']
    },
    {
      id: 'neurology',
      name: 'Neurology',
      nameTa: 'நரம்பியல்',
      icon: 'brain',
      coe: true,
      coeOrder: 3,
      short: 'A stroke-ready service with CT imaging on arrival, plus epilepsy, headache and movement-disorder clinics.',
      shortTa: 'பக்கவாதம், வலிப்பு, தலைவலி மற்றும் அசைவுக் கோளாறு சிகிச்சை.',
      overview: [
        'Neurology\'s highest-stakes work is stroke. The department runs a protocol in which a patient with sudden weakness, facial droop or speech difficulty is imaged on arrival and assessed for thrombolysis against the clock — because the window in which clot-dissolving treatment helps is measured in hours, not days.',
        'The outpatient side carries a heavy load of epilepsy, chronic headache, neuropathy and Parkinson\'s disease. Electrophysiology — EEG, nerve conduction studies and EMG — is done in-house, which shortens the diagnostic loop considerably for patients travelling in from the district.'
      ],
      conditions: ['Stroke and transient ischaemic attack', 'Epilepsy and seizure disorders', 'Migraine and chronic headache', 'Parkinson\'s disease and tremor', 'Peripheral neuropathy — including diabetic', 'Multiple sclerosis and demyelinating disease', 'Myasthenia gravis', 'Dementia and memory disorders'],
      services: ['Acute stroke assessment and thrombolysis pathway', 'Electroencephalography (EEG)', 'Nerve conduction studies and EMG', 'Epilepsy clinic with drug-level monitoring', 'Headache clinic', 'Movement disorder clinic', 'Botulinum toxin therapy for spasticity', 'Post-stroke rehabilitation with physiotherapy'],
      facilities: ['CT imaging available 24 hours', 'Neurology high-dependency beds', 'Electrophysiology laboratory', 'Stroke rehabilitation unit'],
      prep: ['For an EEG, wash your hair and use no oil or gel beforehand.', 'Do not stop anti-epileptic medication before a review unless a doctor tells you to.', 'Bring a written account of a seizure or episode from someone who witnessed it — it is often more useful than any test.', 'For nerve studies, avoid applying cream or lotion to the limbs that day.'],
      faqs: [
        { q: 'What are the warning signs of a stroke?', a: 'Sudden weakness or numbness on one side, a drooping face, slurred or absent speech, sudden loss of vision, or sudden severe imbalance. Treat any of these as an emergency and come immediately — do not wait to see whether it passes.' },
        { q: 'Is epilepsy curable?', a: 'Many people become seizure-free on medication, and some can eventually stop treatment under supervision. Whether that applies to you depends on the seizure type, EEG findings and how long you have been controlled.' },
        { q: 'Can my headaches be treated without scans?', a: 'Often, yes. Most headaches are diagnosed from the history. Imaging is used when there are specific warning features, which your neurologist will explain.' }
      ],
      related: ['neurosurgery', 'critical-care', 'radiology', 'physiotherapy']
    },
    {
      id: 'obgyn',
      name: 'Obstetrics and Gynaecology',
      nameTa: 'மகப்பேறு மற்றும் மகளிர் மருத்துவம்',
      icon: 'mother',
      coe: true,
      coeOrder: 4,
      short: 'Antenatal care, a 24-hour labour service with neonatal support next door, and laparoscopic gynaecological surgery.',
      shortTa: 'கர்ப்பகால பரிசோதனை, 24 மணி நேர பிரசவ சேவை மற்றும் மகளிர் அறுவை சிகிச்சை.',
      overview: [
        'The obstetric service runs a structured antenatal programme — scheduled scans, screening bloods, gestational diabetes testing and anaesthetic review — and a labour ward staffed day and night, with the neonatal intensive care unit on the same floor rather than in another block. Obstetric haemorrhage and pre-eclampsia protocols are rehearsed, and blood products are available on site.',
        'Gynaecology handles the full non-obstetric range: abnormal bleeding, fibroids, ovarian cysts, prolapse and infertility assessment. Where surgery is needed, laparoscopic and hysteroscopic approaches are preferred, which shortens hospital stay and recovery substantially for women who need to return to work or family care.'
      ],
      conditions: ['Pregnancy — routine and high risk', 'Gestational diabetes and pregnancy hypertension', 'Fibroids and abnormal uterine bleeding', 'Polycystic ovary syndrome', 'Ovarian cysts and endometriosis', 'Uterine prolapse', 'Infertility', 'Menopausal symptoms'],
      services: ['Antenatal clinic with structured scan schedule', '24-hour labour and delivery service', 'Caesarean section and operative delivery', 'High-risk pregnancy clinic', 'Laparoscopic hysterectomy and myomectomy', 'Hysteroscopy', 'Infertility assessment and ovulation induction', 'Cervical screening and colposcopy'],
      facilities: ['Labour rooms with continuous foetal monitoring', 'Dedicated obstetric theatre', 'Level II neonatal intensive care unit on the same floor', 'Lactation and newborn care support'],
      prep: ['Bring your antenatal card and all previous scan reports to every visit.', 'For a pelvic ultrasound, a full bladder is usually needed — drink water and do not pass urine for an hour before.', 'A female attendant is welcome at every examination, and a chaperone is offered.', 'Fasting is required for the glucose tolerance test — the clinic will tell you for how long.'],
      faqs: [
        { q: 'How many antenatal visits will I need?', a: 'A routine pregnancy generally involves around eight to ten visits, becoming more frequent in the last weeks. High-risk pregnancies are seen more often.' },
        { q: 'Can I have a normal delivery after a previous caesarean?', a: 'Sometimes. It depends on why the first caesarean was done, the scar, the baby\'s position and how this pregnancy progresses. Your obstetrician will discuss it well before your due date.' },
        { q: 'Is a female doctor available?', a: 'Yes. The department has female consultants and you may request one when booking. Use the gender filter in Find a Doctor.' }
      ],
      related: ['paediatrics', 'critical-care', 'general-surgery', 'radiology']
    },
    {
      id: 'oncology',
      name: 'Oncology',
      nameTa: 'புற்றுநோயியல்',
      icon: 'ribbon',
      coe: true,
      coeOrder: 5,
      short: 'Medical oncology, day-care chemotherapy and a weekly multidisciplinary tumour board that plans every case jointly.',
      shortTa: 'புற்றுநோய் மருத்துவம், கீமோதெரபி மற்றும் வாராந்திர கட்டி வாரியம்.',
      overview: [
        'Cancer care is organised around a tumour board: a weekly meeting at which the oncologist, surgeon, pathologist and radiologist review each new diagnosis together and agree a plan before treatment starts. This matters because sequencing — whether surgery, chemotherapy or radiotherapy comes first — often affects outcome more than any single treatment choice.',
        'Chemotherapy is delivered in a dedicated day-care unit with reclining chairs, trained oncology nursing and protocols for managing infusion reactions. Patients requiring radiotherapy are referred to partner centres with their full workup prepared, so no investigation is repeated.'
      ],
      conditions: ['Breast cancer', 'Head and neck cancers', 'Gastrointestinal cancers', 'Lung cancer', 'Cervical and ovarian cancer', 'Lymphoma and leukaemia', 'Prostate and bladder cancer', 'Cancer of unknown primary'],
      services: ['Multidisciplinary tumour board', 'Day-care chemotherapy unit', 'Targeted and hormonal therapy', 'Image-guided and core-needle biopsy', 'Port insertion and chemotherapy access', 'Cancer screening clinic', 'Pain and palliative care support', 'Nutrition counselling during treatment'],
      facilities: ['Dedicated chemotherapy day-care unit', 'Cytotoxic drug preparation area', 'Histopathology and immunohistochemistry', 'Counselling room for family discussions'],
      prep: ['Bring every previous biopsy report, slide and block — these are often needed for further testing.', 'Bring a family member to the first consultation; treatment discussions cover a great deal at once.', 'Blood counts are checked before each chemotherapy cycle; allow time for the result on the day.', 'Tell the team about every supplement or traditional medicine you are taking, as some interact with chemotherapy.'],
      faqs: [
        { q: 'What is a tumour board and why does it matter?', a: 'It is a meeting where specialists from different fields plan your treatment together rather than in sequence. It reduces the chance of a step being taken in the wrong order, and it means your plan is not dependent on a single opinion.' },
        { q: 'Will I lose my hair with chemotherapy?', a: 'It depends entirely on which drugs you receive. Some cause hair loss, many do not. Your oncologist will tell you specifically what to expect from your regimen.' },
        { q: 'Is radiotherapy available here?', a: 'Not on site in this prototype. Patients needing radiotherapy are referred to a partner centre with their complete workup, and oncology follow-up continues here.' }
      ],
      related: ['general-surgery', 'gastroenterology', 'radiology', 'general-medicine']
    },
    {
      id: 'emergency',
      name: 'Emergency and Trauma Care',
      nameTa: 'அவசர மற்றும் விபத்து சிகிச்சை',
      icon: 'siren',
      coe: true,
      coeOrder: 6,
      short: 'An emergency department that never closes or diverts, on a national-highway corridor where trauma arrives without warning.',
      shortTa: 'எப்போதும் மூடப்படாத அவசர சிகிச்சைப் பிரிவு — நெடுஞ்சாலை விபத்து சிகிச்சைக்கு தயார்.',
      overview: [
        'Kumarapalayam sits on a busy road corridor, and road-traffic trauma is the department\'s single largest category of serious presentation. The emergency department is organised around triage: on arrival every patient is categorised by clinical urgency, not by order of arrival, so a patient in shock is seen ahead of a patient with a stable injury however long the latter has waited.',
        'Resuscitation bays are equipped for airway management, chest drainage and massive transfusion. Imaging and the operating theatres are reachable without leaving the building, and the on-call surgical, orthopaedic, cardiology and anaesthetic teams are resident rather than called in from home.'
      ],
      conditions: ['Road traffic and workplace trauma', 'Chest pain and suspected heart attack', 'Stroke and sudden neurological deficit', 'Breathlessness and acute asthma', 'Poisoning, snake bite and overdose', 'Burns', 'Severe infection and sepsis', 'Fractures and head injury'],
      services: ['Triage on arrival, 24 hours', 'Resuscitation and advanced life support', 'Advanced life support ambulance dispatch', 'Emergency imaging — X-ray, CT, ultrasound', 'Emergency surgery access', 'Observation and short-stay unit', 'Snake bite and poisoning management', 'Burns stabilisation and referral'],
      facilities: ['Resuscitation bays with ventilator and defibrillator at each bed', 'Dedicated emergency CT access', 'Emergency theatre on standby', 'Ambulance bay with direct trolley access'],
      prep: ['Do not wait for an appointment in an emergency — come directly or call the emergency number.', 'If you can, bring the patient\'s medicine strips and any known allergy information.', 'For a suspected snake bite, immobilise the limb and come immediately; do not apply a tourniquet or attempt to cut the wound.', 'One attendant is admitted with the patient into the resuscitation area; others are directed to the waiting area.'],
      faqs: [
        { q: 'Will I be seen in the order I arrived?', a: 'No — and this is deliberate. Patients are seen in order of clinical urgency. Someone who arrives after you with a life-threatening problem will be treated first. The triage nurse will tell you your category and expected wait.' },
        { q: 'Is the ambulance service free?', a: 'Ambulance charges apply and depend on the type of ambulance and distance. The exact charge is told to you before dispatch wherever the situation allows.' },
        { q: 'Does the emergency department ever close or divert patients?', a: 'No. The department is staffed 24 hours a day, every day, including festivals.' }
      ],
      related: ['critical-care', 'orthopaedics', 'cardiology', 'anaesthesiology']
    }
  ]
};

/* ---- Specialities, part 2 ---- */
MOCK_DATA.specialities.push(
  {
    id: 'general-medicine',
    name: 'General Medicine',
    nameTa: 'பொது மருத்துவம்',
    icon: 'stethoscope',
    coe: false,
    short: 'The first point of contact for most illness, and the department that manages diabetes and hypertension long term.',
    shortTa: 'பெரும்பாலான நோய்களுக்கான முதல் தொடர்பு; நீரிழிவு மற்றும் உயர் இரத்த அழுத்த சிகிச்சை.',
    overview: [
      'General Medicine sees more patients than any other department and acts as the hospital\'s diagnostic hub. Undifferentiated symptoms — fever, fatigue, breathlessness, weight loss, unexplained pain — are worked up here before a patient is directed to a sub-speciality, which avoids the common and expensive mistake of entering the system through the wrong door.',
      'The department also carries the chronic disease load of the district. Diabetes and hypertension are managed in structured clinics with scheduled reviews of HbA1c, kidney function, eyes and feet, rather than only when something goes wrong.'
    ],
    conditions: ['Diabetes mellitus', 'Hypertension', 'Thyroid disorders', 'Fever of unknown origin', 'Dengue, typhoid and tropical infections', 'Anaemia', 'Lipid disorders and obesity', 'Tuberculosis'],
    services: ['General outpatient consultation', 'Diabetes clinic with foot and eye screening', 'Hypertension and lipid clinic', 'Thyroid clinic', 'Infectious disease assessment', 'Pre-operative medical fitness review', 'Vaccination for adults', 'Inpatient medical care'],
    facilities: ['Dedicated chronic disease clinic rooms', 'Point-of-care glucose and HbA1c testing', 'Diabetic foot assessment room', 'Isolation beds for infectious cases'],
    prep: ['Bring all current medicines in their strips, including anything bought over the counter.', 'For fasting blood tests, do not eat for 8–10 hours but keep drinking water.', 'Bring a home blood-pressure or sugar record if you keep one — it changes treatment decisions.', 'Note when your fever started and its pattern through the day.'],
    faqs: [
      { q: 'Should I see a general physician or go straight to a specialist?', a: 'For a new or unclear problem, start with general medicine. Going directly to a sub-speciality often means investigations are repeated when the problem turns out to sit elsewhere.' },
      { q: 'How often should diabetes be reviewed?', a: 'Generally every three months while treatment is being adjusted, with HbA1c at each review, and an annual check of kidneys, eyes and feet. Your physician will set your interval.' },
      { q: 'Do you offer same-day reports?', a: 'Most routine blood tests and imaging are reported the same day. Histopathology and specialised tests take longer, and the lab will tell you when collecting.' }
    ],
    related: ['cardiology', 'nephrology', 'pulmonology', 'gastroenterology']
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    nameTa: 'பொது அறுவை சிகிச்சை',
    icon: 'scalpel',
    coe: false,
    short: 'Laparoscopic gallbladder, hernia and appendix surgery, plus emergency abdominal operating around the clock.',
    shortTa: 'லேபராஸ்கோபிக் பித்தப்பை, குடலிறக்கம் மற்றும் அவசர அறுவை சிகிச்சை.',
    overview: [
      'General Surgery performs the bulk of the hospital\'s operative work. Most routine abdominal operations — gallbladder removal, hernia repair, appendicectomy — are done laparoscopically through small incisions, which typically means a shorter stay, less pain and a faster return to work than open surgery.',
      'The department also provides the emergency surgical cover that an unscheduled service depends on: perforations, obstruction, abscesses and trauma laparotomy, with a theatre and anaesthetic team available at any hour.'
    ],
    conditions: ['Gallstones and cholecystitis', 'Inguinal and ventral hernia', 'Appendicitis', 'Haemorrhoids, fissure and fistula', 'Breast lumps and abscesses', 'Thyroid swellings', 'Varicose veins', 'Soft tissue lumps and lipomas'],
    services: ['Laparoscopic cholecystectomy', 'Laparoscopic and open hernia repair', 'Laparoscopic appendicectomy', 'Proctology — haemorrhoid and fistula surgery', 'Breast lump excision and biopsy', 'Thyroid surgery', 'Emergency laparotomy', 'Wound and diabetic foot care'],
    facilities: ['Laparoscopic towers with HD imaging', 'Modular theatres with laminar airflow', 'Surgical high-dependency beds', 'Day-care surgical unit'],
    prep: ['You will be asked to fast — typically six hours for food and two for clear fluids; the exact timing will be confirmed.', 'Stop blood thinners only on explicit medical instruction, never on your own.', 'Arrange an adult to accompany you home after day-care surgery.', 'Bring previous ultrasound or CT films.'],
    faqs: [
      { q: 'Is laparoscopic surgery always better?', a: 'Usually, for recovery time and pain. But it is not suitable for every patient or every situation — extensive adhesions or certain emergencies may make open surgery safer. Your surgeon will explain which applies to you.' },
      { q: 'How soon can I return to work after gallbladder surgery?', a: 'Many people return to desk work within a week and heavier work in three to four weeks, depending on the operation and your recovery.' },
      { q: 'Can gallstones be treated with medicine instead?', a: 'Medication rarely dissolves gallstones durably. If stones are causing symptoms, surgery is generally the definitive treatment.' }
    ],
    related: ['gastroenterology', 'urology', 'anaesthesiology', 'emergency']
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    nameTa: 'குழந்தைகள் மருத்துவம்',
    icon: 'child',
    coe: false,
    short: 'Newborn care with a Level II NICU, childhood illness, vaccination and growth monitoring.',
    shortTa: 'புதிதாகப் பிறந்த குழந்தை பராமரிப்பு, தடுப்பூசி மற்றும் வளர்ச்சி கண்காணிப்பு.',
    overview: [
      'Paediatrics spans the newborn to the adolescent. The neonatal intensive care unit handles prematurity, jaundice, respiratory distress and infection, and sits adjacent to the labour ward so that a baby needing support does not have to be moved between blocks.',
      'The outpatient service covers acute childhood illness, asthma, nutrition, developmental assessment and the full national immunisation schedule. Clinics are timed to suit school hours where possible, and growth is plotted on charts the family keeps.'
    ],
    conditions: ['Newborn jaundice and prematurity', 'Childhood pneumonia and bronchiolitis', 'Asthma and recurrent wheeze', 'Diarrhoea and dehydration', 'Nutritional deficiency and faltering growth', 'Febrile seizures', 'Developmental delay', 'Childhood anaemia and thalassaemia screening'],
    services: ['Level II neonatal intensive care', 'Newborn screening and hearing assessment', 'Immunisation clinic on the national schedule', 'Growth and development monitoring', 'Paediatric asthma clinic', 'Nutrition and feeding advice', 'Paediatric inpatient ward', 'Adolescent health consultation'],
    facilities: ['Level II NICU with ventilators and phototherapy', 'Child-friendly outpatient and ward areas', 'Mother-and-baby rooming-in beds', 'Paediatric nebulisation room'],
    prep: ['Bring the child\'s immunisation card to every visit.', 'Note the child\'s weight trend if you have it, and bring any growth chart.', 'For a fever visit, note the highest temperature and how it responded to medicine.', 'Bring a feed or favourite toy — a settled child is far easier to examine properly.'],
    faqs: [
      { q: 'My baby was born elsewhere. Can vaccinations continue here?', a: 'Yes. Bring the immunisation card and the schedule will be continued from where it stands.' },
      { q: 'When should a fever in a child be treated as an emergency?', a: 'Come immediately if the child is under three months with any fever, is unusually drowsy or floppy, is refusing all feeds, has difficulty breathing, has a rash that does not fade on pressure, or has a seizure.' },
      { q: 'Can a parent stay with an admitted child?', a: 'Yes. One parent stays with the child throughout admission in the paediatric ward.' }
    ],
    related: ['obgyn', 'critical-care', 'ent', 'general-medicine']
  },
  {
    id: 'neurosurgery',
    name: 'Neurosurgery',
    nameTa: 'நரம்பு அறுவை சிகிச்சை',
    icon: 'brain',
    coe: false,
    short: 'Head-injury surgery, spinal decompression and brain tumour operating, supported by 24-hour CT.',
    shortTa: 'தலை காயம், முள்ளந்தண்டு மற்றும் மூளைக் கட்டி அறுவை சிகிச்சை.',
    overview: [
      'Neurosurgery\'s emergency work is dominated by head injury from road trauma: extradural and subdural haematomas that must be evacuated quickly, and raised intracranial pressure that must be controlled. Immediate CT access and a theatre that can be opened at any hour are what make this possible.',
      'Elective work centres on the spine — decompression for disc prolapse and canal stenosis, and stabilisation for instability — alongside brain tumour surgery planned jointly with neurology and oncology.'
    ],
    conditions: ['Traumatic head injury', 'Lumbar and cervical disc prolapse', 'Spinal canal stenosis', 'Brain tumours', 'Hydrocephalus', 'Spinal trauma', 'Chronic subdural haematoma', 'Trigeminal neuralgia'],
    services: ['Emergency craniotomy and haematoma evacuation', 'Lumbar and cervical discectomy', 'Spinal decompression and fusion', 'Brain tumour excision', 'Ventriculoperitoneal shunt surgery', 'Burr hole drainage', 'Intracranial pressure monitoring', 'Joint spine clinic with orthopaedics'],
    facilities: ['24-hour CT with neuro protocols', 'Neurosurgical microscope and high-speed drill', 'Neuro intensive care beds', 'Operating microscope-equipped theatre'],
    prep: ['Bring all MRI and CT films, not only the reports — surgical planning needs the images.', 'Stop blood thinners only on explicit instruction from the surgical team.', 'For spine consultation, be ready to describe exactly where pain radiates and what worsens it.', 'Bring a relative who can be part of the consent discussion.'],
    faqs: [
      { q: 'Does every disc prolapse need surgery?', a: 'No. The large majority settle with physiotherapy, medication and time. Surgery is considered for progressive weakness, bladder or bowel disturbance, or pain that remains disabling after proper conservative treatment.' },
      { q: 'How soon must a head injury be operated on?', a: 'When a significant bleed is compressing the brain, it is a matter of hours. This is why a head injury with vomiting, worsening drowsiness or a fit should be brought in immediately rather than observed at home.' },
      { q: 'Will spine surgery leave me unable to work?', a: 'Most patients return to normal activity after a recovery period. The specifics depend on the procedure and your occupation, and will be discussed before surgery.' }
    ],
    related: ['neurology', 'orthopaedics', 'critical-care', 'radiology']
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    nameTa: 'சிறுநீரகவியல்',
    icon: 'kidney',
    coe: false,
    short: 'Dialysis six days a week, chronic kidney disease clinics and management of acute kidney injury.',
    shortTa: 'வாரம் ஆறு நாட்கள் டயாலிசிஸ், சிறுநீரக நோய் சிகிச்சை.',
    overview: [
      'Chronic kidney disease is unusually common in this region, driven largely by long-standing diabetes and hypertension. Nephrology runs staged CKD clinics aimed at slowing progression — blood pressure control, protein monitoring, anaemia and bone-mineral management — rather than waiting until dialysis is unavoidable.',
      'The dialysis unit operates in multiple shifts six days a week with dedicated machines, and takes both maintenance patients and acute admissions. Patients approaching end-stage disease are counselled on all options, including transplant referral, well before they become urgent.'
    ],
    conditions: ['Chronic kidney disease', 'Acute kidney injury', 'Diabetic nephropathy', 'Nephrotic syndrome', 'Recurrent urinary infection with kidney involvement', 'Kidney stones with obstruction', 'Resistant hypertension', 'Electrolyte disorders'],
    services: ['Maintenance haemodialysis', 'Acute dialysis for inpatients', 'CKD staging and progression clinic', 'Kidney biopsy', 'Dialysis access — AV fistula planning with surgery', 'Anaemia management', 'Transplant workup and referral', 'Diet counselling for kidney disease'],
    facilities: ['Dialysis unit with dedicated machines and reverse-osmosis water plant', 'Separate bays for hepatitis-positive patients', 'Nephrology day-care', 'In-house creatinine and electrolyte reporting'],
    prep: ['Bring all previous creatinine and urine reports — the trend over time matters more than one value.', 'Bring a complete list of medicines, including painkillers, which can affect the kidneys.', 'For dialysis, come with your access arm free of tight sleeves.', 'Follow fluid and potassium advice strictly before a dialysis session.'],
    faqs: [
      { q: 'Does kidney disease always lead to dialysis?', a: 'No. Many people with early or moderate CKD never need dialysis, especially where blood pressure, sugar and protein loss are controlled. Early referral makes a real difference.' },
      { q: 'How long does a dialysis session take?', a: 'Typically about four hours, usually two or three times a week, as prescribed by your nephrologist.' },
      { q: 'Can I keep working on dialysis?', a: 'Many patients do. Session timings can often be arranged around work, and the unit runs multiple shifts for that reason.' }
    ],
    related: ['urology', 'general-medicine', 'critical-care', 'cardiology']
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    nameTa: 'இரைப்பை குடலியல்',
    icon: 'stomach',
    coe: false,
    short: 'Diagnostic and therapeutic endoscopy, liver disease clinics and management of gastrointestinal bleeding.',
    shortTa: 'எண்டோஸ்கோபி, கல்லீரல் நோய் சிகிச்சை மற்றும் குடல் இரத்தப்போக்கு சிகிச்சை.',
    overview: [
      'The endoscopy suite supports both diagnosis and treatment: upper GI endoscopy, colonoscopy, variceal banding, polyp removal and foreign body retrieval. Acute upper gastrointestinal bleeding — a genuine emergency — can be scoped and treated at any hour.',
      'The clinical load is heavy in liver disease, acid-related disorders and functional gut problems. Chronic liver disease is staged with imaging and elastography where indicated, and patients with cirrhosis are entered into surveillance rather than seen only during decompensation.'
    ],
    conditions: ['Acid reflux and peptic ulcer', 'Chronic liver disease and cirrhosis', 'Fatty liver disease', 'Viral hepatitis B and C', 'Irritable bowel syndrome', 'Inflammatory bowel disease', 'Gastrointestinal bleeding', 'Pancreatitis'],
    services: ['Upper gastrointestinal endoscopy', 'Colonoscopy and polypectomy', 'Variceal banding for bleeding', 'Liver disease and hepatitis clinic', 'Ascitic tap and drainage', 'Liver biopsy', 'Helicobacter pylori testing and eradication', 'Nutrition support in liver disease'],
    facilities: ['Endoscopy suite with video endoscopes and disinfection unit', 'Recovery bay with monitoring', 'Day-care beds for procedures', 'Ultrasound with liver protocols'],
    prep: ['For an upper endoscopy, fast for six hours — no food, no water, no tea.', 'Colonoscopy requires bowel preparation taken exactly as instructed the day before; incomplete prep means the test must be repeated.', 'Arrange someone to take you home if sedation is used.', 'Tell the team if you take iron tablets, as these affect the view.'],
    faqs: [
      { q: 'Is endoscopy painful?', a: 'It is uncomfortable rather than painful, and brief. Throat spray or light sedation is used, and most patients find it far easier than expected.' },
      { q: 'Does fatty liver need treatment?', a: 'It needs attention. There is no single tablet for it; weight reduction, control of sugar and lipids, and stopping alcohol are what change the course. Left alone it can progress to fibrosis.' },
      { q: 'How soon will I get a biopsy result?', a: 'Histopathology typically takes several working days. The department will tell you the expected date when the sample is taken.' }
    ],
    related: ['general-surgery', 'oncology', 'general-medicine', 'radiology']
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology',
    nameTa: 'நுரையீரல் மருத்துவம்',
    icon: 'lungs',
    coe: false,
    short: 'Asthma and COPD clinics, lung function testing, bronchoscopy and tuberculosis care.',
    shortTa: 'ஆஸ்துமா, சிஓபிடி சிகிச்சை, நுரையீரல் சோதனை மற்றும் காசநோய் சிகிச்சை.',
    overview: [
      'Pulmonology manages a district-wide burden of asthma, chronic obstructive pulmonary disease and occupational dust exposure — the textile and powerloom work common in this belt leaves a recognisable respiratory footprint. Spirometry is used routinely rather than reserved for complex cases, because treating breathlessness without measuring lung function is largely guesswork.',
      'Tuberculosis care is integrated with the national programme, with sputum testing, treatment initiation and adherence support. Bronchoscopy is available for diagnosis of lung masses, persistent infection and airway problems.'
    ],
    conditions: ['Asthma', 'Chronic obstructive pulmonary disease', 'Pulmonary tuberculosis', 'Pneumonia', 'Occupational and dust-related lung disease', 'Interstitial lung disease', 'Obstructive sleep apnoea', 'Pleural effusion'],
    services: ['Spirometry and lung function testing', 'Bronchoscopy', 'Asthma and COPD clinic with inhaler technique training', 'Tuberculosis diagnosis and treatment', 'Pleural tap and chest drain insertion', 'Sleep apnoea assessment and CPAP titration', 'Nebulisation and acute care', 'Pulmonary rehabilitation with physiotherapy'],
    facilities: ['Lung function laboratory', 'Bronchoscopy suite', 'Negative-pressure isolation beds', 'Nebulisation bay in the emergency department'],
    prep: ['For spirometry, avoid your inhaler for the period the clinic specifies, and avoid a heavy meal beforehand.', 'Bring your inhalers and spacer so technique can be checked — most patients use them incorrectly.', 'For bronchoscopy, fast for six hours and bring an attendant.', 'Note what triggers your breathlessness and at what time of day it is worst.'],
    faqs: [
      { q: 'Will I become dependent on an inhaler?', a: 'No. Inhalers deliver small doses directly to the airway, which is why they are safer than tablets. Uncontrolled asthma causes far more long-term harm than inhaled treatment.' },
      { q: 'How long is tuberculosis treatment?', a: 'Standard treatment runs six months or longer, taken without interruption. Stopping early is the main cause of drug resistance, so adherence support is part of the programme.' },
      { q: 'Can my cough be from my workplace?', a: 'Possibly. Dust and fibre exposure is a genuine factor in this region. Bring details of your work, how long you have done it and what protection you use.' }
    ],
    related: ['general-medicine', 'critical-care', 'radiology', 'physiotherapy']
  }
);

/* ---- Specialities, part 3 ---- */
MOCK_DATA.specialities.push(
  {
    id: 'urology',
    name: 'Urology',
    nameTa: 'சிறுநீரக அறுவை சிகிச்சை',
    icon: 'kidney',
    coe: false,
    short: 'Stone surgery, prostate treatment and endoscopic urology, including emergency relief of obstruction.',
    shortTa: 'சிறுநீரக கற்கள், ப்ராஸ்டேட் மற்றும் எண்டோஸ்கோபிக் சிகிச்சை.',
    overview: [
      'Urinary stone disease is the department\'s commonest work — this is a hot, hard-water belt and recurrence is the rule rather than the exception. Treatment is endoscopic wherever possible: ureteroscopy and laser fragmentation, or percutaneous surgery for larger kidney stones, with open surgery now rarely needed.',
      'The other large stream is prostate disease in older men, from medical management of obstruction through to endoscopic resection. Acute retention of urine is treated as an emergency because it is both painful and damaging to the kidneys if left.'
    ],
    conditions: ['Kidney, ureteric and bladder stones', 'Benign prostatic enlargement', 'Acute urinary retention', 'Recurrent urinary tract infection', 'Blood in the urine', 'Prostate and bladder cancer', 'Urethral stricture', 'Male infertility and varicocele'],
    services: ['Ureteroscopy with laser lithotripsy', 'Percutaneous nephrolithotomy (PCNL)', 'Transurethral resection of the prostate (TURP)', 'Cystoscopy', 'Double-J stenting and nephrostomy', 'Urodynamic assessment', 'Stone metabolic workup and prevention advice', 'Urological cancer surgery'],
    facilities: ['Endourology theatre with laser and C-arm', 'Cystoscopy suite', 'Uroflowmetry room', 'Day-care urology beds'],
    prep: ['Bring previous ultrasound, CT KUB films and stone analysis reports.', 'For uroflowmetry, arrive with a comfortably full bladder.', 'Fast for six hours before an endoscopic procedure.', 'Continue drinking water normally unless told otherwise — most stone patients are under-hydrated.'],
    faqs: [
      { q: 'Can stones pass without surgery?', a: 'Small stones often pass with fluids, pain relief and sometimes medication to relax the ureter. Size, position and whether the kidney is obstructed determine whether intervention is needed.' },
      { q: 'Why do my stones keep coming back?', a: 'Recurrence is common in this region, largely from low fluid intake, heat and diet. A metabolic workup after a stone episode identifies the specific driver and lets us give targeted prevention advice.' },
      { q: 'Does prostate surgery affect continence?', a: 'Temporary urgency is common for a few weeks. Lasting incontinence is uncommon after standard endoscopic resection, and the risks specific to you will be explained before consent.' }
    ],
    related: ['nephrology', 'general-surgery', 'oncology', 'radiology']
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    nameTa: 'தோல் மருத்துவம்',
    icon: 'skin',
    coe: false,
    short: 'Medical dermatology for skin, hair and nail disease, with minor procedures and biopsy on site.',
    shortTa: 'தோல், முடி மற்றும் நக நோய்களுக்கான சிகிச்சை.',
    overview: [
      'Dermatology handles a heavy load of fungal infection, eczema, psoriasis and acne, alongside the skin manifestations of systemic disease — diabetes, thyroid disorder and autoimmune conditions frequently declare themselves on the skin first.',
      'Minor procedures including skin biopsy, excision of small lesions, cautery and intralesional injection are carried out in the department\'s own procedure room, so diagnosis and treatment usually happen in one visit.'
    ],
    conditions: ['Fungal infections of skin and nails', 'Eczema and atopic dermatitis', 'Psoriasis', 'Acne and acne scarring', 'Hair loss and alopecia', 'Vitiligo', 'Urticaria and drug reactions', 'Skin manifestations of diabetes and thyroid disease'],
    services: ['General dermatology consultation', 'Skin biopsy and histopathology', 'Dermatoscopy for pigmented lesions', 'Cryotherapy and electrocautery', 'Intralesional steroid injection', 'Patch testing for contact allergy', 'Chemical peels for acne scarring', 'Paediatric dermatology'],
    facilities: ['Minor procedure room', 'Dermatoscope and imaging', 'Phototherapy referral pathway', 'Patch test clinic'],
    prep: ['Do not apply any cream, oil or powder to the affected area on the day of the visit.', 'Stop antifungal or steroid cream a few days before if a scraping or biopsy is planned — discuss first.', 'Bring the containers of anything you have been applying, including home remedies.', 'For hair loss, bring photographs from six months and a year earlier if you have them.'],
    faqs: [
      { q: 'Why does my fungal infection keep returning?', a: 'Usually because treatment was stopped when the itching settled rather than when the infection cleared, or because the environment — damp clothing, shared towels, humidity — was not addressed. Both need fixing together.' },
      { q: 'Can psoriasis be cured?', a: 'It can be controlled, often very well, but it is a long-term condition that relapses. The aim is sustained remission with the lowest effective treatment.' },
      { q: 'Are cosmetic treatments available?', a: 'This prototype department focuses on medical dermatology, with procedural treatment for conditions such as acne scarring. Purely cosmetic services are not part of this demonstration scope.' }
    ],
    related: ['general-medicine', 'paediatrics', 'ent', 'oncology']
  },
  {
    id: 'ent',
    name: 'ENT — Ear, Nose and Throat',
    nameTa: 'காது, மூக்கு, தொண்டை',
    icon: 'ear',
    coe: false,
    short: 'Hearing assessment, endoscopic sinus surgery, tonsil and ear operations, and voice disorder care.',
    shortTa: 'கேட்கும் திறன் பரிசோதனை, சைனஸ், டான்சில் மற்றும் காது அறுவை சிகிச்சை.',
    overview: [
      'ENT combines a busy outpatient service — hearing loss, sinusitis, allergic rhinitis, vertigo, tonsillitis — with endoscopic surgery of the nose and sinuses and microsurgery of the ear. Audiometry is done in-house, including for newborn and school-age hearing screening.',
      'The department also manages foreign bodies in the ear, nose and airway, which arrive without warning and in children can be genuinely urgent.'
    ],
    conditions: ['Hearing loss and ear discharge', 'Chronic sinusitis and nasal polyps', 'Allergic rhinitis', 'Tonsillitis and adenoid enlargement', 'Vertigo and balance disorders', 'Deviated nasal septum', 'Hoarseness and voice disorders', 'Obstructive sleep apnoea and snoring'],
    services: ['Pure tone audiometry and impedance testing', 'Newborn hearing screening', 'Functional endoscopic sinus surgery', 'Tympanoplasty and mastoid surgery', 'Tonsillectomy and adenoidectomy', 'Septoplasty', 'Nasal endoscopy and laryngoscopy', 'Foreign body removal'],
    facilities: ['Sound-treated audiometry booth', 'Rigid and flexible endoscopy equipment', 'Operating microscope for ear surgery', 'Vertigo assessment room'],
    prep: ['Do not put oil or any drops in the ear before an examination.', 'Bring previous audiograms for comparison.', 'For a child\'s hearing test, bring them when rested rather than at nap time.', 'For sinus consultation, bring any CT films of the sinuses.'],
    faqs: [
      { q: 'Does a child with repeated tonsillitis need surgery?', a: 'Not always. Surgery is considered when attacks are frequent and disrupting school, or when enlarged tonsils and adenoids are obstructing breathing or sleep. Frequency, severity and sleep symptoms decide it.' },
      { q: 'Will a hearing aid make my hearing worse?', a: 'No. A correctly fitted aid protects speech understanding, which deteriorates when hearing loss is left unaided for years.' },
      { q: 'My ear discharges when I bathe. Is that serious?', a: 'Recurrent discharge usually means a perforated eardrum or chronic infection and should be examined. Left untreated it can affect hearing and, uncommonly, spread further.' }
    ],
    related: ['paediatrics', 'pulmonology', 'ophthalmology', 'general-surgery']
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    nameTa: 'கண் மருத்துவம்',
    icon: 'eye',
    coe: false,
    short: 'Cataract surgery, diabetic retinopathy screening, glaucoma monitoring and refraction.',
    shortTa: 'கண்புரை அறுவை சிகிச்சை, நீரிழிவு கண் பரிசோதனை மற்றும் கிளாக்கோமா கண்காணிப்பு.',
    overview: [
      'Cataract remains the single largest cause of treatable visual loss here, and phacoemulsification with intraocular lens implantation is performed as day-care surgery with same-day discharge. Lens options and their cost implications are explained plainly before the patient chooses.',
      'The department\'s preventive priority is diabetic retinopathy. Every patient attending the diabetes clinic is offered retinal screening, because diabetic eye damage is silent until it is advanced and is far easier to prevent than to reverse.'
    ],
    conditions: ['Cataract', 'Diabetic retinopathy', 'Glaucoma', 'Refractive error', 'Dry eye and allergic conjunctivitis', 'Retinal detachment', 'Squint in children', 'Corneal ulcer and injury'],
    services: ['Phacoemulsification cataract surgery with IOL', 'Diabetic retinopathy screening and laser', 'Glaucoma assessment and pressure monitoring', 'Refraction and spectacle prescription', 'Slit lamp and fundus examination', 'Minor lid procedures', 'Paediatric vision and squint assessment', 'Eye injury care through the emergency department'],
    facilities: ['Day-care ophthalmic theatre', 'Phacoemulsification unit', 'Applanation tonometry and perimetry', 'Retinal laser'],
    prep: ['Dilating drops are often used, after which vision is blurred for a few hours — bring someone to travel with you and do not plan to drive or ride.', 'Bring your current spectacles and the old prescription.', 'For diabetic screening, bring your recent sugar and HbA1c reports.', 'Remove contact lenses before the appointment and bring your lens case.'],
    faqs: [
      { q: 'When should a cataract be operated on?', a: 'When it interferes with what you need to do — reading, night travel, work — rather than at a fixed level of maturity. Waiting until a cataract is very dense makes surgery harder, not easier.' },
      { q: 'How often should a diabetic have an eye check?', a: 'At least once a year, and sooner if retinopathy has already been found or sugars have been poorly controlled.' },
      { q: 'Is cataract surgery an overnight admission?', a: 'Routine cataract surgery is day-care. You come in the morning, are discharged the same day with drops, and are reviewed the following day.' }
    ],
    related: ['general-medicine', 'paediatrics', 'neurology', 'ent']
  },
  {
    id: 'physiotherapy',
    name: 'Physiotherapy and Rehabilitation',
    nameTa: 'பிசியோதெரபி மற்றும் மறுவாழ்வு',
    icon: 'activity',
    coe: false,
    short: 'Post-surgical, neurological and musculoskeletal rehabilitation, with inpatient and outpatient programmes.',
    shortTa: 'அறுவை சிகிச்சைக்குப் பிறகு, நரம்பியல் மற்றும் தசை-எலும்பு மறுவாழ்வு.',
    overview: [
      'Physiotherapy is deliberately placed inside the surgical and neurological pathways rather than at the end of them. Joint replacement and spine patients are assessed and taught their exercises before surgery; stroke patients begin mobilisation on the ward as soon as they are medically stable, because the first weeks shape long-term function.',
      'The outpatient gym handles back and neck pain, frozen shoulder, sports injury and post-fracture stiffness, with programmes written to be continued at home — the only form of rehabilitation that works for someone who cannot attend daily.'
    ],
    conditions: ['Post-operative joint and spine recovery', 'Stroke and neurological weakness', 'Low back and neck pain', 'Frozen shoulder', 'Post-fracture stiffness', 'Sports injuries', 'Pulmonary deconditioning', 'Balance problems and falls in older adults'],
    services: ['Pre-operative assessment and exercise teaching', 'Post-operative mobilisation', 'Neurological rehabilitation and gait training', 'Manual therapy and mobilisation', 'Electrotherapy and ultrasound therapy', 'Chest physiotherapy for inpatients', 'Home exercise programme with written and illustrated plans', 'Ergonomic and workplace advice'],
    facilities: ['Rehabilitation gym with parallel bars and gait trainer', 'Electrotherapy cubicles', 'Hand therapy area', 'Bedside physiotherapy for inpatients'],
    prep: ['Wear loose clothing and footwear you can move in.', 'Bring any brace, splint, stick or walker you currently use.', 'Bring your operation note or discharge summary if you were operated on elsewhere.', 'Expect the first session to be assessment and teaching rather than treatment.'],
    faqs: [
      { q: 'How many sessions will I need?', a: 'It depends on the condition. A frozen shoulder may take several weeks of regular sessions; post-operative knee rehabilitation runs over six to twelve weeks. You will be given a target at the first assessment and reviewed against it.' },
      { q: 'Can I do physiotherapy only at home?', a: 'Home exercise is essential and does most of the work. Supervised sessions exist to make sure the technique is right and progression is safe — wrong technique is the commonest reason home programmes fail.' },
      { q: 'Does physiotherapy hurt?', a: 'It can be uncomfortable, particularly when regaining range of movement, but it should not cause sharp or lasting pain. Tell your therapist immediately if it does.' }
    ],
    related: ['orthopaedics', 'neurology', 'pulmonology', 'neurosurgery']
  },
  {
    id: 'critical-care',
    name: 'Critical Care',
    nameTa: 'தீவிர சிகிச்சை',
    icon: 'monitor',
    coe: false,
    short: 'Multidisciplinary intensive care with resident intensivist cover, ventilation and dialysis support.',
    shortTa: 'தீவிர சிகிச்சைப் பிரிவு — செயற்கை சுவாசம் மற்றும் டயாலிசிஸ் ஆதரவுடன்.',
    overview: [
      'The critical care service runs the hospital\'s intensive care beds across medical, surgical, coronary and neuro units. The defining feature is resident intensivist cover — a specialist physically present in the unit around the clock rather than available by phone — which is what allows deterioration to be caught in minutes.',
      'The unit supports invasive and non-invasive ventilation, inotropic support, continuous renal replacement therapy and multi-organ support, with structured daily family briefings so relatives are not left guessing between visiting hours.'
    ],
    conditions: ['Sepsis and septic shock', 'Respiratory failure', 'Multi-organ dysfunction', 'Post-operative critical care', 'Severe trauma and head injury', 'Poisoning and envenomation', 'Diabetic ketoacidosis and metabolic crises', 'Cardiac arrest and post-resuscitation care'],
    services: ['Invasive and non-invasive ventilation', 'Haemodynamic monitoring and inotropic support', 'Continuous renal replacement therapy', 'Central line and arterial line insertion', 'Bronchoscopy and percutaneous tracheostomy', 'Nutritional support', 'Infection control and antibiotic stewardship', 'Daily structured family briefing'],
    facilities: ['Medical, surgical, coronary and neuro intensive care units', 'Ventilator at every bed with central monitoring', 'Isolation rooms for infectious cases', 'In-unit portable X-ray and ultrasound'],
    prep: ['One attendant is permitted in ICU visiting hours; children are generally not admitted into the unit.', 'Bring the patient\'s medicine list, allergies and previous discharge summaries as early as possible.', 'Expect a daily briefing at a fixed time from the treating intensivist.', 'Wash hands and use the gown provided on entering — infection control in an ICU is not a formality.'],
    faqs: [
      { q: 'Why can we only visit at fixed times?', a: 'Unrestricted visiting raises infection risk and interrupts procedures and monitoring. Fixed hours plus a daily briefing give families better information than frequent short visits with no clinician present.' },
      { q: 'Who decides when a patient leaves ICU?', a: 'The intensivist, with the treating specialist. The patient steps down to a high-dependency or ward bed once organ support is no longer required.' },
      { q: 'Can we get a second opinion while in ICU?', a: 'Yes. Ask the treating team and it will be arranged; records will be shared with the consultant you nominate.' }
    ],
    related: ['emergency', 'anaesthesiology', 'cardiology', 'pulmonology']
  },
  {
    id: 'radiology',
    name: 'Radiology and Imaging',
    nameTa: 'கதிரியக்கவியல் மற்றும் படிமவியல்',
    icon: 'scan',
    coe: false,
    short: 'CT, ultrasound, digital X-ray, mammography and image-guided procedures, reported on site.',
    shortTa: 'சிடி, அல்ட்ராசவுண்ட், டிஜிட்டல் எக்ஸ்ரே மற்றும் படிம வழிகாட்டி சிகிச்சை.',
    overview: [
      'Radiology underpins almost every other department. The imaging block runs digital radiography, ultrasound with colour Doppler, computed tomography and mammography, with radiologists reporting on site rather than remotely — which matters most in emergencies, where a verbal report in minutes changes the next decision.',
      'The department also performs image-guided procedures: biopsies, drainages and aspirations done under ultrasound or CT guidance, which frequently replaces open surgical sampling.'
    ],
    conditions: ['Trauma and fracture assessment', 'Stroke imaging', 'Abdominal pain evaluation', 'Suspected cancer staging', 'Breast lump assessment', 'Pregnancy and foetal scanning', 'Chest infection and lung disease', 'Vascular assessment'],
    services: ['Digital X-ray', 'Ultrasound and colour Doppler', 'Computed tomography with contrast studies', 'Mammography', 'Image-guided biopsy and drainage', 'Obstetric and foetal scanning', 'Portable imaging for intensive care', 'Second-opinion reporting of outside imaging'],
    facilities: ['Multi-slice CT with 24-hour access', 'Digital radiography with low-dose protocols', 'Two ultrasound rooms including an obstetric suite', 'Mammography unit with reporting workstation'],
    prep: ['For an abdominal ultrasound, fast for six hours; for a pelvic scan, come with a full bladder.', 'For a CT with contrast, bring a recent creatinine report and tell the team about diabetes medication, kidney disease or any previous contrast reaction.', 'Remove metal jewellery and bring previous films for comparison.', 'Tell the radiographer immediately if you are, or might be, pregnant.'],
    faqs: [
      { q: 'Is the radiation from a CT scan dangerous?', a: 'Any CT involves a radiation dose, and scans are therefore only done when the information will change your treatment. Low-dose protocols are used, and no scan is performed without a clinical indication.' },
      { q: 'When will I get my report?', a: 'X-ray and ultrasound reports are typically the same day; CT reports usually within hours. Emergency studies are reported immediately to the treating doctor.' },
      { q: 'Can you report a scan done at another hospital?', a: 'Yes. Bring the images — on CD or film, not just the earlier report — for a second-opinion reading.' }
    ],
    related: ['emergency', 'oncology', 'orthopaedics', 'general-medicine']
  },
  {
    id: 'anaesthesiology',
    name: 'Anaesthesiology and Pain Medicine',
    nameTa: 'மயக்கவியல் மற்றும் வலி மருத்துவம்',
    icon: 'drop',
    coe: false,
    short: 'Pre-anaesthetic assessment, theatre anaesthesia, obstetric epidurals and a chronic pain clinic.',
    shortTa: 'அறுவை சிகிச்சை மயக்க மருந்து, பிரசவ வலி நிவாரணம் மற்றும் வலி சிகிச்சை.',
    overview: [
      'Anaesthesiology is the department patients notice least and depend on most. Every surgical patient has a pre-anaesthetic assessment at which fitness is established, risk is explained and the technique — general, spinal, regional or sedation — is chosen with the patient rather than for them.',
      'Beyond theatre, the department provides obstetric analgesia including epidurals, intensive care support, and a chronic pain clinic offering nerve blocks and multimodal pain management for conditions that have not responded to medication alone.'
    ],
    conditions: ['Pre-operative fitness assessment', 'Labour pain', 'Chronic low back pain', 'Neuropathic pain', 'Cancer pain', 'Post-operative pain', 'Joint and nerve pain', 'Difficult airway management'],
    services: ['Pre-anaesthetic evaluation clinic', 'General, spinal and regional anaesthesia', 'Labour epidural analgesia', 'Ultrasound-guided nerve blocks', 'Chronic pain clinic', 'Cancer pain and palliative support', 'Post-operative pain service', 'Sedation for endoscopy and imaging'],
    facilities: ['Pre-anaesthetic assessment clinic', 'Anaesthesia workstations with monitoring in every theatre', 'Difficult airway trolley and video laryngoscope', 'Pain procedure room with imaging guidance'],
    prep: ['Follow fasting instructions exactly — a missed instruction is the commonest reason surgery is postponed on the day.', 'Bring every medicine you take; blood thinners, diabetes drugs and blood pressure tablets each need specific handling.', 'Declare any previous anaesthetic problem, in yourself or a blood relative.', 'Do not chew gum or smoke on the morning of surgery.'],
    faqs: [
      { q: 'Will I feel anything during spinal anaesthesia?', a: 'You will be awake but numb below the block. You may sense movement or pressure, not pain. An anaesthetist stays with you throughout and sedation can be added if you prefer.' },
      { q: 'Is an epidural in labour safe for the baby?', a: 'Epidural analgesia is widely used and does not cross to the baby in any meaningful amount. The specific risks and your suitability are discussed in advance.' },
      { q: 'Why do I need a pre-anaesthetic appointment before surgery?', a: 'To find anything that raises your risk — uncontrolled sugar, chest infection, anaemia, an undiagnosed heart problem — while there is still time to correct it, rather than discovering it on the morning of the operation.' }
    ],
    related: ['general-surgery', 'critical-care', 'obgyn', 'orthopaedics']
  }
);

/* ======================================================================
   DOCTORS — all profiles are FICTIONAL demonstration data.
   `sessions.days` uses JS weekday numbers: 0 = Sunday … 6 = Saturday.
   appointments.js generates 20-minute slots inside each session window.
   ====================================================================== */
MOCK_DATA.doctors = [
  {
    id: 'dr-arunkumar-selvaraj', name: 'Dr. Arunkumar Selvaraj', gender: 'male',
    spec: 'cardiology', designation: 'Senior Consultant & Head of Department',
    qualifications: 'MBBS, MD (General Medicine), DM (Cardiology)', experience: 22,
    languages: ['Tamil', 'English', 'Telugu'], fee: 700,
    photo: 'assets/images/doctors/dr-arunkumar-selvaraj.svg',
    bio: 'Dr. Arunkumar Selvaraj leads the cardiology service and set up the hospital\'s chest-pain pathway. He trained in general medicine before sub-specialising in cardiology, and his practice is weighted towards interventional work — coronary angioplasty and pacemaker implantation — alongside a long-running heart failure clinic. He is particularly interested in why patients in this district present late with heart attacks, and much of his outreach work is aimed at shortening that delay.',
    expertise: ['Coronary angioplasty and stenting', 'Primary PCI in acute heart attack', 'Pacemaker implantation', 'Heart failure management', 'Echocardiography'],
    sessions: [
      { days: [1, 3, 5], start: '09:30', end: '13:00', label: 'Morning OPD' },
      { days: [1, 3, 5], start: '17:00', end: '19:30', label: 'Evening OPD' },
      { days: [6], start: '09:30', end: '12:30', label: 'Saturday OPD' }
    ]
  },
  {
    id: 'dr-priya-lakshmanan', name: 'Dr. Priya Lakshmanan', gender: 'female',
    spec: 'cardiology', designation: 'Consultant Interventional Cardiologist',
    qualifications: 'MBBS, MD (General Medicine), DNB (Cardiology)', experience: 12,
    languages: ['Tamil', 'English', 'Hindi'], fee: 600,
    photo: 'assets/images/doctors/dr-priya-lakshmanan.svg',
    bio: 'Dr. Priya Lakshmanan runs the preventive cardiology and lipid clinic alongside her interventional practice. She works closely with the diabetes service, on the grounds that most of the cardiac disease she treats was predictable a decade earlier. She has a particular interest in heart disease in women, which is frequently under-recognised because it presents differently.',
    expertise: ['Coronary intervention', 'Preventive cardiology and lipid management', 'Heart disease in women', 'Stress testing', 'Ambulatory monitoring'],
    sessions: [
      { days: [2, 4], start: '10:00', end: '13:30', label: 'Morning OPD' },
      { days: [2, 4, 6], start: '16:30', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-mohan-raj-veerappan', name: 'Dr. Mohan Raj Veerappan', gender: 'male',
    spec: 'orthopaedics', designation: 'Senior Consultant & Head of Department',
    qualifications: 'MBBS, MS (Orthopaedics), Fellowship in Joint Replacement', experience: 19,
    languages: ['Tamil', 'English', 'Kannada'], fee: 650,
    photo: 'assets/images/doctors/dr-mohan-raj-veerappan.svg',
    bio: 'Dr. Mohan Raj Veerappan heads orthopaedics and performs the majority of the hospital\'s knee and hip replacements. His caseload reflects the district: decades of physical labour producing advanced osteoarthritis in people still in their fifties. He insists on pre-operative physiotherapy assessment for every replacement patient, which he credits for the department\'s discharge timelines.',
    expertise: ['Total knee replacement', 'Total hip replacement', 'Complex fracture fixation', 'Revision joint surgery', 'Osteoarthritis management'],
    sessions: [
      { days: [1, 2, 4, 5], start: '09:00', end: '12:30', label: 'Morning OPD' },
      { days: [1, 4], start: '17:30', end: '19:30', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-sathish-kumar-palanivel', name: 'Dr. Sathish Kumar Palanivel', gender: 'male',
    spec: 'orthopaedics', designation: 'Consultant — Arthroscopy and Sports Injury',
    qualifications: 'MBBS, DNB (Orthopaedics), Fellowship in Sports Medicine', experience: 10,
    languages: ['Tamil', 'English'], fee: 550,
    photo: 'assets/images/doctors/dr-sathish-kumar-palanivel.svg',
    bio: 'Dr. Sathish Kumar Palanivel focuses on arthroscopic surgery of the knee and shoulder, and on sports and overuse injuries. He runs a combined clinic with physiotherapy so that rehabilitation planning begins at the first consultation rather than after surgery, and he treats a steady stream of injuries from local kabaddi and cricket.',
    expertise: ['ACL reconstruction', 'Knee and shoulder arthroscopy', 'Rotator cuff repair', 'Sports injury rehabilitation', 'Meniscal surgery'],
    sessions: [
      { days: [2, 3, 5, 6], start: '10:00', end: '13:00', label: 'Morning OPD' },
      { days: [3, 5], start: '17:00', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-revathi-nagarajan', name: 'Dr. Revathi Nagarajan', gender: 'female',
    spec: 'neurology', designation: 'Senior Consultant Neurologist',
    qualifications: 'MBBS, MD (General Medicine), DM (Neurology)', experience: 16,
    languages: ['Tamil', 'English', 'Malayalam'], fee: 700,
    photo: 'assets/images/doctors/dr-revathi-nagarajan.svg',
    bio: 'Dr. Revathi Nagarajan established the hospital\'s acute stroke protocol and runs the epilepsy clinic. She spends a substantial part of her outpatient time on epilepsy in young adults — a group in which treatment is frequently stopped early because of stigma rather than medical advice — and on counselling families about what a seizure diagnosis does and does not mean.',
    expertise: ['Acute stroke and thrombolysis', 'Epilepsy management', 'Headache disorders', 'Peripheral neuropathy', 'Electrophysiology — EEG and nerve conduction'],
    sessions: [
      { days: [1, 2, 4], start: '09:30', end: '13:00', label: 'Morning OPD' },
      { days: [4], start: '16:30', end: '19:00', label: 'Evening OPD' },
      { days: [6], start: '10:00', end: '12:30', label: 'Saturday OPD' }
    ]
  },
  {
    id: 'dr-karthikeyan-subramani', name: 'Dr. Karthikeyan Subramani', gender: 'male',
    spec: 'neurosurgery', designation: 'Consultant Neurosurgeon',
    qualifications: 'MBBS, MS (General Surgery), MCh (Neurosurgery)', experience: 14,
    languages: ['Tamil', 'English', 'Hindi'], fee: 800,
    photo: 'assets/images/doctors/dr-karthikeyan-subramani.svg',
    bio: 'Dr. Karthikeyan Subramani covers both emergency head injury and elective spine surgery. Given the hospital\'s position on a highway corridor, a large share of his operating is unscheduled trauma. His elective practice is spinal — decompression and stabilisation — and he is notably conservative about offering surgery for back pain that has not had a proper trial of physiotherapy.',
    expertise: ['Head injury surgery', 'Lumbar and cervical disc surgery', 'Spinal decompression and fusion', 'Brain tumour surgery', 'Hydrocephalus and shunt surgery'],
    sessions: [
      { days: [2, 5], start: '10:00', end: '13:00', label: 'Morning OPD' },
      { days: [3], start: '16:00', end: '18:30', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-meenakshi-sundaram-r', name: 'Dr. Meenakshi Sundaram R', gender: 'female',
    spec: 'obgyn', designation: 'Senior Consultant & Head of Department',
    qualifications: 'MBBS, MD (Obstetrics & Gynaecology), FMAS', experience: 21,
    languages: ['Tamil', 'English'], fee: 600,
    photo: 'assets/images/doctors/dr-meenakshi-sundaram-r.svg',
    bio: 'Dr. Meenakshi Sundaram heads obstetrics and gynaecology and has delivered across three decades in this district. She runs the high-risk pregnancy clinic and performs laparoscopic gynaecological surgery. She is firm that a woman should understand the reason for a caesarean before it happens, and the department\'s antenatal counselling reflects that.',
    expertise: ['High-risk pregnancy', 'Laparoscopic hysterectomy and myomectomy', 'Operative delivery', 'Abnormal uterine bleeding', 'Menopause management'],
    sessions: [
      { days: [1, 2, 3, 4, 5], start: '09:00', end: '12:30', label: 'Morning OPD' },
      { days: [1, 3], start: '17:00', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-divya-bharathi-kannan', name: 'Dr. Divya Bharathi Kannan', gender: 'female',
    spec: 'obgyn', designation: 'Consultant Obstetrician and Gynaecologist',
    qualifications: 'MBBS, DGO, DNB (Obstetrics & Gynaecology)', experience: 9,
    languages: ['Tamil', 'English', 'Telugu'], fee: 500,
    photo: 'assets/images/doctors/dr-divya-bharathi-kannan.svg',
    bio: 'Dr. Divya Bharathi Kannan runs the routine antenatal clinic and the adolescent gynaecology service. She has built the department\'s structured antenatal schedule — fixed scan and screening points so that nothing is missed in a pregnancy where the patient can only attend occasionally — and handles infertility assessment and ovulation induction.',
    expertise: ['Antenatal care', 'Infertility assessment', 'Polycystic ovary syndrome', 'Adolescent gynaecology', 'Contraception counselling'],
    sessions: [
      { days: [1, 2, 4, 6], start: '10:00', end: '13:30', label: 'Morning OPD' },
      { days: [2, 4], start: '16:30', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-senthil-nathan-ramalingam', name: 'Dr. Senthil Nathan Ramalingam', gender: 'male',
    spec: 'oncology', designation: 'Consultant Medical Oncologist',
    qualifications: 'MBBS, MD (General Medicine), DM (Medical Oncology)', experience: 13,
    languages: ['Tamil', 'English', 'Hindi'], fee: 800,
    photo: 'assets/images/doctors/dr-senthil-nathan-ramalingam.svg',
    bio: 'Dr. Senthil Nathan Ramalingam chairs the weekly tumour board and runs the chemotherapy day-care unit. He spends considerable time on the first consultation, because in his experience the decisions families regret are the ones made without understanding the plan. He has a particular interest in breast and gastrointestinal cancers, and in getting patients onto treatment without the months of drift that often follow a diagnosis.',
    expertise: ['Breast cancer', 'Gastrointestinal cancers', 'Chemotherapy and targeted therapy', 'Multidisciplinary tumour planning', 'Cancer pain and supportive care'],
    sessions: [
      { days: [1, 3, 5], start: '10:00', end: '13:30', label: 'Morning OPD' },
      { days: [2], start: '16:00', end: '18:30', label: 'Evening OPD' }
    ]
  }
];

/* ---- Doctors, part 2 ---- */
MOCK_DATA.doctors.push(
  {
    id: 'dr-anitha-chellapandian', name: 'Dr. Anitha Chellapandian', gender: 'female',
    spec: 'paediatrics', designation: 'Senior Consultant & Head of Department',
    qualifications: 'MBBS, MD (Paediatrics), Fellowship in Neonatology', experience: 18,
    languages: ['Tamil', 'English', 'Malayalam'], fee: 550,
    photo: 'assets/images/doctors/dr-anitha-chellapandian.svg',
    bio: 'Dr. Anitha Chellapandian heads paediatrics and oversees the neonatal intensive care unit. She argued for siting the NICU beside the labour ward rather than in the main block, and the department\'s outcomes in prematurity rest heavily on that decision. Her outpatient interest is childhood nutrition and faltering growth.',
    expertise: ['Neonatal intensive care', 'Prematurity and low birth weight', 'Childhood nutrition and growth', 'Developmental assessment', 'Paediatric infections'],
    sessions: [
      { days: [1, 2, 3, 4, 5], start: '09:00', end: '12:00', label: 'Morning OPD' },
      { days: [1, 4], start: '17:00', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-vignesh-arumugam', name: 'Dr. Vignesh Arumugam', gender: 'male',
    spec: 'paediatrics', designation: 'Consultant Neonatologist',
    qualifications: 'MBBS, DCH, DNB (Paediatrics)', experience: 8,
    languages: ['Tamil', 'English'], fee: 450,
    photo: 'assets/images/doctors/dr-vignesh-arumugam.svg',
    bio: 'Dr. Vignesh Arumugam covers newborn care and the paediatric asthma clinic. He runs the immunisation service and newborn hearing screening, and holds evening clinics specifically so that school-age children can be seen without missing class — a small scheduling decision that measurably improved attendance for follow-ups.',
    expertise: ['Newborn care and screening', 'Paediatric asthma', 'Immunisation', 'Neonatal jaundice', 'Adolescent health'],
    sessions: [
      { days: [2, 3, 5, 6], start: '10:00', end: '13:00', label: 'Morning OPD' },
      { days: [2, 3, 5], start: '16:30', end: '19:30', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-balamurugan-ganesan', name: 'Dr. Balamurugan Ganesan', gender: 'male',
    spec: 'general-medicine', designation: 'Senior Consultant Physician',
    qualifications: 'MBBS, MD (General Medicine)', experience: 20,
    languages: ['Tamil', 'English', 'Telugu'], fee: 450,
    photo: 'assets/images/doctors/dr-balamurugan-ganesan.svg',
    bio: 'Dr. Balamurugan Ganesan carries the hospital\'s largest outpatient load and is the physician most patients meet first. He works up undifferentiated illness — prolonged fever, unexplained weight loss, breathlessness — before referring onward, and he manages the medical inpatient service. He is known for insisting patients bring their actual medicine strips rather than a list.',
    expertise: ['Diagnostic medicine and undifferentiated illness', 'Diabetes and hypertension', 'Tropical and infectious disease', 'Thyroid disorders', 'Inpatient medical care'],
    sessions: [
      { days: [1, 2, 3, 4, 5, 6], start: '08:30', end: '12:30', label: 'Morning OPD' },
      { days: [1, 2, 4, 5], start: '17:00', end: '20:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-hemalatha-varadarajan', name: 'Dr. Hemalatha Varadarajan', gender: 'female',
    spec: 'general-medicine', designation: 'Consultant Physician and Diabetologist',
    qualifications: 'MBBS, MD (General Medicine), Fellowship in Diabetology', experience: 11,
    languages: ['Tamil', 'English', 'Kannada'], fee: 500,
    photo: 'assets/images/doctors/dr-hemalatha-varadarajan.svg',
    bio: 'Dr. Hemalatha Varadarajan runs the structured diabetes clinic, including foot and retinal screening. She rebuilt the clinic around scheduled review intervals rather than symptom-driven visits, on the view that complications found at a routine check are manageable while the same complications found in an emergency often are not.',
    expertise: ['Diabetes management', 'Diabetic foot screening', 'Insulin initiation and titration', 'Obesity and metabolic syndrome', 'Thyroid disease'],
    sessions: [
      { days: [1, 3, 4, 6], start: '09:30', end: '13:00', label: 'Diabetes clinic' },
      { days: [3, 4], start: '16:30', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-rajesh-thangavel', name: 'Dr. Rajesh Thangavel', gender: 'male',
    spec: 'general-surgery', designation: 'Senior Consultant & Head of Department',
    qualifications: 'MBBS, MS (General Surgery), FMAS, FALS', experience: 17,
    languages: ['Tamil', 'English'], fee: 600,
    photo: 'assets/images/doctors/dr-rajesh-thangavel.svg',
    bio: 'Dr. Rajesh Thangavel heads general surgery and performs most of the department\'s laparoscopic work — gallbladder, hernia and appendix. He also takes the bulk of emergency abdominal operating. He introduced the hospital\'s day-care surgery pathway, which allows straightforward hernia and laparoscopic cases to go home the same day.',
    expertise: ['Laparoscopic cholecystectomy', 'Laparoscopic hernia repair', 'Emergency laparotomy', 'Day-care surgery', 'Thyroid and breast surgery'],
    sessions: [
      { days: [1, 2, 4, 5], start: '09:00', end: '12:00', label: 'Morning OPD' },
      { days: [2, 5], start: '17:00', end: '19:30', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-nandhini-krishnamoorthy', name: 'Dr. Nandhini Krishnamoorthy', gender: 'female',
    spec: 'general-surgery', designation: 'Consultant General Surgeon',
    qualifications: 'MBBS, MS (General Surgery), DNB', experience: 9,
    languages: ['Tamil', 'English', 'Hindi'], fee: 500,
    photo: 'assets/images/doctors/dr-nandhini-krishnamoorthy.svg',
    bio: 'Dr. Nandhini Krishnamoorthy runs the breast clinic and the proctology service, and operates across the general surgical range. The breast clinic was set up after she found that women in the district were presenting with lumps they had noticed many months earlier, often because there was no female surgeon to see.',
    expertise: ['Breast lump assessment and surgery', 'Proctology — haemorrhoids, fissure, fistula', 'Laparoscopic appendicectomy', 'Wound and diabetic foot care', 'Minor day-care procedures'],
    sessions: [
      { days: [1, 3, 5, 6], start: '10:00', end: '13:00', label: 'Morning OPD' },
      { days: [3], start: '16:30', end: '19:00', label: 'Breast clinic' }
    ]
  },
  {
    id: 'dr-ashok-vasanthakumar', name: 'Dr. Ashok Vasanthakumar', gender: 'male',
    spec: 'nephrology', designation: 'Consultant Nephrologist',
    qualifications: 'MBBS, MD (General Medicine), DM (Nephrology)', experience: 12,
    languages: ['Tamil', 'English', 'Telugu'], fee: 700,
    photo: 'assets/images/doctors/dr-ashok-vasanthakumar.svg',
    bio: 'Dr. Ashok Vasanthakumar oversees the dialysis unit and the staged chronic kidney disease clinics. He is vocal about late referral: most of the patients he starts on dialysis had measurable kidney impairment years earlier, and his CKD clinic exists to intervene in that window rather than at the end of it.',
    expertise: ['Chronic kidney disease staging and slowing progression', 'Haemodialysis', 'Acute kidney injury', 'Kidney biopsy', 'Transplant workup and referral'],
    sessions: [
      { days: [1, 2, 4, 5], start: '09:30', end: '12:30', label: 'Morning OPD' },
      { days: [4], start: '16:00', end: '18:30', label: 'CKD clinic' }
    ]
  },
  {
    id: 'dr-suresh-babu-natarajan', name: 'Dr. Suresh Babu Natarajan', gender: 'male',
    spec: 'gastroenterology', designation: 'Consultant Gastroenterologist',
    qualifications: 'MBBS, MD (General Medicine), DM (Gastroenterology)', experience: 15,
    languages: ['Tamil', 'English', 'Hindi'], fee: 750,
    photo: 'assets/images/doctors/dr-suresh-babu-natarajan.svg',
    bio: 'Dr. Suresh Babu Natarajan runs the endoscopy suite and the liver clinic. He handles acute gastrointestinal bleeding, which is among the few conditions where an endoscope at 2 AM genuinely decides the outcome, and he has built a cirrhosis surveillance programme so that patients are followed between crises rather than only during them.',
    expertise: ['Diagnostic and therapeutic endoscopy', 'Colonoscopy and polypectomy', 'Chronic liver disease and cirrhosis', 'Gastrointestinal bleeding', 'Viral hepatitis'],
    sessions: [
      { days: [2, 3, 5], start: '10:00', end: '13:00', label: 'Morning OPD' },
      { days: [1, 5], start: '17:00', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-kavitha-rajendran', name: 'Dr. Kavitha Rajendran', gender: 'female',
    spec: 'pulmonology', designation: 'Consultant Pulmonologist',
    qualifications: 'MBBS, MD (Pulmonary Medicine)', experience: 10,
    languages: ['Tamil', 'English'], fee: 550,
    photo: 'assets/images/doctors/dr-kavitha-rajendran.svg',
    bio: 'Dr. Kavitha Rajendran runs the asthma, COPD and tuberculosis services and the lung function laboratory. A significant part of her practice concerns occupational exposure — the powerloom and textile work common across this belt leaves a recognisable respiratory pattern — and she takes detailed occupational histories as a matter of routine.',
    expertise: ['Asthma and COPD', 'Spirometry and lung function interpretation', 'Tuberculosis management', 'Occupational lung disease', 'Sleep apnoea assessment'],
    sessions: [
      { days: [1, 2, 4, 6], start: '09:30', end: '13:00', label: 'Morning OPD' },
      { days: [2, 4], start: '16:30', end: '19:00', label: 'Evening OPD' }
    ]
  }
);

/* ---- Doctors, part 3 ---- */
MOCK_DATA.doctors.push(
  {
    id: 'dr-praveen-kumar-devaraj', name: 'Dr. Praveen Kumar Devaraj', gender: 'male',
    spec: 'urology', designation: 'Consultant Urologist',
    qualifications: 'MBBS, MS (General Surgery), MCh (Urology)', experience: 13,
    languages: ['Tamil', 'English', 'Kannada'], fee: 700,
    photo: 'assets/images/doctors/dr-praveen-kumar-devaraj.svg',
    bio: 'Dr. Praveen Kumar Devaraj handles endourology — laser stone surgery, percutaneous kidney surgery and endoscopic prostate resection. Stone disease dominates his list in this hard-water belt, and he runs a metabolic workup clinic for recurrent stone formers because, in his words, removing a stone without finding out why it formed guarantees a return visit.',
    expertise: ['Laser lithotripsy and ureteroscopy', 'Percutaneous nephrolithotomy', 'TURP for prostate enlargement', 'Stone prevention and metabolic workup', 'Urological cancer surgery'],
    sessions: [
      { days: [1, 3, 5], start: '10:00', end: '13:00', label: 'Morning OPD' },
      { days: [3], start: '16:30', end: '19:00', label: 'Stone clinic' }
    ]
  },
  {
    id: 'dr-shalini-muthukumar', name: 'Dr. Shalini Muthukumar', gender: 'female',
    spec: 'dermatology', designation: 'Consultant Dermatologist',
    qualifications: 'MBBS, MD (Dermatology, Venereology and Leprology)', experience: 8,
    languages: ['Tamil', 'English', 'Hindi'], fee: 450,
    photo: 'assets/images/doctors/dr-shalini-muthukumar.svg',
    bio: 'Dr. Shalini Muthukumar covers medical dermatology with a procedure room for biopsy, cryotherapy and intralesional treatment. Recurrent fungal infection is the department\'s most common presentation and, she notes, the most commonly half-treated — a large part of her consultation time goes on explaining why treatment must continue after the itching stops.',
    expertise: ['Fungal and bacterial skin infection', 'Eczema and psoriasis', 'Acne and acne scarring', 'Hair loss and alopecia', 'Skin biopsy and minor procedures'],
    sessions: [
      { days: [1, 2, 4, 5], start: '10:00', end: '13:30', label: 'Morning OPD' },
      { days: [2, 5], start: '16:30', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-gopinath-elangovan', name: 'Dr. Gopinath Elangovan', gender: 'male',
    spec: 'ent', designation: 'Consultant ENT Surgeon',
    qualifications: 'MBBS, MS (ENT)', experience: 14,
    languages: ['Tamil', 'English', 'Telugu'], fee: 500,
    photo: 'assets/images/doctors/dr-gopinath-elangovan.svg',
    bio: 'Dr. Gopinath Elangovan performs endoscopic sinus surgery and ear microsurgery, and runs the audiometry and vertigo services. He set up newborn hearing screening at the hospital after seeing children reach school age with undiagnosed hearing loss and consequent speech delay — a problem almost entirely preventable with a test that takes minutes.',
    expertise: ['Endoscopic sinus surgery', 'Tympanoplasty and ear microsurgery', 'Audiometry and hearing assessment', 'Tonsil and adenoid surgery', 'Vertigo evaluation'],
    sessions: [
      { days: [1, 3, 4, 6], start: '09:30', end: '12:30', label: 'Morning OPD' },
      { days: [1, 4], start: '17:00', end: '19:00', label: 'Evening OPD' }
    ]
  },
  {
    id: 'dr-sangeetha-pandian', name: 'Dr. Sangeetha Pandian', gender: 'female',
    spec: 'ophthalmology', designation: 'Consultant Ophthalmologist',
    qualifications: 'MBBS, MS (Ophthalmology)', experience: 11,
    languages: ['Tamil', 'English'], fee: 450,
    photo: 'assets/images/doctors/dr-sangeetha-pandian.svg',
    bio: 'Dr. Sangeetha Pandian performs day-care cataract surgery and runs the diabetic retinopathy screening programme jointly with the diabetes clinic. She pushed for retinal screening to be offered at the diabetes clinic itself rather than by separate referral, which roughly doubled the number of patients actually screened.',
    expertise: ['Phacoemulsification cataract surgery', 'Diabetic retinopathy screening and laser', 'Glaucoma monitoring', 'Refraction and paediatric vision', 'Eye injury management'],
    sessions: [
      { days: [1, 2, 3, 5], start: '09:00', end: '12:30', label: 'Morning OPD' },
      { days: [2], start: '16:00', end: '18:30', label: 'Retina clinic' }
    ]
  },
  {
    id: 'dr-manikandan-perumal', name: 'Dr. Manikandan Perumal', gender: 'male',
    spec: 'critical-care', designation: 'Senior Consultant Intensivist',
    qualifications: 'MBBS, MD (Anaesthesiology), IDCCM', experience: 15,
    languages: ['Tamil', 'English', 'Hindi'], fee: 800,
    photo: 'assets/images/doctors/dr-manikandan-perumal.svg',
    bio: 'Dr. Manikandan Perumal leads the critical care service and the hospital\'s antibiotic stewardship and sepsis protocols. He introduced the fixed daily family briefing in the intensive care units, having concluded that most family distress in an ICU comes from absence of information rather than from bad news.',
    expertise: ['Sepsis and multi-organ failure', 'Mechanical ventilation', 'Haemodynamic monitoring', 'Antibiotic stewardship', 'Post-resuscitation care'],
    sessions: [
      { days: [2, 4], start: '14:00', end: '16:00', label: 'Critical care follow-up clinic' }
    ],
    note: 'Primarily an inpatient and intensive care service. The clinic slots above are for post-ICU follow-up only; acute cases come through the emergency department.'
  },
  {
    id: 'dr-aravind-chandrasekar', name: 'Dr. Aravind Chandrasekar', gender: 'male',
    spec: 'emergency', designation: 'Consultant Emergency Physician',
    qualifications: 'MBBS, MEM (Emergency Medicine)', experience: 9,
    languages: ['Tamil', 'English'], fee: 400,
    photo: 'assets/images/doctors/dr-aravind-chandrasekar.svg',
    bio: 'Dr. Aravind Chandrasekar runs the emergency department\'s triage system and trauma protocols. He trains the nursing and paramedic teams in advanced life support and has rewritten the hospital\'s snake bite and poisoning pathways — both common here and both highly time-dependent.',
    expertise: ['Trauma resuscitation', 'Triage systems', 'Snake bite and poisoning management', 'Advanced life support training', 'Emergency ultrasound'],
    sessions: [
      { days: [3, 6], start: '14:00', end: '16:00', label: 'Post-emergency review clinic' }
    ],
    note: 'The emergency department does not require or accept appointments. The slots above are for scheduled review after an emergency visit. In an emergency, come directly or call the emergency number.'
  },
  {
    id: 'dr-yogeshwaran-sivakumar', name: 'Dr. Yogeshwaran Sivakumar', gender: 'male',
    spec: 'radiology', designation: 'Consultant Radiologist',
    qualifications: 'MBBS, MD (Radiodiagnosis)', experience: 12,
    languages: ['Tamil', 'English', 'Malayalam'], fee: 500,
    photo: 'assets/images/doctors/dr-yogeshwaran-sivakumar.svg',
    bio: 'Dr. Yogeshwaran Sivakumar reports CT, ultrasound and mammography on site and performs image-guided biopsies and drainages. He runs the department\'s second-opinion reading service for imaging done elsewhere, which frequently spares patients a repeat scan and the associated dose and cost.',
    expertise: ['Computed tomography reporting', 'Ultrasound and Doppler', 'Image-guided biopsy and drainage', 'Mammography', 'Second-opinion imaging review'],
    sessions: [
      { days: [1, 2, 3, 4, 5], start: '09:00', end: '13:00', label: 'Imaging and procedures' },
      { days: [6], start: '09:00', end: '12:00', label: 'Saturday imaging' }
    ],
    note: 'Imaging is booked by referral from any department, or directly at the imaging reception. Consultations are for image-guided procedures and second-opinion reviews.'
  },
  {
    id: 'dr-jayanthi-srinivasan', name: 'Dr. Jayanthi Srinivasan', gender: 'female',
    spec: 'anaesthesiology', designation: 'Senior Consultant & Head of Department',
    qualifications: 'MBBS, MD (Anaesthesiology), Fellowship in Pain Medicine', experience: 19,
    languages: ['Tamil', 'English', 'Hindi'], fee: 600,
    photo: 'assets/images/doctors/dr-jayanthi-srinivasan.svg',
    bio: 'Dr. Jayanthi Srinivasan heads anaesthesiology and runs the pre-anaesthetic assessment clinic and the chronic pain service. She established the labour epidural service and the pain clinic\'s ultrasound-guided nerve block programme. Her view is that most same-day surgical cancellations are preventable, and the assessment clinic exists to prove it.',
    expertise: ['Pre-anaesthetic assessment', 'Regional anaesthesia and nerve blocks', 'Labour epidural analgesia', 'Chronic pain management', 'Cancer pain and palliative care'],
    sessions: [
      { days: [1, 2, 3, 4, 5], start: '09:00', end: '12:00', label: 'Pre-anaesthetic clinic' },
      { days: [3, 6], start: '15:30', end: '18:00', label: 'Pain clinic' }
    ]
  },
  {
    id: 'dr-dhanasekaran-murugesan', name: 'Dr. Dhanasekaran Murugesan', gender: 'male',
    spec: 'physiotherapy', designation: 'Chief Physiotherapist',
    qualifications: 'BPT, MPT (Orthopaedic Physiotherapy)', experience: 13,
    languages: ['Tamil', 'English'], fee: 300,
    photo: 'assets/images/doctors/dr-dhanasekaran-murugesan.svg',
    bio: 'Dr. Dhanasekaran Murugesan leads the physiotherapy and rehabilitation service across inpatient and outpatient care. He designed the pre-operative teaching programme for joint replacement patients, and writes illustrated home exercise plans in Tamil — the only version, he points out, that most patients will actually follow once they are back at home.',
    expertise: ['Post-operative orthopaedic rehabilitation', 'Neurological rehabilitation and gait training', 'Manual therapy for spine and shoulder', 'Sports injury rehabilitation', 'Home exercise programme design'],
    sessions: [
      { days: [1, 2, 3, 4, 5, 6], start: '08:00', end: '12:30', label: 'Morning rehabilitation' },
      { days: [1, 2, 3, 4, 5], start: '15:30', end: '19:30', label: 'Evening rehabilitation' }
    ]
  }
);

/* ======================================================================
   HEALTH CHECKUP PACKAGES — DEMONSTRATION pricing and contents.
   Preparation instructions are PENDING CLINICAL REVIEW.
   ====================================================================== */
MOCK_DATA.packages = [
  {
    id: 'basic-health',
    name: 'Basic Health Checkup', nameTa: 'அடிப்படை உடல்நல பரிசோதனை',
    icon: 'clipboard', price: 1450, wasPrice: 1900, duration: 'About 2 hours', fasting: true,
    featured: false, tag: 'Entry level',
    for: 'Adults of any age with no known chronic illness, or anyone who has not had a checkup in over a year.',
    summary: 'The minimum worth doing: it will pick up diabetes, anaemia, kidney and liver abnormalities and a lipid problem before any of them produce symptoms.',
    tests: ['Complete blood count', 'Fasting blood sugar', 'HbA1c', 'Lipid profile', 'Liver function tests', 'Kidney function tests — urea, creatinine', 'Urine routine examination', 'Blood pressure and BMI assessment', 'Physician consultation and report review'],
    prep: ['Fast for 10–12 hours. Water is allowed and encouraged.', 'Come in the morning; the sample window closes at 10:30 AM.', 'Continue your regular medicines unless your doctor has told you otherwise.', 'Bring a previous report if you have one — a trend is far more useful than a single value.'],
    faqs: [
      { q: 'How long until I get the report?', a: 'Most results are available the same evening. The physician consultation to go through them can be the same day or the next, as you prefer.' },
      { q: 'Is fasting really necessary?', a: 'Yes, for the sugar and lipid results to be interpretable. A non-fasting sample can produce a misleadingly abnormal lipid profile.' },
      { q: 'Can I add tests to this package?', a: 'Yes, individual tests can be added at the checkup desk, priced separately.' }
    ]
  },
  {
    id: 'comprehensive-health',
    name: 'Comprehensive Health Checkup', nameTa: 'விரிவான உடல்நல பரிசோதனை',
    icon: 'shield', price: 4200, wasPrice: 5400, duration: 'About 4 hours', fasting: true,
    featured: true, tag: 'Most chosen',
    for: 'Adults over 35, or anyone with a family history of heart disease, diabetes or cancer.',
    summary: 'The full screen, including imaging, cardiac assessment and thyroid function. This is the package to choose if you want one appointment to answer most health questions.',
    tests: ['Complete blood count and ESR', 'Fasting and post-prandial blood sugar, HbA1c', 'Lipid profile', 'Liver function tests', 'Kidney function tests', 'Thyroid profile — TSH, T3, T4', 'Urine routine and microscopy', 'Stool occult blood', 'ECG', 'Echocardiogram', 'Treadmill stress test', 'Chest X-ray', 'Ultrasound abdomen and pelvis', 'Vitamin D and B12', 'Physician consultation', 'Dietitian consultation'],
    prep: ['Fast for 10–12 hours; water only.', 'Wear comfortable shoes and loose clothing for the treadmill test.', 'Allow a full morning — this package involves several departments.', 'Tell the desk if you are on insulin, so the fasting window can be managed safely.'],
    faqs: [
      { q: 'Is a treadmill test safe at my age?', a: 'It is performed under supervision with continuous monitoring and is stopped at the first sign of a problem. If you have a condition that makes it unsuitable, the physician will substitute an alternative assessment.' },
      { q: 'Do I need to come back for the report?', a: 'The physician consultation is included and ideally happens once all results are in — usually the same evening or the next morning.' },
      { q: 'Is this package covered by insurance?', a: 'Preventive health checkups are excluded under most Indian health policies. Some corporate and employer schemes do cover them. The insurance desk will confirm your position before you pay.' }
    ]
  },
  {
    id: 'executive-health',
    name: 'Executive Health Checkup', nameTa: 'நிர்வாகிகள் உடல்நல பரிசோதனை',
    icon: 'briefcase', price: 6800, wasPrice: 8500, duration: 'About 5 hours', fasting: true,
    featured: false, tag: 'Corporate',
    for: 'Working professionals aged 30 and above, particularly those in sedentary or high-stress roles.',
    summary: 'Built around the risks that desk work and long hours actually produce: metabolic syndrome, early cardiac disease, fatty liver and spinal problems. Includes a stress and lifestyle review.',
    tests: ['Everything in the Comprehensive Checkup', 'Cardiac risk markers — hs-CRP, homocysteine', 'Pulmonary function test', 'Audiometry', 'Eye examination with refraction', 'Dental check', 'Spine and posture assessment by physiotherapy', 'Carotid Doppler', 'Stress and sleep assessment questionnaire', 'Specialist physician consultation', 'Dietitian and lifestyle consultation'],
    prep: ['Fast for 10–12 hours; water only.', 'Bring your spectacles and the current prescription.', 'Avoid alcohol for 48 hours beforehand — it distorts liver results.', 'Block the full morning; corporate groups can be scheduled together on request.'],
    faqs: [
      { q: 'Can my employer be invoiced directly?', a: 'Corporate billing arrangements can be set up through the checkup desk. Individual reports remain confidential to the employee.' },
      { q: 'Can several employees come on the same day?', a: 'Yes, group slots are arranged in advance. Larger groups are scheduled across a week to avoid waiting.' },
      { q: 'Will my employer see my results?', a: 'No. Results go to the individual. Employers receive only an aggregate, anonymised summary where that has been agreed as part of the contract.' }
    ]
  },
  {
    id: 'cardiac-screening',
    name: 'Cardiac Screening', nameTa: 'இதய பரிசோதனை',
    icon: 'heart', price: 3600, wasPrice: 4600, duration: 'About 3 hours', fasting: true,
    featured: false, tag: 'Focused',
    for: 'Anyone with a family history of heart disease, a smoker, or with diabetes, hypertension or high cholesterol.',
    summary: 'A targeted cardiac assessment. Coronary disease is frequently silent until the first heart attack, and this package exists to find it before that point.',
    tests: ['ECG', 'Echocardiogram', 'Treadmill stress test', 'Lipid profile with ratios', 'hs-CRP', 'Fasting blood sugar and HbA1c', 'Kidney function tests', 'Complete blood count', 'Chest X-ray', 'Cardiologist consultation'],
    prep: ['Fast for 10–12 hours; water only.', 'Bring previous ECGs and any cardiac reports.', 'Wear walking shoes and loose clothing.', 'Do not stop blood pressure or heart medication — bring it with you and take it as advised.'],
    faqs: [
      { q: 'Does a normal treadmill test mean my heart is fine?', a: 'It is reassuring but not absolute. A normal test makes significant coronary narrowing much less likely, and the cardiologist will interpret it alongside your risk factors.' },
      { q: 'Is a CT coronary angiogram included?', a: 'No. It is ordered selectively if the screening results or your symptoms indicate it, and is charged separately.' },
      { q: 'At what age should cardiac screening start?', a: 'Discuss it with a physician. With a strong family history or diabetes it is often reasonable in the thirties; without risk factors, later.' }
    ]
  },
  {
    id: 'diabetes-screening',
    name: 'Diabetes Screening and Review', nameTa: 'நீரிழிவு பரிசோதனை',
    icon: 'drop', price: 2400, wasPrice: 3100, duration: 'About 3 hours', fasting: true,
    featured: false, tag: 'Focused',
    for: 'People with diabetes due for their annual complication review, and anyone with a family history or borderline sugars.',
    summary: 'Diabetes damages kidneys, eyes, nerves and arteries quietly. This package checks all four, which an ordinary sugar test does not.',
    tests: ['Fasting and post-prandial blood sugar', 'HbA1c', 'Kidney function tests', 'Urine microalbumin', 'Lipid profile', 'Retinal examination for retinopathy', 'Diabetic foot and nerve assessment', 'ECG', 'Thyroid profile', 'Diabetologist consultation', 'Dietitian consultation'],
    prep: ['Fast for 10–12 hours; water only. Bring breakfast for after the fasting sample.', 'Bring your home sugar monitoring record.', 'Bring your current insulin or tablets — do not take the morning dose before the fasting sample without asking.', 'Wear footwear that is easy to remove for the foot examination.'],
    faqs: [
      { q: 'I already check my sugar at home. Why do I need this?', a: 'Home readings tell you today\'s control. This package tells you what years of control have done to your kidneys, eyes, nerves and heart — which is a different and more important question.' },
      { q: 'How often should a diabetic have this done?', a: 'Once a year for the complication screen, with HbA1c more frequently — typically every three months while treatment is being adjusted.' },
      { q: 'Will my eyes be dilated?', a: 'Usually yes, for a proper retinal view. Vision will be blurred for a few hours afterwards, so do not plan to drive or ride yourself home.' }
    ]
  },
  {
    id: 'womens-wellness',
    name: "Women's Wellness Checkup", nameTa: 'மகளிர் நலன் பரிசோதனை',
    icon: 'mother', price: 3900, wasPrice: 5000, duration: 'About 4 hours', fasting: true,
    featured: true, tag: 'For women',
    for: 'Women aged 30 and above, and younger women with menstrual, thyroid or fertility concerns.',
    summary: 'Covers what is most often missed in women: iron deficiency, thyroid disease, bone loss, and cervical and breast screening. Conducted by female staff throughout.',
    tests: ['Complete blood count with iron studies', 'Fasting blood sugar and HbA1c', 'Lipid profile', 'Thyroid profile', 'Vitamin D and B12', 'Calcium and bone profile', 'Pap smear — cervical screening', 'Breast examination by a female surgeon', 'Mammography (age 40 and above) or breast ultrasound (under 40)', 'Ultrasound abdomen and pelvis', 'Urine routine', 'Gynaecologist consultation', 'Dietitian consultation'],
    prep: ['Fast for 10–12 hours; water only.', 'Schedule the visit outside your menstrual period — the Pap smear cannot be taken during bleeding.', 'A full bladder is needed for the pelvic ultrasound; the desk will time this for you.', 'Female staff conduct all examinations, and a chaperone is available on request.'],
    faqs: [
      { q: 'How often is a Pap smear needed?', a: 'Commonly every three years for women aged 30 and above with normal results, though your gynaecologist may advise differently based on your history.' },
      { q: 'Is mammography painful?', a: 'It involves brief, firm compression which is uncomfortable but short. Scheduling it in the week after your period usually makes it easier.' },
      { q: 'Can I come with a relative?', a: 'Yes, and we encourage it. A female relative may accompany you throughout.' }
    ]
  },
  {
    id: 'senior-citizen',
    name: 'Senior Citizen Health Checkup', nameTa: 'மூத்த குடிமக்கள் பரிசோதனை',
    icon: 'users', price: 4600, wasPrice: 5900, duration: 'About 4 hours', fasting: true,
    featured: false, tag: 'Age 60+',
    for: 'Adults aged 60 and above, with or without known chronic illness.',
    summary: 'Designed around what actually threatens independence in later life: falls, cognitive change, bone loss, prostate and cardiac disease — not just a longer list of blood tests.',
    tests: ['Complete blood count', 'Fasting blood sugar and HbA1c', 'Lipid profile', 'Liver and kidney function tests', 'Thyroid profile', 'Vitamin D, B12 and calcium', 'PSA (men)', 'ECG and echocardiogram', 'Chest X-ray', 'Ultrasound abdomen and pelvis', 'Bone density assessment', 'Eye examination including glaucoma check', 'Audiometry', 'Falls risk and balance assessment', 'Cognitive screening', 'Physician consultation', 'Dietitian consultation'],
    prep: ['Fast for 10–12 hours; water only. Bring breakfast and any morning medication.', 'Bring a relative — the cognitive and falls assessments benefit from a family account.', 'Bring spectacles, hearing aids and walking aids.', 'Wheelchair assistance is available at the entrance; ask at reception on arrival.'],
    faqs: [
      { q: 'Is the whole package suitable if mobility is limited?', a: 'Yes. Mobility-dependent tests are adapted or substituted, and staff assist throughout. Tell the desk when booking so the route is planned.' },
      { q: 'Why is cognitive screening included?', a: 'Early memory change is often dismissed as normal ageing. Some causes — thyroid disease, B12 deficiency, depression, medication effects — are treatable, which makes finding them worthwhile.' },
      { q: 'Can the tests be split across two days?', a: 'Yes, on request, which many patients find easier.' }
    ]
  },
  {
    id: 'preventive-health',
    name: 'Preventive Health Checkup', nameTa: 'தடுப்பு உடல்நல பரிசோதனை',
    icon: 'activity', price: 2800, wasPrice: 3600, duration: 'About 3 hours', fasting: true,
    featured: false, tag: 'Annual',
    for: 'Adults aged 25–40 establishing an annual health baseline.',
    summary: 'A yearly baseline for younger adults. The value is not in any single result but in the trend, which is what makes a change meaningful five years from now.',
    tests: ['Complete blood count', 'Fasting blood sugar and HbA1c', 'Lipid profile', 'Liver function tests', 'Kidney function tests', 'Thyroid profile', 'Vitamin D and B12', 'Urine routine', 'ECG', 'Chest X-ray', 'Ultrasound abdomen', 'BMI, waist and blood pressure assessment', 'Physician consultation'],
    prep: ['Fast for 10–12 hours; water only.', 'Avoid heavy exercise the day before, as it can raise some muscle and liver markers.', 'Avoid alcohol for 48 hours beforehand.', 'Keep your reports year on year — the comparison is the point of this package.'],
    faqs: [
      { q: "I'm in my twenties and feel fine. Is this worth doing?", a: 'The main value is the baseline. Vitamin D deficiency, anaemia, thyroid disease and fatty liver are all common and silent at this age, and all are easier to correct early.' },
      { q: 'Should I repeat it every year?', a: 'Annually is reasonable for most healthy adults. Your physician may suggest a longer interval if everything is normal and you have no risk factors.' },
      { q: 'Can I do only the blood tests?', a: 'Yes, individual tests can be booked separately, though the package price is lower than the sum of its parts.' }
    ]
  }
];

/* ======================================================================
   HEALTH LIBRARY ARTICLES — demonstration content, pending clinical review
   ====================================================================== */
MOCK_DATA.articles = [
  {
    id: 'chest-pain-when-to-come',
    title: 'Chest pain: when to come to hospital immediately, and when it can wait',
    titleTa: 'நெஞ்சுவலி: எப்போது உடனடியாக மருத்துவமனைக்கு வர வேண்டும்',
    category: 'Heart health', spec: 'cardiology', author: 'Dr. Arunkumar Selvaraj',
    date: '2026-11-18', readMins: 6, status: 'published', featured: true,
    image: 'assets/images/article/chest-pain.svg',
    excerpt: 'Most chest pain is not a heart attack. But the features that distinguish the dangerous kind are specific, and knowing them saves heart muscle.',
    body: [
      { h2: 'Why the distinction matters so much' },
      { p: 'When a coronary artery blocks, heart muscle begins to die within minutes. Treatment restores blood flow — but only to muscle that is still alive. This is why cardiologists talk about time in terms of muscle lost: a patient treated within the first hour frequently recovers near-normal heart function, while the same blockage treated after eight hours often leaves permanent damage and a lifetime of heart failure.' },
      { p: 'The commonest reason for delay in this district is not distance. It is waiting to see whether the pain passes, or taking an antacid first.' },
      { h2: 'Come immediately if the pain has these features' },
      { ul: ['A heavy, crushing or squeezing sensation in the centre of the chest rather than a sharp point of pain', 'Pain spreading to the left arm, both arms, the jaw, the neck or between the shoulder blades', 'Sweating, nausea or vomiting along with the pain', 'Breathlessness out of proportion to what you are doing', 'Pain that began during exertion and has not settled with rest', 'A sense of impending doom — patients often describe this and it should be taken seriously', 'Any chest discomfort at all in someone with diabetes, who may feel much less pain than expected'] },
      { h2: 'Features that make a heart attack less likely' },
      { p: 'Pain that is sharp and localised to a spot you can cover with a fingertip, that changes clearly with position or deep breathing, that is reproduced by pressing on the chest wall, or that has been identical and unchanged for months, is less likely to be cardiac. Reflux, muscle strain and anxiety all cause genuine chest pain.' },
      { p: 'But "less likely" is not "excluded". If you are unsure, be assessed. An ECG takes two minutes and costs very little compared with the alternative.' },
      { h2: 'What to do while coming' },
      { ul: ['Call the emergency number — an ambulance can begin treatment and warn the hospital you are coming', 'Do not drive yourself', 'Sit down rather than lying flat if you are breathless', 'If you have been prescribed sorbitrate or a similar tablet for angina, take it as instructed', 'Do not take aspirin on your own initiative if you have a bleeding disorder or ulcer — the emergency team will decide'] },
      { h2: 'What happens when you arrive' },
      { p: 'You will be triaged immediately, not asked to wait your turn. An ECG is recorded and read within minutes, blood is taken for cardiac enzymes, and if the ECG shows an acute blockage you will be taken to the catheterisation laboratory. No appointment is needed and none should be sought.' }
    ],
    tags: ['Heart attack', 'Emergency', 'Chest pain', 'Angina']
  },
  {
    id: 'diabetes-complication-screening',
    title: 'Your sugar is controlled. Have your kidneys, eyes, nerves and feet been checked?',
    titleTa: 'உங்கள் சர்க்கரை கட்டுப்பாட்டில் உள்ளது. சிறுநீரகம், கண், நரம்புகள் பரிசோதிக்கப்பட்டதா?',
    category: 'Diabetes', spec: 'general-medicine', author: 'Dr. Hemalatha Varadarajan',
    date: '2026-11-09', readMins: 7, status: 'published', featured: true,
    image: 'assets/images/article/diabetes.svg',
    excerpt: 'A good HbA1c tells you about control. It tells you nothing about the damage already done. These are the four annual checks that matter most.',
    body: [
      { h2: 'Control and complications are different questions' },
      { p: 'Patients often arrive with an excellent HbA1c and are surprised to be told they need more tests. The reasoning is simple: HbA1c describes the last three months. Diabetic complications develop over years, frequently before diagnosis, and they are silent until they are advanced. Someone with well-controlled diabetes today may still be carrying damage from the five years before they knew they had it.' },
      { h2: 'The four checks' },
      { h3: 'Kidneys — urine microalbumin, once a year' },
      { p: 'Diabetic kidney disease begins with small amounts of protein leaking into the urine, long before creatinine rises. At that stage, treatment can genuinely slow or halt progression. By the time creatinine is abnormal, a substantial share of function is already lost. This is the single most valuable test on the list, and the one most often skipped.' },
      { h3: 'Eyes — retinal examination, once a year' },
      { p: 'Diabetic retinopathy causes no symptoms until it affects central vision or bleeds. Found early, laser treatment prevents the progression. Found late, vision already lost does not return. A dilated retinal examination takes minutes.' },
      { h3: 'Nerves and feet — examination at every visit' },
      { p: 'Loss of sensation in the feet means an injury can go unnoticed until it is infected. A large proportion of diabetic amputations begin with something trivial — a thorn, an ill-fitting chappal, a small blister — in a foot that could not feel it. Shoes off, feet examined, at every single visit.' },
      { h3: 'Heart — annual assessment of risk' },
      { p: 'Diabetes roughly doubles cardiovascular risk, and diabetic heart attacks are often less painful and therefore presented late. Blood pressure, lipids, ECG and an honest conversation about smoking belong in every annual review.' },
      { h2: 'A practical schedule' },
      { ul: ['HbA1c every three months while treatment is being adjusted, every six months once stable', 'Urine microalbumin, retinal examination, lipids and ECG once a year', 'Feet examined at every visit without exception', 'Blood pressure at every visit'] },
      { p: 'If your diabetes is being managed without these, ask for them. They are inexpensive, quick, and they are what determine whether you are still walking and seeing in twenty years.' }
    ],
    tags: ['Diabetes', 'Kidney', 'Retinopathy', 'Prevention']
  },
  {
    id: 'stroke-golden-hours',
    title: 'Stroke: the first four hours decide the next forty years',
    titleTa: 'பக்கவாதம்: முதல் நான்கு மணி நேரம் மிக முக்கியம்',
    category: 'Brain and nerves', spec: 'neurology', author: 'Dr. Revathi Nagarajan',
    date: '2026-10-27', readMins: 5, status: 'published', featured: true,
    image: 'assets/images/article/stroke.svg',
    excerpt: 'Clot-dissolving treatment for stroke works within a narrow window. Recognising a stroke at home is the step that most often fails.',
    body: [
      { h2: 'Recognise it: face, arm, speech, time' },
      { p: 'A stroke is sudden. The four things to check take fifteen seconds: ask the person to smile and look for one side of the face drooping; ask them to raise both arms and see whether one drifts down; ask them to repeat a simple sentence and listen for slurring or wrong words; and note the time the symptoms started.' },
      { p: 'Also treat as a stroke: sudden loss of vision in one eye, sudden severe imbalance with vomiting, or a sudden thunderclap headache unlike any before.' },
      { h2: 'Why the time of onset is the most important fact you will give us' },
      { p: 'Thrombolysis — the drug that dissolves the clot — can only be given within a limited window from the moment symptoms began, because beyond it the risk of bleeding into damaged brain outweighs the benefit. If nobody can say when the symptoms started, that treatment often cannot be given at all. If someone woke up with the symptoms, the time they were last seen normal becomes the reference point.' },
      { h2: 'What not to do' },
      { ul: ['Do not wait to see whether it improves — symptoms that resolve still need urgent assessment, because a transient attack frequently precedes a major stroke within days', 'Do not give food, water or tablets by mouth; swallowing is often unsafe after a stroke and fluid can enter the lungs', 'Do not take the person to a pharmacy or a local clinic first — a CT scan is needed to distinguish a clot from a bleed, and the treatments are opposite', 'Do not attempt any home remedy involving pricking fingers or toes; it does nothing and it costs minutes'] },
      { h2: 'After the acute phase' },
      { p: 'Rehabilitation begins within days, not after discharge. Physiotherapy, speech therapy and careful control of blood pressure, sugar and cholesterol determine how much function returns and whether a second stroke follows. Roughly a quarter of strokes happen to someone who has already had one, and that is the most preventable stroke of all.' }
    ],
    tags: ['Stroke', 'Emergency', 'Thrombolysis', 'Rehabilitation']
  },
  {
    id: 'antenatal-what-to-expect',
    title: 'Your antenatal visits: what happens at each one, and why',
    titleTa: 'கர்ப்பகால பரிசோதனைகள்: ஒவ்வொரு வருகையிலும் என்ன நடக்கிறது',
    category: 'Pregnancy', spec: 'obgyn', author: 'Dr. Divya Bharathi Kannan',
    date: '2026-10-14', readMins: 8, status: 'published', featured: false,
    image: 'assets/images/article/antenatal.svg',
    excerpt: 'Antenatal care is not a formality. Each visit is timed to catch a specific problem at the point where something can still be done about it.',
    body: [
      { h2: 'The first visit — ideally before 12 weeks' },
      { p: 'Confirmation of pregnancy and dating by scan, which matters because almost every later decision depends on knowing the gestational age accurately. Blood group and Rh typing, haemoglobin, blood sugar, thyroid function, and screening for hepatitis B, HIV and syphilis. Folic acid and iron are started. Your history of previous pregnancies, surgeries and any medication is reviewed.' },
      { h2: 'Around 11–13 weeks' },
      { p: 'A scan assessing the nuchal translucency, combined with blood markers, to estimate the risk of chromosomal conditions. This is offered, not compulsory, and what the result means should be explained before the test rather than after.' },
      { h2: 'Around 18–20 weeks' },
      { p: 'The anomaly scan: a detailed structural examination of the baby — heart, brain, spine, kidneys, limbs, placenta. This is the most informative single scan of the pregnancy, which is why its timing is fixed and should not be missed for convenience.' },
      { h2: 'Around 24–28 weeks' },
      { p: 'Glucose tolerance testing for gestational diabetes, which is common in this region and frequently has no symptoms at all. Haemoglobin is rechecked, since anaemia develops as the pregnancy progresses. The first tetanus dose is given.' },
      { h2: 'Around 32–36 weeks' },
      { p: 'Growth scan to confirm the baby is growing as expected and to check the amniotic fluid and placental position. Blood pressure and urine protein are watched closely for pre-eclampsia. The anaesthetist review for delivery planning happens around now, and the mode of delivery is discussed properly — not in labour.' },
      { h2: 'From 36 weeks to delivery' },
      { p: 'Weekly or fortnightly review of blood pressure, foetal position and movement. A birth plan is agreed, including what happens if labour starts at night and who to call.' },
      { h2: 'Come in immediately, regardless of your next appointment, if you have' },
      { ul: ['Any vaginal bleeding', 'Severe or persistent headache, or visual disturbance', 'Reduced or absent baby movements', 'Leaking of fluid', 'Severe upper abdominal pain', 'Fever', 'Swelling of face and hands appearing suddenly'] }
    ],
    tags: ['Pregnancy', 'Antenatal', 'Scans', 'Gestational diabetes']
  },
  {
    id: 'kidney-stones-prevention',
    title: 'Why your kidney stones keep coming back',
    titleTa: 'சிறுநீரக கற்கள் மீண்டும் மீண்டும் வருவது ஏன்',
    category: 'Kidney and urinary', spec: 'urology', author: 'Dr. Praveen Kumar Devaraj',
    date: '2026-09-30', readMins: 6, status: 'published', featured: false,
    image: 'assets/images/article/stones.svg',
    excerpt: 'Removing a stone treats today. Preventing the next one requires knowing what the stone was made of, and drinking considerably more water than you think.',
    body: [
      { h2: 'Recurrence is the norm, not bad luck' },
      { p: 'Roughly half of people who form one kidney stone form another within several years if nothing changes. In this part of Tamil Nadu the rate is higher still: the heat drives fluid loss through sweat, water intake rarely compensates, and hard water adds to mineral load. The result is concentrated urine, which is the single most important condition for a stone to form.' },
      { h2: 'The first step is finding out what the stone was made of' },
      { p: 'Calcium oxalate, uric acid, struvite and cystine stones have different causes and different prevention. If a stone is passed or removed, it should be sent for analysis. Prevention advice given without that information is generic and much less effective.' },
      { h2: 'What actually reduces recurrence' },
      { ul: ['Fluid: enough that urine is pale through the day, which in this climate usually means three litres or more, increased further during outdoor work', 'Salt reduction, which lowers urinary calcium — this matters more than reducing dietary calcium', 'Do not cut out calcium-rich food: paradoxically, low dietary calcium increases oxalate absorption and raises stone risk', 'Moderate oxalate-heavy items if you form oxalate stones — spinach, excessive tea, nuts, beetroot', 'Reduce animal protein load if you form uric acid stones', 'Citrate: lemon juice in water is a genuinely useful inhibitor of stone formation'] },
      { h2: 'When a stone needs urgent attention' },
      { p: 'Severe one-sided loin pain radiating to the groin, with vomiting, is typical colic. It becomes an emergency when there is also fever — that suggests an obstructed, infected kidney, which can deteriorate quickly and needs drainage, not painkillers. Inability to pass urine at all, or visible blood with clots, also warrants immediate assessment.' },
      { h2: 'After treatment' },
      { p: 'A follow-up ultrasound confirms clearance, and a metabolic workup — blood calcium, uric acid, and a 24-hour urine collection — identifies your specific driver. For a recurrent stone former this workup is worth far more than the next procedure.' }
    ],
    tags: ['Kidney stones', 'Prevention', 'Hydration', 'Urology']
  },
  {
    id: 'knee-pain-before-replacement',
    title: 'Knee pain: everything worth trying before a replacement',
    titleTa: 'முழங்கால் வலி: மூட்டு மாற்றுக்கு முன் முயற்சிக்க வேண்டியவை',
    category: 'Bones and joints', spec: 'orthopaedics', author: 'Dr. Mohan Raj Veerappan',
    date: '2026-09-16', readMins: 7, status: 'published', featured: false,
    image: 'assets/images/article/knee.svg',
    excerpt: 'Joint replacement is an excellent operation at the right time. Done too early it wastes the implant\'s lifespan; done too late, recovery is harder.',
    body: [
      { h2: 'What osteoarthritis actually is' },
      { p: 'The cartilage lining the joint thins and the surfaces begin to rub. It is not caused by "weakness" and it is not reversed by any oil, injection or tonic. What can be changed is the load the joint carries, the strength of the muscles supporting it, and the inflammation within it.' },
      { h2: 'The measures that genuinely work, in order of effect' },
      { h3: 'Weight reduction' },
      { p: 'Each kilogram lost removes roughly three to four kilograms of force from the knee with every step. For most patients this is the single most effective intervention available, and the one least often pursued seriously.' },
      { h3: 'Quadriceps strengthening' },
      { p: 'A strong thigh muscle shares load the cartilage would otherwise take. This requires a specific, progressive programme — not walking, which many patients substitute for it. Physiotherapy assessment is worth one visit even if the exercises are then done at home.' },
      { h3: 'Activity modification' },
      { p: 'Reduce deep squatting, sitting cross-legged on the floor, and stair climbing where avoidable. A raised toilet seat and a chair rather than the floor for meals make a measurable difference to daily pain.' },
      { h3: 'Medication and injection' },
      { p: 'Anti-inflammatories help in flares but should be used in courses, not continuously, because of kidney and stomach effects. Intra-articular steroid relieves a bad flare for weeks to months. Results from other injectable options are variable and should be discussed honestly rather than oversold.' },
      { h2: 'When replacement becomes the right answer' },
      { p: 'When pain disturbs sleep, when walking distance is limited to a point that restricts your life, when the above measures have been given a genuine trial, and when X-rays show advanced joint space loss. The decision is driven by how much the knee limits you, not by the appearance of the X-ray alone.' },
      { h2: 'What a replacement involves' },
      { p: 'Typically three to five days in hospital, standing with support within a day, walking with a frame before discharge, and independent walking over four to six weeks with physiotherapy. The result for a well-selected patient is reliable pain relief. The result for a poorly selected one is a stiff knee that hurts differently.' }
    ],
    tags: ['Knee', 'Osteoarthritis', 'Joint replacement', 'Physiotherapy']
  },
  {
    id: 'dengue-fever-home-care',
    title: 'Dengue fever: what to watch for at home, and when to come in',
    titleTa: 'டெங்கு காய்ச்சல்: வீட்டில் கவனிக்க வேண்டியவை',
    category: 'Infections', spec: 'general-medicine', author: 'Dr. Balamurugan Ganesan',
    date: '2026-09-02', readMins: 5, status: 'published', featured: false,
    image: 'assets/images/article/dengue.svg',
    excerpt: 'Most dengue is managed at home with fluids and paracetamol. The danger period is not the peak of fever but the day or two after it breaks.',
    body: [
      { h2: 'The counterintuitive part' },
      { p: 'Patients and families watch the fever, and relax when it comes down. But in dengue the critical phase usually begins as the fever settles, around day four to six, when plasma can start leaking from blood vessels. This is when a patient who looked better can deteriorate within hours. The period to watch most closely is the one that feels like recovery.' },
      { h2: 'Warning signs — come in immediately' },
      { ul: ['Severe abdominal pain or persistent tenderness', 'Repeated vomiting, or inability to keep fluids down', 'Bleeding from the gums or nose, blood in vomit or stool, or unusually heavy menstrual bleeding', 'Lethargy, restlessness or confusion', 'Cold, clammy hands and feet, or a rapid weak pulse', 'Not passing urine for many hours', 'Rapid breathing'] },
      { h2: 'At home' },
      { ul: ['Fluids, continuously and in larger quantity than feels necessary — water, oral rehydration solution, buttermilk, soups, coconut water', 'Paracetamol for fever and pain, at the dose advised for the patient\'s weight', 'Rest, and someone keeping an eye on the patient overnight during the critical phase', 'Daily platelet and haematocrit monitoring if your doctor has advised it'] },
      { h2: 'What to avoid' },
      { ul: ['Ibuprofen, aspirin and similar anti-inflammatory painkillers — they increase bleeding risk in dengue', 'Antibiotics, which do nothing for a viral illness', 'Unprescribed steroids', 'Platelet transfusion on the basis of a number alone; the decision rests on bleeding and clinical state, not the count by itself'] },
      { h2: 'On papaya leaf extract and similar remedies' },
      { p: 'It is widely used and widely asked about. The evidence that it changes outcome is weak, and the real risk is that a family relies on it and delays coming in when warning signs appear. If you choose to use it, tell your doctor, and do not let it substitute for monitoring.' },
      { h2: 'Prevention is mosquito control, and it is local' },
      { p: 'The dengue mosquito breeds in clean standing water close to houses — pots, coolers, tyres, overhead tanks, construction pits. It bites during the day. Emptying containers weekly across a street is more effective than any individual precaution.' }
    ],
    tags: ['Dengue', 'Fever', 'Warning signs', 'Mosquito control']
  },
  {
    id: 'inhaler-technique',
    title: 'Most people use their inhaler wrongly. Here is how to check',
    titleTa: 'பெரும்பாலானோர் இன்ஹேலரை தவறாகப் பயன்படுத்துகிறார்கள்',
    category: 'Lungs and breathing', spec: 'pulmonology', author: 'Dr. Kavitha Rajendran',
    date: '2026-08-21', readMins: 4, status: 'published', featured: false,
    image: 'assets/images/article/inhaler.svg',
    excerpt: 'An inhaler used incorrectly delivers a fraction of its dose to the lungs. Patients then conclude the medicine does not work and stop it.',
    body: [
      { h2: 'Why this matters more than the brand' },
      { p: 'When asthma or COPD seems not to respond, poor inhaler technique is a more common explanation than inadequate medication. With incorrect technique, much of the dose lands in the mouth and throat rather than the airways — which also explains the hoarseness and oral thrush that some patients develop.' },
      { h2: 'Metered dose inhaler, step by step' },
      { ul: ['Shake the inhaler well', 'Breathe out fully, away from the mouthpiece', 'Seal your lips around the mouthpiece', 'Begin a slow, deep breath in and press the canister once at the start of that breath — not before, not after', 'Continue breathing in slowly and fully', 'Hold your breath for about ten seconds, or as long as is comfortable', 'Wait about thirty seconds before a second puff', 'Rinse your mouth after a steroid inhaler'] },
      { h2: 'Use a spacer — including as an adult' },
      { p: 'A spacer removes the need to coordinate the press with the breath, and substantially increases the proportion of drug reaching the lungs. It is not only for children. If you have been given an inhaler without one, ask whether a spacer would suit you.' },
      { h2: 'Common errors to check for' },
      { ul: ['Pressing the canister before starting to breathe in', 'Breathing in quickly and sharply instead of slowly and deeply', 'Not shaking the inhaler', 'Taking both puffs in immediate succession', 'Using the reliever daily and the preventer only when unwell, which is the reverse of how they work', 'Not knowing how many doses are left in the device'] },
      { h2: 'Bring your inhaler to every appointment' },
      { p: 'Technique should be demonstrated and corrected in the clinic, not described. Bring the actual device and the spacer, and expect to be asked to show how you use it.' }
    ],
    tags: ['Asthma', 'COPD', 'Inhaler', 'Technique']
  },
  {
    id: 'what-to-bring-first-visit',
    title: 'What to bring to your first hospital visit',
    titleTa: 'முதல் மருத்துவமனை வருகைக்கு எதை எடுத்து வர வேண்டும்',
    category: 'Patient guidance', spec: null, author: 'Patient Services',
    date: '2026-08-05', readMins: 3, status: 'published', featured: false,
    image: 'assets/images/article/visit.svg',
    excerpt: 'A well-prepared first consultation often avoids a second one, and almost always avoids repeating tests you have already paid for.',
    body: [
      { h2: 'Bring the medicines, not a list' },
      { p: 'Bring the actual strips, bottles and inhalers, including anything bought over the counter and any traditional or herbal preparation. Names on a handwritten list are frequently wrong, strengths are usually missing, and interactions matter.' },
      { h2: 'Bring films, not just reports' },
      { p: 'For X-rays, CT and MRI, bring the images — on film or CD — and not only the typed report. A radiologist reading the actual images may reach a different conclusion, and having them often avoids a repeat scan.' },
      { h2: 'Bring previous results in date order' },
      { p: 'A single blood test value means much less than the trend across three. If you have older reports, bring them, oldest first. Patients who keep a simple folder get consistently better consultations.' },
      { h2: 'Write down three things before you come' },
      { ul: ['When the problem started and what has changed since', 'What makes it better or worse', 'The one question you most want answered'] },
      { p: 'The third point matters. Consultations cover a great deal quickly, and the question people most wanted to ask is the one most often forgotten.' },
      { h2: 'Also useful' },
      { ul: ['Insurance card and policy number if you have cover', 'A photo ID', 'The name and contact of any doctor who referred you', 'A family member, particularly for an elderly patient or if a diagnosis is likely to be discussed'] }
    ],
    tags: ['Patient guidance', 'First visit', 'Preparation']
  }
];

/* ======================================================================
   TESTIMONIALS — FICTIONAL. Labelled as demonstration content in the UI.
   ====================================================================== */
MOCK_DATA.testimonials = [
  { id: 't1', name: 'Rajalakshmi M', detail: 'Knee replacement, Kumarapalayam', spec: 'orthopaedics',
    text: 'I had stopped going to the temple because of the steps. Dr. Mohan Raj explained exactly what the operation would and would not fix, which no one had done before. The physiotherapy started before the surgery, not after, and that surprised me. Six weeks later I walked up those steps.' },
  { id: 't2', name: 'Senthilkumar P', detail: 'Attended for his father, Bhavani', spec: 'cardiology',
    text: 'My father had chest pain at four in the morning. We called and were told to come straight away rather than wait for the OPD. He was in the cath lab within the hour. The staff kept explaining what was happening while we waited, which mattered more than I can say.' },
  { id: 't3', name: 'Fathima Beevi', detail: 'Delivery and antenatal care, Komarapalayam', spec: 'obgyn',
    text: 'All my scans and tests were scheduled on one card so I knew every date in advance. I work in a mill and could plan my leave. The doctor spoke to me in Tamil about the caesarean well before the delivery, so when it happened I already understood why.' },
  { id: 't4', name: 'Govindaraj S', detail: 'Dialysis, three times a week, Pallipalayam',
    spec: 'nephrology',
    text: 'I was told I would have to go to Erode for dialysis for the rest of my life. Having it here means I still work in the mornings. The unit runs in shifts and they arranged a timing that fits my job rather than the other way round.' },
  { id: 't5', name: 'Kalaiselvi R', detail: 'Diabetes care for eight years, Kumarapalayam', spec: 'general-medicine',
    text: 'My sugar was fine but they still insisted on a urine test and an eye check every year. I thought it was unnecessary until the eye doctor found early changes and treated them with laser. I would not have known anything was wrong.' },
  { id: 't6', name: 'Anand V', detail: 'Road accident, emergency and trauma care, Erode',
    spec: 'emergency',
    text: 'I came in after an accident on the highway at night. They did not ask about payment first, which I had been afraid of. Orthopaedics and the scan happened in the same building and I was in theatre the same night.' },
  { id: 't7', name: 'Padmavathi N', detail: 'Mother of a newborn in NICU, Sankagiri', spec: 'paediatrics',
    text: 'My baby was born early and needed the NICU. It was in the same corridor as the labour room, so I could see her the same day instead of her being taken to another building. The nurses taught me to feed her before we went home.' },
  { id: 't8', name: 'Mariappan K', detail: 'Cataract surgery, both eyes, Tiruchengode', spec: 'ophthalmology',
    text: 'Day-care surgery, home the same evening, and reviewed the next morning. They showed me the three lens options and what each would cost, and did not push me towards the expensive one. I read the newspaper again a week later.' }
];

/* ======================================================================
   FACILITIES AND INFRASTRUCTURE
   ====================================================================== */
MOCK_DATA.facilities = [
  { id: 'ot', name: 'Modular operation theatres', meta: '7 theatres, laminar airflow',
    image: 'assets/images/facility/ot.svg',
    text: 'Seven modular theatres with laminar airflow and HEPA filtration, including a dedicated obstetric theatre and an endourology theatre with laser and C-arm imaging. Anaesthesia workstations with full monitoring at every table, and a difficult-airway trolley on each floor.' },
  { id: 'icu', name: 'Intensive care units', meta: '48 critical care beds',
    image: 'assets/images/facility/icu.svg',
    text: 'Separate medical, surgical, coronary and neuro intensive care units, with a ventilator and monitor at every bed and central monitoring at the nursing station. Resident intensivist cover around the clock, isolation rooms for infectious cases, and in-unit portable X-ray and ultrasound.' },
  { id: 'rooms', name: 'Patient rooms and wards', meta: 'Single, twin-sharing, general',
    image: 'assets/images/facility/room.svg',
    text: 'Single rooms with an attendant bed, twin-sharing rooms, and general wards with partitioned bays. Every category has piped oxygen and suction, a nurse call system and attached or adjacent washrooms. Room tariffs are displayed at admission and in the billing section.' },
  { id: 'lab', name: 'Diagnostic laboratory', meta: 'Open 6:30 AM – 9:00 PM, 24h for emergencies',
    image: 'assets/images/facility/lab.svg',
    text: 'Biochemistry, haematology, microbiology and histopathology under one roof, with automated analysers and barcoded sample tracking. Most routine reports are issued the same day; culture and histopathology take longer and the collection desk gives a dated commitment.' },
  { id: 'emergency', name: 'Emergency department', meta: 'Open 24 hours, never diverted',
    image: 'assets/images/facility/emergency.svg',
    text: 'Resuscitation bays equipped for airway management, chest drainage and massive transfusion, with triage at the door and direct trolley access from the ambulance bay. Imaging and theatres are reachable without leaving the building.' },
  { id: 'radiology', name: 'Radiology and imaging', meta: 'CT, ultrasound, digital X-ray, mammography',
    image: 'assets/images/facility/radiology.svg',
    text: 'Multi-slice CT with 24-hour access and low-dose protocols, two ultrasound rooms including a dedicated obstetric suite, digital radiography, and mammography with a reporting workstation. Radiologists report on site rather than remotely.' },
  { id: 'reception', name: 'Reception and waiting areas',
    meta: 'Wheelchair access, seating for 180',
    image: 'assets/images/facility/reception.svg',
    text: 'A single-point registration desk with a token display, step-free entry with ramp access, wheelchairs at the entrance, a feeding and nappy-change room, drinking water on every floor, and a separate quiet waiting area outside the intensive care units.' },
  { id: 'dialysis', name: 'Dialysis unit', meta: 'Six days a week, multiple shifts',
    image: 'assets/images/facility/dialysis.svg',
    text: 'Dedicated haemodialysis machines with a reverse-osmosis water treatment plant, separate bays for hepatitis-positive patients, and multiple daily shifts so that working patients can schedule sessions around employment.' },
  { id: 'pharmacy', name: 'Pharmacy', meta: 'Open 24 hours',
    image: 'assets/images/facility/pharmacy.svg',
    text: 'An in-house pharmacy open at all hours, stocking emergency and critical care drugs, with a separate counter for inpatient dispensing. Prices are per the printed MRP and a receipt is issued for every transaction.' }
];

/* ======================================================================
   INSURANCE AND TPA — presence in this list is a DEMONSTRATION
   PLACEHOLDER and does not represent a confirmed empanelment.
   ====================================================================== */
MOCK_DATA.insurance = {
  disclaimer: 'The organisations below appear as layout placeholders for a prototype. ' +
              'None represents a confirmed or applied-for empanelment. Actual cashless ' +
              'tie-ups must be confirmed with the hospital insurance desk, and cover always ' +
              'depends on your individual policy terms, waiting periods and sub-limits.',
  government: [
    { name: 'State government health scheme', type: 'Government scheme' },
    { name: 'Central government health scheme', type: 'Government scheme' },
    { name: 'Employees\' state insurance', type: 'Statutory scheme' }
  ],
  insurers: [
    { name: 'Insurer A', type: 'Standalone health insurer' },
    { name: 'Insurer B', type: 'General insurer' },
    { name: 'Insurer C', type: 'General insurer' },
    { name: 'Insurer D', type: 'Standalone health insurer' },
    { name: 'Insurer E', type: 'Public sector insurer' },
    { name: 'Insurer F', type: 'Public sector insurer' }
  ],
  tpas: [
    { name: 'TPA 1', type: 'Third-party administrator' },
    { name: 'TPA 2', type: 'Third-party administrator' },
    { name: 'TPA 3', type: 'Third-party administrator' },
    { name: 'TPA 4', type: 'Third-party administrator' }
  ],
  process: [
    { title: 'Bring your card and policy details', text: 'Present your health card, policy number and a photo ID at the insurance desk on arrival, or before a planned admission.' },
    { title: 'Pre-authorisation is raised', text: 'For a planned procedure the desk raises a pre-authorisation request with your insurer or TPA, with the treating doctor\'s clinical notes and an estimate. For an emergency, treatment begins first and authorisation follows.' },
    { title: 'You receive the approval in writing', text: 'The approved amount, the exclusions and your expected out-of-pocket share are given to you in writing before a planned procedure. Ask for this; do not rely on a verbal figure.' },
    { title: 'Settlement at discharge', text: 'The approved amount is billed to the insurer. Non-covered items — consumables outside the policy, room upgrades, and anything above a sub-limit — are settled by you at discharge.' }
  ],
  notCovered: ['Preventive health checkup packages, under most retail policies', 'Room charges above your policy\'s room-rent limit', 'Treatment within the policy waiting period', 'Non-medical consumables as listed by your insurer', 'Outpatient consultation, unless your policy specifically includes it']
};

/* ======================================================================
   LEADERSHIP — FICTIONAL
   ====================================================================== */
MOCK_DATA.leadership = [
  { id: 'chairman', name: 'Dr. Ramasamy Velayutham', role: 'Chairman and Managing Director',
    photo: 'assets/images/doctors/leader-chairman.svg',
    bio: 'A general surgeon who practised in the district for 25 years before founding the hospital. He has said that the hospital exists because he spent too much of his career referring patients to Coimbatore for care that could have been given here.',
    message: 'We did not build this hospital to be the biggest. We built it so that a family in Kumarapalayam does not have to put a patient in an auto at midnight and hope the roads are clear to Salem. Everything we have invested in — the emergency department, the intensive care beds, the cath lab, the dialysis unit — follows from that one idea.' },
  { id: 'md', name: 'Dr. Lalitha Ramasamy', role: 'Medical Director',
    photo: 'assets/images/doctors/leader-md.svg',
    bio: 'A physician by training, responsible for clinical governance, quality systems and clinical audit across all departments. She chairs the hospital\'s infection control and mortality review committees.' },
  { id: 'coo', name: 'Mr. Thirumurugan Balasubramaniam', role: 'Chief Operating Officer',
    photo: 'assets/images/doctors/leader-coo.svg',
    bio: 'Responsible for hospital operations, patient flow, facilities and the non-clinical patient experience, including the billing transparency programme and waiting-time reduction.' },
  { id: 'nursing', name: 'Mrs. Josephine Mary', role: 'Chief Nursing Officer',
    photo: 'assets/images/doctors/leader-nursing.svg',
    bio: 'Leads a nursing team of over 300 across wards, theatres and intensive care, and runs the hospital\'s in-service nursing education and basic life support training programme.' }
];

/* ======================================================================
   NEWS, EVENTS AND CAREERS
   ====================================================================== */
MOCK_DATA.news = [
  { id: 'n1', title: 'Dialysis unit extends to a third daily shift', date: '2026-11-22', type: 'Service update',
    text: 'The dialysis unit now runs a third shift from 4:30 PM, adding capacity for working patients who were previously travelling to Erode for evening sessions.' },
  { id: 'n2', title: 'Newborn hearing screening now offered to every delivery', date: '2026-11-05', type: 'Service update',
    text: 'Every baby delivered at the hospital is now offered hearing screening before discharge, rather than by separate referral. Early detection of hearing loss prevents the speech delay that follows late diagnosis.' },
  { id: 'n3', title: 'Second CT reporting workstation commissioned', date: '2026-10-19', type: 'Infrastructure',
    text: 'A second reporting workstation has been added in radiology to shorten turnaround on emergency CT studies during peak trauma hours.' },
  { id: 'n4', title: 'Basic life support training completed by all ward nursing staff', date: '2026-10-02', type: 'Quality',
    text: 'All ward-based nursing staff have completed the in-house basic life support certification cycle, with recertification scheduled annually.' },
  { id: 'n5', title: 'Pre-anaesthetic clinic moves to same-week scheduling', date: '2026-09-14', type: 'Service update',
    text: 'Pre-anaesthetic assessment is now scheduled within the same week as the surgical decision, reducing same-day cancellations for correctable problems such as uncontrolled sugar or anaemia.' }
];

MOCK_DATA.events = [
  { id: 'e1', title: 'Free diabetes and blood pressure screening camp', date: '2026-12-14', time: '8:00 AM – 1:00 PM',
    venue: 'Hospital outpatient block', type: 'Health camp',
    text: 'Free random blood sugar, blood pressure and BMI check with a physician review. No registration required; bring any previous reports. Walk-in, first come first served.' },
  { id: 'e2', title: 'Kidney health awareness session for mill workers', date: '2026-12-21', time: '4:00 PM – 6:00 PM',
    venue: 'Komarapalayam community hall', type: 'Awareness session',
    text: 'A session on hydration, painkiller use and early kidney disease, aimed at workers in hot indoor environments. Conducted in Tamil by the nephrology team.' },
  { id: 'e3', title: 'Cardiac emergency and CPR training for the public', date: '2027-01-11', time: '10:00 AM – 12:30 PM',
    venue: 'Hospital auditorium', type: 'Training',
    text: 'Hands-on cardiopulmonary resuscitation training for members of the public, auto and lorry drivers, and school staff. Limited to 40 participants per session; register at reception.' },
  { id: 'e4', title: 'Antenatal class for first-time mothers', date: '2027-01-18', time: '11:00 AM – 1:00 PM',
    venue: 'Obstetrics counselling room', type: 'Patient education',
    text: 'Labour, pain relief options, breastfeeding and newborn care, conducted in Tamil with English handouts. Partners and mothers-in-law are welcome and encouraged.' }
];

MOCK_DATA.jobs = [
  { id: 'j1', title: 'Staff Nurse — Intensive Care', dept: 'Nursing', type: 'Full time', exp: '2+ years',
    qualification: 'B.Sc Nursing or GNM, with state council registration', vacancies: 6,
    posted: '2026-11-20',
    about: 'Bedside nursing in the medical and surgical intensive care units, working in rotating shifts under resident intensivist cover.',
    responsibilities: ['Continuous monitoring and documentation of critically ill patients', 'Ventilator and infusion management under protocol', 'Infection control compliance and hand hygiene audit participation', 'Communication with families during fixed briefing hours', 'Participation in the in-service education programme'],
    requirements: ['B.Sc Nursing or GNM with valid state council registration', 'At least two years of experience, preferably in critical care', 'Current basic life support certification, or willingness to certify within three months', 'Tamil and working English'] },
  { id: 'j2', title: 'Consultant — Emergency Medicine', dept: 'Emergency and Trauma', type: 'Full time', exp: '3+ years',
    qualification: 'MBBS with MD or MEM in Emergency Medicine', vacancies: 2, posted: '2026-11-12',
    about: 'Consultant cover in a 24-hour emergency department on a national highway corridor with a substantial trauma load.',
    responsibilities: ['Lead triage and resuscitation during assigned shifts', 'Coordinate with surgical, orthopaedic and cardiology on-call teams', 'Maintain and audit trauma and poisoning protocols', 'Train nursing and paramedic staff in advanced life support'],
    requirements: ['MBBS with MD or MEM in Emergency Medicine', 'At least three years of post-qualification emergency experience', 'Advanced life support certification', 'Willingness to work a night rotation'] },
  { id: 'j3', title: 'Radiographer — CT and Digital X-ray', dept: 'Radiology', type: 'Full time', exp: '1+ years',
    qualification: 'B.Sc or Diploma in Radiography', vacancies: 3, posted: '2026-11-04',
    about: 'Operating digital radiography and multi-slice CT across day and night shifts, including emergency imaging.',
    responsibilities: ['Perform radiography and CT examinations per protocol', 'Apply radiation safety and low-dose protocols', 'Maintain equipment logs and quality assurance records', 'Assist radiologists during image-guided procedures'],
    requirements: ['B.Sc or Diploma in Radiography with registration where applicable', 'Experience with multi-slice CT preferred', 'Understanding of radiation protection', 'Shift flexibility'] },
  { id: 'j4', title: 'Physiotherapist — Inpatient and Rehabilitation', dept: 'Physiotherapy', type: 'Full time', exp: 'Freshers considered',
    qualification: 'BPT or MPT', vacancies: 2, posted: '2026-10-28',
    about: 'Inpatient and outpatient rehabilitation including post-operative orthopaedic, neurological and chest physiotherapy.',
    responsibilities: ['Pre- and post-operative mobilisation for orthopaedic patients', 'Neurological rehabilitation and gait training', 'Chest physiotherapy for intensive care and ward patients', 'Writing illustrated home exercise programmes in Tamil'],
    requirements: ['BPT, with MPT preferred', 'Good spoken Tamil — patient teaching is a core part of the role', 'Freshers with strong clinical placements are considered'] },
  { id: 'j5', title: 'Insurance and TPA Desk Executive', dept: 'Administration', type: 'Full time', exp: '2+ years',
    qualification: 'Any graduate', vacancies: 1, posted: '2026-10-15',
    about: 'Managing cashless pre-authorisation, insurer coordination and transparent communication of patient liability.',
    responsibilities: ['Raise and follow up pre-authorisation requests with insurers and TPAs', 'Explain approved amounts, exclusions and patient liability in writing', 'Coordinate with billing and treating teams on estimates', 'Maintain records for claim settlement and audit'],
    requirements: ['Graduate in any discipline', 'At least two years in hospital insurance or TPA coordination', 'Comfortable explaining policy terms in Tamil to patients', 'Working knowledge of spreadsheets and hospital information systems'] }
];

/* ======================================================================
   PATIENT SERVICES CONTENT
   ====================================================================== */
MOCK_DATA.patientServices = [
  { id: 'opd', name: 'Outpatient (OPD) services', icon: 'stethoscope',
    summary: 'Consultation with any of 21 departments, with same-day registration and most routine reports issued the same day.',
    points: ['Register at the single-point desk or arrive with an online appointment reference', 'Token numbers are displayed; consultation order follows appointment time, not arrival', 'Consultation fees are explained at the registration desk before you are seen', 'Follow-up within 7 days of a consultation is charged at a reduced review fee'] },
  { id: 'ipd', name: 'Inpatient services', icon: 'bed',
    summary: 'Single rooms, twin-sharing rooms and general wards, all with piped oxygen, suction and a nurse call system.',
    points: ['Room tariffs are displayed at admission before you choose a category', 'One attendant may stay overnight in room categories; ward policy differs', 'A daily interim bill is available on request from the nursing station', 'Dietary requirements including diabetic and renal diets are catered in-house'] },
  { id: 'emergency-svc', name: 'Emergency services', icon: 'siren',
    summary: 'A 24-hour emergency department with triage at the door. No appointment is required or accepted.',
    points: ['Patients are seen in order of clinical urgency, not arrival', 'Treatment is begun before payment formalities in a genuine emergency', 'One attendant accompanies the patient into the resuscitation area', 'The department is never closed or diverted, including on festival days'] },
  { id: 'ambulance', name: 'Ambulance services', icon: 'ambulance',
    summary: 'Basic and advanced life support ambulances dispatched from the hospital and from Bhavani and Komarapalayam pickup points.',
    points: ['Call the ambulance number directly; a nurse or paramedic travels with advanced life support units', 'Charges depend on ambulance type and distance and are stated before dispatch where the situation allows', 'Inter-hospital transfer with monitoring and oxygen is available', 'Advance booking is possible for planned transfers and discharges'] },
  { id: 'admission', name: 'Admission process', icon: 'clipboard',
    summary: 'Admission is arranged either by your consultant after a consultation, or directly through the emergency department.',
    points: ['Bring a photo ID, your insurance card if applicable, and previous records', 'The admission desk gives a written estimate for planned procedures', 'For cashless admission, pre-authorisation is raised before a planned procedure', 'A room category is chosen at admission; upgrades depend on availability and affect insurance cover'] },
  { id: 'discharge', name: 'Discharge process', icon: 'logout',
    summary: 'Discharge is decided by the treating consultant, usually during the morning round, with the summary and medicines given before you leave.',
    points: ['Discharge is normally completed within three hours of the consultant\'s decision', 'You receive a discharge summary, prescriptions and a follow-up date', 'Insurance settlement is completed at the billing counter before release', 'Ask for the discharge summary to be explained — it is the document the next doctor relies on'] },
  { id: 'visiting', name: 'Visiting hours', icon: 'clock',
    summary: 'Ward visiting is 11:00 AM – 12:30 PM and 5:00 PM – 7:00 PM. Intensive care visiting is restricted and briefer.',
    points: ['Ward: 11:00 AM – 12:30 PM and 5:00 PM – 7:00 PM', 'Intensive care: 11:30 AM – 12:00 PM, one attendant at a time', 'Children under 12 are not permitted in intensive care areas', 'A daily family briefing by the treating intensivist is given at a fixed time for ICU patients'] },
  { id: 'rights', name: 'Patient rights and responsibilities', icon: 'shield',
    summary: 'What you are entitled to expect from us, and what we ask of you in return.',
    rights: ['To be treated with dignity, regardless of your ability to pay', 'To have your diagnosis, treatment options and costs explained in a language you understand, before treatment', 'To give or withhold informed consent, and to refuse any treatment', 'To seek a second opinion, with your records provided to the doctor you nominate', 'To confidentiality of your medical information', 'To an itemised bill and an explanation of any charge', 'To privacy during examination, and to a chaperone on request', 'To raise a complaint and receive a response'],
    responsibilities: ['Give complete and accurate information about your health, medication and allergies', 'Follow the agreed treatment plan, and say so if you are not able to', 'Respect hospital staff, other patients and visiting hours', 'Keep one attendant only where that is the policy', 'Settle bills for services not covered by your insurance', 'Do not offer any payment to staff outside the billing counter'] },
  { id: 'billing', name: 'Billing information', icon: 'receipt',
    summary: 'Written estimates for planned procedures, interim bills on request, and an itemised final bill.',
    points: ['A written estimate is given before any planned procedure', 'Interim bills are available at any time during admission', 'The final bill is itemised; ask for an explanation of any line you do not understand', 'Card, UPI and cash are accepted at the billing counter — and nowhere else in the hospital'] },
  { id: 'pharmacy-svc', name: 'Pharmacy', icon: 'pill',
    summary: 'An in-house pharmacy open 24 hours, with a separate inpatient dispensing counter.',
    points: ['Open at all hours including festivals', 'Emergency and critical care drugs stocked on site', 'Billed at printed MRP with a receipt for every transaction', 'Ask the pharmacist about generic alternatives — they are often substantially cheaper'] },
  { id: 'lab-svc', name: 'Laboratory', icon: 'flask',
    summary: 'Biochemistry, haematology, microbiology and histopathology, with same-day reporting for most routine tests.',
    points: ['Sample collection 6:30 AM – 9:00 PM, and 24 hours for emergencies', 'Most routine reports the same day; the collection desk gives a dated commitment', 'Reports can be collected in person or downloaded from the patient portal', 'Home sample collection is available within the town for selected tests'] },
  { id: 'feedback', name: 'Patient feedback', icon: 'message',
    summary: 'Feedback is read by the medical director\'s office, and complaints receive a written response.',
    points: ['Feedback forms are available at every nursing station and at discharge', 'Complaints are acknowledged within 48 hours and answered in writing', 'Serious clinical concerns go to the quality committee for review', 'Feedback about a specific staff member is handled confidentially'] }
];

/* ======================================================================
   QUALITY AND SAFETY — process descriptions, not outcome claims
   ====================================================================== */
MOCK_DATA.quality = [
  { title: 'Hand hygiene and infection control', text: 'Hand hygiene compliance is audited by the infection control team at the point of care. Device-associated infection rates are tracked for ventilators, central lines and catheters, and reviewed monthly by the infection control committee.' },
  { title: 'Surgical safety checklist', text: 'Every operation uses a three-stage checklist — before anaesthesia, before incision and before the patient leaves theatre — covering patient identity, site, procedure, allergies, antibiotic timing and instrument count.' },
  { title: 'Medication safety', text: 'High-alert medications are stored separately and double-checked before administration. Look-alike and sound-alike drug names are physically separated in storage, and verbal orders are read back and confirmed.' },
  { title: 'Antibiotic stewardship', text: 'Restricted antibiotics require intensivist or microbiologist approval. Culture-directed de-escalation is reviewed at 48 to 72 hours rather than continuing broad-spectrum cover by default.' },
  { title: 'Mortality and morbidity review', text: 'Every inpatient death and every significant complication is reviewed by a committee chaired by the medical director, with the explicit purpose of finding system failures rather than individual blame.' },
  { title: 'Patient identification', text: 'Two identifiers are confirmed before every procedure, sample collection and drug administration. Wristbands are applied at admission and checked at each handover.' },
  { title: 'Falls and pressure injury prevention', text: 'Patients are assessed for falls risk and pressure injury risk at admission and at each shift change, with bed rails, call-bell placement and repositioning schedules documented.' },
  { title: 'Consent and communication', text: 'Informed consent is taken in the patient\'s own language by the doctor performing the procedure, not by a junior or a clerk, and covers the alternatives and the risks specific to that patient.' }
];

/* ======================================================================
   AWARDS AND ACCREDITATION — layout placeholders. Nothing here is real.
   ====================================================================== */
MOCK_DATA.awards = {
  disclaimer: 'This section is a LAYOUT PLACEHOLDER. No award, ranking or accreditation shown ' +
              'below has been received by this fictional hospital. These slots exist so the ' +
              'client can see where genuine, verifiable recognition would appear once supplied.',
  items: [
    { year: '—', title: 'Accreditation slot', body: 'Reserved for a hospital-level accreditation once awarded.' },
    { year: '—', title: 'Laboratory accreditation slot', body: 'Reserved for laboratory accreditation once awarded.' },
    { year: '—', title: 'Quality certification slot', body: 'Reserved for a quality management certification once awarded.' },
    { year: '—', title: 'Recognition slot', body: 'Reserved for any regional or national recognition once received.' }
  ]
};

/* ======================================================================
   PATIENT PORTAL DEMO DATA — synthetic records only
   ====================================================================== */
MOCK_DATA.portal = {
  patient: {
    uhid: 'AAR-2026-00418', name: 'Vignesh Ramasamy', age: 42, gender: 'Male',
    bloodGroup: 'O positive', mobile: '90000 00100', email: 'patient@aarogya-demo.example',
    address: '18, Kumaran Street, Kumarapalayam, Namakkal District 638183',
    allergies: 'No known drug allergy (synthetic record)',
    emergencyContact: 'Shanthi Ramasamy — 90000 00101'
  },
  reports: [
    { id: 'r1', name: 'Complete blood count', date: '2026-11-24', dept: 'Laboratory', status: 'Ready', type: 'lab' },
    { id: 'r2', name: 'HbA1c and fasting glucose', date: '2026-11-24', dept: 'Laboratory', status: 'Ready', type: 'lab' },
    { id: 'r3', name: 'Lipid profile', date: '2026-11-24', dept: 'Laboratory', status: 'Ready', type: 'lab' },
    { id: 'r4', name: 'Chest X-ray — PA view', date: '2026-11-24', dept: 'Radiology', status: 'Ready', type: 'imaging' },
    { id: 'r5', name: 'Ultrasound abdomen', date: '2026-08-11', dept: 'Radiology', status: 'Ready', type: 'imaging' },
    { id: 'r6', name: 'Thyroid profile', date: '2026-08-11', dept: 'Laboratory', status: 'Ready', type: 'lab' },
    { id: 'r7', name: 'Urine microalbumin', date: '2026-11-26', dept: 'Laboratory', status: 'Processing', type: 'lab' }
  ],
  prescriptions: [
    { id: 'p1', date: '2026-11-24', doctor: 'Dr. Hemalatha Varadarajan', spec: 'General Medicine',
      items: [
        { drug: 'Metformin 500 mg', dose: '1 tablet twice daily, after food', duration: '90 days' },
        { drug: 'Telmisartan 40 mg', dose: '1 tablet once daily, morning', duration: '90 days' },
        { drug: 'Atorvastatin 10 mg', dose: '1 tablet at night', duration: '90 days' }
      ],
      advice: 'Review in 3 months with fasting sugar and HbA1c. Walk 30 minutes daily. Reduce added salt. Report any muscle pain.' },
    { id: 'p2', date: '2026-08-11', doctor: 'Dr. Balamurugan Ganesan', spec: 'General Medicine',
      items: [
        { drug: 'Pantoprazole 40 mg', dose: '1 tablet before breakfast', duration: '14 days' },
        { drug: 'Domperidone 10 mg', dose: '1 tablet before food, three times daily', duration: '7 days' }
      ],
      advice: 'Avoid late dinners and spicy food. Return if symptoms persist beyond two weeks or if there is black stool or vomiting of blood.' }
  ],
  invoices: [
    { id: 'i1', no: 'INV-2026-004182', date: '2026-11-24', desc: 'Comprehensive Health Checkup', amount: 4200, status: 'Paid' },
    { id: 'i2', no: 'INV-2026-003901', date: '2026-11-24', desc: 'Consultation — General Medicine', amount: 500, status: 'Paid' },
    { id: 'i3', no: 'INV-2026-002744', date: '2026-08-11', desc: 'Consultation and ultrasound abdomen', amount: 1350, status: 'Paid' },
    { id: 'i4', no: 'INV-2026-004410', date: '2026-11-26', desc: 'Urine microalbumin', amount: 320, status: 'Pending' }
  ]
};

/* ======================================================================
   GENERAL FAQ — used on patient-services and contact pages
   ====================================================================== */
MOCK_DATA.faqs = [
  { q: 'Do I need an appointment to see a doctor?', a: 'Not necessarily — walk-in registration is available for outpatient consultation. An appointment reduces waiting and guarantees that your chosen consultant is on duty. For an emergency, never wait for an appointment.' },
  { q: 'Is the emergency department open at night and on festival days?', a: 'Yes, 24 hours a day, every day. The department is never closed and does not divert patients.' },
  { q: 'Will treatment be started before payment in an emergency?', a: 'Yes. In a genuine emergency, stabilisation and treatment are begun before payment formalities are completed.' },
  { q: 'Can I get a second opinion on a diagnosis made elsewhere?', a: 'Yes. Bring the reports and, importantly, the actual imaging films or CDs rather than only the typed report. Our radiologists also offer second-opinion reads of outside imaging.' },
  { q: 'Are consultations available in Tamil?', a: 'Yes. All our clinical staff speak Tamil, and most consultations are conducted in Tamil. Consent and discharge instructions are explained in Tamil as a matter of policy.' },
  { q: 'How do I get my reports?', a: 'Collect them at the laboratory or imaging reception, or download them from the patient portal. Most routine reports are ready the same day.' },
  { q: 'Is cashless treatment available?', a: 'Subject to your policy and insurer. The insurance desk raises pre-authorisation for planned procedures and confirms the approved amount, exclusions and your own liability in writing before you proceed.' },
  { q: 'Can a family member stay overnight with an admitted patient?', a: 'One attendant may stay in room categories. Ward policy differs and intensive care does not permit overnight attendants, though a fixed daily family briefing is given.' },
  { q: 'Is there parking at the hospital?', a: 'Yes, two-wheeler and four-wheeler parking is available on site, with a dedicated ambulance bay kept clear at all times.' },
  { q: 'Who do I speak to if something has gone wrong?', a: 'Ask for the nursing supervisor on duty in the first instance. Written complaints go to the medical director\'s office, are acknowledged within 48 hours and answered in writing.' }
];

/* ---- Additional facilities (gallery depth) ---- */
MOCK_DATA.facilities.push(
  { id: 'cathlab', name: 'Catheterisation laboratory', meta: 'Open 24 hours for primary angioplasty',
    image: 'assets/images/facility/cathlab.svg',
    text: 'A flat-panel catheterisation laboratory staffed around the clock, which is what allows a patient arriving with an acute heart attack to go for primary angioplasty rather than waiting for a transfer. Supported by a coronary care unit with central monitoring immediately adjacent.' },
  { id: 'nicu', name: 'Neonatal intensive care unit', meta: 'Level II, adjacent to the labour ward',
    image: 'assets/images/facility/nicu.svg',
    text: 'Ventilators, phototherapy units and dedicated neonatal nursing, deliberately sited on the same floor as the labour ward so that a baby needing support is not moved between blocks. Mother-and-baby rooming-in beds adjoin the unit.' },
  { id: 'endoscopy', name: 'Endoscopy suite', meta: 'Diagnostic and therapeutic, 24-hour access',
    image: 'assets/images/facility/endoscopy.svg',
    text: 'Video endoscopes with a dedicated disinfection unit, a monitored recovery bay and day-care beds. Available at any hour for acute gastrointestinal bleeding, which is one of the few conditions where an endoscope at 2 AM genuinely decides the outcome.' },
  { id: 'ambulance-bay', name: 'Ambulance bay', meta: 'Direct trolley access to resuscitation',
    image: 'assets/images/facility/ambulance.svg',
    text: 'A covered bay kept clear at all times, with direct trolley access into the emergency department resuscitation area. Advanced and basic life support ambulances are dispatched from here and from the Bhavani and Komarapalayam pickup points.' },
  { id: 'physio-gym', name: 'Physiotherapy and rehabilitation gym',
    meta: 'Parallel bars, gait trainer, hand therapy',
    image: 'assets/images/facility/physio.svg',
    text: 'A rehabilitation gym with parallel bars and gait-training equipment, electrotherapy cubicles and a hand therapy area. Joint replacement and spine patients are assessed and taught their exercises here before surgery, not only after it.' }
);
