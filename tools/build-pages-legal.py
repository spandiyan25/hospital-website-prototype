#!/usr/bin/env python3
"""build-pages-legal.py — privacy policy, terms and medical disclaimer."""

import os
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('buildpages', os.path.join(HERE, 'build-pages.py'))
buildpages = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(buildpages)
shell, hero = buildpages.shell, buildpages.hero

PROTOTYPE_BANNER = """      <div class="alert alert-danger mb-8">
        <div><strong>This is a prototype document, not a legal instrument.</strong> The text below is a
        structural draft written to show what each policy must cover and roughly how long it runs. It has
        not been drafted or reviewed by a lawyer. Before launch, each of these documents must be prepared
        or reviewed by legal counsel against the Digital Personal Data Protection Act 2023, the Clinical
        Establishments Act and the applicable medical council regulations on advertising and patient
        information.</div>
      </div>
"""


def main():
    out = []

    out.append(shell(
        'privacy-policy', 'contact',
        'Privacy Policy | Aarogya Multispeciality Hospital',
        'How patient and website visitor information is collected, used, stored and shared. Prototype draft, pending legal review.',
        hero('Privacy policy',
             'What we collect, why, and who sees it',
             'Written to be read rather than to be impenetrable. Prototype draft pending legal review.') +
        """  <section class="section">
    <div class="container container-narrow legal-body">
""" + PROTOTYPE_BANNER + """
      <p class="text-sm muted">Last reviewed: this is an undated prototype draft.</p>

      <h2>1. Scope</h2>
      <p>This policy covers two distinct kinds of information: what this <strong>website</strong>
      collects from visitors, and what the <strong>hospital</strong> collects from patients. They are
      governed differently and are described separately below.</p>

      <h2>2. What this prototype website collects</h2>
      <p><strong>Nothing is transmitted anywhere.</strong> This is a frontend-only demonstration with no
      server, no database, no analytics and no third-party tracking. Specifically:</p>
      <ul>
        <li>Appointment bookings, enquiry forms, feedback forms and job applications are stored in your
        own browser’s <code>localStorage</code> and never leave your device.</li>
        <li>No cookies are set by this site.</li>
        <li>There is no analytics script, advertising pixel or social media tracker.</li>
        <li>Fonts are requested from Google Fonts, which means your browser contacts Google’s servers
        and they will see your IP address. A production deployment should self-host the fonts to remove
        even that.</li>
        <li>You can clear everything the site has stored by clearing site data in your browser, or by
        using the <em>Reset demo data</em> control in the admin dashboard.</li>
      </ul>

      <h2>3. What a live hospital website would collect</h2>
      <p>Set out here so the distinction is clear, and so the client can see what their production site
      will need to account for:</p>
      <ul>
        <li><strong>Appointment requests</strong> — name, age, gender, mobile number, email, chosen
        department and consultant, and any reason for visit you provide.</li>
        <li><strong>Enquiries and feedback</strong> — the contact details and message you submit.</li>
        <li><strong>Job applications</strong> — the details and documents you submit.</li>
        <li><strong>Technical information</strong> — IP address, browser type and pages visited,
        retained for security and troubleshooting.</li>
      </ul>
      <p>A reason for visit entered into an appointment form is <strong>health information</strong> and
      must be treated with the same confidentiality as a clinical record.</p>

      <h2>4. Patient medical records</h2>
      <p>Medical records created during care are held by the hospital under its clinical records policy
      and applicable law, separately from any website data. They are accessible to the clinicians
      involved in your care, and to administrative staff only to the extent their work requires.</p>
      <p>You may request a copy of your own records. The hospital may charge a reasonable fee for
      copying and must respond within the period the applicable regulation requires.</p>

      <h2>5. When information is shared</h2>
      <p>Patient information is shared only:</p>
      <ul>
        <li>with clinicians and staff involved in your care;</li>
        <li>with your insurer or third-party administrator, where you have asked for cashless treatment
        and to the extent needed to process that claim;</li>
        <li>with a doctor or hospital you are referred to, or that you nominate for a second opinion;</li>
        <li>where disclosure is required by law or a court order, or for mandatory disease
        notification;</li>
        <li>in a medical emergency where you cannot consent and disclosure is in your interest.</li>
      </ul>
      <p>Patient information is never sold, and is never shared for marketing or advertising.</p>

      <h2>6. Retention</h2>
      <p>Medical records are retained for the period required by applicable regulation, which differs by
      record type. Website enquiry data should be retained only as long as needed to answer the enquiry,
      and a production site should state an explicit retention period here.</p>

      <h2>7. Your rights</h2>
      <ul>
        <li>To know what information is held about you and why.</li>
        <li>To obtain a copy of your medical records.</li>
        <li>To have factual errors in your records corrected.</li>
        <li>To withdraw consent for non-essential communication, such as health campaign messages.</li>
        <li>To complain, and to receive a written response.</li>
      </ul>
      <p>A production policy must also address the specific rights and the grievance-officer requirement
      under the Digital Personal Data Protection Act 2023.</p>

      <h2>8. Children</h2>
      <p>Information about a patient under 18 is provided by, and shared with, a parent or legal
      guardian. This website is not directed at children.</p>

      <h2>9. Security</h2>
      <p>A production deployment requires, at minimum: HTTPS throughout, encryption of personal data at
      rest, role-based access control, audit logging of record access, staff confidentiality training,
      and a documented breach-notification procedure. This prototype implements none of these, because
      it holds no real data and has no server.</p>

      <h2>10. Contact</h2>
      <p>For any question about this policy or about information held about you, contact the hospital
      using the details on the contact page. A production policy must name a specific grievance officer
      with direct contact details.</p>
      <div class="cluster mt-6"><a class="btn btn-outline" href="contact.html">Contact details</a></div>
    </div>
  </section>
"""))

    out.append(shell(
        'terms', 'contact',
        'Terms and Conditions | Aarogya Multispeciality Hospital',
        'Terms of use for this website, including appointment bookings, content accuracy, intellectual property and limitation of liability. Prototype draft, pending legal review.',
        hero('Terms and conditions',
             'Terms of use for this website',
             'These terms concern the website. The terms of your treatment are governed by the consent you give and the hospital’s own policies.') +
        """  <section class="section">
    <div class="container container-narrow legal-body">
""" + PROTOTYPE_BANNER + """
      <h2>1. About this website</h2>
      <p>This is a <strong>demonstration prototype</strong>. Aarogya Multispeciality Hospital is a
      fictional hospital created to present a website design. Every doctor, department write-up,
      statistic, price, testimonial, accreditation, phone number and email address on this site is
      illustrative and does not describe any real hospital.</p>

      <h2>2. No appointment is actually booked</h2>
      <p>The booking flow on this site is a simulation. Completing it creates a record in your own
      browser and nothing more. No hospital is contacted, no slot is reserved, no confirmation is sent,
      and the reference number it generates has no standing. Do not rely on it for any purpose.</p>

      <h2>3. Acceptable use</h2>
      <p>You agree not to interfere with the operation of the site, attempt to gain unauthorised access
      to any system, use automated tools to extract content at scale, or submit content that is
      unlawful, defamatory or that infringes someone else’s rights.</p>

      <h2>4. Content accuracy</h2>
      <p>Health information on this site is general in nature and is written for a prototype. It is not
      a substitute for professional medical advice, diagnosis or treatment. Clinical content here has
      <strong>not</strong> been reviewed or signed off by a clinician — see the medical
      disclaimer.</p>

      <h2>5. Intellectual property</h2>
      <p>The design, code, text and generated illustrations on this site were created for this prototype.
      No logo, photograph, copy or code has been taken from any existing hospital’s website. Reference
      sites were analysed for information architecture and interaction patterns only; their branding,
      proprietary content and visual assets have not been reproduced.</p>
      <p>Fonts are supplied under the SIL Open Font License via Google Fonts. All imagery is generated
      SVG created by the project’s own asset script.</p>

      <h2>6. Third-party links</h2>
      <p>Links to external sites, including the map and social media links, are provided for convenience.
      Those sites have their own terms and privacy practices, over which we have no control. The social
      media links in this prototype point to example addresses and are not functional.</p>

      <h2>7. Availability</h2>
      <p>No guarantee is given that this site will be available or error-free. It is a prototype under
      active review and may change without notice.</p>

      <h2>8. Limitation of liability</h2>
      <p>To the extent permitted by law, no liability is accepted for any loss arising from use of, or
      reliance on, this prototype website or its content. Nothing in these terms limits liability that
      cannot be limited by law.</p>
      <p>In particular: <strong>do not make any medical decision on the basis of this prototype.</strong>
      Do not use the contact numbers on this site in a real emergency — they are non-routable
      demonstration numbers. In a real emergency in India, contact your local emergency services.</p>

      <h2>9. Governing law</h2>
      <p>A production version of these terms would specify the governing law and the jurisdiction for
      disputes. That is a decision for the hospital and its counsel.</p>

      <h2>10. Changes</h2>
      <p>These terms may be revised. A production site should show a last-updated date and retain prior
      versions.</p>
    </div>
  </section>
"""))

    out.append(shell(
        'medical-disclaimer', 'contact',
        'Medical Disclaimer | Aarogya Multispeciality Hospital',
        'The health information on this website is general, written for a prototype, and has not been clinically reviewed. It is not a substitute for professional medical advice.',
        hero('Medical disclaimer',
             'Read this before relying on anything clinical on this site',
             'The most important page on the site, and the one we would rather you did not skip.') +
        """  <section class="section">
    <div class="container container-narrow legal-body">
      <div class="alert alert-danger mb-8">
        <div><strong>No clinical content on this website has been reviewed or approved by a
        clinician.</strong> Every department write-up, health article, preparation instruction and
        package description was written for a website prototype. Each is marked as <em>pending clinical
        review</em> in the interface. None of it should be used to make a decision about your own health
        or anyone else’s.</div>
      </div>

      <h2>1. This is general information, not advice for you</h2>
      <p>Health information on this site describes conditions and treatments in general terms. It cannot
      account for your age, your other conditions, your medicines, your allergies or your test results —
      all of which change what is appropriate. Only a clinician who has examined you can advise you.</p>

      <h2>2. It is not a diagnosis, and it does not establish a doctor–patient relationship</h2>
      <p>Reading this site, booking through it, or submitting a form does not create a doctor–patient
      relationship with anyone. Nothing here constitutes a diagnosis, a prescription or a treatment plan.</p>

      <h2>3. Never delay care because of something you read here</h2>
      <p>If you have symptoms that concern you, see a doctor. If your symptoms are severe or came on
      suddenly, treat it as an emergency. Specifically, <strong>do not</strong> wait, watch, or look for
      more information online if you have:</p>
      <ul>
        <li>chest pain or pressure, particularly with sweating or breathlessness;</li>
        <li>sudden weakness, numbness, facial droop or difficulty speaking;</li>
        <li>severe difficulty breathing;</li>
        <li>heavy bleeding, a major injury, a seizure, or unresponsiveness;</li>
        <li>a baby under three months with any fever.</li>
      </ul>
      <p>In a real emergency, contact your local emergency services. <strong>The numbers on this site are
      non-routable demonstration numbers and will not reach anyone.</strong></p>

      <h2>4. Never change medication based on this site</h2>
      <p>Do not start, stop, or alter the dose of any medicine because of something on this website —
      including the sample prescriptions in the patient portal demonstration, which are entirely
      invented. Stopping a medicine abruptly can be more dangerous than the condition it treats.</p>

      <h2>5. The patient portal contains no real medical data</h2>
      <p>The reports, prescriptions and invoices in the portal demonstration are synthetic. The reports
      contain no measured values. The prescriptions were not issued by any clinician and carry no
      signature. Downloaded files say so on their face.</p>

      <h2>6. Prices, availability and statistics are illustrative</h2>
      <p>Consultation fees, package prices, appointment slots, bed counts, departmental figures,
      accreditations and awards shown on this site are demonstration placeholders. They do not represent
      any hospital’s actual charges, capacity, availability or credentials.</p>

      <h2>7. Testimonials are fictional</h2>
      <p>Patient testimonials on this site were written for the prototype. They are not real patients,
      not real outcomes, and not a prediction of what treatment achieves for anyone. Individual outcomes
      differ, and no treatment described here carries a guaranteed result.</p>

      <h2>8. Before this site goes live</h2>
      <p>The hospital’s own clinicians must review and sign off every clinical statement, every
      preparation instruction and every package description; accreditations and statistics must be
      replaced with verifiable figures; testimonials must be replaced with consented, genuine ones; and
      content must be checked against the medical council’s rules on advertising and patient
      information.</p>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">If you need help now</h2>
        <p class="mt-2">Contact your own doctor, your nearest hospital, or your local emergency services.
        Do not use this prototype as a route to care.</p>
      </div>
    </div>
  </section>
"""))

    return out


if __name__ == '__main__':
    made = main()
    print('Wrote %d legal pages:' % len(made))
    for p in made:
        print('  ', p)
