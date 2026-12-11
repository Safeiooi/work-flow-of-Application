// English for motion-topics.js: topics in the same order, stations by id, events by tag.
// Event titles and screen text are shared with the other viewpoints in lesson-levels.en.js.
import { title, screen } from './lesson-levels.en.js';

export const topics = [
  {
    title: 'Assess before applying',
    short: 'Assessment',
    intro: 'The operator answers short questions without signing in. The system screens which licenses are needed and what information is still missing.',
    nodes: {
      owner: ['Operator', 'Answers questions'],
      info: ['Service page', 'Public information'],
      wizard: ['Assessment', 'Business details'],
      rules: ['Screening rules', 'Rule version R-2026-12']
    }
  },
  {
    title: 'Verify identity and create the file',
    short: 'Identity & file',
    intro: 'When ready to file, the operator verifies identity. The system creates the business file, checks the applicant’s rights and splits sub-applications by license.',
    nodes: {
      portal: ['Application page', 'Browser'],
      idp: ['Identity check', 'Digital ID · simulated'],
      profile: ['Business file', 'Business Profile'],
      authz: ['Rights check', 'Applicant · proxy'],
      case: ['Case system', 'File + sub-applications']
    }
  },
  {
    title: 'Prepare documents and submit',
    short: 'Documents & submission',
    intro: 'The applicant attaches sample evidence. The system checks it against each application’s conditions, points out missing items and issues a receipt number once submitted.',
    nodes: {
      uploader: ['Applicant', 'Attaches evidence'],
      vault: ['Document store', 'Sample files · scan'],
      checker: ['Completeness', 'Conditional checklist'],
      intake: ['Intake', 'Reference number']
    }
  },
  {
    title: 'Routing and document review',
    short: 'Agency review',
    intro: 'The system checks prior conditions and sends applications to the responsible agencies. Officers review the documents and ask for item-level fixes when needed.',
    nodes: {
      hub: ['Case system', 'Workflow'],
      prereq: ['Building condition', 'Checked first'],
      adapter: ['Agency connector', 'Simulated link'],
      officer: ['Officer', 'Reviews documents']
    }
  },
  {
    title: 'Inspection and decision',
    short: 'Site inspection',
    intro: 'The agency books a site inspection and records the results with any fixes, then the authorized official decides. Approval is still separate from issuing the license.',
    nodes: {
      scheduler: ['Scheduling', 'Date, time, place'],
      site: ['Operator', 'The actual site'],
      inspector: ['Inspector', 'Records results'],
      approver: ['Approver', 'Decides']
    }
  },
  {
    title: 'Fees, issuing and renewal',
    short: 'Issuing',
    intro: 'At the step the agency sets, the system requests the fee, reconciles the payment, issues a watermarked sample document and tracks renewal dates.',
    nodes: {
      decision: ['Decision', 'Approved'],
      fee: ['Fee', 'Simulated only'],
      issuer: ['Issuing', 'Sample + watermark'],
      notice: ['Notify applicant', 'Tasks to do'],
      tracker: ['Validity tracker', 'Renewal reminders']
    }
  }
];

