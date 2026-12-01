#!/usr/bin/env python3
"""
build-pages-content.py — writes the content-heavy static pages under pages/.
Reuses the shell and hero helpers from build-pages.py so every page shares the
same <head>, script order and mount points.

USAGE
  python3 tools/build-pages-content.py
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from importlib import import_module
bp = import_module('build-pages'.replace('-', '_')) if False else None

# build-pages.py has a hyphen in its name, so load it by path instead.
import importlib.util
_spec = importlib.util.spec_from_file_location(
    'buildpages', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-pages.py'))
buildpages = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(buildpages)

shell = buildpages.shell
hero = buildpages.hero


def main():
    out = []

    # ---------------------------------------------------------------- ABOUT
    out.append(shell(
        'about', 'about',
        'About the Hospital | Aarogya Multispeciality Hospital',
        'Aarogya Multispeciality Hospital, Kumarapalayam: a 220-bed multispeciality hospital with 21 clinical departments, built so families in the Erode–Namakkal belt are not travelling two hours for specialist care.',
        hero('About the hospital',
             'Built because the alternative was a two-hour drive',
             'Families in the Kumarapalayam–Bhavani–Komarapalayam belt were routinely travelling to Coimbatore or Salem for care that should have been available at home. Closing that gap is the whole reason this hospital exists.') +
        """  <section class="section">
    <div class="container">
      <div class="editorial">
        <div>
          <p class="eyebrow">Our story</p>
          <h2>A district hospital with tertiary-level intent</h2>
          <p class="lead" id="about-long"></p>
          <p class="mt-6">The decisions that followed from that intent are visible in the building. The
          neonatal intensive care unit sits beside the labour ward rather than in another block, so a
          baby needing support is not moved across the hospital. The emergency department has its own
          CT access, because a head injury assessed an hour late is a different injury. The dialysis
          unit runs three shifts, because a patient who has to stop working to attend dialysis
          eventually stops attending.</p>
          <p>None of that is glamorous and none of it photographs well. It is, however, what determines
          whether a district hospital can keep a patient it would otherwise have to refer on.</p>
          <blockquote class="quote-band mt-8" id="about-quote"></blockquote>
        </div>
        <div class="editorial__media">
          <div class="editorial__media-main">
            <img src="../assets/images/facility/exterior.svg"
                 alt="Placeholder illustration of the hospital exterior" width="1200" height="800">
          </div>
          <div class="editorial__media-inset">
            <img src="../assets/images/facility/reception.svg"
                 alt="Placeholder illustration of the hospital reception" width="1200" height="800">
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section stats-band">
    <div class="container">
      <h2 class="sr-only">The hospital in numbers</h2>
      <div class="stats-band__inner" id="stats-band" data-reveal-children></div>
      <p class="text-xs mt-8" style="color:#8699A9">Figures marked <span class="badge badge-demo">demo</span>
      are demonstration placeholders, not verified claims.</p>
    </div>
  </section>

  <section class="section section--alt" id="vision">
    <div class="container">
      <div class="section-head"><p class="eyebrow">What we are aiming at</p>
        <h2>Vision, mission and the philosophy behind them</h2></div>
      <div class="vm-grid" id="vision-mission"></div>
      <div class="cluster mt-8">
        <a class="btn btn-outline" href="vision-mission.html">Vision and mission in full</a>
        <a class="btn-link" href="quality.html">How we hold ourselves to it</a>
      </div>
    </div>
  </section>

  <section class="section" id="philosophy">
    <div class="container">
      <div class="section-head"><p class="eyebrow">Patient-centric care</p>
        <h2>Care explained before it is delivered</h2>
        <p>A patient who understands their treatment follows it. A patient who does not, stops when they
        feel better. Most of what we do about "patient experience" follows from that one observation.</p>
      </div>
      <div class="grid grid-3">
        <div class="icon-card"><span class="icon-card__icon" data-icon="message"></span>
          <h3>In your own language</h3>
          <p>Diagnosis, options and costs explained in Tamil or English, whichever you are comfortable
          with. Consent is taken by the doctor performing the procedure, not by a clerk.</p></div>
        <div class="icon-card"><span class="icon-card__icon" data-icon="receipt"></span>
          <h3>Costs before treatment</h3>
          <p>A written estimate before any planned procedure, interim bills on request during admission,
          and an itemised final bill with any line explained if you ask.</p></div>
        <div class="icon-card"><span class="icon-card__icon" data-icon="clock"></span>
          <h3>One visit where possible</h3>
          <p>Clinics are scheduled so a patient travelling in from a village can complete consultation,
          investigation and medicine collection in a single trip.</p></div>
        <div class="icon-card"><span class="icon-card__icon" data-icon="users"></span>
          <h3>Families included</h3>
          <p>A relative is welcome at consultations, one attendant stays with an admitted patient, and
          intensive care families get a briefing from the treating intensivist at a fixed time daily.</p></div>
        <div class="icon-card"><span class="icon-card__icon" data-icon="shield"></span>
          <h3>A second opinion, without friction</h3>
          <p>Ask, and your records go to whichever consultant you nominate. A patient who wants another
          view should not have to fight for their own reports.</p></div>
        <div class="icon-card"><span class="icon-card__icon" data-icon="wheelchair"></span>
          <h3>Reachable for everyone</h3>
          <p>Step-free entry, wheelchairs at the door, a feeding and nappy-change room, and a quiet
          waiting area outside the intensive care units.</p></div>
      </div>
    </div>
  </section>

  <section class="section section--alt" id="infrastructure">
    <div class="container">
      <div class="section-head"><p class="eyebrow">Infrastructure</p>
        <h2>What the services are built on</h2></div>
      <div class="grid grid-3" id="infra-highlights"></div>
      <div class="cluster mt-8">
        <a class="btn btn-outline" href="facilities.html">All facilities in detail</a>
        <a class="btn-link" href="gallery.html">Hospital gallery</a>
      </div>
    </div>
  </section>

  <section class="section" id="leadership-preview">
    <div class="container">
      <div class="section-head"><p class="eyebrow">Leadership</p>
        <h2>A message from the chairman</h2></div>
      <div id="chairman-message"></div>
      <div class="cluster mt-8">
        <a class="btn btn-outline" href="leadership.html">Leadership and management</a>
      </div>
    </div>
  </section>
