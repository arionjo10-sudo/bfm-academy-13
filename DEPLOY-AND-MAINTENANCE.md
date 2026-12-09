# Deploy and maintain the BFM Academy (for the developer or tech volunteer)

This guide is for whoever hosts and looks after the site. The Academy is a static website, so there is no server to run.

## 1. What is in the folder
| File | What it does |
|---|---|
| `index.html` | Page shell and script tags |
| `css/styles.css` | All styling |
| `js/courses.js` | Every course, ministry manual, packet, and question bank |
| `js/app.js` | The app: progress, unlocks, grading, teaching manuals, PDFs, certificates, staff portal |
| `js/config.js` | Your Firebase values (see SETUP-SHARED-RECORDS.md) |
| `js/backend.js` | Sign-in and shared-records code (do not edit) |
| `firebase-rules.json` | Database rules that keep student records private |
| `tools/make-passcodes.js` | Creates director access codes |

## 2. Go live in 20 minutes
1. Follow **SETUP-SHARED-RECORDS.md** to fill in `js/config.js` and paste the rules into Firebase.
2. Host the folder. Any of these work: **Firebase Hosting** (`firebase init hosting`, public folder = this one, single-page app = No, then `firebase deploy`), **Netlify Drop**, **Cloudflare Pages**, or **GitHub Pages**.
3. In `index.html` leave `window.BFM_VERIFY_BASE = location.href.split('#')[0]` as it is, or set it to your final address so certificate QR codes point to the live site.
4. Add your site's domain in Firebase > Authentication > Settings > Authorized domains.
5. Open the site, then sign in as a director (Student / Director switch on the sign-in page) and open **Staff > System**. Every line should say OK, except "Backend file loaded", which only shows OK on your own site.

## 3. Daily and monthly care
- **Check the System tab** (Staff > System) after any change. It shows whether the backend, shared records, and accounts are connected.
- **Back up records.** On the System tab choose **Download all student records**. Do it monthly and before big changes. Keep the file private, since it contains student information.
- **Firebase backup.** In the Firebase console, Realtime Database > the three dots > **Export JSON** gives a full copy as well.
- **Students can back up themselves.** In their profile, Settings has **Back up my progress** and **Restore**. Tell students to do this before changing phones.

## 4. Making changes
- **Change course text, questions, or case studies:** edit `js/courses.js`. Each course is a `C({...})` entry. Lessons use `L(title, scriptureRefs, summary, keyIdeas, practice, reflectionQuestions, activity)`. Questions use `Q(question, rightAnswer, wrong1, wrong2, wrong3)`. Always put the right answer first.
- **Tracks 1 and 2:** the courses keep their questions in a bank (`bank`) that feeds the 30-question final exam. Their assessments are case studies.
- **Administrative track:** same, with the capstone case study (ADM 417) and the final exam (ADM 418).
- **Teaching manuals:** they are built from the course content automatically (`teachDocFor`, `tmTrackDoc`, `tmCourseSection` in `js/app.js`). There is one manual per track, and each course is a chapter. When you edit a course, its chapter updates the next time the manual is opened. To change the wording that all chapters share (the grading rubric and tips), edit `tmCase` and `TEACH_FLAVOR` in `js/app.js`.
- **Who can open teaching manuals:** `canTeach()` in `js/app.js`. Today that is directors, anyone with the Teacher Certification, and people whose profile role is Pastor, Minister, Clergy, Ministry Director, Assistant Ministry Director, or Administrative.
- **Contact details and policies:** search for `BFM_CONTACT` and the policy text in `js/app.js`. Have church leadership read the policies before going live.
- **Colors and fonts:** the variables at the top of `css/styles.css`.
- After any edit, reload the page and check the browser console (F12) for red errors.

## 5. Test checklist before you tell people the site is live
- [ ] Create a student account, finish one lesson, and reload. Progress is still there.
- [ ] Sign in on a second device. Progress follows the account.
- [ ] Send a chat question as a student, then reply from Staff > Messages.
- [ ] Submit a case study as a student, then grade it in Staff > Review and grade.
- [ ] Finish a short class and download the certificate. Scan its QR code.
- [ ] Open a study guide and a teaching manual as PDF.
- [ ] Open Staff > System and download a backup.

