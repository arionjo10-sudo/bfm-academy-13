# Making messages, notifications and approvals work outside Claude

Inside Claude (the published link) the shared records are built in. In VS Code or on your own web hosting there is no shared place yet, so student messages, director notifications, approvals, grades, announcements and events only live in each person's own browser.

This guide connects the Academy to a **free Firebase Realtime Database** so every student's browser and the director's browser share the same records. It takes about 15 minutes and needs no coding.

## Before you start
- Students must reach the site over the internet. VS Code "Live Server" only runs on your own computer. To let others use it, put the folder on free hosting (Netlify Drop, GitHub Pages, Cloudflare Pages, or your church website host).
- The shared records need a Google account (for Firebase).

## Steps
1. Go to https://console.firebase.google.com and choose **Add project**. Name it `bfm-academy`. You can turn off Google Analytics.
2. **Authentication** > **Get started** > **Sign-in method**. Turn on **Email/Password**. You only need **Anonymous** if you set `studentAccounts:false`.
3. **Authentication** > **Users** > **Add user**. Use an email you control (it does not need to be a real inbox, for example `director@bfm-academy.org`) and a long password. This is the **shared records password** that directors type when they unlock the staff tools. Share it only with directors.
4. **Build** > **Realtime Database** > **Create database**. Pick the closest region and start in **locked mode**.
5. Open the **Rules** tab, paste the contents of `firebase-rules.json` from this folder, change `director@bfm-academy.org` to the email from step 3 (it appears 5 times). The rules also include a `state` section: leave it as is. It holds each student's saved progress and only that student can open it, and press **Publish**.
6. **Project settings** (gear icon) > **General** > **Your apps** > add a **Web app** (name it anything). Copy the `apiKey`. In **Realtime Database** copy the database URL at the top of the Data tab (it looks like `https://bfm-academy-default-rtdb.firebaseio.com`).
7. Open `js/config.js` in VS Code and fill in the three values:
   ```js
   window.BFM_CONFIG={
     apiKey:'AIza...your key...',
     databaseURL:'https://bfm-academy-default-rtdb.firebaseio.com',
     directorEmail:'director@bfm-academy.org',
     studentAccounts:true
   };
   ```
8. Save, then open `index.html` (or upload the folder to your hosting).

## Optional: Continue with Google
1. Firebase console > **Authentication** > **Sign-in method** > **Add new provider** > **Google** > **Enable**. Pick a support email and **Save**.
2. Open the Google provider again and expand **Web SDK configuration**. Copy the **Web client ID** (it ends in `.apps.googleusercontent.com`).
3. Paste it into `js/config.js` as `googleClientId:'...apps.googleusercontent.com'`.
4. Go to https://console.cloud.google.com, pick the same project, then **APIs & Services** > **Credentials** > the OAuth client named "Web client (auto created by Google Service)". Under **Authorized JavaScript origins** add your site address (for example `https://academy.bushwickfamcogop.org`) and, for testing, `http://localhost` and `http://localhost:5500` (or whatever port VS Code Live Server uses). Save. Changes can take a few minutes.
5. In Firebase > **Authentication** > **Settings** > **Authorized domains**, add your site's domain (`localhost` is already there).
6. Google sign-in does not work when you double-click `index.html` (a `file://` page). Use VS Code's Live Server extension or your real hosting.

How it behaves:
- A new Google user gets an Academy account, their Google name fills in their profile, and they go through the tour and the profile step like everyone else.
- If someone already made an Academy account with a password for that same Gmail address, Firebase decides what happens. With Firebase's default setting (one account per email) a Google sign-in for that address normally takes over the same account and the old password may stop working. If Firebase asks to confirm instead, the Academy tells the student to sign in with their email and password. Test this once with your own email before you announce it.