"""))

    # ------------------------------------------------------- VISION & MISSION
    out.append(shell(
        'vision-mission', 'about',
        'Vision and Mission | Aarogya Multispeciality Hospital',
        'The vision, mission and patient-centric philosophy of Aarogya Multispeciality Hospital, Kumarapalayam.',
        hero('Vision and mission',
             'What we are trying to be, and how we intend to get there',
             'A vision statement is worth nothing if it cannot be checked against a decision. These are written so they can be.') +
        """  <section class="section">
    <div class="container container-narrow">
      <div class="panel">
        <p class="eyebrow">Our vision</p>
        <p class="quote-band" id="vision-text"></p>
      </div>

      <h2 class="mt-10">Our mission</h2>
      <p class="lead">Five commitments, each of which can be audited rather than admired.</p>
      <ol class="mt-6" id="mission-list" style="padding-left:1.25rem"></ol>

      <h2 class="mt-10">Our patient-centric philosophy</h2>
      <p class="lead" id="philosophy-text"></p>
      <p class="mt-6">This is not a courtesy. A patient who does not understand why they are taking a
      medicine stops taking it when the symptom goes, and returns worse. A family who does not know what
      a procedure will cost delays it until it becomes an emergency. Explaining things properly is
      cheaper than treating the consequences of not explaining them.</p>

      <h2 class="mt-10">How we expect to be judged</h2>
      <ul class="check-list check-list--teal mt-6">
        <li><span>Whether a patient from a surrounding village can complete a consultation,
        investigation and medicine collection in one visit.</span></li>
        <li><span>Whether our emergency department has ever closed or diverted a patient.</span></li>
        <li><span>Whether a patient can state, in their own words, what is wrong with them and what the
        plan is, before they leave.</span></li>
        <li><span>Whether the estimate we gave before a planned procedure matched the final bill.</span></li>
        <li><span>Whether our complication reviews change a protocol, or just record an outcome.</span></li>
      </ul>

      <div class="demo-note mt-10">
        <div><strong>Demonstration content.</strong> This vision and mission were written for a website
        prototype. The hospital’s own board-approved statements replace them before launch.</div>
      </div>
    </div>
  </section>
