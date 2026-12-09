# Sending email from BFM Academy (Google Workspace)

Two addresses:
- academy@bushwickfamcogop.org  - the real inbox. People reply here.
- noreply@bushwickfamcogop.org  - the name automatic mail comes from. Replies are sent to academy@.

How it works: the Academy writes a message into the database (mail/...). A small Firebase function
(functions/index.js) sees it and sends it through Gmail. Nothing is sent from the browser, and no password is in the site files.

## One time setup

1. In the Google Workspace admin console, create the user academy@bushwickfamcogop.org.
2. Add noreply@bushwickfamcogop.org as an ALIAS of that user (Users > academy > Add alternate email).
3. Sign in to the academy@ mailbox in Gmail > Settings > Accounts > "Send mail as" and confirm noreply@ is listed there.
   (Gmail only lets the mailbox send as an address that is on this list.)
4. On academy@, turn on 2-Step Verification, then create an App password (Google Account > Security > App passwords). Copy the 16 characters.
5. Firebase needs the Blaze (pay as you go) plan to run functions. Email volume for a church is a few cents a month or free.
6. In a terminal, in this folder:
       npm install -g firebase-tools
       firebase login
       firebase use YOUR-PROJECT-ID
       cd functions && npm install && cd ..
       firebase functions:secrets:set GMAIL_APP_PASSWORD      (paste the app password)
       firebase deploy --only functions,database
7. Rules: firebase-rules.json now has a "mail" section. It uses the same director email as the other rules.
   Change director@bfm-academy.org to the director's real sign-in email if you have not already (same as SETUP-SHARED-RECORDS.md step 5).
8. Add js/app.js and the rest as usual (it already contains the mail queue).

## Try it
Sign in as the director, open the browser console (Cmd+Option+J on Mac) and run:

    BFM_MAIL.queue('your-own-email@gmail.com','Test','Hello from the Academy').then(console.log,console.error)

In a minute the email should arrive. In Firebase Console > Realtime Database > mail, the entry shows status "sent" or an "error" note.

Ready-made messages: BFM_MAIL.send('welcome' | 'registered' | 'certificate' | 'helpdesk', 'person@example.com', {name:'Maria', title:'New Believers Class'})

## Notes
- Only the signed-in director can write to mail/, so nobody else can use this to send mail.
- Gmail limits Workspace accounts to about 2,000 messages a day. Fine for a church.
- If the database is in a region other than us-central1, change `region` in functions/index.js to match.
- To change the sender names, set FROM_EMAIL, REPLY_EMAIL, SMTP_USER or FROM_NAME in functions/.env.
