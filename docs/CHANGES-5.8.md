# BFM Academy v5.8 - everything added today

- Help Desk: its own page, opened from the top bar or the Ministry page. Roles, IT Support profile role, mobile bottom bar, ministry tickets, full-page scroll. See docs/HELPDESK.md.
- Help Desk demo switch: helpDeskDemo in js/config.js shows it to guests; set '' to hide it again.
- Help Desk files: js/helpdesk-frame.js (the page) is loaded before js/app.js in index.html.
- Edit content dropdowns: roomy themed list instead of the small browser popup.
- Academy Committee wording: staff sign-in now reads "Welcome back!", "Committee Access Code", "Password". Staff screens say Academy Committee. Requests, permissions, messages and help text now say "the Academy" so students never feel they must go to one person. "Academy Director" is kept only on the profile line, the reply signature, and certificate/transcript signatures.
- Email sending (main package only): functions/ folder + docs/SETUP-EMAIL.md, mail rules in firebase-rules.json, BFM_MAIL helper in js/app.js.
- Earlier today: intro plays once per tab, reload keeps the page, announcements on top of Home, sign-in roomy fields, empty states centered, approve/decline layout, v5.7 service worker (network-first for js/css).
- After uploading: hard refresh (Cmd+Shift+R). sw.js CACHE is bfm-academy-5.8.