"""))

    # ------------------------------------------------------------- LEADERSHIP
    out.append(shell(
        'leadership', 'about',
        'Leadership and Management | Aarogya Multispeciality Hospital',
        'The leadership team at Aarogya Multispeciality Hospital: chairman and managing director, medical director, chief operating officer and chief nursing officer.',
        hero('Leadership and management',
             'Who is accountable for what',
             'Clinical governance, operations and nursing report separately, which is deliberate — a medical director who also carries the revenue target eventually stops being a medical director.') +
        """  <section class="section">
    <div class="container">
      <div id="chairman-message" class="mb-10"></div>
      <div class="grid grid-4" id="leaders"></div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">Committees</h2>
        <p class="text-sm muted mt-2">Decisions that affect patient safety are taken by committee with
        documented minutes, not by an individual.</p>
        <div class="grid grid-2 mt-6">
          <div><h3 style="font-size:var(--fs-h4)">Infection control</h3>
            <p class="text-sm muted">Monthly review of hand hygiene audits and device-associated
            infection rates. Chaired by the medical director.</p></div>
          <div><h3 style="font-size:var(--fs-h4)">Mortality and morbidity review</h3>
            <p class="text-sm muted">Reviews every inpatient death and significant complication, looking
            for system failures rather than individual fault.</p></div>
          <div><h3 style="font-size:var(--fs-h4)">Antibiotic stewardship</h3>
            <p class="text-sm muted">Approves restricted antibiotics and reviews de-escalation at 48 to
            72 hours. Intensivist and microbiologist led.</p></div>
          <div><h3 style="font-size:var(--fs-h4)">Patient grievance</h3>
            <p class="text-sm muted">Reviews complaints and the responses given, and reports recurring
            themes to the management committee.</p></div>
        </div>
      </div>

      <div class="demo-note mt-8">
        <div><strong>All profiles are fictional demonstration data</strong> created for this prototype.</div>
      </div>
    </div>
  </section>
