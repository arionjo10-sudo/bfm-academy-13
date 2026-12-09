/* Shared records settings. Leave empty to run the Academy on one device only.
   Fill in after following SETUP-SHARED-RECORDS.md (the values come from your Firebase project). */
   window.BFM_CONFIG={
      apiKey:'AIzaSyDKKLCl1NtSSbiwVT4vGoGI3b1lhzVYxdw',
      databaseURL:'https://bfm-academy-e88c6-default-rtdb.firebaseio.com',
      directorEmail:'director.bfmacademy@gmail.com',
      studentAccounts:true,   /* true = students sign up and log in with email + password. false = no accounts, device-only. */
       helpDeskDemo:'super',
      /* App Check (optional, see SETUP-SHARED-RECORDS.md step "Protect it with App Check"). Leave empty to keep it off. */
      appCheckSiteKey:'',     /* the reCAPTCHA v3 site key from the Google reCAPTCHA admin console */
      appId:'1:109906450220:web:6f6f4c9a9540e8260f3e89',/* Firebase > Project settings > Your apps > App ID, like 1:123456789:web:abc123 */
      projectId:'bfm-academy-e88c6', /* Firebase > Project settings > Project ID, like bfm-academy */
      googleClientId:'109906450220-8f4jiss54nudrpkm4qbav5t3q2ubs4hl.apps.googleusercontent.com',      /* optional: the Web client ID from Firebase > Authentication > Google. Shows "Continue with Google". */
      /* Classes and tracks hidden from students and guests until the directorchanges it in Staff > What students see.
         Ids: 'V' New Believers, 'N' New Members, 'B' Water Baptism, 'D' Discipleship, '1' Track 1, '2' Track 2, '3' Track 3, 'A' Track A, 'T' Teacher Certification, 'M' every ministry manual and packet.
         Once the directorsaves a choice in Staff > What students see, that choice wins over this line. */
      hiddenTracks:['1','2','3','A','T','M'],
      /* Ministry resources shown on each person's Ministry dashboard (videos, COGOP resources, any link).
         ministry: a manual key (youth, children, men, women, usher, nursery, communications, dance, worship, pastoral, admin, couples, clergy, ministers, deacon, cined, outreach, safety) or 'all'.
         type: 'Video', 'COGOP', or 'Link'. Example:
         {title:'Youth ministry training video',url:'https://www.youtube.com/watch?v=...',type:'Video',ministry:'youth',desc:'A short training from COGOP.'} */
      /* Opening screen video (optional). Put a short, muted, looping MP4 in the site folder (for example video/intro.mp4, under 8 MB) and write its path here. A poster image path is optional. Leave empty for the animated gold background. */
      introVideo:'',
      introPoster:'',
      resources:[]
    };
    
    
    
    