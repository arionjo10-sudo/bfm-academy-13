# Help Desk (v5.8)

The Help Desk is part of js/app.js (search for "BFM Help Desk module"). It opens as its own page
from the **Help Desk** button in the top bar, or from the **Ministry** page card "Open the Help Desk".

Who sees what
- Academy director (admin mode): Home, New Request, All tickets, Approvals, Dashboard, Help articles, Recurring, Audit log
- Administrative, Deacon, Clergy, Pastor, First Lady: same as the director
- Ministry Director, Assistant Ministry Director, IT Support: Home, New Request, Team tickets, Dashboard, Help articles
- Ministry Volunteer and other members with a role: Home, New Request, My requests, Help articles
- Church Member (no role): no Help Desk

New role: **IT Support** (profile > Leadership role). It is not a ministry, so no ministry is required.
IT Support sees the IT & Technology team's tickets; directors see the Ministry Support team's tickets.
Tickets are saved in the shared database under hd/ (browser fallback when no database is connected).

v5.8 look and layout
- The Help Desk fills the full width and scrolls with the Academy page (no inner scroll box). The side menu stays put in the page.
- Colors: the Academy's black and gold, flat (no glass, glow, gradients, or floating motion). No dashed line or rounded edge around it.
- Fonts: Source Serif 4 for headings, Source Sans 3 for text.
- The name/role card at the bottom of the side menu is removed.
- Phones and iPads (1024px wide or less): a full-width Help Desk bottom bar with icons, spread evenly, sitting just above the Academy's bottom bar. Search has a magnifying-glass icon and opens a search box.
- Directors, assistant directors and IT Support see their ministry's tickets ("Youth", or "My ministries" when they serve in more than one, with a ministry filter). IT Support also sees IT & Technology tickets.
- The request form's ministry list matches the Academy's ministries.

Demo switch (show the Help Desk to guests, then hide it again)
- In js/config.js set  helpDeskDemo:'super'  and refresh. Everyone, guests included, now sees the Help Desk with the full director view.
  Use 'admin', 'leader' or 'member' to demo one of the other dashboards instead.
- When the demo is over set it back to  helpDeskDemo:''  and refresh. The Help Desk is hidden for guests again.
- Guest tickets are saved only in that browser (and clear with the browser's site data). Real members' tickets are unaffected.

How the files fit together (v5.8)
- js/helpdesk-frame.js  = the Help Desk page itself (one readable line per row). Loaded in index.html before js/app.js.
- js/app.js             = a short Help Desk block (roles, nav button, Ministry card) near the end, above render();fromHash();

Dropdown fix (v5.8)
- The "Class or track" and "Course" dropdowns in Edit content now use a roomy Academy-styled list (full width, wraps long names, never clipped, opens upward near the bottom of the screen, works with arrow keys, Enter, Escape and typing a letter).
- Code: the block that starts with "BFM dropdown" near the end of js/app.js.