"""))

    # ---------------------------------------------------------------- QUALITY
    out.append(shell(
        'quality', 'about',
        'Quality and Patient Safety | Aarogya Multispeciality Hospital',
        'Patient safety systems at Aarogya Multispeciality Hospital: hand hygiene auditing, surgical safety checklist, medication safety, antibiotic stewardship, mortality review and patient identification.',
        hero('Quality and patient safety',
             'Processes, not posters',
             'What follows describes systems that are in place and auditable. Deliberately absent are outcome statistics — a prototype that invented infection rates or mortality figures would be misrepresentation, so those slots are left for the hospital to fill with audited data.') +
        """  <section class="section">
    <div class="container">
      <div class="alert alert-warn mb-10">
        <div><strong>No outcome figures are claimed on this page.</strong> Infection rates, mortality
        ratios, surgical complication rates and readmission rates are the figures that matter, and they
        can only come from the hospital’s own audited data. This prototype describes the processes and
        leaves the numbers to be supplied.</div>
      </div>

      <div class="grid grid-2" id="quality-list" data-reveal-children></div>

      <div class="panel mt-10">
        <h2 style="font-size:var(--fs-h3)">What a patient can ask for</h2>
        <p class="text-sm muted mt-2">These are rights, not favours. Asking for any of them should not
        require persistence.</p>
        <ul class="check-list check-list--teal mt-6">
          <li><span>The name and designation of the doctor treating you.</span></li>
          <li><span>A written estimate before a planned procedure.</span></li>
          <li><span>An explanation of any line on your bill.</span></li>
          <li><span>Your own records and imaging, to take to another doctor.</span></li>
          <li><span>A chaperone during any examination.</span></li>
          <li><span>A second opinion, with your records provided to the consultant you nominate.</span></li>
          <li><span>A written response to a written complaint.</span></li>
        </ul>
        <div class="cluster mt-6">
          <a class="btn btn-outline" href="patient-services.html#rights">Patient rights in full</a>
          <a class="btn-link" href="contact.html#feedback">Raise a concern</a>
        </div>
      </div>

      <div class="panel panel--sunk mt-6">
        <h2 style="font-size:var(--fs-h3)">Accreditation status</h2>
        <div id="accreditation-status"></div>
      </div>
    </div>
  </section>
"""))

    # ----------------------------------------------------------------- AWARDS
    out.append(shell(
        'awards', 'about',
        'Awards and Accreditations | Aarogya Multispeciality Hospital',
        'Accreditation and recognition slots for Aarogya Multispeciality Hospital. This prototype claims no awards or certifications.',
        hero('Awards and accreditations',
             'Reserved, not claimed',
             'This page exists so the hospital can see where genuine recognition would appear. Nothing on it is an award this hospital has received, because inventing one for a pitch would be dishonest and, in healthcare, potentially harmful.') +
        """  <section class="section">
    <div class="container container-narrow">
      <div class="alert alert-danger mb-10" id="awards-disclaimer"></div>
      <div class="grid grid-2" id="awards-grid"></div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">What to put here, and in what order</h2>
        <p class="text-sm muted mt-2">From the client’s point of view, the useful hierarchy is:</p>
        <ol class="mt-4" style="padding-left:1.25rem">
          <li class="text-sm"><strong>Hospital accreditation</strong> — the strongest signal available,
          because it is assessed against published standards rather than awarded by a magazine.</li>
          <li class="text-sm"><strong>Laboratory accreditation</strong> — matters to patients
          specifically because it governs whether a result can be trusted.</li>
          <li class="text-sm"><strong>Licences and statutory certifications</strong> — blood bank,
          biomedical waste, radiation safety. Unglamorous, and the first thing a careful patient checks.</li>
          <li class="text-sm"><strong>Empanelments</strong> — government schemes and insurer
          networks, which decide affordability for most families here.</li>
          <li class="text-sm"><strong>Awards and rankings</strong> — last, and only where the
          awarding body and methodology can be named.</li>
        </ol>
        <p class="text-xs muted mt-4">Each entry should carry the awarding body, the year, the scope
        (which unit or department) and, where applicable, the certificate number — so a patient can
        verify it rather than take it on trust.</p>
      </div>
    </div>
  </section>
"""))

    # -------------------------------------------------------- PATIENT SERVICES
    out.append(shell(
        'patient-services', 'services',
        'Patient Services | Aarogya Multispeciality Hospital',
        'Outpatient and inpatient services, emergency and ambulance, admission and discharge, visiting hours, patient rights, billing, pharmacy, laboratory and feedback at Aarogya Multispeciality Hospital.',
        hero('Patient services',
             'Everything practical, in one place',
             'How to register, what to bring, who to ask, what a room costs, when you can visit, and what to do if something goes wrong.') +
        """  <section class="section">
    <div class="container">
      <div class="spec-layout">
        <div id="services-content"></div>
        <aside class="sticky-aside">
          <nav class="panel" aria-labelledby="svc-toc-title">
            <p class="toc__title" id="svc-toc-title">On this page</p>
            <div class="toc"><ol id="services-toc"></ol></div>
          </nav>
          <div class="panel panel--sunk mt-4">
            <h2 style="font-size:var(--fs-h4)">Ask someone</h2>
            <p class="text-sm muted mt-2">If you cannot find it here, the reception desk can answer most
            practical questions.</p>
            <div class="stack mt-4" id="svc-contacts"></div>
          </div>
        </aside>
      </div>

      <div class="panel mt-10" id="faq">
        <h2 style="font-size:var(--fs-h3)">Frequently asked questions</h2>
        <div class="accordion mt-6" id="service-faqs"></div>
      </div>
    </div>
  </section>