## How it works for people
- **Students** create an account with their email and a password, then log in on any device. Each one can only read and write their own record, and a full copy of their progress is saved to the account so it follows them.
- **Directors** unlock the staff tools with their personal access code and also type the shared records password. Without it the staff portal opens but shows no student data.
- Messages, requests and replies update within a few seconds (the app checks about every 6 seconds while the page is open).

## Good to know
- The Firebase `apiKey` is not a secret. The rules in `firebase-rules.json` are what keep student records private, so do not skip step 5.
- If a student clears their browser data or uses a new device, they log in and their progress loads from their account. If two devices are used at once, the one saved last wins.
- A student who forgets their password uses **Forgot your password?** on the sign-in screen and Firebase emails them a reset link (you can edit the email text under Authentication > Templates).
- Passwords are handled and scrambled by Firebase. They never appear in this site's files or in the Academy's records. Accounts use email and password only.
- Before this update, students were anonymous and their progress lives under a different ID. Start new accounts fresh, or have early testers re-enter their name.
- Records are stored as one text block per student, so only the Academy can read them. Delete a student from the staff portal to remove their shared record.
- This has been tested against a simulated Firebase, not against your real project. After setup, test with one student browser and one director browser (send a chat question, then reply from the Messages tab).
- If you change the director email later, update both `js/config.js` and the rules.


## Certificate registry (added in Round 1)

If you use the Firebase setup, `firebase-rules.json` now also has `cert` (students record their own certificate IDs) and `certok` (only the director writes; this is the confirmed registry). Paste the updated rules and change the director email in both new places. In the artifact version these are the database paths `cert` (read: view, write: interact) and `certok` (read: view, write: admin).


# Launch checklist: security, sign-in, hosting and backups (v4.7)

Everything below uses Firebase's free plan (Spark). Do the steps in order. Anything marked **(console)** is clicked in https://console.firebase.google.com. Use a **church-owned Google account** to own the project, not a personal one, so access is never lost when someone leaves. Add a second trusted person as an Owner under Project settings > Users and permissions.

## A. Let your website sign people in
1. **(console)** Authentication > **Settings** > **Authorized domains**. Add your live address, for example `academy.bushwickfamcogop.org`. `localhost` is already there for testing.
2. **(console)** Authentication > **Templates**. Open **Email address verification** and **Password reset**. Click the pencil icon and change the sender name to `BFM Academy`, and the subject and message to plain wording your members will trust. Save each one.
3. Sign-in emails come from `noreply@<your-project>.firebaseapp.com`. Tell students to check their spam folder the first time.

## B. Test the rules before launch
1. **(console)** Realtime Database > **Rules** and confirm the contents match `firebase-rules.json` with your real director email.
2. Click **Rules Playground** and run three tests. Each one should give the answer shown:
   - Read `/state/SOMEONE-ELSE` while signed in as a student: **denied**.
   - Read `/inbox` (the whole list) as a student: **denied**.
   - Read `/pub/announcements` signed out: **allowed**.
3. Run them again after every change to the rules.

## C. Protect it with App Check
App Check proves that requests come from your real website and not from someone using your copied Firebase key. It is optional and the Academy works with it left off. The code is already in `js/backend.js`. If App Check cannot start, the site simply keeps working without it.
1. Create a reCAPTCHA key at https://www.google.com/recaptcha/admin/create. Choose **reCAPTCHA v3**. Under Domains add your live domain (and `localhost` while testing). Copy the **site key** and the **secret key**.
2. **(console)** App Check > **Apps** > your web app > **reCAPTCHA** (v3). Paste the **secret key** and save.
3. Open `js/config.js` and fill in three values:
   ```js
   appCheckSiteKey:'6Lc...your reCAPTCHA site key...',
   appId:'1:123456789:web:abc123',      /* Project settings > General > Your apps > App ID */
   projectId:'bfm-academy',             /* Project settings > General > Project ID */
   ```