## 6. Troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Blank page | A JavaScript error | Open the browser console (F12) and read the first red line |
| "Permission denied" | Rules not published or wrong director email | Re-paste `firebase-rules.json`, and check the director email in config and rules match |
| Director sees no students | Shared records password not entered | Sign out, sign in as director, and type the shared records password |
| Google button missing or fails | Missing client ID or domain not authorized | See SETUP-SHARED-RECORDS.md, optional Google section |
| PDFs do not download | The page cannot reach the PDF libraries (jsPDF, ExcelJS, QR) | Check the internet connection and that the domain is not blocked, or host the libraries yourself |
| Students lose progress | They cleared browser data without an account | Use accounts, or have them restore from their backup file |
| Teaching manuals do not show | The signed-in person is not a teacher or staff | Set their role, or have them finish the Teacher Certification |

## 7. Privacy
- Student records contain names, email addresses, ministry, progress, written answers, and messages. Treat backups like any private church record.
- Do not post the `staff-passcodes.txt` file, the Firebase password, or backups in any public place.
- Delete a student from the staff portal to remove their shared record.

## 8. How the Academy works inside (architecture)
- **One page, no server.** `index.html` loads `js/courses.js` (content) and `js/app.js` (behavior). Everything runs in the browser.
- **Content versus behavior.** Courses, manuals, and question banks live in `courses.js`. Rules (unlocking, grading, certificates, PDFs, the staff portal) live in `app.js`.
- **Student data.** Each student's progress, answers, notes, and settings are one object saved in the browser (localStorage). With accounts on, a copy is saved to Firebase under that student, and the director reads a summary copy.
- **Teaching manuals** are not stored anywhere. They are generated when opened, from the course data.
- **Static libraries from a CDN.** jsPDF (PDFs), ExcelJS (Excel reports), and a QR code library load from jsDelivr. If you need the site to work with no internet, download them and change the script tags in `index.html`.

## 9. Add things
- **A course:** add a `C({id, code, track, grp, title, goal, lessons:[L(...)], quiz:[Q(...)], proj:P(...)})` entry. Use a unique `id` and a unique `code`. For Tracks 1, 2, and Administrative, put the questions in the track bank the way the other courses do, and write a case study as the project.
- **A ministry manual:** add a `MN('key',{...})` entry in the manuals files, a row in `MTPL`, and the key in `MANUAL_ORDER`. The volunteer packet appears automatically. Media and Communications are one manual (`communications`). A new manual also needs a matching key in the Track 3 `SPECS` list if it belongs to a Track 3 course.
- **A teaching manual:** nothing to add. A new course in Tracks 1, 2, or A becomes a new chapter automatically.
- **A director:** run `node tools/make-passcodes.js 10`, paste the printed `ADMIN_KEYS`, give each person one code, and delete `staff-passcodes.txt`.
- **A policy page or contact detail:** edit `BFM_CONTACT` and the policy text in `js/app.js`.

## 10. Releasing a change safely
1. Keep a copy of the current folder (zip it with the date).
2. Make the change and reload locally with Live Server.
3. Open the console (F12). No red errors.
4. Walk through the test checklist in section 5, at least one student path and one director path.
5. Download a backup from Staff > System.
6. Upload to hosting. If something breaks, upload the earlier zip.

## 11. Security notes
- The Firebase `apiKey` is public by design. The database rules protect the data, so keep `firebase-rules.json` published and never switch the database to test mode.
- Director codes are stored only as salted hashes. A lost code is replaced by generating a new set.
- Teaching manuals include exam answer keys. The access check hides them from regular members, but anyone who can read the site's code can find them. Do not rely on it for high-stakes exams. Use a fresh question set when exams matter.
- Review who has the Firebase console login. Remove anyone who no longer serves.

## 12. Performance and accessibility
- The site is large, so the first load can take a moment on slow data. Hosting with compression (Firebase Hosting, Netlify, and Cloudflare do this by default) makes it much smaller.
- Students can change text size, dark mode, a dyslexia-friendly font, line spacing, and high contrast in Settings. Keep those working when you change styles.
- Test on a phone. Most students will use one.