"""))

    # --------------------------------------------------------------- INSURANCE
    out.append(shell(
        'insurance', 'services',
        'Insurance and Cashless Treatment | Aarogya Multispeciality Hospital',
        'How cashless treatment and pre-authorisation work, what health insurance policies typically do not cover, and what to bring to the insurance desk.',
        hero('Insurance and cashless treatment',
             'Know what is covered before you are admitted',
             'The commonest cause of a disputed hospital bill is a patient who believed a policy covered something it did not. This page is written to prevent that.') +
        """  <section class="section">
    <div class="container">
      <div class="alert alert-warn mb-10" id="ins-disclaimer"></div>

      <h2>How cashless treatment works</h2>
      <p class="lead">Four steps. The one that matters is the third.</p>
      <div class="grid grid-4 mt-6" id="ins-process"></div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">Get the approval in writing</h2>
        <p class="mt-2">Before a planned procedure, ask the insurance desk for the approved amount, the
        exclusions and your expected out-of-pocket share <strong>in writing</strong>. A verbal figure is
        not a commitment, and the gap between "it is covered" and what the policy actually pays is where
        almost every billing dispute originates.</p>
      </div>

      <h2 class="mt-10">What most policies do not cover</h2>
      <p>None of this is specific to this hospital — it is how retail health policies in India are
      generally written. Check your own policy document, not a summary.</p>
      <ul class="check-list mt-6" id="ins-notcovered"></ul>

      <h2 class="mt-10">What to bring to the insurance desk</h2>
      <div class="grid grid-2 mt-6">
        <div class="panel">
          <h3 style="font-size:var(--fs-h4)">For a planned admission</h3>
          <ul class="check-list check-list--teal mt-4">
            <li><span>Health insurance card and policy number</span></li>
            <li><span>A photo ID matching the policy name</span></li>
            <li><span>The treating doctor’s advice note for admission</span></li>
            <li><span>Previous reports relating to the condition</span></li>
            <li><span>Your employer’s letter, for a corporate policy</span></li>
          </ul>
        </div>
        <div class="panel">
          <h3 style="font-size:var(--fs-h4)">For an emergency</h3>
          <p class="text-sm muted mt-2">Treatment starts first. Bring the card and ID when you can —
          within 24 hours is usually sufficient for the insurer’s notification window, but check your
          policy.</p>
          <div class="alert alert-info mt-4">
            <div>Nobody should delay coming to the emergency department to find an insurance card.
            Stabilisation is not conditional on paperwork.</div>
          </div>
        </div>
      </div>

      <h2 class="mt-10">Government schemes and insurers</h2>
      <p class="text-sm muted">Placeholders for a prototype — see the notice above.</p>
      <div class="logo-wall mt-6" id="ins-wall"></div>

      <div class="panel mt-10">
        <h2 style="font-size:var(--fs-h3)">Questions worth asking your insurer, not us</h2>
        <ul class="check-list mt-6">
          <li><span>What is my room-rent limit, and what happens to the rest of the bill if I exceed it?
          (Many policies proportionately reduce <em>every</em> charge, not just the room.)</span></li>
          <li><span>Is this condition inside a waiting period?</span></li>
          <li><span>Is there a sub-limit for this specific procedure?</span></li>
          <li><span>Does my policy cover consumables, or are they excluded?</span></li>
          <li><span>Is pre- and post-hospitalisation expenditure covered, and for how many days?</span></li>
        </ul>
      </div>
    </div>
  </section>