4. Deploy (section F), open the site, sign in, and use it for a few minutes.
5. **Monitor first.** **(console)** App Check > **APIs**. Look at **Authentication** and **Realtime Database**. You should see requests counted as **verified**. Leave enforcement OFF for about a week.
6. When almost every request shows as verified, click **Enforce** for Authentication. Do the same for Realtime Database only if its verified count is climbing. If the Realtime Database shows no verified requests, leave it unenforced. Your rules already protect it, and enforcing would lock students out.
7. If anything goes wrong after enforcing, click **Unenforce** in the same place. It takes effect within minutes.
Note: if the console only offers **reCAPTCHA Enterprise** and not v3, tell the person maintaining the Academy so the code can be switched. This has been tested against a simulated Firebase, not your real project.

## D. Email verification and password reset
- When someone creates an account, the Academy sends a verification email automatically. Under **Profile > Your account** they see "Verify your email" with **I verified it** and **Send the email again**. People who sign in with Google are verified already.
- Verification is a reminder, not a lock. Students can keep learning without it. The Academy Director sees "email verified" or "not verified yet" on each student's page.
- **Forgot your password?** on the sign-in screen sends a reset link. The Academy Director can also open a student (Staff > Students > the student) and press **Send password reset email**. The action is recorded in the activity log.
- A student can only reset a password at the email they signed up with.

## E. Backups (free)
Automatic backups need Firebase's paid plan, so on the free plan do this once a month:
1. Staff portal > **System** > download the records backup, and Staff > **Analytics** > **Download analytics (CSV)**.
2. **(console)** Realtime Database > Data tab > the three-dot menu > **Export JSON**.
3. Save the files in the church's Google Drive in a folder called `Academy backups`, named by month.
4. Once, restore a test copy into a second throwaway Firebase project to be sure the file works.

## F. Put the site online (Firebase Hosting, free)
1. Install Node.js (nodejs.org) on the computer you publish from.
2. Open a terminal in this folder and run: `npm install -g firebase-tools`, then `firebase login`.
3. Run `firebase use --add` and pick your project.
4. Run `firebase deploy`. This publishes the site, the install-to-phone files, and the database rules (`firebase-rules.json`) together.
5. Your site is live at `https://<project>.web.app`. Open it on a phone and check **Settings > Install on your phone**.
6. Every time you publish a new version, change `CACHE` at the top of `sw.js` (for example `bfm-academy-4.8`) so phones pick up the update.

## G. Your own web address (optional)
1. **(console)** Hosting > **Add custom domain** and type `academy.bushwickfamcogop.org`.
2. Firebase shows one or two DNS records. Add exactly those where the church's domain is managed. A subdomain costs nothing.
3. Wait up to a day. Firebase adds the https certificate on its own.
4. Add the new domain under Authentication > Authorized domains (step A1) and to the reCAPTCHA key (step C1).

## H. Free plan limits to watch
(From Firebase's published free limits at the time of writing. Check https://firebase.google.com/pricing for current numbers.)
- Realtime Database: about 100 people connected at the same moment, and monthly limits on stored and downloaded data. A church academy normally stays far under these. A big event where everyone signs in at once could reach the connection limit. If that happens, some people will see errors until the rush ends.
- Hosting: daily and monthly transfer limits for the site's files. After the first visit, phones keep the site's files on the device, which keeps this low.
- Firebase may email you if you get close to a limit.

## I. Launch-day checklist
- [ ] Authorized domain added (A1)
- [ ] Email templates edited (A2)
- [ ] Rules pasted with the real director email, and Rules Playground tests pass (B)
- [ ] `js/config.js` has apiKey, databaseURL, directorEmail (and the App Check values if used)
- [ ] `firebase deploy` finished without errors (F)
- [ ] Test: create a student account, receive the verification email, reset the password from the sign-in screen
- [ ] Test: director signs in, sees the student, sees Analytics numbers
- [ ] Test: install on a phone, then turn on airplane mode and open a lesson you already viewed
- [ ] First backup saved in Drive (E)
- [ ] After a week with App Check on monitor, decide on enforcing (C5-C6)
