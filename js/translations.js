/* ==========================================================================
   translations.js — English / Tamil
   --------------------------------------------------------------------------
   HOW IT WORKS
     Any element with data-i18n="key" has its text replaced on language change.
     data-i18n-attr="placeholder:key" translates an attribute instead.
     Content that comes from mock-data uses the `nameTa` / `shortTa` fields.

   TRANSLATION STATUS
     Interface strings: translated naturally (not word-for-word) and reviewed
       for register — these address patients, so they use the polite
       conversational Tamil a hospital would actually print, not formal
       literary Tamil.
     CLINICAL CONTENT: Tamil medical content is MARKED AS PENDING CLINICAL
       REVIEW in the interface. A mistranslated clinical instruction is a
       patient-safety issue, so department write-ups, article bodies and
       preparation instructions intentionally remain in English until the
       hospital's own clinicians review Tamil versions. The UI says so rather
       than silently showing English under a Tamil toggle.
   ========================================================================== */

window.TRANSLATIONS = {
  en: {
    /* ---- Navigation ---- */
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.specialities': 'Specialities',
    'nav.doctors': 'Find a Doctor',
    'nav.services': 'Patient Services',
    'nav.packages': 'Health Packages',
    'nav.facilities': 'Facilities',
    'nav.library': 'Health Library',
    'nav.contact': 'Contact Us',
    'nav.book': 'Book Appointment',
    'nav.bookShort': 'Book',
    'nav.menu': 'Menu',
    'nav.close': 'Close',

    /* ---- Utility bar ---- */
    'util.emergency': 'Emergency',
    'util.appointments': 'Appointments',
    'util.location': 'Kumarapalayam, Tamil Nadu',
    'util.portal': 'Patient Portal',
    'util.directions': 'Get Directions',
    'util.textSize': 'Text size',
    'util.contrast': 'High contrast',
    'util.language': 'Language',

    /* ---- Hero ---- */
    'hero.eyebrow': 'Multispeciality hospital · Kumarapalayam',
    'hero.title': 'Specialist care that no longer needs a two-hour journey',
    'hero.text': '21 clinical departments, a 24-hour emergency and trauma service, intensive care and a diagnostic block — built in Kumarapalayam so families in the Erode–Namakkal belt can be treated close to home.',
    'hero.cta1': 'Book an Appointment',
    'hero.cta2': 'Find a Doctor',
    'hero.emergencyLabel': '24-hour emergency helpline',
    'hero.panelTitle': 'At a glance',
    'hero.pause': 'Pause background images',
    'hero.play': 'Play background images',

    /* ---- Quick actions ---- */
    'qa.title': 'How can we help today?',
    'qa.doctor': 'Find a Doctor',
    'qa.doctorSub': 'By speciality or name',
    'qa.book': 'Book Appointment',
    'qa.bookSub': 'Choose a time slot',
    'qa.emergency': 'Emergency Care',
    'qa.emergencySub': 'Open 24 hours',
    'qa.checkup': 'Health Checkups',
    'qa.checkupSub': 'Compare packages',
    'qa.reports': 'Download Reports',
    'qa.reportsSub': 'Patient portal',
    'qa.directions': 'Get Directions',
    'qa.directionsSub': 'Map and routes',

    /* ---- Section headings ---- */
    'sec.coe': 'Centres of Excellence',
    'sec.coeText': 'Six services where we have concentrated our specialists, equipment and theatre time.',
    'sec.doctors': 'Meet our consultants',
    'sec.doctorsText': 'Qualifications, experience, languages spoken and the next available consultation — before you book.',
    'sec.about': 'About the hospital',
    'sec.infra': 'Inside the hospital',
    'sec.infraText': 'The facilities behind the services — theatres, intensive care, diagnostics and patient areas.',
    'sec.packages': 'Health checkup packages',
    'sec.packagesText': 'Preventive screening designed around the conditions that are common here, and silent until they are advanced.',
    'sec.testimonials': 'In our patients’ words',
    'sec.insurance': 'Insurance and cashless treatment',
    'sec.library': 'Health library',
    'sec.libraryText': 'Written by our clinicians to answer the questions patients actually ask in the consulting room.',
    'sec.location': 'Visiting the hospital',
    'sec.stats': 'The hospital in numbers',

    /* ---- Common actions ---- */
    'btn.bookNow': 'Book Now',
    'btn.viewProfile': 'View Profile',
    'btn.viewAll': 'View all',
    'btn.readMore': 'Read more',
    'btn.learnMore': 'Learn more',
    'btn.callNow': 'Call Now',
    'btn.directions': 'Get Directions',
    'btn.compare': 'Compare',
    'btn.back': 'Back',
    'btn.next': 'Continue',
    'btn.confirm': 'Confirm Booking',
    'btn.cancel': 'Cancel',
    'btn.reschedule': 'Reschedule',
    'btn.print': 'Print',
    'btn.download': 'Download',
    'btn.clearFilters': 'Clear filters',
    'btn.submit': 'Submit',
    'btn.search': 'Search',
    'btn.close': 'Close',

    /* ---- Doctor directory ---- */
    'doc.search': 'Search by doctor name',
    'doc.speciality': 'Speciality',
    'doc.availability': 'Availability',
    'doc.language': 'Language spoken',
    'doc.gender': 'Doctor’s gender',
    'doc.sort': 'Sort by',
    'doc.all': 'All',
    'doc.anyDay': 'Any day',
    'doc.today': 'Available today',
    'doc.tomorrow': 'Available tomorrow',
    'doc.thisWeek': 'Available this week',
    'doc.male': 'Male',
    'doc.female': 'Female',
    'doc.sortExp': 'Most experienced first',
    'doc.sortExpAsc': 'Least experienced first',
    'doc.sortName': 'Name, A to Z',
    'doc.results': 'consultants',
    'doc.noResults': 'No consultants match these filters',
    'doc.noResultsText': 'Try removing a filter, or search by speciality instead of name.',
    'doc.experience': 'years of experience',
    'doc.speaks': 'Speaks',
    'doc.nextAvailable': 'Next available',
    'doc.fee': 'Consultation fee',
    'doc.bookTitle': 'Book a consultation',
    'doc.notAvailable': 'No upcoming slots',

    /* ---- Booking ---- */
    'bk.title': 'Book an appointment',
    'bk.step1': 'Speciality',
    'bk.step2': 'Doctor',
    'bk.step3': 'Date',
    'bk.step4': 'Time slot',
    'bk.step5': 'Your details',
    'bk.step6': 'Review',
    'bk.step7': 'Confirmed',
    'bk.chooseSpec': 'Which department do you need?',
    'bk.chooseDoc': 'Choose a consultant',
    'bk.chooseDate': 'Choose a date',
    'bk.chooseSlot': 'Choose a time',
    'bk.patientType': 'Have you visited us before?',
    'bk.newPatient': 'I am a new patient',
    'bk.newPatientSub': 'First visit to this hospital',
    'bk.existingPatient': 'I have visited before',
    'bk.existingPatientSub': 'I have a UHID or a registered mobile number',
    'bk.uhid': 'Patient ID (UHID)',
    'bk.uhidOrMobile': 'Patient ID (UHID) or registered mobile number',
    'bk.findMe': 'Find my details',
    'bk.lookupFound': 'Welcome back, {name}. Your details have been filled in below — please check them before continuing.',
    'bk.lookupNone': 'We could not find that record. Please fill in your details below — the registration desk will link them to your file.',
    'bk.lookupEmpty': 'Enter your UHID or the mobile number you registered with.',
    'bk.patientName': 'Patient’s full name',
    'bk.age': 'Age',
    'bk.dob': 'Date of birth',
    'bk.gender': 'Gender',
    'bk.mobile': 'Mobile number',
    'bk.email': 'Email address',
    'bk.reason': 'Reason for visit',
    'bk.reasonHint': 'Optional. A line or two helps the consultant prepare.',
    'bk.consent': 'I understand this is a demonstration booking and that no real appointment is created.',
    'bk.summary': 'Appointment summary',
    'bk.summaryEmpty': 'Your selections will appear here as you go.',
    'bk.confirmed': 'Your demonstration booking is confirmed',
    'bk.refNo': 'Reference number',
    'bk.slotsLeft': 'slots',
    'bk.slotFull': 'Fully booked',
    'bk.morning': 'Morning',
    'bk.afternoon': 'Afternoon',
    'bk.evening': 'Evening',
    'bk.noSlots': 'No slots on this date',
    'bk.noSlotsText': 'This consultant does not hold clinic on the date you selected. Pick another date — dates with available slots show a count.',

    /* ---- Emergency ---- */
    'emg.title': 'Emergency and trauma care',
    'emg.callNow': 'Call the emergency helpline',
    'emg.ambulance': 'Ambulance',
    'emg.notice': 'In an emergency, do not book an appointment online. Call the number above or come directly to the emergency department. It is open 24 hours and patients are seen by clinical urgency, not by arrival order.',
    'emg.comeNow': 'Come immediately',
    'emg.sameDay': 'Be seen today',
    'emg.routine': 'Book an appointment',

    /* ---- Patient instructions ---- */
    'pi.bring': 'What to bring',
    'pi.bringMeds': 'All your current medicines in their original strips — not a written list.',
    'pi.bringReports': 'Previous reports and imaging films, in date order.',
    'pi.bringId': 'A photo ID, and your insurance card if you have cover.',
    'pi.bringAttendant': 'A family member, especially for an elderly patient.',
    'pi.arrive': 'Please arrive 15 minutes before your appointment time to complete registration.',
    'pi.fasting': 'Fasting may be required for some tests. The desk will tell you when booking.',
    'pi.clinicalReview': 'Tamil clinical content is pending review by our clinicians. Detailed medical information is shown in English for now, so that nothing is mistranslated.',

    /* ---- Forms / misc ---- */
    'form.yourName': 'Your name',
    'form.yourMobile': 'Mobile number',
    'form.yourEmail': 'Email address',
    'form.subject': 'Subject',
    'form.message': 'Message',
    'form.sent': 'Thank you — your message has been recorded',
    'form.sentText': 'This is a demonstration form. Nothing was sent to the hospital.',
    'form.optional': 'Optional',
    'form.required': 'Required',

    /* ---- Footer ---- */
    'foot.depts': 'Departments',
    'foot.patients': 'For Patients',
    'foot.hospital': 'The Hospital',
    'foot.contact': 'Contact',
    'foot.emergency24': '24-hour emergency',
    'foot.enquiry': 'Send an enquiry',
    'foot.followUs': 'Follow us',
    'foot.rights': 'All rights reserved.',
    'foot.demoNotice': 'Demonstration prototype. Aarogya Multispeciality Hospital is a fictional hospital created to present this website design. All content, doctors, statistics and contact details are illustrative.',
    'foot.privacy': 'Privacy Policy',
    'foot.terms': 'Terms and Conditions',
    'foot.disclaimer': 'Medical Disclaimer',
    'foot.accessibility': 'Accessibility',
    'foot.sitemap': 'Sitemap',

    /* ---- Mobile bottom bar ---- */
    'mb.call': 'Call',
    'mb.callBook': 'Call to book',
    'mb.waBook': 'WhatsApp to book',
    'mb.doctor': 'Doctors',
    'mb.book': 'Appointment',
    'mb.directions': 'Directions',

    /* ---- Status / labels ---- */
    'lbl.demoData': 'Demonstration data',
    'lbl.pendingReview': 'Pending clinical review',
    'lbl.loading': 'Loading',
    'lbl.open24': 'Open 24 hours',
    'lbl.opd': 'Outpatient hours',
    'lbl.availableToday': 'Available today',
    'lbl.notAvailableToday': 'Not available today',
    'lbl.upcoming': 'Upcoming',
    'lbl.past': 'Past',
    'lbl.cancelled': 'Cancelled'
  },

  ta: {
    /* ---- Navigation ---- */
    'nav.home': 'முகப்பு',
    'nav.about': 'எங்களைப் பற்றி',
    'nav.specialities': 'சிறப்புத் துறைகள்',
    'nav.doctors': 'மருத்துவர்கள்',
    'nav.services': 'நோயாளி சேவைகள்',
    'nav.packages': 'உடல் பரிசோதனை',
    'nav.facilities': 'வசதிகள்',
    'nav.library': 'சுகாதார தகவல்',
    'nav.contact': 'தொடர்பு',
    'nav.book': 'சந்திப்பு பதிவு',
    'nav.bookShort': 'பதிவு',
    'nav.menu': 'பட்டியல்',
    'nav.close': 'மூடு',

    /* ---- Utility bar ---- */
    'util.emergency': 'அவசரம்',
    'util.appointments': 'சந்திப்பு',
    'util.location': 'குமாரபாளையம், தமிழ்நாடு',
    'util.portal': 'நோயாளி போர்ட்டல்',
    'util.directions': 'வழி காட்டு',
    'util.textSize': 'எழுத்து அளவு',
    'util.contrast': 'அதிக மாறுபாடு',
    'util.language': 'மொழி',

    /* ---- Hero ---- */
    'hero.eyebrow': 'மல்டிஸ்பெஷாலிட்டி மருத்துவமனை · குமாரபாளையம்',
    'hero.title': 'சிறப்பு சிகிச்சைக்கு இனி இரண்டு மணி நேர பயணம் தேவையில்லை',
    'hero.text': '21 மருத்துவத் துறைகள், 24 மணி நேர அவசர மற்றும் விபத்து சிகிச்சை, தீவிர சிகிச்சைப் பிரிவு மற்றும் முழுமையான பரிசோதனை வசதிகள் — ஈரோடு–நாமக்கல் பகுதி குடும்பங்கள் வீட்டுக்கு அருகில் சிகிச்சை பெற குமாரபாளையத்தில் அமைக்கப்பட்டது.',
    'hero.cta1': 'சந்திப்பு பதிவு செய்யுங்கள்',
    'hero.cta2': 'மருத்துவரைத் தேடுங்கள்',
    'hero.emergencyLabel': '24 மணி நேர அவசர உதவி எண்',
    'hero.panelTitle': 'ஒரு பார்வையில்',
    'hero.pause': 'பின்னணி படங்களை நிறுத்து',
    'hero.play': 'பின்னணி படங்களை இயக்கு',

    /* ---- Quick actions ---- */
    'qa.title': 'இன்று நாங்கள் எவ்வாறு உதவ முடியும்?',
    'qa.doctor': 'மருத்துவரைத் தேடு',
    'qa.doctorSub': 'துறை அல்லது பெயர் மூலம்',
    'qa.book': 'சந்திப்பு பதிவு',
    'qa.bookSub': 'நேரத்தைத் தேர்வு செய்யுங்கள்',
    'qa.emergency': 'அவசர சிகிச்சை',
    'qa.emergencySub': '24 மணி நேரம்',
    'qa.checkup': 'உடல்நல பரிசோதனை',
    'qa.checkupSub': 'பரிசோதனைகளை ஒப்பிடுங்கள்',
    'qa.reports': 'அறிக்கை பதிவிறக்கம்',
    'qa.reportsSub': 'நோயாளி போர்ட்டல்',
    'qa.directions': 'வழி காட்டு',
    'qa.directionsSub': 'வரைபடம் மற்றும் வழி',

    /* ---- Section headings ---- */
    'sec.coe': 'சிறப்பு மிகுந்த மருத்துவப் பிரிவுகள்',
    'sec.coeText': 'எங்கள் நிபுணர்கள், உபகரணங்கள் மற்றும் அறுவை சிகிச்சை நேரத்தை ஒருங்கிணைத்த ஆறு பிரிவுகள்.',
    'sec.doctors': 'எங்கள் மருத்துவர்கள்',
    'sec.doctorsText': 'தகுதிகள், அனுபவம், பேசும் மொழிகள் மற்றும் அடுத்த கிடைக்கும் நேரம் — பதிவு செய்வதற்கு முன்பே.',
    'sec.about': 'மருத்துவமனையைப் பற்றி',
    'sec.infra': 'மருத்துவமனைக்கு உள்ளே',
    'sec.infraText': 'அறுவை சிகிச்சை அறைகள், தீவிர சிகிச்சைப் பிரிவு, பரிசோதனை மற்றும் நோயாளி வசதிகள்.',
    'sec.packages': 'உடல்நல பரிசோதனை தொகுப்புகள்',
    'sec.packagesText': 'இந்தப் பகுதியில் பொதுவான, அறிகுறி இல்லாமல் வளரும் நோய்களை முன்னரே கண்டறியும் பரிசோதனைகள்.',
    'sec.testimonials': 'எங்கள் நோயாளிகளின் வார்த்தைகளில்',
    'sec.insurance': 'காப்பீடு மற்றும் பணமில்லா சிகிச்சை',
    'sec.library': 'சுகாதார தகவல் நூலகம்',
    'sec.libraryText': 'ஆலோசனை அறையில் நோயாளிகள் உண்மையில் கேட்கும் கேள்விகளுக்கு எங்கள் மருத்துவர்கள் அளிக்கும் பதில்கள்.',
    'sec.location': 'மருத்துவமனைக்கு வருகை',
    'sec.stats': 'எண்களில் மருத்துவமனை',

    /* ---- Common actions ---- */
    'btn.bookNow': 'இப்போது பதிவு செய்',
    'btn.viewProfile': 'விவரம் பார்க்க',
    'btn.viewAll': 'அனைத்தையும் பார்க்க',
    'btn.readMore': 'மேலும் படிக்க',
    'btn.learnMore': 'மேலும் அறிய',
    'btn.callNow': 'இப்போது அழைக்க',
    'btn.directions': 'வழி காட்டு',
    'btn.compare': 'ஒப்பிடு',
    'btn.back': 'பின்செல்',
    'btn.next': 'தொடரவும்',
    'btn.confirm': 'பதிவை உறுதிசெய்',
    'btn.cancel': 'ரத்து செய்',
    'btn.reschedule': 'நேரம் மாற்று',
    'btn.print': 'அச்சிடு',
    'btn.download': 'பதிவிறக்கம்',
    'btn.clearFilters': 'வடிகட்டிகளை நீக்கு',
    'btn.submit': 'அனுப்பு',
    'btn.search': 'தேடு',
    'btn.close': 'மூடு',

    /* ---- Doctor directory ---- */
    'doc.search': 'மருத்துவர் பெயரால் தேடுங்கள்',
    'doc.speciality': 'சிறப்புத் துறை',
    'doc.availability': 'கிடைக்கும் நாள்',
    'doc.language': 'பேசும் மொழி',
    'doc.gender': 'மருத்துவரின் பாலினம்',
    'doc.sort': 'வரிசைப்படுத்து',
    'doc.all': 'அனைத்தும்',
    'doc.anyDay': 'எந்த நாளும்',
    'doc.today': 'இன்று கிடைப்பவர்கள்',
    'doc.tomorrow': 'நாளை கிடைப்பவர்கள்',
    'doc.thisWeek': 'இந்த வாரம் கிடைப்பவர்கள்',
    'doc.male': 'ஆண்',
    'doc.female': 'பெண்',
    'doc.sortExp': 'அதிக அனுபவம் முதலில்',
    'doc.sortExpAsc': 'குறைந்த அனுபவம் முதலில்',
    'doc.sortName': 'பெயர் வரிசையில்',
    'doc.results': 'மருத்துவர்கள்',
    'doc.noResults': 'இந்த வடிகட்டிகளுக்கு மருத்துவர் இல்லை',
    'doc.noResultsText': 'ஒரு வடிகட்டியை நீக்கி முயற்சிக்கவும், அல்லது பெயருக்குப் பதிலாக துறையைத் தேர்வு செய்யவும்.',
    'doc.experience': 'ஆண்டுகள் அனுபவம்',
    'doc.speaks': 'பேசும் மொழிகள்',
    'doc.nextAvailable': 'அடுத்து கிடைக்கும் நேரம்',
    'doc.fee': 'ஆலோசனைக் கட்டணம்',
    'doc.bookTitle': 'ஆலோசனைக்கு பதிவு செய்யுங்கள்',
    'doc.notAvailable': 'வரும் நாட்களில் நேரம் இல்லை',

    /* ---- Booking ---- */
    'bk.title': 'சந்திப்பு பதிவு செய்யுங்கள்',
    'bk.step1': 'துறை',
    'bk.step2': 'மருத்துவர்',
    'bk.step3': 'தேதி',
    'bk.step4': 'நேரம்',
    'bk.step5': 'உங்கள் விவரங்கள்',
    'bk.step6': 'சரிபார்ப்பு',
    'bk.step7': 'உறுதியானது',
    'bk.chooseSpec': 'உங்களுக்கு எந்தத் துறை தேவை?',
    'bk.chooseDoc': 'மருத்துவரைத் தேர்வு செய்யுங்கள்',
    'bk.chooseDate': 'தேதியைத் தேர்வு செய்யுங்கள்',
    'bk.chooseSlot': 'நேரத்தைத் தேர்வு செய்யுங்கள்',
    'bk.patientType': 'இதற்கு முன் எங்களிடம் வந்துள்ளீர்களா?',
    'bk.newPatient': 'நான் புதிய நோயாளி',
    'bk.newPatientSub': 'இது முதல் வருகை',
    'bk.existingPatient': 'முன்பு வந்துள்ளேன்',
    'bk.existingPatientSub': 'என்னிடம் UHID அல்லது பதிவு செய்த கைபேசி எண் உள்ளது',
    'bk.uhid': 'நோயாளி எண் (UHID)',
    'bk.uhidOrMobile': 'நோயாளி எண் (UHID) அல்லது பதிவு செய்த கைபேசி எண்',
    'bk.findMe': 'என் விவரங்களைத் தேடு',
    'bk.lookupFound': 'மீண்டும் வருக, {name}. உங்கள் விவரங்கள் கீழே நிரப்பப்பட்டுள்ளன — தொடர்வதற்கு முன் சரிபார்க்கவும்.',
    'bk.lookupNone': 'அந்தப் பதிவைக் கண்டறிய முடியவில்லை. கீழே உங்கள் விவரங்களை நிரப்பவும் — பதிவு மையம் அவற்றை உங்கள் கோப்புடன் இணைக்கும்.',
    'bk.lookupEmpty': 'உங்கள் UHID அல்லது பதிவு செய்த கைபேசி எண்ணை உள்ளிடவும்.',
    'bk.patientName': 'நோயாளியின் முழுப் பெயர்',
    'bk.age': 'வயது',
    'bk.dob': 'பிறந்த தேதி',
    'bk.gender': 'பாலினம்',
    'bk.mobile': 'கைபேசி எண்',
    'bk.email': 'மின்னஞ்சல்',
    'bk.reason': 'வருகைக்கான காரணம்',
    'bk.reasonHint': 'கட்டாயமில்லை. ஒரு சில வரிகள் மருத்துவர் தயாராக உதவும்.',
    'bk.consent': 'இது ஒரு செயல்விளக்க பதிவு என்பதையும், உண்மையான சந்திப்பு உருவாக்கப்படவில்லை என்பதையும் புரிந்துகொண்டேன்.',
    'bk.summary': 'சந்திப்பு விவரம்',
    'bk.summaryEmpty': 'நீங்கள் தேர்வு செய்யும் விவரங்கள் இங்கே தோன்றும்.',
    'bk.confirmed': 'உங்கள் செயல்விளக்க பதிவு உறுதி செய்யப்பட்டது',
    'bk.refNo': 'குறிப்பு எண்',
    'bk.slotsLeft': 'நேரங்கள்',
    'bk.slotFull': 'நிரம்பியது',
    'bk.morning': 'காலை',
    'bk.afternoon': 'மதியம்',
    'bk.evening': 'மாலை',
    'bk.noSlots': 'இந்தத் தேதியில் நேரம் இல்லை',
    'bk.noSlotsText': 'இந்த மருத்துவர் நீங்கள் தேர்வு செய்த தேதியில் ஆலோசனை அளிப்பதில்லை. வேறு தேதியைத் தேர்வு செய்யுங்கள் — நேரம் உள்ள தேதிகளில் எண்ணிக்கை காட்டப்படும்.',

    /* ---- Emergency ---- */
    'emg.title': 'அவசர மற்றும் விபத்து சிகிச்சை',
    'emg.callNow': 'அவசர எண்ணை அழைக்கவும்',
    'emg.ambulance': 'ஆம்புலன்ஸ்',
    'emg.notice': 'அவசர நிலையில் இணையதளத்தில் சந்திப்பு பதிவு செய்ய வேண்டாம். மேலே உள்ள எண்ணை அழைக்கவும் அல்லது நேரடியாக அவசர சிகிச்சைப் பிரிவுக்கு வரவும். அது 24 மணி நேரம் திறந்திருக்கும்; வந்த வரிசைப்படி அல்ல, மருத்துவ அவசரத்தின் அடிப்படையில் நோயாளிகள் பார்க்கப்படுவார்கள்.',
    'emg.comeNow': 'உடனடியாக வரவும்',
    'emg.sameDay': 'இன்றே பார்க்கவும்',
    'emg.routine': 'சந்திப்பு பதிவு செய்யவும்',

    /* ---- Patient instructions ---- */
    'pi.bring': 'எதை எடுத்து வர வேண்டும்',
    'pi.bringMeds': 'நீங்கள் தற்போது எடுக்கும் அனைத்து மருந்துகளையும் அவற்றின் அசல் அடுக்குகளுடன் — எழுதிய பட்டியல் அல்ல.',
    'pi.bringReports': 'முந்தைய அறிக்கைகள் மற்றும் ஸ்கேன் படங்கள், தேதி வரிசையில்.',
    'pi.bringId': 'அடையாள அட்டை, மற்றும் காப்பீடு இருந்தால் அதன் அட்டை.',
    'pi.bringAttendant': 'ஒரு குடும்ப உறுப்பினர், குறிப்பாக வயதானவர்களுக்கு.',
    'pi.arrive': 'பதிவு முடிக்க உங்கள் சந்திப்பு நேரத்திற்கு 15 நிமிடங்கள் முன்பே வரவும்.',
    'pi.fasting': 'சில பரிசோதனைகளுக்கு உணவு தவிர்க்க வேண்டியிருக்கும். பதிவு செய்யும்போது தெரிவிக்கப்படும்.',
    'pi.clinicalReview': 'தமிழ் மருத்துவ உள்ளடக்கம் எங்கள் மருத்துவர்களின் பரிசீலனையில் உள்ளது. தவறான மொழிபெயர்ப்பைத் தவிர்க்க, விரிவான மருத்துவ தகவல்கள் தற்போது ஆங்கிலத்தில் காட்டப்படுகின்றன.',

    /* ---- Forms / misc ---- */
    'form.yourName': 'உங்கள் பெயர்',
    'form.yourMobile': 'கைபேசி எண்',
    'form.yourEmail': 'மின்னஞ்சல்',
    'form.subject': 'தலைப்பு',
    'form.message': 'செய்தி',
    'form.sent': 'நன்றி — உங்கள் செய்தி பதிவு செய்யப்பட்டது',
    'form.sentText': 'இது ஒரு செயல்விளக்க படிவம். மருத்துவமனைக்கு எதுவும் அனுப்பப்படவில்லை.',
    'form.optional': 'கட்டாயமில்லை',
    'form.required': 'அவசியம்',

    /* ---- Footer ---- */
    'foot.depts': 'துறைகள்',
    'foot.patients': 'நோயாளிகளுக்கு',
    'foot.hospital': 'மருத்துவமனை',
    'foot.contact': 'தொடர்பு',
    'foot.emergency24': '24 மணி நேர அவசரம்',
    'foot.enquiry': 'விசாரணை அனுப்பு',
    'foot.followUs': 'எங்களைப் பின்தொடரவும்',
    'foot.rights': 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    'foot.demoNotice': 'செயல்விளக்க மாதிரி. ஆரோக்யா மல்டிஸ்பெஷாலிட்டி மருத்துவமனை என்பது இந்த இணையதள வடிவமைப்பை வழங்குவதற்காக உருவாக்கப்பட்ட கற்பனை மருத்துவமனை. அனைத்து உள்ளடக்கம், மருத்துவர்கள், எண்கள் மற்றும் தொடர்பு விவரங்கள் எடுத்துக்காட்டு மட்டுமே.',
    'foot.privacy': 'தனியுரிமைக் கொள்கை',
    'foot.terms': 'விதிமுறைகள்',
    'foot.disclaimer': 'மருத்துவ அறிவிப்பு',
    'foot.accessibility': 'அணுகல் தன்மை',
    'foot.sitemap': 'தள வரைபடம்',

    /* ---- Mobile bottom bar ---- */
    'mb.call': 'அழை',
    'mb.callBook': 'அழைத்து பதிவு',
    'mb.waBook': 'வாட்ஸ்அப்பில் பதிவு',
    'mb.doctor': 'மருத்துவர்',
    'mb.book': 'சந்திப்பு',
    'mb.directions': 'வழி',

    /* ---- Status / labels ---- */
    'lbl.demoData': 'செயல்விளக்க தகவல்',
    'lbl.pendingReview': 'மருத்துவ பரிசீலனையில்',
    'lbl.loading': 'ஏற்றுகிறது',
    'lbl.open24': '24 மணி நேரம் திறந்திருக்கும்',
    'lbl.opd': 'வெளிநோயாளி நேரம்',
    'lbl.availableToday': 'இன்று கிடைக்கிறார்',
    'lbl.notAvailableToday': 'இன்று கிடைக்கவில்லை',
    'lbl.upcoming': 'வரவிருக்கும்',
    'lbl.past': 'முந்தைய',
    'lbl.cancelled': 'ரத்து செய்யப்பட்டது'
  }
};