"""))

    # --------------------------------------------------------------- EMERGENCY
    out.append(shell(
        'emergency', 'services',
        'Emergency and Trauma Care — open 24 hours | Aarogya Multispeciality Hospital',
        'A 24-hour emergency and trauma department with triage on arrival, resuscitation bays, emergency CT and ambulance dispatch. Call the emergency helpline or come directly — no appointment needed.',
        """  <section class="section emergency-hero">
    <div class="container">
      <p class="eyebrow">Emergency and trauma care</p>
      <h1>Open 24 hours. Never closed, never diverted.</h1>
      <p class="lead" style="color:#FFE5E3;max-width:62ch">Do not book an appointment in an emergency.
      Call the number below or come straight to the emergency department. Patients are seen by clinical
      urgency, not by order of arrival.</p>
      <div class="cluster mt-8" id="emg-actions"></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="alert alert-danger mb-10" id="emg-triage-note"></div>

      <h2>Is this an emergency? A practical guide</h2>
      <p class="lead">If you are unsure, treat it as an emergency and come. Being assessed and sent home
      costs very little. The reverse is not true.</p>

      <div class="triage-grid mt-8">
        <div class="triage-card triage-card--now">
          <p class="triage-card__tag">Come immediately — or call an ambulance</p>
          <ul class="check-list">
            <li><span>Chest pain or pressure, especially with sweating or breathlessness</span></li>
            <li><span>Sudden weakness or numbness on one side, facial droop, slurred speech</span></li>
            <li><span>Unresponsiveness, a seizure, or confusion that came on suddenly</span></li>
            <li><span>Severe difficulty breathing</span></li>
            <li><span>Heavy bleeding that does not stop with pressure</span></li>
            <li><span>Major injury, a fall from height, or a road accident</span></li>
            <li><span>Snake bite, poisoning or overdose</span></li>
            <li><span>Severe burns</span></li>
            <li><span>Pregnancy with bleeding, severe headache or reduced baby movements</span></li>
            <li><span>A baby under three months with any fever</span></li>
          </ul>
        </div>
        <div class="triage-card triage-card--soon">
          <p class="triage-card__tag">Be seen today</p>
          <ul class="check-list">
            <li><span>Fever above 39°C not settling with paracetamol</span></li>
            <li><span>Persistent vomiting or inability to keep fluids down</span></li>
            <li><span>Severe abdominal pain</span></li>
            <li><span>A wound that may need stitches</span></li>
            <li><span>A suspected fracture with deformity or inability to bear weight</span></li>
            <li><span>Sudden eye pain or loss of vision</span></li>
            <li><span>A diabetic foot wound with discharge or spreading redness</span></li>
          </ul>
        </div>
        <div class="triage-card triage-card--routine">
          <p class="triage-card__tag">An appointment is fine</p>
          <ul class="check-list">
            <li><span>Long-standing joint or back pain</span></li>
            <li><span>Review of diabetes, blood pressure or thyroid treatment</span></li>
            <li><span>Skin problems without fever</span></li>
            <li><span>A second opinion on a diagnosis</span></li>
            <li><span>Health checkups and screening</span></li>
            <li><span>Routine antenatal visits</span></li>
          </ul>
          <a class="btn btn-accent btn-sm" href="appointment.html">Book an appointment</a>
        </div>
      </div>

      <h2 class="mt-12">Ambulance services</h2>
      <div class="grid grid-2 mt-6">
        <div class="panel">
          <h3 style="font-size:var(--fs-h4)">Calling an ambulance</h3>
          <p class="text-sm mt-2" id="emg-ambulance-note"></p>
          <ul class="check-list check-list--teal mt-4">
            <li><span>Advanced life support units carry a nurse or paramedic, oxygen, a defibrillator
            and a ventilator.</span></li>
            <li><span>Basic units carry oxygen and a trained attendant.</span></li>
            <li><span>Inter-hospital transfer with monitoring is available.</span></li>
            <li><span>Charges depend on the unit and distance, and are stated before dispatch where the
            situation allows.</span></li>
          </ul>
          <div class="cluster mt-6" id="emg-ambulance-actions"></div>
        </div>
        <div class="panel">
          <h3 style="font-size:var(--fs-h4)">While waiting for the ambulance</h3>
          <ul class="check-list mt-4">
            <li><span>Keep the patient still; do not move someone with a suspected spinal injury unless
            they are in danger.</span></li>
            <li><span>If unconscious but breathing, turn them onto their side.</span></li>
            <li><span>Apply firm, direct pressure to heavy bleeding.</span></li>
            <li><span>For a snake bite, immobilise the limb and keep it below heart level. Do not cut,
            suck or apply a tourniquet.</span></li>
            <li><span>Do not give food or water to someone drowsy, or to anyone with a suspected
            stroke.</span></li>
            <li><span>Collect medicine strips and any allergy information to bring with you.</span></li>
          </ul>
        </div>
      </div>

      <h2 class="mt-12">What happens when you arrive</h2>
      <div class="grid grid-4 mt-6">
        <div><p class="eyebrow eyebrow--plain">1</p><h3 style="font-size:var(--fs-h4)">Triage at the door</h3>
          <p class="text-sm muted">A nurse assesses urgency within minutes and assigns a category. You
          are told your category and the expected wait.</p></div>
        <div><p class="eyebrow eyebrow--plain">2</p><h3 style="font-size:var(--fs-h4)">Resuscitation if needed</h3>
          <p class="text-sm muted">Critical patients go straight to a resuscitation bay. One attendant
          comes in; others are directed to the waiting area.</p></div>
        <div><p class="eyebrow eyebrow--plain">3</p><h3 style="font-size:var(--fs-h4)">Investigations</h3>
          <p class="text-sm muted">X-ray, CT, ultrasound and blood tests are available without leaving
          the building, at any hour.</p></div>
        <div><p class="eyebrow eyebrow--plain">4</p><h3 style="font-size:var(--fs-h4)">Admission or discharge</h3>
          <p class="text-sm muted">Theatre, intensive care or a ward bed if needed; otherwise discharge
          with written instructions and a review date.</p></div>
      </div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">Payment is not a barrier to being stabilised</h2>
        <p class="mt-2">In a genuine emergency, assessment and stabilisation begin before payment
        formalities are completed. Insurance pre-authorisation follows treatment rather than preceding
        it. Nobody should hesitate to come because of the bill.</p>
      </div>

      <div class="demo-note mt-8" id="emg-demo-note"></div>
    </div>
  </section>