## 13. Common questions from tech volunteers
- **Can I use a different database?** Not without rewriting `backend.js`. Keep Firebase unless you have a strong reason.
- **Can I translate the Academy?** The text is in the course files. Translating means copying the files and replacing the text, keeping the same `id` values.
- **Where is the version history?** The README lists changes by round. Add a line each time you release.
- **A student cannot sign in.** Check Authentication > Users in Firebase. Use Forgot your password on the sign-in page to send a reset email.
- **I deleted a student by mistake.** The all-records backup is a reference copy that you can read, not something the Academy can import. Ask the student to sign in again and, if their progress is gone, to use Restore with their own backup file. Their grades and answers can be read from your backup and entered again if needed.


## Named directors and the activity log

Each director signs in with their own personal access code. Under **Staff portal > System** a director can:

- **Name each code** (Director 1, Director 2, and so on) with a full name and title. After that, the portal says "Signed in as <name>", grades show who gave them, and every action is recorded.
- **See the Activity log**: sign-ins and sign-outs, grades, unlocks, approvals and declines, replies, announcements and events, and profile edits or deletions.
- **Turn a director off** (and back on). A turned-off director is refused at sign-in and is signed out when their session next checks in. At least one director always stays active, and you cannot turn off the account you are using.

With shared records connected (Claude shared records or Firebase), the roster and log are shared by all directors. Without them, they live in that browser only. If you use Firebase, publish the updated `firebase-rules.json` so the `staff` and `audit` areas are director-only.

Honest limit: the codes are checked inside the app, so turning a director off is enforced by the app, not by the server. To fully end a code that may be in the wrong hands, also create replacement codes with `node tools/make-passcodes.js` and publish the update.

## Security (added in v2.5)
- **Content Security Policy.** `index.html` limits where scripts, styles, and data can load from (this site, the jsDelivr CDN, Google Fonts, Google sign-in, Firebase, and the Bible API). If you add a new outside service, add its address to that line or it will be blocked.
- **Security headers.** `firebase.json` (Firebase Hosting) and `_headers` (Netlify and Cloudflare Pages) send nosniff, frame, referrer, permissions, and HTTPS-only headers. GitHub Pages ignores both files; the policy in `index.html` still applies there.
- **Database rules.** `firebase-rules.json` now lets a student write only their own certificate record, and only the director can list every certificate. Paste the updated rules into Firebase after you change the director email in them.
- **Guests.** Guests can explore the whole Academy, but nothing they do is saved or sent to the database.
- **Director account.** Use a strong, unique password for the director account and never share it. Change it in Firebase > Authentication if anyone leaves the team.

## Hiding and showing classes and tracks (added in v2.6)
The Academy launches with only the four BFM classes showing: New Believers, New Members, Water Baptism, and Discipleship. Tracks 1, 2, and 3, Track A, and Teacher Certification are hidden from students and guests. They are not deleted. Every course, lesson, exam, and manual is still there.

**To show or hide something (no code needed):**
1. Sign in as the director.
2. Open **Staff > What students see**.
3. Press **Show** or **Hide** next to a class or track. Students and guests see the change right away.
   - **Launch setup** puts it back to the four classes only.
   - **Show everything** opens all classes and tracks.

**While something is hidden, you can still work on it.** As director you always see every class and track, so you can open its courses, read the lessons, and test it before you show it.

**Editing course content** is the same as before: change `js/courses.js` (or ask your developer), then upload the new file. Hidden courses can be edited the same way.

**The backup setting.** `js/config.js` has a `hiddenTracks` line. It is only used before the director has saved a choice in Staff > What students see, and if the database cannot be reached. Ids: `V` New Believers, `N` New Members, `B` Water Baptism, `D` Discipleship, `1` Track 1, `2` Track 2, `3` Track 3, `A` Track A, `T` Teacher Certification. To show everything by default, change it to `hiddenTracks:[]`.

**What students notice while tracks are hidden:** the catalog and home page list only the classes, the Readiness page and menu item are hidden (they only make sense with the leadership tracks), and FAQ answers and tour steps about the tracks are left out. Ministry manuals and study guides stay available.


## Releasing tracks one at a time (added in v2.7)

Readiness follows whatever is visible. When you show a track in **Staff, What students see**:

- Readiness appears as soon as Track 1 is shown, with a card for each visible track and the areas it builds.
- Each area says which tracks build it ("Built by Track 1, Track 2"), and percentages are measured against the tracks that are open, so a student who finishes Track 1 sees about 100% (weighted by grades), not 33%.
- The summary and next step adjust: with only Track 1 open, a finished student sees "Foundations complete. More tracks open soon."
- When you show Track 2 or 3, their areas and cards appear and percentages are re-measured. Nothing else to do.

## About the Academy in the footer (added in v2.7)

Every signed-in page now has an "About the Academy" column in the footer that opens the About page.


## Hiding the manuals (added in v2.9)

All manuals and packets (ministry manuals, leadership manuals, volunteer training packets, and teaching manuals) are hidden from students and guests at launch. Study guides for the visible classes stay available.

- To show them: sign in as director, open **Staff, What students see**, and press **Show** on "Ministry manuals and packets". Press **Hide** to hide them again.
- As director you always see the manuals, so you can keep editing and checking them while they are hidden.
- **Launch setup** hides the manuals again; **Show everything** shows them.
- In `js/config.js` the backup list `hiddenTracks` includes `'M'` for the manuals.

## v4.6: Install on a phone and offline lessons
- `manifest.webmanifest`, `sw.js` and the `img/icon-*.png` files make the site installable (Add to Home Screen) and let already-opened lessons work with a weak signal.
- Deploy as usual with `firebase deploy`. It must be served over https (Firebase Hosting does this).
- Every time you publish a new version, change `CACHE` at the top of `sw.js` (for example `bfm-academy-4.7`) so phones pick up the update.
- Sign-in and database calls are never cached. Progress saved while offline syncs when the phone is back online.
- iPhone: Share, then Add to Home Screen. Android and desktop Chrome: Settings in the Academy shows an Install app button.

## v4.6: Analytics (director only)
Staff portal, Analytics: enrollments and completions per class, active this week and this month, ministry training coverage, report status per ministry, a CSV download, and a short staff activity summary from the audit log. "Active" uses the last time a student's progress was saved, so a student who only reads without saving does not count.

## v5.1: Admin content editing
The Admin page now has Live activity, Announcements, Events and Edit content tabs. Edits to lessons, manuals and packets are saved to `pub/content` (readable by everyone, writable only by the director under the existing `pub` rules). The original text stays in the app, so "Restore original" always works. The Staff Portal keeps Overview, Students, Requests, Messages, Course activity, Analytics, Reports, Certificates, What students see and System.


## v5.5 changes

- **Assistant ministry reports need approval.** An Assistant Ministry Director sends a report for approval instead of sending it straight to the Academy. The report goes to the Ministry Director of the same ministry, who reads it and presses Approve and submit. It then counts as submitted. The Academy Director sees pending ones under Staff Portal > Reports > Waiting for a ministry director, and can approve on a ministry director's behalf. The approval passes through the director's open Academy (the same way shared reports already work), so it can take up to 15 seconds after the director's page is open.
- **Missed Discipleship lessons.** Open a student, scroll to Discipleship attendance, choose the lesson and press Mark as missed. The student sees a notice on the Discipleship class and the lesson. Press Made up to clear it.
- **Replies are signed.** Director replies to student messages end with the director's name and Academy Director.
- **Edit content shows the pages.** For manuals and packets, choose See the pages to read exactly what students see, with an Edit this section button on every page.
- **Everything resets when you leave a section**, on the director and the student side.
- **Catalog controls** lists Track 1, Track 2 and Track 3. **Access and security** is now in System.
- **Browse the Academy** on the sign-in screen opens guest mode.


## v5.7 changes (also includes the v5.6 work)
- Announcement and event rows: Archive (or Edit) plus a red X only.
- Edit content is now two panes: lessons and sections on the left, the editor on the right, with jump chips, draft protection and a visible save bar.
- Guided tour: docked card, gliding spotlight, progress dots, keyboard arrows.
- Formatting fixes: certificate form, Directors grid, date fields, empty states.
- Intro: no blank flash, no replay, quick fade out, plays once per visit, finished (no animation) on reload.
- Sign-in card never clips on short windows and has roomier fields.
- Reloading keeps you on the same page (address bar remembers it).
- Needs-attention rows, empty states and home announcements tidied.
- sw.js now fetches .js and .css fresh first.