/* ==========================================================================
   i18n runtime
   ========================================================================== */
(function () {
  'use strict';
  var HMS = window.HMS;
  if (!HMS) return;
  var T = window.TRANSLATIONS;
  var KEY = 'lang';

  HMS.i18n = {
    lang: HMS.store.get(KEY, HMS.cfg.site.defaultLang) || 'en',

    t: function (key, fallback) {
      var dict = T[this.lang] || T.en;
      if (dict[key] !== undefined) return dict[key];
      if (T.en[key] !== undefined) return T.en[key];
      return fallback !== undefined ? fallback : key;
    },

    /* Field-level fallback for data-driven content: `nameTa` when present in
       Tamil mode, otherwise the English value. */
    field: function (obj, base) {
      if (!obj) return '';
      if (this.lang === 'ta') {
        var taKey = base + 'Ta';
        if (obj[taKey]) return obj[taKey];
      }
      return obj[base] || '';
    },

    apply: function (root) {
      var scope = root || document;
      var self = this;

      HMS.$$('[data-i18n]', scope).forEach(function (n) {
        var key = n.getAttribute('data-i18n');
        var val = self.t(key, null);
        if (val === null) return;
        if (n.dataset.i18nHtml === 'true') n.innerHTML = val;
        else n.textContent = val;
      });

      HMS.$$('[data-i18n-attr]', scope).forEach(function (n) {
        n.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
          var bits = pair.split(':');
          if (bits.length !== 2) return;
          var val = self.t(bits[1].trim(), null);
          if (val !== null) n.setAttribute(bits[0].trim(), val);
        });
      });

      document.documentElement.lang = this.lang;
      document.documentElement.setAttribute('data-lang', this.lang);

      HMS.$$('.lang-switch button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.lang === self.lang ? 'true' : 'false');
      });

      /* Show the "Tamil clinical content pending review" notice only in Tamil. */
      HMS.$$('[data-ta-notice]').forEach(function (n) {
        n.hidden = self.lang !== 'ta';
      });

      /* NOTE: apply() deliberately does NOT dispatch hms:lang. Page modules
         listen for that event and re-render, and re-rendering calls apply()
         again — dispatching here produced infinite recursion ("Maximum call
         stack size exceeded") on the booking page. The event belongs to an
         actual language CHANGE, so set() dispatches it instead. */
    },

    set: function (lang) {
      if (!T[lang]) return;
      this.lang = lang;
      HMS.store.set(KEY, lang);
      this.apply();
      document.dispatchEvent(new CustomEvent('hms:lang', { detail: { lang: lang } }));
    },

    toggle: function () { this.set(this.lang === 'en' ? 'ta' : 'en'); }
  };
})();