"""))

    # ------------------------------------------------------------ ACCESSIBILITY
    out.append(shell(
        'accessibility', 'contact',
        'Accessibility | Aarogya Multispeciality Hospital',
        'Accessibility of this website and of the hospital building: WCAG 2.2 AA targets, keyboard navigation, text size and contrast controls, step-free access and wheelchair availability.',
        hero('Accessibility',
             'This website and this building',
             'Two different things, both of which matter. What has been done, what has not been tested, and how to tell us when something does not work.') +
        """  <section class="section">
    <div class="container container-narrow legal-body">
      <h2>This website</h2>
      <p>The site targets <strong>WCAG 2.2 level AA</strong>. What has been built in:</p>
      <ul>
        <li>A skip-to-content link as the first focusable element on every page.</li>
        <li>Semantic landmarks, one <code>h1</code> per page and a logical heading order.</li>
        <li>Visible focus indicators on every interactive element, at a 3:1 minimum contrast.</li>
        <li>Full keyboard operation — mega menus, the mobile drawer, the booking calendar, tabs,
        accordions, carousels, dialogs and the lightbox all work without a mouse, with focus trapped
        inside dialogs and returned on close.</li>
        <li>Form fields with associated labels, inline error messages announced through
        <code>role="alert"</code>, and <code>aria-invalid</code> on fields that fail validation.</li>
        <li>Alternative text on every meaningful image; decorative images marked as such.</li>
        <li>Respect for the operating system’s <em>reduce motion</em> setting — scroll reveals,
        the hero transition and count-up animations are all suppressed.</li>
        <li>A text-size control (three steps) and a high-contrast mode in the utility bar, both of which
        persist across pages.</li>
        <li>Tables with captions and scoped header cells.</li>
        <li>Touch targets of at least 44&nbsp;&times;&nbsp;44&nbsp;CSS pixels throughout.</li>
        <li>No information conveyed by colour alone.</li>
      </ul>

      <h2>What has not been verified</h2>
      <p>Being specific about this matters more than claiming compliance:</p>
      <ul>
        <li><strong>No screen-reader testing has been carried out</strong> with NVDA, JAWS or VoiceOver.
        The markup is written to be accessible; that is not the same as being tested with the software
        patients actually use.</li>
        <li>No automated accessibility audit (axe, Lighthouse) has been run against the built pages.</li>
        <li>No testing with users who have disabilities.</li>
        <li>Tamil content has not been checked with a Tamil-language screen reader.</li>
      </ul>
      <p>All four belong in the production phase, and the first is the one we would prioritise.</p>

      <h2>The hospital building</h2>
      <ul>
        <li>Step-free entry with ramp access at the main and emergency entrances.</li>
        <li>Wheelchairs available at the entrance; ask at reception on arrival.</li>
        <li>Accessible washrooms on the ground floor and in the outpatient block.</li>
        <li>Lifts to every patient floor, with braille and audio floor indication.</li>
        <li>Reserved parking close to the entrance.</li>
        <li>A feeding and nappy-change room near the outpatient waiting area.</li>
        <li>A quiet waiting area outside the intensive care units.</li>
        <li>Staff assistance with mobility and between departments during checkups.</li>
      </ul>

      <h2>Communication support</h2>
      <ul>
        <li>Consultations in Tamil or English; consent and discharge instructions explained in the
        patient’s own language as a matter of policy.</li>
        <li>Written instructions in Tamil on request.</li>
        <li>A relative or interpreter is welcome at any consultation.</li>
        <li>A chaperone is offered for any examination.</li>
      </ul>

      <h2>Tell us when something does not work</h2>
      <p>If any part of this website or the hospital is difficult to use, tell us what you were trying to
      do and what got in the way. Specific reports are far more useful than general ones, and we would
      rather hear about it than not.</p>
      <div class="cluster mt-6" id="a11y-contact"></div>

      <div class="demo-note mt-10">
        <div><strong>This is a prototype.</strong> The accessibility claims above describe what has been
        implemented in the prototype code. They are not a formal conformance statement, and no
        third-party audit has been carried out.</div>
      </div>
    </div>
  </section>
"""))

    # ------------------------------------------------------------------ SITEMAP
    out.append(shell(
        'sitemap', 'contact',
        'Sitemap | Aarogya Multispeciality Hospital',
        'Every page on the Aarogya Multispeciality Hospital website, grouped by section.',
        hero('Sitemap',
             'Every page on this site',
             'Grouped as the navigation groups them. Useful for reviewing the prototype page by page.') +
        '  <section class="section"><div class="container"><div class="grid grid-3" id="sitemap"></div>'
        '</div></section>\n'))

    return out


if __name__ == '__main__':
    made = main()
    print('Wrote %d content pages:' % len(made))
    for p in made:
        print('  ', p)