// BA viewpoint: [explanation, requirement · test · next status]
const ba = {
  'project.viewed': ['The visitor opens the service page without logging in and sees the service scope, the agencies involved and a note that this is a case study. No application exists yet. If the page does not fully load, show readable source links instead.', 'FR-01 · T19\nNext status: NONE · no application yet'],
  'assessment.started': ['The applicant starts the assessment. The system shows how many questions there are and why they are asked. If the user leaves midway, the answers stay only in the page for now.', 'FR-01 · T01\nNext status: ASSESSING · assessing'],
  'assessment.rooms': ['The applicant enters the number of rooms. The system accepts only whole numbers from 1 up. If 0, -1 or a decimal is entered, it explains in plain Thai how to fix it and shows no misleading result.', 'FR-01 · T11\nNext status: ASSESSING · assessing'],
  'assessment.services': ['The applicant says there is a restaurant and a health spa, so the conditional questions for those services appear. If a service is switched off later, its questions are hidden and leftover values are not sent to the rules.', 'FR-02 · T08 · T10\nNext status: ASSESSING · assessing'],
  'assessment.area': ['The applicant enters a restaurant area of 150 sq m and chooses “Unknown” for the total usable area. The system stores unknown separately from 0 and says which results cannot be decided yet.', 'FR-02 · T04 · T07\nNext status: ASSESSING · assessing'],
  'rules.evaluated': ['The system applies the rule version in force and produces five kinds of result: required, depends on conditions, more information needed, not applicable, and refer to an officer. Every result has a reason and a source ID. This is initial guidance, not a legal ruling.', 'FR-01 · T01 · T02 · T03 · T06\nNext status: RESULT · first assessment ready'],
  'checklist.shown': ['The applicant reads the license list, an initial checklist and source links S1–S9 with the date the information was reviewed. Items an officer must confirm are clearly marked.', 'FR-01 · FR-03 · T01\nNext status: RESULT · first assessment ready'],
  'session.created': ['The applicant verifies identity only when filing. In the prototype this is a mock session that asks for no real ID number or OTP. A real system uses an approved identity provider.', 'NFR-01 · T17\nNext status: SESSION · signed in'],
  'profile.drafted': ['The applicant enters business and site details once, and the system fills in the assessment answers. The file stays a draft and can be saved and continued later.', 'FR-02 · T10\nNext status: DRAFT · draft'],
  'applicant.authorized': ['The system or an officer checks that the applicant may act for the business. Filing for someone else needs a power of attorney; if it is missing, the status becomes “Correction required” with the missing document named.', 'NFR-01 · T17\nNext status: DRAFT · draft (or correction required)'],
  'applications.created': ['The system splits sub-applications by assessment result. Each has its own agency, checklist and status, and the file status is separate from the sub-application statuses.', 'FR-03 · FR-05 · T01\nNext status: DRAFT · a draft per application'],
  'document.uploaded': ['The applicant attaches a sample file with no real data. The system accepts only allowed file types and shows “File received (simulated)”. A rejected file must come with a reason and a way to attach it again.', 'FR-03 · NFR-01 · T22\nNext status: DRAFT · draft'],
  'validation.failed': ['The system checks the checklist and finds the spa manager evidence missing, so the application cannot be sent. It points to the missing item, gives the reason and takes the user to that field without clearing anything else.', 'FR-03 · T13\nNext status: ACTION_REQUIRED · correction required'],
  'item.corrected': ['The applicant attaches only the missing file; nothing else has to be redone. The checklist becomes complete and the application returns to a draft that is ready to send.', 'FR-06 · T13\nNext status: DRAFT · draft · ready to send'],
  'consent.reviewed': ['The applicant reviews a summary, sees which data goes to which agency and reads the personal data notice before confirming. Every part can still be edited.', 'NFR-01 · T21\nNext status: DRAFT · draft · ready to send'],
  'application.submitted': ['The applicant confirms once. The system issues a receipt number, the date and time and a summary of what was sent. If the network is slow and the button is pressed again, it returns the same receipt number and creates no duplicate.', 'FR-04 · T12\nNext status: SUBMITTED · submitted'],
  'prerequisite.checked': ['An officer or the system checks that the building may be used for the business. If not yet, dependent applications show “Waiting on a prior condition” with what to fix and which agency to contact. Independent applications carry on.', 'FR-05 · T14\nNext status: BLOCKED · waiting on a prior condition (or under review)'],
  'application.routed': ['The system sends each sub-application to its own agency; in the prototype this is simulated. If the agency has not acknowledged it, the screen shows “Awaiting agency confirmation”, never “Delivered”.', 'FR-05 · NFR-03 · T18\nNext status: UNDER_REVIEW · under review'],
  'review.started': ['The officer opens the work queue and sees the application, documents and history. The applicant sees which agency has it and when it was last updated.', 'FR-07 · T18\nNext status: UNDER_REVIEW · under review'],
  'correction.requested': ['The officer asks for item-level fixes, with a reason and the deadline the agency sets. The applicant sees the items to fix and a “Fix document” button, not just a pending status.', 'FR-06 · T13\nNext status: ACTION_REQUIRED · correction required'],
  'correction.resubmitted': ['The applicant returns the fixed items to the same application. The officer re-checks only what changed, and the previous round’s history stays.', 'FR-06 · T13\nNext status: UNDER_REVIEW · under review'],
  'inspection.scheduled': ['The officer books a site inspection when needed. The applicant sees the date, time, place and contact channel, can ask to reschedule where allowed, and gets a reminder before the day.', 'FR-07 · T18\nNext status: INSPECTION_SCHEDULED · site inspection booked'],
  'inspection.recorded': ['The officer records the inspection result. If fixes are needed, the status becomes “Correction required” with the list; if it passes, the application goes back to review.', 'FR-07 · T13\nNext status: UNDER_REVIEW · under review (or correction required)'],
  'decision.made': ['The approver decides to approve or refuse. A refusal needs reasons and a way to proceed or appeal. “Approved” is not “License issued”, and a network problem is not a refusal.', 'FR-06 · T16\nNext status: APPROVED · approved (or not permitted)'],
  'fee.requested': ['The system or an officer requests the fee at the step the agency sets. The amount must come from the agency’s confirmation. The prototype shows no real amount and has no real QR code or account number.', 'FR-08 · T15\nNext status: PAYMENT_REQUIRED · fee due'],
  'fee.reconciled': ['The system receives the payment result and reconciles it. If the result is missing or unclear, the status is “Checking payment”, the applicant is not asked to pay again, and “Paid” is not shown until confirmed.', 'FR-08 · T15\nNext status: PAID · payment confirmed (or checking payment)'],
  'license.issued': ['An officer or the system issues the document once every condition of that application is met. Prototype documents carry the watermark “Sample — no legal effect”, with no agency seal, QR code or real signature.', 'FR-09 · T22\nNext status: ISSUED · license issued'],
  'renewal.tracked': ['The system shows the whole file’s outstanding conditions and reminds before renewal is due. “Expired” is used only when the agency’s date is actually reached. The file is not “Ready to open” until every requirement passes.', 'FR-09 · T16\nNext status: RENEWAL_TRACKING · tracking renewal (expired only when actually due)']
};

export const beats = Object.fromEntries(
  Object.entries(ba).map(([tag, [text, food]]) => [tag, { title: title[tag], text, payload: screen[tag], food }])
);
