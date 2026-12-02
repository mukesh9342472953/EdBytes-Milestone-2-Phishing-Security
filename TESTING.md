# Testing Documentation — Everyday Security & Phishing Checks

All tests below were executed using **fictional dummy data only**. No real credentials, personal accounts, or external live URLs were used.

---

## Test Case 1 – Normal Case

- **Scenario Name:** Ordinary Routine Schedule Reminder
- **What Was Tested:**  
  Evaluating a fictional everyday informational message against the phishing warning-sign checklist to confirm that normal messages are not falsely flagged as high-risk phishing lures while still encouraging sound verification habits.
- **Dummy Input:**  
  - **From:** `cohort-updates@training.example`  
  - **Subject:** `Weekly Study Group Timing`  
  - **Message:** `"Hi team, our regular Friday study check-in remains at 4:00 PM on the usual official calendar. No reply or login is needed."`
- **Expected Result:**  
  The analysis should explain that no obvious warning sign was identified, while still recommending independent verification when appropriate.
- **Actual Result:**  
  Passed. Zero warning signs were flagged (known practice domain `training.example`, no urgent payment or lockout threat, no password request, no unexpected attachment, and no external login link). The output explicitly noted that no obvious warning sign was identified while advising the reader to verify details on the official calendar whenever confirmation is needed.
- **What Was Changed:**  
  Added explicit wording in both the test evaluation card and the interactive dummy test runner clarifying that an absence of obvious red flags does not remove the value of independent confirmation for important actions.
- **One Thing Learned:**  
  A balanced security checklist avoids unnecessary false alarms on routine communication while reinforcing consistent verification habits.

---

## Test Case 2 – Boundary / Failure Case

- **Scenario Name:** Unexpected Urgent Request with Suspicious Link
- **What Was Tested:**  
  Evaluating a fictional high-pressure message containing an unexpected account-lockout deadline, a credential demand, and a suspicious look-alike link.
- **Dummy Input:**  
  - **From:** `security-notice@portal-alert.example.invalid`  
  - **Subject:** `URGENT: Account Suspension in 20 Minutes`  
  - **Message:** `"Your account will be permanently locked unless you confirm your password immediately at https://verify-account.example.invalid/login."`
- **Expected Result:**  
  The analysis should flag the warning signs and recommend not interacting with the link until independently verified.
- **Actual Result:**  
  Passed. The evaluation flagged three warning signs: (1) artificial 20-minute urgency, (2) unsolicited request to confirm a password, and (3) unverified link domain (`verify-account.example.invalid`). It recommended leaving the link unclicked and verifying independently through an official bookmark or IT support directory, while noting that a text snippet alone cannot prove intent with 100% certainty.
- **What Was Changed:**  
  Separated the warning-sign summary from the uncertainty explanation across all analysis cards and the interactive test runner so users receive clear protective guidance ("do not click") without overstating certainty.
- **One Thing Learned:**  
  Combining time pressure with an unexpected credential link is a strong signal to stop immediately and verify through an independent trusted channel.

---

## Additional Website Quality & UI Checks

| Check | Scope | Result |
| --- | --- | --- |
| Navigation & Smooth Scrolling | All 6 top navbar links (`#introduction`, `#phishing-analysis`, `#security-actions`, `#think-before-click`, `#testing`, `#conclusion`) + hero CTAs + Back to Top | Pass — all anchors resolve to matching section IDs. |
| Interactive Checklist | All 5 security action checkboxes, live progress bar (`0 of 5` to `5 of 5`), `localStorage` persistence, and Reset button | Pass — updates UI classes, status labels, ARIA progress value, and count accurately. |
| Interactive Dummy Test Runner | Normal Case and Boundary/Failure Case buttons in Section 5 | Pass — renders structured dummy evaluation results cleanly. |
| Responsive Layout | Desktop (`1280px`), Tablet (`768px`), and Mobile (`375px`) viewports | Pass — grids collapse cleanly and mobile hamburger menu toggles properly. |
| Original Starter Files Integrity | Starter pack files in parent directory (`START-HERE.md`, `fictional-messages.md`, etc.) | Pass — original starter files remain completely untouched. |
