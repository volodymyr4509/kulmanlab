export type PrivacyBlock =
  | { t: 'p'; html: string }
  | { t: 'ul'; items: string[] };
export type PrivacySection = { h: string; blocks: PrivacyBlock[] };
export type PrivacyContent = {
  title: string;
  desc: string;
  heading: string;
  updated: string;
  summaryHeading: string;
  summary: string[];
  sections: PrivacySection[];
};

// HTML in strings may use <a>, <strong>, <code> — styled by the privacy page wrapper.
export const privacyContent: Record<string, PrivacyContent> = {
  en: {
    title: 'Privacy Policy — KulmanLab',
    desc: 'How KulmanLab handles your data: drawings stay on your device, no accounts. Google Analytics for anonymous usage metrics; ads in the app via Google AdSense.',
    heading: 'Privacy Policy',
    updated: "Last updated: December 22, 2026",
    summaryHeading: 'The short version',
    summary: [
      'Your drawings are stored in your browser and stay on your device, unless you choose to save them to your own Google Drive. All your work belongs to you.',
      'There are no accounts, no sign-up, and no email. We do not know who you are.',
      'We use Google Analytics to count visits and understand which features are used. It never sees your drawing content. Cloudflare, which hosts the site and the app, also counts visits, without cookies.',
      "The app reports crashes and errors to Sentry so they can be fixed. Reports contain the error, the browser and the app version — never your drawings, file names, or anything that identifies you.",
      'The app is free and funded by ads (Google AdSense). Your drawings are never used for advertising, and we never sell your data.',
    ],
    sections: [
      {
        h: 'Your drawings stay on your device',
        blocks: [
          { t: 'p', html: "Everything you draw in KulmanLab CAD is saved to your browser's local storage (IndexedDB) on your own device. Drawings are never uploaded to any server of ours — they leave your device only if you save them to your own Google Drive, as described below. Once open, the app keeps working without an internet connection. You need a connection to open or reload it, and to use Google Drive." },
          { t: 'p', html: 'Because your files exist only in your browser, you are in full control of them. You can delete individual drawings from the <a href="/docs/commands/file-manager/">File Manager panel</a>, erase everything at once with the <a href="/docs/commands/wipestorage/">wipestorage</a> command, or clear the site data in your browser settings. We cannot access, restore, or delete your files for you — we never have them.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Saving to <strong>Google Drive</strong> is optional. If you choose Google Drive in Export Manager, the app saves that export to a KulmanLab folder in your own Google Drive. Nothing is sent to Google Drive unless you choose it, and the first time you do, Google asks you to sign in and allow access." },
          { t: 'p', html: "<strong>Sharing a drawing</strong> saves it to your KulmanLab folder and turns on Google's \"anyone with the link\" setting for that one file, so anyone you give the link to can open it, without a Google account. Opening the link reads the drawing from Google and saves a copy in the viewer's own browser; their changes never reach your file. The link holds only the file's ID, which analytics does not record. Turning link sharing off in the Share window, or deleting the file permanently from your Drive, stops the link from working." },
          { t: 'p', html: "<strong>Importing from Google Drive</strong> opens Google's own file picker, which shows only DXF and JSON files. The file you pick is downloaded once into your browser and opened there as a copy; the app never changes or deletes the file in your Drive." },
          { t: 'p', html: "The app asks Google only for the <code>drive.file</code> permission: it can see and change only the files it saves to your Drive itself and the files you pick for it in Google's file picker, never anything else in your Drive. Besides that access, it receives from Google only your account's email address, which it keeps in your browser to tell Google which account to use next time — it is never sent to us or anyone else. Files go directly between your browser and Google — they never pass through or stay on any server of ours — and nothing from your Drive is used for advertising or analytics." },
          { t: 'p', html: "The access Google grants lasts at most an hour. It is kept in your browser's local storage with that email address, so reloading the page or opening the app in another tab does not ask you again, and when it runs out the app asks Google for a new one. Clearing the site data in your browser removes both. You can remove KulmanLab's access at any time in your <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google Account settings</a>. Files already saved stay in your Drive, where you manage or delete them like any other file." },
          { t: 'p', html: "KulmanLab's use and transfer of information received from Google APIs to any other app will adhere to the <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, including the Limited Use requirements." },
        ],
      },
      {
        h: 'No accounts, no personal data',
        blocks: [
          { t: 'p', html: 'KulmanLab has no login, no registration, and no email collection. We do not collect your name, email address, or any other information that identifies you personally, and we have nothing to sell or share.' },
        ],
      },
      {
        h: 'Analytics',
        blocks: [
          { t: 'p', html: 'This website (kulmanlab.com) and the app (app.kulmanlab.com) use <strong>Google Analytics 4</strong> to collect anonymous usage metrics. This tells us things like how many people visit, which pages they read, what country they are in (approximate, derived from the IP address — Google Analytics 4 does not store IP addresses), and what browser and device type they use.' },
          { t: 'p', html: 'On the website we also record a few anonymous interaction events:' },
          { t: 'ul', items: [
            'clicks on "Launch App" and similar buttons,',
            'clicks on outbound links (the destination address of the link),',
            'how far down a page you scroll, and the interface language you use.',
          ] },
          { t: 'p', html: 'None of this includes your drawing content, file names, or anything you create in the app. Analytics data is processed by Google under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>.' },
          { t: 'p', html: 'Both also use <strong>Cloudflare Web Analytics</strong>, from the company that hosts them, to count visits and measure how fast pages load. It sets no cookies and never sees your drawings. This data is processed under the <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare Privacy Policy</a>.' },
        ],
      },
      {
        h: "Error reporting",
        blocks: [
          { t: 'p', html: "The app (app.kulmanlab.com) uses <strong>Sentry</strong> to find and fix bugs. When something in the app breaks, a report is sent to Sentry with the error message and stack trace, the app version, the website address it ran on, the browser, operating system and device type, and a short trail of the app's own actions leading up to the error (such as which button was clicked)." },
          { t: 'p', html: "Reports do not include your drawing content, file names, console output, cookies, request headers, page-address parameters, or any personal information — the app is configured not to collect them, and we use Sentry for errors only, with no performance tracing and no session recording. Each distinct error is reported at most once per visit, and at most ten per visit. Reports are stored on Sentry's servers in the United States and processed under the <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry Privacy Policy</a>. Content blockers that block sentry.io prevent reports from being sent, and the app works the same without them." },
        ],
      },
      {
        h: 'Advertising',
        blocks: [
          { t: 'p', html: 'The app (app.kulmanlab.com) is free to use and is funded by ads served through <strong>Google AdSense</strong>. This website (kulmanlab.com) does not show ads.' },
          { t: 'p', html: "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this or other websites. Google's use of advertising cookies enables it and its partners to show you ads based on your visits to the app and/or other sites on the Internet. Ads are selected by Google — they never see your drawing content, file names, or anything you create in the app." },
          { t: 'p', html: "You can opt out of personalized advertising in Google's <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">Ads Settings</a>, or opt out of third-party advertising cookies more broadly at <a href=\"https://www.aboutads.info/choices\" target=\"_blank\" rel=\"noopener\">aboutads.info</a> (or <a href=\"https://www.youronlinechoices.eu\" target=\"_blank\" rel=\"noopener\">youronlinechoices.eu</a> in Europe). How Google uses data from sites that show its ads is described at <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" rel=\"noopener\">policies.google.com/technologies/partner-sites</a>." },
        ],
      },
      {
        h: 'Cookies and local storage',
        blocks: [
          { t: 'p', html: 'Two kinds of cookies are used. Google Analytics sets <code>_ga</code> and <code>_ga_*</code> on both the website and the app — they contain a random identifier that distinguishes browsers so that repeat visits are not counted as new visitors, expire after up to two years, and cannot be used to identify you personally. In the app, Google AdSense and its advertising partners set additional advertising cookies to serve and measure ads, as described in the Advertising section above. There are no social-media cookies, and the website itself sets no advertising cookies.' },
          { t: 'p', html: "In addition, the website remembers your language preference and the app stores your drawings and undo history in browser local storage. This data never leaves your device. If you use Google Drive, the app also keeps Google's access and your Google account's email address in local storage, as described in the Google Drive section." },
        ],
      },
      {
        h: 'Your choices',
        blocks: [
          { t: 'p', html: 'If you prefer not to be counted in analytics, you can block the Google Analytics cookies in your browser, use a content blocker, or install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics opt-out add-on</a>. The website and the app work exactly the same without analytics.' },
          { t: 'p', html: 'For advertising, you can turn off ad personalization in <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Ads Settings</a> — you will still see ads in the app, but they will not be based on your interests or browsing history.' },
        ],
      },
      {
        h: 'Changes to this policy',
        blocks: [
          { t: 'p', html: 'If our data practices change — for example, if a new third-party service is added — this page will be updated and the date at the top revised.' },
        ],
      },
      {
        h: 'Contact',
        blocks: [
          { t: 'p', html: 'Questions about privacy? Open an issue on <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> or ask in the <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit community</a>.' },
        ],
      },
    ],
  },

  he: {
    title: 'מדיניות פרטיות — KulmanLab',
    desc: 'כיצד KulmanLab מטפל בנתונים שלכם: השרטוטים נשארים במכשיר שלכם, ללא חשבונות. Google Analytics למדדי שימוש אנונימיים; פרסומות באפליקציה דרך Google AdSense.',
    heading: 'מדיניות פרטיות',
    updated: "עודכן לאחרונה: 22 בדצמבר 2026",
    summaryHeading: 'הגרסה הקצרה',
    summary: [
      'השרטוטים שלכם נשמרים בדפדפן ונשארים במכשיר, אלא אם תבחרו לשמור אותם ב-Google Drive שלכם. כל העבודה שלכם שייכת לכם.',
      'אין חשבונות, אין הרשמה ואין דוא"ל. אנחנו לא יודעים מי אתם.',
      'אנחנו משתמשים ב-Google Analytics כדי לספור ביקורים ולהבין אילו תכונות בשימוש. הוא לעולם לא רואה את תוכן השרטוט שלכם. גם Cloudflare, שמארחת את האתר והאפליקציה, סופרת ביקורים, ללא קובצי Cookie.',
      "האפליקציה מדווחת על קריסות ושגיאות ל-Sentry כדי שאפשר יהיה לתקן אותן. הדיווחים כוללים את השגיאה, הדפדפן וגרסת האפליקציה — לעולם לא את השרטוטים שלך, שמות קבצים או משהו שמזהה אותך.",
      'האפליקציה חינמית וממומנת על ידי פרסומות (Google AdSense). השרטוטים שלכם לעולם לא משמשים לפרסום, ואנחנו לעולם לא מוכרים את הנתונים שלכם.',
    ],
    sections: [
      {
        h: 'השרטוטים שלכם נשארים במכשיר שלכם',
        blocks: [
          { t: 'p', html: 'כל מה ששרטטתם ב-KulmanLab CAD נשמר באחסון המקומי של הדפדפן שלכם (IndexedDB) על המכשיר שלכם. שרטוטים לעולם לא מועלים לשום שרת שלנו — הם יוצאים מהמכשיר רק אם תשמרו אותם ב-Google Drive שלכם, כמתואר בהמשך. לאחר שנפתחה, האפליקציה ממשיכה לפעול גם ללא חיבור לאינטרנט. נדרש חיבור כדי לפתוח או לטעון אותה מחדש וכדי להשתמש ב-Google Drive.' },
          { t: 'p', html: 'מכיוון שהקבצים שלכם קיימים רק בדפדפן שלכם, אתם בשליטה מלאה עליהם. תוכלו למחוק שרטוטים בודדים מ<a href="/he/docs/commands/file-manager/">פאנל הקבצים</a>, למחוק הכול בבת אחת עם הפקודה <a href="/he/docs/commands/wipestorage/">wipestorage</a>, או לנקות את נתוני האתר בהגדרות הדפדפן שלכם. אנחנו לא יכולים לגשת לקבצים שלכם, לשחזר אותם או למחוק אותם עבורכם — הם מעולם לא נמצאו אצלנו.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "השמירה ב-<strong>Google Drive</strong> היא אופציונלית. אם תבחרו ב-Google Drive במנהל הייצוא, האפליקציה תשמור את הייצוא בתיקיית KulmanLab ב-Google Drive שלכם. שום דבר לא נשלח ל-Google Drive אלא אם תבחרו בכך, ובפעם הראשונה Google תבקש מכם להתחבר ולאשר גישה." },
          { t: 'p', html: "<strong>שיתוף שרטוט</strong> שומר אותו בתיקיית KulmanLab ומפעיל עבור הקובץ הזה בלבד את ההגדרה של Google \"כל מי שיש לו את הקישור\", כך שכל מי שמקבל את הקישור יכול לפתוח אותו, גם בלי חשבון Google. פתיחת הקישור קוראת את השרטוט מ-Google ושומרת עותק בדפדפן של מי שפתח אותו; השינויים שלו לעולם לא מגיעים לקובץ שלכם. הקישור מכיל רק את מזהה הקובץ, והוא לא נרשם בניתוח הנתונים. כיבוי השיתוף בקישור בחלון השיתוף, או מחיקה לצמיתות של הקובץ מה-Drive שלכם, מפסיקים את פעולת הקישור." },
          { t: 'p', html: "<strong>ייבוא מ-Google Drive</strong> פותח את בוחר הקבצים של Google עצמה, שמציג רק קובצי DXF ו-JSON. הקובץ שבוחרים מורד פעם אחת לדפדפן ונפתח בו כעותק; האפליקציה לעולם לא משנה או מוחקת את הקובץ ב-Drive שלכם." },
          { t: 'p', html: "האפליקציה מבקשת מ-Google רק את ההרשאה <code>drive.file</code>: היא יכולה לראות ולשנות רק את הקבצים שהיא עצמה שומרת ב-Drive שלכם ואת הקבצים שבוחרים עבורה בבוחר הקבצים של Google, ואף פעם לא שום דבר אחר ב-Drive. מלבד הגישה הזו, היא מקבלת מ-Google רק את כתובת האימייל של החשבון, שנשמרת בדפדפן כדי לומר ל-Google באיזה חשבון להשתמש בפעם הבאה — היא לעולם לא נשלחת אלינו או לאף אחד אחר. הקבצים עוברים ישירות בין הדפדפן ל-Google — הם אף פעם לא עוברים דרך שרת שלנו ולא נשמרים בו — ושום דבר מה-Drive שלכם לא משמש לפרסום או לניתוח נתונים." },
          { t: 'p', html: "הגישה ש-Google מעניקה תקפה לשעה לכל היותר. היא נשמרת באחסון המקומי של הדפדפן יחד עם כתובת האימייל הזו, כך שטעינה מחדש של הדף או פתיחת האפליקציה בכרטיסייה אחרת לא מבקשות אותה שוב, וכשתוקפה פג האפליקציה מבקשת מ-Google גישה חדשה. ניקוי נתוני האתר בדפדפן מוחק את שתיהן. אפשר לבטל את הגישה של KulmanLab בכל עת ב<a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">הגדרות חשבון Google</a>. קבצים שכבר נשמרו נשארים ב-Drive שלכם, ושם אפשר לנהל או למחוק אותם כמו כל קובץ אחר." },
          { t: 'p', html: "השימוש של KulmanLab במידע שמתקבל מממשקי ה-API של Google והעברתו לכל אפליקציה אחרת יעמדו ב-<a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, כולל דרישות השימוש המוגבל (Limited Use)." },
        ],
      },
      {
        h: 'ללא חשבונות, ללא נתונים אישיים',
        blocks: [
          { t: 'p', html: 'ל-KulmanLab אין התחברות, אין הרשמה ואין איסוף דוא"ל. אנחנו לא אוספים את שמכם, כתובת הדוא"ל שלכם או כל מידע אחר המזהה אתכם באופן אישי, ואין לנו דבר למכור או לשתף.' },
        ],
      },
      {
        h: 'אנליטיקה',
        blocks: [
          { t: 'p', html: 'אתר זה (kulmanlab.com) והאפליקציה (app.kulmanlab.com) משתמשים ב<strong>Google Analytics 4</strong> לאיסוף מדדי שימוש אנונימיים. זה מספר לנו דברים כמו כמה אנשים מבקרים, אילו עמודים הם קוראים, באיזו מדינה הם נמצאים (משוער, נגזר מכתובת ה-IP — Google Analytics 4 אינו שומר כתובות IP), ובאיזה דפדפן וסוג מכשיר הם משתמשים.' },
          { t: 'p', html: 'באתר אנחנו גם רושמים כמה אירועי אינטראקציה אנונימיים:' },
          { t: 'ul', items: [
            'לחיצות על "פתיחת האפליקציה" וכפתורים דומים,',
            'לחיצות על קישורים יוצאים (כתובת היעד של הקישור),',
            'עד כמה גללתם בעמוד, ושפת הממשק שבה אתם משתמשים.',
          ] },
          { t: 'p', html: 'שום דבר מכל זה לא כולל את תוכן השרטוט שלכם, שמות הקבצים, או כל דבר שאתם יוצרים באפליקציה. נתוני האנליטיקה מעובדים על ידי Google בהתאם ל<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">מדיניות הפרטיות של Google</a>.' },
          { t: 'p', html: 'שניהם משתמשים גם ב-<strong>Cloudflare Web Analytics</strong>, של החברה שמארחת אותם, כדי לספור ביקורים ולמדוד את מהירות טעינת הדפים. השירות אינו שומר קובצי Cookie ולעולם אינו רואה את השרטוטים שלכם. נתונים אלה מעובדים בהתאם ל<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">מדיניות הפרטיות של Cloudflare</a>.' },
        ],
      },
      {
        h: "דיווח על שגיאות",
        blocks: [
          { t: 'p', html: "האפליקציה (app.kulmanlab.com) משתמשת ב-<strong>Sentry</strong> כדי לאתר ולתקן באגים. כשמשהו באפליקציה נשבר, נשלח ל-Sentry דיווח עם הודעת השגיאה ו-stack trace, גרסת האפליקציה, כתובת האתר שבו היא רצה, הדפדפן, מערכת ההפעלה וסוג המכשיר, ושובל קצר של פעולות האפליקציה שקדמו לשגיאה (למשל איזה כפתור נלחץ)." },
          { t: 'p', html: "הדיווחים אינם כוללים את תוכן השרטוטים, שמות קבצים, פלט קונסולה, עוגיות, כותרות בקשה, פרמטרים בכתובת העמוד או מידע אישי כלשהו — האפליקציה מוגדרת שלא לאסוף אותם, ואנו משתמשים ב-Sentry לשגיאות בלבד, ללא מעקב ביצועים וללא הקלטת הפעלה. כל שגיאה ייחודית מדווחת לכל היותר פעם אחת בכל ביקור, ולכל היותר עשר שגיאות בביקור. הדיווחים נשמרים בשרתי Sentry בארצות הברית ומעובדים בהתאם ל-<a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">מדיניות הפרטיות של Sentry</a>. חוסמי תוכן החוסמים את sentry.io מונעים שליחת דיווחים, והאפליקציה פועלת באותו אופן גם בלעדיהם." },
        ],
      },
      {
        h: 'פרסום',
        blocks: [
          { t: 'p', html: 'האפליקציה (app.kulmanlab.com) ניתנת לשימוש בחינם וממומנת על ידי פרסומות המוגשות דרך <strong>Google AdSense</strong>. אתר זה (kulmanlab.com) אינו מציג פרסומות.' },
          { t: 'p', html: 'ספקים חיצוניים, כולל Google, משתמשים בעוגיות כדי להגיש פרסומות בהתבסס על ביקורים קודמים שלכם באתר זה או באתרים אחרים. השימוש של Google בעוגיות פרסום מאפשר לה ולשותפיה להציג לכם פרסומות בהתבסס על הביקורים שלכם באפליקציה ו/או באתרים אחרים באינטרנט. הפרסומות נבחרות על ידי Google — הם לעולם לא רואים את תוכן השרטוט שלכם, שמות הקבצים, או כל דבר שאתם יוצרים באפליקציה.' },
          { t: 'p', html: 'תוכלו לבטל את ההסכמה לפרסום מותאם אישית ב<a href="https://adssettings.google.com" target="_blank" rel="noopener">הגדרות הפרסומות של Google</a>, או לבטל את ההסכמה לעוגיות פרסום של צד שלישי באופן רחב יותר ב<a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (או <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> באירופה). כיצד Google משתמשת בנתונים מאתרים המציגים את הפרסומות שלה מתואר ב<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'עוגיות ואחסון מקומי',
        blocks: [
          { t: 'p', html: 'נעשה שימוש בשני סוגי עוגיות. Google Analytics קובע <code>_ga</code> ו-<code>_ga_*</code> הן באתר והן באפליקציה — הן מכילות מזהה אקראי המבחין בין דפדפנים כך שביקורים חוזרים לא נספרים כמבקרים חדשים, פגות תוקף לאחר עד שנתיים, ולא ניתן להשתמש בהן כדי לזהות אתכם באופן אישי. באפליקציה, Google AdSense ושותפיה הפרסומיים קובעים עוגיות פרסום נוספות כדי להגיש ולמדוד פרסומות, כפי שתואר בסעיף הפרסום לעיל. אין עוגיות רשתות חברתיות, והאתר עצמו אינו קובע עוגיות פרסום.' },
          { t: 'p', html: "בנוסף, האתר זוכר את העדפת השפה שלכם והאפליקציה שומרת את השרטוטים והיסטוריית הביטול שלכם באחסון המקומי של הדפדפן. נתונים אלה לעולם לא עוזבים את המכשיר שלכם. מי שמשתמש ב-Google Drive — האפליקציה שומרת באחסון המקומי גם את הגישה של Google ואת כתובת האימייל של חשבון Google, כמתואר בסעיף Google Drive." },
        ],
      },
      {
        h: 'הבחירות שלכם',
        blocks: [
          { t: 'p', html: 'אם אתם מעדיפים שלא להיספר באנליטיקה, תוכלו לחסום את עוגיות Google Analytics בדפדפן שלכם, להשתמש בחוסם תוכן, או להתקין את <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">תוסף ההשבתה של Google Analytics</a>. האתר והאפליקציה פועלים באופן זהה לחלוטין ללא אנליטיקה.' },
          { t: 'p', html: 'לגבי פרסום, תוכלו לכבות התאמה אישית של פרסומות ב<a href="https://adssettings.google.com" target="_blank" rel="noopener">הגדרות הפרסומות של Google</a> — עדיין תראו פרסומות באפליקציה, אך הן לא יתבססו על תחומי העניין או היסטוריית הגלישה שלכם.' },
        ],
      },
      {
        h: 'שינויים במדיניות זו',
        blocks: [
          { t: 'p', html: 'אם נוהלי הנתונים שלנו ישתנו — לדוגמה, אם יתווסף שירות צד שלישי חדש — עמוד זה יעודכן והתאריך בראש העמוד יתוקן.' },
        ],
      },
      {
        h: 'יצירת קשר',
        blocks: [
          { t: 'p', html: 'שאלות לגבי פרטיות? פתחו issue ב<a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> או שאלו ב<a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">קהילת Reddit</a>.' },
        ],
      },
    ],
  },

  de: {
    title: 'Datenschutzerklärung — KulmanLab',
    desc: 'Wie KulmanLab mit Ihren Daten umgeht: Zeichnungen bleiben auf Ihrem Gerät, keine Konten. Google Analytics für anonyme Nutzungsmetriken; Werbung in der App über Google AdSense.',
    heading: 'Datenschutzerklärung',
    updated: "Zuletzt aktualisiert: 22. Dezember 2026",
    summaryHeading: 'Die Kurzfassung',
    summary: [
      'Ihre Zeichnungen werden in Ihrem Browser gespeichert und bleiben auf Ihrem Gerät, außer Sie speichern sie selbst in Ihrem eigenen Google Drive. Ihre gesamte Arbeit gehört Ihnen.',
      'Es gibt keine Konten, keine Registrierung und keine E-Mail. Wir wissen nicht, wer Sie sind.',
      'Wir verwenden Google Analytics, um Besuche zu zählen und zu verstehen, welche Funktionen genutzt werden. Ihre Zeichnungsinhalte sieht es nie. Auch Cloudflare, der Hoster von Website und App, zählt Besuche, ohne Cookies.',
      "Die App meldet Abstürze und Fehler an Sentry, damit sie behoben werden können. Berichte enthalten den Fehler, den Browser und die App-Version — niemals Ihre Zeichnungen, Dateinamen oder etwas, das Sie identifiziert.",
      'Die App ist kostenlos und wird durch Werbung finanziert (Google AdSense). Ihre Zeichnungen werden niemals für Werbung verwendet, und wir verkaufen niemals Ihre Daten.',
    ],
    sections: [
      {
        h: 'Ihre Zeichnungen bleiben auf Ihrem Gerät',
        blocks: [
          { t: 'p', html: 'Alles, was Sie in KulmanLab CAD zeichnen, wird im lokalen Speicher Ihres Browsers (IndexedDB) auf Ihrem eigenen Gerät gespeichert. Zeichnungen werden niemals auf einen unserer Server hochgeladen — sie verlassen Ihr Gerät nur, wenn Sie sie in Ihrem eigenen Google Drive speichern, wie unten beschrieben. Einmal geöffnet, funktioniert die App auch ohne Internetverbindung weiter. Zum Öffnen oder Neuladen und für Google Drive ist eine Verbindung nötig.' },
          { t: 'p', html: 'Da Ihre Dateien nur in Ihrem Browser existieren, haben Sie die volle Kontrolle über sie. Sie können einzelne Zeichnungen im <a href="/de/docs/commands/file-manager/">Dateien-Panel</a> löschen, mit dem Befehl <a href="/de/docs/commands/wipestorage/">wipestorage</a> alles auf einmal entfernen oder die Websitedaten in Ihren Browsereinstellungen löschen. Wir können nicht auf Ihre Dateien zugreifen, sie wiederherstellen oder für Sie löschen — wir haben sie nie.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Das Speichern in <strong>Google Drive</strong> ist optional. Wenn Sie im Exportmanager Google Drive wählen, speichert die App diesen Export in einem KulmanLab-Ordner in Ihrem eigenen Google Drive. Nichts wird an Google Drive gesendet, solange Sie es nicht wählen, und beim ersten Mal bittet Google Sie, sich anzumelden und den Zugriff zu erlauben." },
          { t: 'p', html: "<strong>Das Teilen einer Zeichnung</strong> speichert sie in Ihrem KulmanLab-Ordner und schaltet für genau diese Datei die Google-Einstellung „Jeder mit dem Link“ ein, sodass jeder, dem Sie den Link geben, sie öffnen kann – auch ohne Google-Konto. Beim Öffnen des Links wird die Zeichnung von Google gelesen und als Kopie im eigenen Browser des Betrachters gespeichert; dessen Änderungen erreichen Ihre Datei nie. Der Link enthält nur die ID der Datei, die von der Analyse nicht erfasst wird. Wenn Sie die Linkfreigabe im Fenster „Teilen“ ausschalten oder die Datei endgültig aus Ihrem Drive löschen, funktioniert der Link nicht mehr." },
          { t: 'p', html: "<strong>Der Import aus Google Drive</strong> öffnet Googles eigene Dateiauswahl, die nur DXF- und JSON-Dateien anzeigt. Die ausgewählte Datei wird einmal in Ihren Browser heruntergeladen und dort als Kopie geöffnet; die App ändert oder löscht die Datei in Ihrem Drive nie." },
          { t: 'p', html: "Die App bittet Google nur um die Berechtigung <code>drive.file</code>: Sie kann nur die Dateien sehen und ändern, die sie selbst in Ihrem Drive speichert, und die Dateien, die Sie ihr in Googles Dateiauswahl auswählen, niemals etwas anderes darin. Außer diesem Zugriff erhält sie von Google nur die E-Mail-Adresse Ihres Kontos, die sie in Ihrem Browser aufbewahrt, um Google beim nächsten Mal mitzuteilen, welches Konto verwendet werden soll – sie wird nie an uns oder an Dritte gesendet. Dateien gehen direkt zwischen Ihrem Browser und Google hin und her – sie laufen nie über einen unserer Server und werden dort nie gespeichert –, und nichts aus Ihrem Drive wird für Werbung oder Analysen verwendet." },
          { t: 'p', html: "Der von Google gewährte Zugriff gilt höchstens eine Stunde. Er wird zusammen mit dieser E-Mail-Adresse im lokalen Speicher Ihres Browsers aufbewahrt, sodass Sie beim Neuladen der Seite oder beim Öffnen der App in einem anderen Tab nicht erneut gefragt werden; läuft er ab, bittet die App Google um einen neuen. Wenn Sie die Websitedaten in Ihrem Browser löschen, werden beide entfernt. Sie können KulmanLab den Zugriff jederzeit in Ihren <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google-Kontoeinstellungen</a> entziehen. Bereits gespeicherte Dateien bleiben in Ihrem Drive, wo Sie sie wie jede andere Datei verwalten oder löschen." },
          { t: 'p', html: "Die Nutzung von Informationen, die KulmanLab über Google-APIs erhält, und ihre Übertragung an andere Apps erfolgen gemäß der <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use)." },
        ],
      },
      {
        h: 'Keine Konten, keine personenbezogenen Daten',
        blocks: [
          { t: 'p', html: 'KulmanLab hat kein Login, keine Registrierung und keine E-Mail-Erfassung. Wir erfassen weder Ihren Namen noch Ihre E-Mail-Adresse oder andere Informationen, die Sie persönlich identifizieren — und wir haben nichts zu verkaufen oder weiterzugeben.' },
        ],
      },
      {
        h: 'Analyse (Analytics)',
        blocks: [
          { t: 'p', html: 'Diese Website (kulmanlab.com) und die App (app.kulmanlab.com) verwenden <strong>Google Analytics 4</strong>, um anonyme Nutzungsmetriken zu erfassen. So erfahren wir z. B., wie viele Personen die Seite besuchen, welche Seiten sie lesen, aus welchem Land sie kommen (ungefähr, abgeleitet aus der IP-Adresse — Google Analytics 4 speichert keine IP-Adressen) und welchen Browser und Gerätetyp sie verwenden.' },
          { t: 'p', html: 'Auf der Website erfassen wir außerdem einige anonyme Interaktionsereignisse:' },
          { t: 'ul', items: [
            'Klicks auf „App starten" und ähnliche Schaltflächen,',
            'Klicks auf ausgehende Links (die Zieladresse des Links),',
            'wie weit Sie eine Seite nach unten scrollen und welche Oberflächensprache Sie verwenden.',
          ] },
          { t: 'p', html: 'Nichts davon umfasst Ihre Zeichnungsinhalte, Dateinamen oder irgendetwas, das Sie in der App erstellen. Analysedaten werden von Google gemäß der <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google-Datenschutzerklärung</a> verarbeitet.' },
          { t: 'p', html: 'Beide verwenden außerdem <strong>Cloudflare Web Analytics</strong> des Unternehmens, das sie hostet, um Besuche zu zählen und die Ladezeit der Seiten zu messen. Es setzt keine Cookies und sieht Ihre Zeichnungen nie. Diese Daten werden gemäß der <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Datenschutzerklärung von Cloudflare</a> verarbeitet.' },
        ],
      },
      {
        h: "Fehlerberichte",
        blocks: [
          { t: 'p', html: "Die App (app.kulmanlab.com) verwendet <strong>Sentry</strong>, um Fehler zu finden und zu beheben. Wenn in der App etwas schiefgeht, wird ein Bericht an Sentry gesendet — mit Fehlermeldung und Stack-Trace, App-Version, der Website-Adresse, auf der sie lief, Browser, Betriebssystem und Gerätetyp sowie einer kurzen Spur der App-eigenen Aktionen vor dem Fehler (zum Beispiel, welche Schaltfläche angeklickt wurde)." },
          { t: 'p', html: "Berichte enthalten weder den Inhalt Ihrer Zeichnungen noch Dateinamen, Konsolenausgaben, Cookies, Anfrage-Header, Parameter der Seitenadresse oder andere personenbezogene Daten — die App ist so konfiguriert, dass sie diese nicht erfasst, und wir nutzen Sentry ausschließlich für Fehler, ohne Performance-Tracing und ohne Sitzungsaufzeichnung. Jeder einzelne Fehler wird pro Besuch höchstens einmal gemeldet, insgesamt höchstens zehn pro Besuch. Die Berichte werden auf Sentrys Servern in den USA gespeichert und gemäß der <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung von Sentry</a> verarbeitet. Inhaltsblocker, die sentry.io blockieren, verhindern das Senden von Berichten; die App funktioniert ohne sie genauso." },
        ],
      },
      {
        h: 'Werbung',
        blocks: [
          { t: 'p', html: 'Die App (app.kulmanlab.com) ist kostenlos nutzbar und wird durch Anzeigen über <strong>Google AdSense</strong> finanziert. Diese Website (kulmanlab.com) zeigt keine Werbung.' },
          { t: 'p', html: 'Drittanbieter, einschließlich Google, verwenden Cookies, um Anzeigen auf Grundlage Ihrer früheren Besuche dieser oder anderer Websites zu schalten. Durch die Verwendung von Werbe-Cookies können Google und seine Partner Ihnen Anzeigen auf Grundlage Ihrer Besuche der App und/oder anderer Websites im Internet anzeigen. Die Anzeigen werden von Google ausgewählt — Ihre Zeichnungsinhalte, Dateinamen oder irgendetwas, das Sie in der App erstellen, sehen sie nie.' },
          { t: 'p', html: 'Sie können personalisierte Werbung in den <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google-Einstellungen für Werbung</a> deaktivieren oder Werbe-Cookies von Drittanbietern generell unter <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (bzw. <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> in Europa) ablehnen. Wie Google Daten von Websites verwendet, die seine Anzeigen zeigen, ist unter <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a> beschrieben.' },
        ],
      },
      {
        h: 'Cookies und lokaler Speicher',
        blocks: [
          { t: 'p', html: 'Es werden zwei Arten von Cookies verwendet. Google Analytics setzt <code>_ga</code> und <code>_ga_*</code> sowohl auf der Website als auch in der App — sie enthalten eine zufällige Kennung, die Browser unterscheidet, damit wiederholte Besuche nicht als neue Besucher gezählt werden. Sie laufen nach spätestens zwei Jahren ab und können nicht zu Ihrer persönlichen Identifizierung verwendet werden. In der App setzen Google AdSense und seine Werbepartner zusätzliche Werbe-Cookies zum Ausliefern und Messen von Anzeigen, wie im Abschnitt „Werbung" beschrieben. Es gibt keine Social-Media-Cookies, und die Website selbst setzt keine Werbe-Cookies.' },
          { t: 'p', html: "Darüber hinaus merkt sich die Website Ihre Spracheinstellung, und die App speichert Ihre Zeichnungen und den Rückgängig-Verlauf im lokalen Browserspeicher. Diese Daten verlassen niemals Ihr Gerät. Wenn Sie Google Drive nutzen, bewahrt die App dort außerdem den Google-Zugriff und die E-Mail-Adresse Ihres Google-Kontos auf, wie im Abschnitt Google Drive beschrieben." },
        ],
      },
      {
        h: 'Ihre Wahlmöglichkeiten',
        blocks: [
          { t: 'p', html: 'Wenn Sie nicht in der Analyse gezählt werden möchten, können Sie die Google-Analytics-Cookies in Ihrem Browser blockieren, einen Content-Blocker verwenden oder das <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Deaktivierungs-Add-on für Google Analytics</a> installieren. Website und App funktionieren ohne Analyse genau gleich.' },
          { t: 'p', html: 'Bei der Werbung können Sie die Personalisierung in den <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google-Einstellungen für Werbung</a> ausschalten — Sie sehen weiterhin Anzeigen in der App, aber sie basieren nicht auf Ihren Interessen oder Ihrem Browserverlauf.' },
        ],
      },
      {
        h: 'Änderungen an dieser Erklärung',
        blocks: [
          { t: 'p', html: 'Wenn sich unsere Datenpraktiken ändern — zum Beispiel wenn ein neuer Drittanbieterdienst hinzukommt — wird diese Seite aktualisiert und das Datum oben angepasst.' },
        ],
      },
      {
        h: 'Kontakt',
        blocks: [
          { t: 'p', html: 'Fragen zum Datenschutz? Öffnen Sie ein Issue auf <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> oder fragen Sie in der <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit-Community</a>.' },
        ],
      },
    ],
  },

  es: {
    title: 'Política de privacidad — KulmanLab',
    desc: 'Cómo KulmanLab trata tus datos: los dibujos permanecen en tu dispositivo, sin cuentas. Google Analytics para métricas de uso anónimas; anuncios en la app mediante Google AdSense.',
    heading: 'Política de privacidad',
    updated: "Última actualización: 22 de diciembre de 2026",
    summaryHeading: 'La versión corta',
    summary: [
      'Tus dibujos se guardan en tu navegador y se quedan en tu dispositivo, salvo que elijas guardarlos en tu propio Google Drive. Todo tu trabajo te pertenece.',
      'No hay cuentas, ni registro, ni correo electrónico. No sabemos quién eres.',
      'Usamos Google Analytics para contar visitas y entender qué funciones se usan. Nunca ve el contenido de tus dibujos. Cloudflare, que aloja el sitio y la app, también cuenta las visitas, sin cookies.',
      "La aplicación informa de bloqueos y errores a Sentry para poder corregirlos. Los informes contienen el error, el navegador y la versión de la aplicación — nunca sus dibujos, nombres de archivo ni nada que lo identifique.",
      'La app es gratuita y se financia con anuncios (Google AdSense). Tus dibujos nunca se usan para publicidad y nunca vendemos tus datos.',
    ],
    sections: [
      {
        h: 'Tus dibujos permanecen en tu dispositivo',
        blocks: [
          { t: 'p', html: 'Todo lo que dibujas en KulmanLab CAD se guarda en el almacenamiento local de tu navegador (IndexedDB), en tu propio dispositivo. Los dibujos nunca se suben a ningún servidor nuestro: solo salen de tu dispositivo si los guardas en tu propio Google Drive, como se describe más abajo. Una vez abierta, la app sigue funcionando sin conexión a internet. Necesitas conexión para abrirla o recargarla y para usar Google Drive.' },
          { t: 'p', html: 'Como tus archivos existen solo en tu navegador, tienes control total sobre ellos. Puedes eliminar dibujos individuales desde el <a href="/es/docs/commands/file-manager/">panel de Archivos</a>, borrarlo todo de una vez con el comando <a href="/es/docs/commands/wipestorage/">wipestorage</a>, o limpiar los datos del sitio en la configuración de tu navegador. No podemos acceder a tus archivos, restaurarlos ni eliminarlos por ti — nunca los tenemos.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Guardar en <strong>Google Drive</strong> es opcional. Si eliges Google Drive en el Gestor de exportación, la app guarda esa exportación en una carpeta KulmanLab de tu propio Google Drive. No se envía nada a Google Drive salvo que lo elijas, y la primera vez Google te pide iniciar sesión y permitir el acceso." },
          { t: 'p', html: "<strong>Compartir un dibujo</strong> lo guarda en tu carpeta KulmanLab y activa para ese único archivo la opción de Google \"Cualquier usuario que tenga el enlace\", de modo que cualquiera a quien des el enlace pueda abrirlo, sin cuenta de Google. Al abrir el enlace, el dibujo se lee desde Google y se guarda una copia en el propio navegador de quien lo abre; sus cambios nunca llegan a tu archivo. El enlace solo contiene el ID del archivo, que la analítica no registra. Si desactivas el enlace en la ventana Compartir, o eliminas el archivo definitivamente de tu Drive, el enlace deja de funcionar." },
          { t: 'p', html: "<strong>Importar desde Google Drive</strong> abre el propio selector de archivos de Google, que muestra solo archivos DXF y JSON. El archivo que eliges se descarga una vez en tu navegador y se abre allí como copia; la app nunca cambia ni elimina el archivo de tu Drive." },
          { t: 'p', html: "La app solo pide a Google el permiso <code>drive.file</code>: puede ver y cambiar únicamente los archivos que ella misma guarda en tu Drive y los que eliges para ella en el selector de archivos de Google, nunca nada más de tu Drive. Aparte de ese acceso, solo recibe de Google la dirección de correo de tu cuenta, que guarda en tu navegador para indicar a Google qué cuenta usar la próxima vez; nunca se envía a nosotros ni a nadie más. Los archivos van directamente entre tu navegador y Google —nunca pasan por ningún servidor nuestro ni se guardan en él— y nada de tu Drive se usa para publicidad ni análisis." },
          { t: 'p', html: "El acceso que concede Google dura como máximo una hora. Se guarda en el almacenamiento local de tu navegador junto con esa dirección de correo, así que recargar la página o abrir la app en otra pestaña no te lo vuelve a pedir, y cuando caduca la app pide a Google uno nuevo. Borrar los datos del sitio en tu navegador elimina ambos. Puedes retirar el acceso de KulmanLab en cualquier momento en la <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">configuración de tu cuenta de Google</a>. Los archivos ya guardados siguen en tu Drive, donde los gestionas o eliminas como cualquier otro archivo." },
          { t: 'p', html: "El uso y la transferencia a cualquier otra app de la información que KulmanLab recibe de las API de Google se ajustarán a la <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, incluidos los requisitos de uso limitado (Limited Use)." },
        ],
      },
      {
        h: 'Sin cuentas, sin datos personales',
        blocks: [
          { t: 'p', html: 'KulmanLab no tiene inicio de sesión, ni registro, ni recopilación de correos electrónicos. No recopilamos tu nombre, tu dirección de correo ni ninguna otra información que te identifique personalmente, y no tenemos nada que vender ni compartir.' },
        ],
      },
      {
        h: 'Analítica',
        blocks: [
          { t: 'p', html: 'Este sitio web (kulmanlab.com) y la app (app.kulmanlab.com) usan <strong>Google Analytics 4</strong> para recopilar métricas de uso anónimas. Esto nos dice, por ejemplo, cuántas personas nos visitan, qué páginas leen, en qué país están (aproximado, derivado de la dirección IP — Google Analytics 4 no almacena direcciones IP) y qué navegador y tipo de dispositivo usan.' },
          { t: 'p', html: 'En el sitio web también registramos algunos eventos de interacción anónimos:' },
          { t: 'ul', items: [
            'clics en «Abrir la app» y botones similares,',
            'clics en enlaces salientes (la dirección de destino del enlace),',
            'hasta dónde te desplazas en una página y el idioma de la interfaz que usas.',
          ] },
          { t: 'p', html: 'Nada de esto incluye el contenido de tus dibujos, los nombres de archivo ni nada de lo que crees en la app. Los datos analíticos los procesa Google conforme a la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de privacidad de Google</a>.' },
          { t: 'p', html: 'Ambos usan también <strong>Cloudflare Web Analytics</strong>, de la empresa que los aloja, para contar visitas y medir la velocidad de carga de las páginas. No instala cookies y nunca ve tus dibujos. Estos datos se tratan según la <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Política de privacidad de Cloudflare</a>.' },
        ],
      },
      {
        h: "Informes de errores",
        blocks: [
          { t: 'p', html: "La aplicación (app.kulmanlab.com) usa <strong>Sentry</strong> para encontrar y corregir fallos. Cuando algo en la aplicación falla, se envía a Sentry un informe con el mensaje de error y la traza de pila, la versión de la aplicación, la dirección del sitio web donde se ejecutaba, el navegador, el sistema operativo y el tipo de dispositivo, y un breve rastro de las acciones de la propia aplicación previas al error (por ejemplo, qué botón se pulsó)." },
          { t: 'p', html: "Los informes no incluyen el contenido de sus dibujos, nombres de archivo, salida de consola, cookies, cabeceras de solicitud, parámetros de la dirección de la página ni ningún dato personal: la aplicación está configurada para no recopilarlos, y usamos Sentry solo para errores, sin trazado de rendimiento ni grabación de sesiones. Cada error distinto se notifica como máximo una vez por visita, y un máximo de diez por visita. Los informes se almacenan en los servidores de Sentry en Estados Unidos y se tratan conforme a la <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Política de privacidad de Sentry</a>. Los bloqueadores de contenido que bloquean sentry.io impiden que se envíen los informes, y la aplicación funciona igual sin ellos." },
        ],
      },
      {
        h: 'Publicidad',
        blocks: [
          { t: 'p', html: 'La app (app.kulmanlab.com) es de uso gratuito y se financia con anuncios servidos a través de <strong>Google AdSense</strong>. Este sitio web (kulmanlab.com) no muestra anuncios.' },
          { t: 'p', html: 'Proveedores externos, incluido Google, usan cookies para mostrar anuncios basados en tus visitas anteriores a este u otros sitios web. El uso de cookies publicitarias por parte de Google le permite a él y a sus socios mostrarte anuncios basados en tus visitas a la app y/u otros sitios de Internet. Los anuncios los selecciona Google — nunca ven el contenido de tus dibujos, los nombres de archivo ni nada de lo que crees en la app.' },
          { t: 'p', html: 'Puedes desactivar la publicidad personalizada en la <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configuración de anuncios de Google</a>, o rechazar las cookies publicitarias de terceros de forma más amplia en <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (o <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> en Europa). Cómo usa Google los datos de los sitios que muestran sus anuncios se describe en <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies y almacenamiento local',
        blocks: [
          { t: 'p', html: 'Se usan dos tipos de cookies. Google Analytics establece <code>_ga</code> y <code>_ga_*</code> tanto en el sitio web como en la app — contienen un identificador aleatorio que distingue navegadores para que las visitas repetidas no se cuenten como visitantes nuevos, caducan como máximo a los dos años y no pueden usarse para identificarte personalmente. En la app, Google AdSense y sus socios publicitarios establecen cookies publicitarias adicionales para servir y medir anuncios, como se describe en la sección Publicidad. No hay cookies de redes sociales, y el sitio web en sí no establece cookies publicitarias.' },
          { t: 'p', html: "Además, el sitio web recuerda tu preferencia de idioma y la app guarda tus dibujos y el historial de deshacer en el almacenamiento local del navegador. Estos datos nunca salen de tu dispositivo. Si usas Google Drive, la app también guarda allí el acceso de Google y la dirección de correo de tu cuenta de Google, como se describe en la sección Google Drive." },
        ],
      },
      {
        h: 'Tus opciones',
        blocks: [
          { t: 'p', html: 'Si prefieres no ser contado en la analítica, puedes bloquear las cookies de Google Analytics en tu navegador, usar un bloqueador de contenido o instalar el <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">complemento de inhabilitación de Google Analytics</a>. El sitio web y la app funcionan exactamente igual sin analítica.' },
          { t: 'p', html: 'En cuanto a la publicidad, puedes desactivar la personalización de anuncios en la <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configuración de anuncios de Google</a> — seguirás viendo anuncios en la app, pero no se basarán en tus intereses ni en tu historial de navegación.' },
        ],
      },
      {
        h: 'Cambios en esta política',
        blocks: [
          { t: 'p', html: 'Si nuestras prácticas de datos cambian — por ejemplo, si se añade un nuevo servicio de terceros — esta página se actualizará y se revisará la fecha de arriba.' },
        ],
      },
      {
        h: 'Contacto',
        blocks: [
          { t: 'p', html: '¿Preguntas sobre privacidad? Abre un issue en <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> o pregunta en la <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">comunidad de Reddit</a>.' },
        ],
      },
    ],
  },

  fr: {
    title: 'Politique de confidentialité — KulmanLab',
    desc: "Comment KulmanLab traite vos données : les dessins restent sur votre appareil, aucun compte. Google Analytics pour des statistiques anonymes ; publicités dans l'app via Google AdSense.",
    heading: 'Politique de confidentialité',
    updated: "Dernière mise à jour : 22 décembre 2026",
    summaryHeading: 'La version courte',
    summary: [
      'Vos dessins sont stockés dans votre navigateur et restent sur votre appareil, sauf si vous choisissez de les enregistrer dans votre propre Google Drive. Tout votre travail vous appartient.',
      "Il n'y a ni compte, ni inscription, ni e-mail. Nous ne savons pas qui vous êtes.",
      "Nous utilisons Google Analytics pour compter les visites et comprendre quelles fonctionnalités sont utilisées. Il ne voit jamais le contenu de vos dessins. Cloudflare, qui héberge le site et l'app, compte aussi les visites, sans cookies.",
      "L'application signale les plantages et les erreurs à Sentry afin de pouvoir les corriger. Les rapports contiennent l'erreur, le navigateur et la version de l'application — jamais vos dessins, noms de fichiers ni rien qui vous identifie.",
      "L'app est gratuite et financée par la publicité (Google AdSense). Vos dessins ne sont jamais utilisés à des fins publicitaires, et nous ne vendons jamais vos données.",
    ],
    sections: [
      {
        h: 'Vos dessins restent sur votre appareil',
        blocks: [
          { t: 'p', html: "Tout ce que vous dessinez dans KulmanLab CAD est enregistré dans le stockage local de votre navigateur (IndexedDB), sur votre propre appareil. Les dessins ne sont jamais téléversés sur un de nos serveurs — ils ne quittent votre appareil que si vous les enregistrez dans votre propre Google Drive, comme décrit plus bas. Une fois ouverte, l'application continue de fonctionner sans connexion internet. Il faut une connexion pour l'ouvrir ou la recharger, et pour utiliser Google Drive." },
          { t: 'p', html: 'Comme vos fichiers n\'existent que dans votre navigateur, vous en avez le contrôle total. Vous pouvez supprimer des dessins individuellement depuis le <a href="/fr/docs/commands/file-manager/">panneau Fichiers</a>, tout effacer d\'un coup avec la commande <a href="/fr/docs/commands/wipestorage/">wipestorage</a>, ou vider les données du site dans les réglages de votre navigateur. Nous ne pouvons ni accéder à vos fichiers, ni les restaurer, ni les supprimer à votre place — nous ne les avons jamais.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "L'enregistrement dans <strong>Google Drive</strong> est facultatif. Si vous choisissez Google Drive dans le gestionnaire d'export, l'app enregistre cet export dans un dossier KulmanLab de votre propre Google Drive. Rien n'est envoyé à Google Drive si vous ne le choisissez pas, et la première fois, Google vous demande de vous connecter et d'autoriser l'accès." },
          { t: 'p', html: "<strong>Partager un dessin</strong> l'enregistre dans votre dossier KulmanLab et active pour ce seul fichier le réglage Google « Tous les utilisateurs disposant du lien », si bien que toute personne à qui vous donnez le lien peut l'ouvrir, sans compte Google. À l'ouverture du lien, le dessin est lu depuis Google et une copie est enregistrée dans le navigateur de la personne qui l'ouvre ; ses modifications n'atteignent jamais votre fichier. Le lien ne contient que l'identifiant du fichier, que les statistiques n'enregistrent pas. Désactiver le partage par lien dans la fenêtre Partager, ou supprimer définitivement le fichier de votre Drive, rend le lien inutilisable." },
          { t: 'p', html: "<strong>Importer depuis Google Drive</strong> ouvre le sélecteur de fichiers de Google lui-même, qui n'affiche que les fichiers DXF et JSON. Le fichier choisi est téléchargé une fois dans votre navigateur et ouvert comme une copie ; l'app ne modifie ni ne supprime jamais le fichier dans votre Drive." },
          { t: 'p', html: "L'app ne demande à Google que l'autorisation <code>drive.file</code> : elle ne peut voir et modifier que les fichiers qu'elle enregistre elle-même dans votre Drive et ceux que vous choisissez pour elle dans le sélecteur de fichiers de Google, jamais le reste de votre Drive. En dehors de cet accès, elle ne reçoit de Google que l'adresse e-mail de votre compte, qu'elle conserve dans votre navigateur pour indiquer à Google quel compte utiliser la fois suivante — elle n'est jamais envoyée ni à nous ni à qui que ce soit. Les fichiers circulent directement entre votre navigateur et Google — ils ne passent jamais par un de nos serveurs et n'y sont jamais stockés — et rien de votre Drive n'est utilisé pour la publicité ou les statistiques." },
          { t: 'p', html: "L'accès accordé par Google dure au plus une heure. Il est conservé dans le stockage local de votre navigateur avec cette adresse e-mail : recharger la page ou ouvrir l'app dans un autre onglet ne le redemande donc pas, et quand il expire, l'app en demande un nouveau à Google. Effacer les données du site dans votre navigateur supprime les deux. Vous pouvez retirer l'accès de KulmanLab à tout moment dans les <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">paramètres de votre compte Google</a>. Les fichiers déjà enregistrés restent dans votre Drive, où vous les gérez ou les supprimez comme n'importe quel autre fichier." },
          { t: 'p', html: "L'utilisation et le transfert vers toute autre app des informations que KulmanLab reçoit des API Google respecteront la <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, y compris les exigences d'utilisation limitée (Limited Use)." },
        ],
      },
      {
        h: 'Pas de compte, pas de données personnelles',
        blocks: [
          { t: 'p', html: "KulmanLab n'a ni connexion, ni inscription, ni collecte d'e-mails. Nous ne collectons ni votre nom, ni votre adresse e-mail, ni aucune autre information permettant de vous identifier personnellement — et nous n'avons rien à vendre ni à partager." },
        ],
      },
      {
        h: 'Statistiques',
        blocks: [
          { t: 'p', html: "Ce site web (kulmanlab.com) et l'app (app.kulmanlab.com) utilisent <strong>Google Analytics 4</strong> pour collecter des statistiques d'utilisation anonymes. Cela nous indique par exemple combien de personnes nous visitent, quelles pages elles lisent, dans quel pays elles se trouvent (approximatif, déduit de l'adresse IP — Google Analytics 4 ne stocke pas les adresses IP), et quel navigateur et type d'appareil elles utilisent." },
          { t: 'p', html: "Sur le site web, nous enregistrons aussi quelques événements d'interaction anonymes :" },
          { t: 'ul', items: [
            'les clics sur « Lancer l\'app » et les boutons similaires,',
            "les clics sur les liens sortants (l'adresse de destination du lien),",
            "jusqu'où vous faites défiler une page, et la langue d'interface que vous utilisez.",
          ] },
          { t: 'p', html: 'Rien de tout cela n\'inclut le contenu de vos dessins, les noms de fichiers ni quoi que ce soit que vous créez dans l\'app. Les données statistiques sont traitées par Google conformément aux <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Règles de confidentialité de Google</a>.' },
          { t: 'p', html: "Tous deux utilisent aussi <strong>Cloudflare Web Analytics</strong>, de l'entreprise qui les héberge, pour compter les visites et mesurer la vitesse de chargement des pages. Il ne dépose aucun cookie et ne voit jamais vos dessins. Ces données sont traitées selon la <a href=\"https://www.cloudflare.com/privacypolicy/\" target=\"_blank\" rel=\"noopener\">politique de confidentialité de Cloudflare</a>." },
        ],
      },
      {
        h: "Rapports d'erreurs",
        blocks: [
          { t: 'p', html: "L'application (app.kulmanlab.com) utilise <strong>Sentry</strong> pour trouver et corriger les bogues. Lorsqu'un élément de l'application plante, un rapport est envoyé à Sentry avec le message d'erreur et la trace d'appels, la version de l'application, l'adresse du site sur lequel elle s'exécutait, le navigateur, le système d'exploitation et le type d'appareil, ainsi qu'une courte trace des actions de l'application précédant l'erreur (par exemple, quel bouton a été cliqué)." },
          { t: 'p', html: "Les rapports n'incluent ni le contenu de vos dessins, ni les noms de fichiers, ni la sortie de la console, ni les cookies, ni les en-têtes de requête, ni les paramètres de l'adresse de la page, ni aucune information personnelle — l'application est configurée pour ne pas les collecter, et nous n'utilisons Sentry que pour les erreurs, sans suivi des performances ni enregistrement de session. Chaque erreur distincte n'est signalée qu'une fois par visite, et dix au maximum par visite. Les rapports sont stockés sur les serveurs de Sentry aux États-Unis et traités conformément à la <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">politique de confidentialité de Sentry</a>. Les bloqueurs de contenu qui bloquent sentry.io empêchent l'envoi des rapports, et l'application fonctionne de la même façon sans eux." },
        ],
      },
      {
        h: 'Publicité',
        blocks: [
          { t: 'p', html: "L'app (app.kulmanlab.com) est gratuite et financée par des annonces diffusées via <strong>Google AdSense</strong>. Ce site web (kulmanlab.com) n'affiche pas de publicité." },
          { t: 'p', html: "Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites antérieures sur ce site ou d'autres sites web. L'utilisation de cookies publicitaires permet à Google et à ses partenaires de vous montrer des annonces en fonction de vos visites sur l'app et/ou d'autres sites Internet. Les annonces sont sélectionnées par Google — elles ne voient jamais le contenu de vos dessins, les noms de fichiers ni quoi que ce soit que vous créez dans l'app." },
          { t: 'p', html: 'Vous pouvez désactiver la publicité personnalisée dans les <a href="https://adssettings.google.com" target="_blank" rel="noopener">Paramètres des annonces de Google</a>, ou refuser plus largement les cookies publicitaires tiers sur <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (ou <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> en Europe). La façon dont Google utilise les données des sites qui affichent ses annonces est décrite sur <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies et stockage local',
        blocks: [
          { t: 'p', html: "Deux types de cookies sont utilisés. Google Analytics dépose <code>_ga</code> et <code>_ga_*</code> sur le site web comme dans l'app — ils contiennent un identifiant aléatoire qui distingue les navigateurs afin que les visites répétées ne soient pas comptées comme de nouveaux visiteurs ; ils expirent au bout de deux ans maximum et ne peuvent pas servir à vous identifier personnellement. Dans l'app, Google AdSense et ses partenaires publicitaires déposent des cookies publicitaires supplémentaires pour diffuser et mesurer les annonces, comme décrit dans la section Publicité ci-dessus. Il n'y a pas de cookies de réseaux sociaux, et le site web lui-même ne dépose aucun cookie publicitaire." },
          { t: 'p', html: "En outre, le site web mémorise votre préférence de langue et l'app stocke vos dessins et l'historique d'annulation dans le stockage local du navigateur. Ces données ne quittent jamais votre appareil. Si vous utilisez Google Drive, l'app y conserve aussi l'accès Google et l'adresse e-mail de votre compte Google, comme décrit dans la section Google Drive." },
        ],
      },
      {
        h: 'Vos choix',
        blocks: [
          { t: 'p', html: "Si vous préférez ne pas être compté dans les statistiques, vous pouvez bloquer les cookies Google Analytics dans votre navigateur, utiliser un bloqueur de contenu, ou installer le <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">module de désactivation de Google Analytics</a>. Le site web et l'app fonctionnent exactement pareil sans statistiques." },
          { t: 'p', html: "Pour la publicité, vous pouvez désactiver la personnalisation des annonces dans les <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">Paramètres des annonces de Google</a> — vous verrez toujours des annonces dans l'app, mais elles ne seront pas basées sur vos centres d'intérêt ni votre historique de navigation." },
        ],
      },
      {
        h: 'Modifications de cette politique',
        blocks: [
          { t: 'p', html: "Si nos pratiques en matière de données changent — par exemple si un nouveau service tiers est ajouté — cette page sera mise à jour et la date en haut sera révisée." },
        ],
      },
      {
        h: 'Contact',
        blocks: [
          { t: 'p', html: 'Des questions sur la confidentialité ? Ouvrez un ticket sur <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> ou demandez à la <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">communauté Reddit</a>.' },
        ],
      },
    ],
  },

  it: {
    title: 'Informativa sulla privacy — KulmanLab',
    desc: "Come KulmanLab gestisce i tuoi dati: i disegni restano sul tuo dispositivo, nessun account. Google Analytics per metriche d'uso anonime; annunci nell'app tramite Google AdSense.",
    heading: 'Informativa sulla privacy',
    updated: "Ultimo aggiornamento: 22 dicembre 2026",
    summaryHeading: 'La versione breve',
    summary: [
      'I tuoi disegni sono salvati nel tuo browser e restano sul tuo dispositivo, a meno che tu non scelga di salvarli nel tuo Google Drive. Tutto il tuo lavoro appartiene a te.',
      'Non ci sono account, registrazioni né e-mail. Non sappiamo chi sei.',
      "Usiamo Google Analytics per contare le visite e capire quali funzioni vengono usate. Non vede mai il contenuto dei tuoi disegni. Anche Cloudflare, che ospita il sito e l'app, conta le visite, senza cookie.",
      "L'app segnala arresti anomali ed errori a Sentry per poterli correggere. I rapporti contengono l'errore, il browser e la versione dell'app — mai i tuoi disegni, i nomi dei file o qualcosa che ti identifichi.",
      "L'app è gratuita e finanziata dalla pubblicità (Google AdSense). I tuoi disegni non vengono mai usati per la pubblicità e non vendiamo mai i tuoi dati.",
    ],
    sections: [
      {
        h: 'I tuoi disegni restano sul tuo dispositivo',
        blocks: [
          { t: 'p', html: "Tutto ciò che disegni in KulmanLab CAD viene salvato nella memoria locale del tuo browser (IndexedDB), sul tuo dispositivo. I disegni non vengono mai caricati su alcun nostro server — lasciano il tuo dispositivo solo se li salvi nel tuo Google Drive, come descritto più avanti. Una volta aperta, l'app continua a funzionare senza connessione internet. Serve una connessione per aprirla o ricaricarla e per usare Google Drive." },
          { t: 'p', html: 'Poiché i tuoi file esistono solo nel tuo browser, ne hai il pieno controllo. Puoi eliminare i singoli disegni dal <a href="/it/docs/commands/file-manager/">pannello File</a>, cancellare tutto in una volta con il comando <a href="/it/docs/commands/wipestorage/">wipestorage</a>, oppure cancellare i dati del sito nelle impostazioni del browser. Non possiamo accedere ai tuoi file, ripristinarli o eliminarli per te — non li abbiamo mai.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Il salvataggio su <strong>Google Drive</strong> è facoltativo. Se scegli Google Drive nel Gestore esportazione, l'app salva quell'esportazione in una cartella KulmanLab del tuo Google Drive. Nulla viene inviato a Google Drive se non lo scegli, e la prima volta Google ti chiede di accedere e di consentire l'accesso." },
          { t: 'p', html: "<strong>Condividere un disegno</strong> lo salva nella tua cartella KulmanLab e attiva per quel solo file l'impostazione di Google \"Chiunque abbia il link\", così chiunque riceva il link può aprirlo, anche senza un account Google. Aprendo il link, il disegno viene letto da Google e una copia viene salvata nel browser di chi lo apre; le sue modifiche non arrivano mai al tuo file. Il link contiene solo l'ID del file, che le statistiche non registrano. Disattivando la condivisione tramite link nella finestra Condividi, o eliminando definitivamente il file dal tuo Drive, il link smette di funzionare." },
          { t: 'p', html: "<strong>Importare da Google Drive</strong> apre il selettore di file di Google stesso, che mostra solo file DXF e JSON. Il file scelto viene scaricato una volta nel tuo browser e aperto lì come copia; l'app non modifica né elimina mai il file nel tuo Drive." },
          { t: 'p', html: "L'app chiede a Google solo l'autorizzazione <code>drive.file</code>: può vedere e modificare solo i file che salva essa stessa nel tuo Drive e quelli che scegli per lei nel selettore di file di Google, mai nient'altro del tuo Drive. Oltre a questo accesso, riceve da Google solo l'indirizzo email del tuo account, che conserva nel tuo browser per indicare a Google quale account usare la volta successiva: non viene mai inviato a noi né ad altri. I file passano direttamente tra il tuo browser e Google — non passano mai da nessun nostro server né vi restano — e nulla del tuo Drive viene usato per pubblicità o statistiche." },
          { t: 'p', html: "L'accesso concesso da Google dura al massimo un'ora. Viene conservato nella memoria locale del tuo browser insieme a quell'indirizzo email, così ricaricare la pagina o aprire l'app in un'altra scheda non lo richiede di nuovo, e quando scade l'app ne chiede uno nuovo a Google. Cancellare i dati del sito nel browser li rimuove entrambi. Puoi revocare l'accesso di KulmanLab in qualsiasi momento nelle <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">impostazioni del tuo account Google</a>. I file già salvati restano nel tuo Drive, dove li gestisci o li elimini come qualsiasi altro file." },
          { t: 'p', html: "L'uso e il trasferimento ad altre app delle informazioni che KulmanLab riceve dalle API di Google rispetteranno la <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, inclusi i requisiti di uso limitato (Limited Use)." },
        ],
      },
      {
        h: 'Nessun account, nessun dato personale',
        blocks: [
          { t: 'p', html: 'KulmanLab non ha login, registrazione né raccolta di e-mail. Non raccogliamo il tuo nome, il tuo indirizzo e-mail né alcuna altra informazione che ti identifichi personalmente, e non abbiamo nulla da vendere o condividere.' },
        ],
      },
      {
        h: 'Analisi',
        blocks: [
          { t: 'p', html: "Questo sito web (kulmanlab.com) e l'app (app.kulmanlab.com) usano <strong>Google Analytics 4</strong> per raccogliere metriche d'uso anonime. Questo ci dice, ad esempio, quante persone ci visitano, quali pagine leggono, in che Paese si trovano (approssimativo, ricavato dall'indirizzo IP — Google Analytics 4 non memorizza gli indirizzi IP) e quale browser e tipo di dispositivo usano." },
          { t: 'p', html: 'Sul sito web registriamo anche alcuni eventi di interazione anonimi:' },
          { t: 'ul', items: [
            'clic su "Avvia app" e pulsanti simili,',
            "clic sui link in uscita (l'indirizzo di destinazione del link),",
            "quanto scorri una pagina e la lingua dell'interfaccia che usi.",
          ] },
          { t: 'p', html: 'Nulla di tutto ciò include il contenuto dei tuoi disegni, i nomi dei file o qualsiasi cosa tu crei nell\'app. I dati di analisi sono trattati da Google secondo le <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Norme sulla privacy di Google</a>.' },
          { t: 'p', html: "Entrambi usano anche <strong>Cloudflare Web Analytics</strong>, dell'azienda che li ospita, per contare le visite e misurare la velocità di caricamento delle pagine. Non imposta cookie e non vede mai i tuoi disegni. Questi dati sono trattati secondo l'<a href=\"https://www.cloudflare.com/privacypolicy/\" target=\"_blank\" rel=\"noopener\">informativa sulla privacy di Cloudflare</a>." },
        ],
      },
      {
        h: "Segnalazione degli errori",
        blocks: [
          { t: 'p', html: "L'app (app.kulmanlab.com) usa <strong>Sentry</strong> per trovare e correggere i bug. Quando qualcosa nell'app si rompe, a Sentry viene inviato un rapporto con il messaggio di errore e lo stack trace, la versione dell'app, l'indirizzo del sito su cui girava, il browser, il sistema operativo e il tipo di dispositivo, e una breve traccia delle azioni dell'app che hanno preceduto l'errore (ad esempio quale pulsante è stato cliccato)." },
          { t: 'p', html: "I rapporti non includono il contenuto dei tuoi disegni, i nomi dei file, l'output della console, i cookie, le intestazioni delle richieste, i parametri dell'indirizzo della pagina né alcuna informazione personale — l'app è configurata per non raccoglierli, e usiamo Sentry solo per gli errori, senza tracciamento delle prestazioni né registrazione delle sessioni. Ogni errore distinto viene segnalato al massimo una volta per visita, e al massimo dieci per visita. I rapporti sono conservati sui server di Sentry negli Stati Uniti ed elaborati secondo l'<a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Informativa sulla privacy di Sentry</a>. I blocchi di contenuti che bloccano sentry.io impediscono l'invio dei rapporti, e l'app funziona allo stesso modo senza di essi." },
        ],
      },
      {
        h: 'Pubblicità',
        blocks: [
          { t: 'p', html: "L'app (app.kulmanlab.com) è gratuita ed è finanziata da annunci pubblicati tramite <strong>Google AdSense</strong>. Questo sito web (kulmanlab.com) non mostra annunci." },
          { t: 'p', html: "Fornitori terzi, incluso Google, usano cookie per pubblicare annunci in base alle tue visite precedenti a questo o ad altri siti web. L'uso dei cookie pubblicitari consente a Google e ai suoi partner di mostrarti annunci in base alle tue visite all'app e/o ad altri siti Internet. Gli annunci sono selezionati da Google — non vedono mai il contenuto dei tuoi disegni, i nomi dei file o qualsiasi cosa tu crei nell'app." },
          { t: 'p', html: 'Puoi disattivare la pubblicità personalizzata nelle <a href="https://adssettings.google.com" target="_blank" rel="noopener">Impostazioni annunci di Google</a>, oppure rifiutare più in generale i cookie pubblicitari di terze parti su <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (o <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> in Europa). Come Google usa i dati dei siti che mostrano i suoi annunci è descritto su <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookie e memoria locale',
        blocks: [
          { t: 'p', html: "Vengono usati due tipi di cookie. Google Analytics imposta <code>_ga</code> e <code>_ga_*</code> sia sul sito web sia nell'app — contengono un identificatore casuale che distingue i browser affinché le visite ripetute non vengano contate come nuovi visitatori; scadono al massimo dopo due anni e non possono essere usati per identificarti personalmente. Nell'app, Google AdSense e i suoi partner pubblicitari impostano cookie pubblicitari aggiuntivi per pubblicare e misurare gli annunci, come descritto nella sezione Pubblicità qui sopra. Non ci sono cookie di social media e il sito web in sé non imposta cookie pubblicitari." },
          { t: 'p', html: "Inoltre, il sito web ricorda la tua preferenza di lingua e l'app salva i tuoi disegni e la cronologia di annullamento nella memoria locale del browser. Questi dati non lasciano mai il tuo dispositivo. Se usi Google Drive, l'app conserva lì anche l'accesso di Google e l'indirizzo email del tuo account Google, come descritto nella sezione Google Drive." },
        ],
      },
      {
        h: 'Le tue scelte',
        blocks: [
          { t: 'p', html: "Se preferisci non essere conteggiato nelle analisi, puoi bloccare i cookie di Google Analytics nel tuo browser, usare un content blocker o installare il <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">componente aggiuntivo di disattivazione di Google Analytics</a>. Il sito web e l'app funzionano esattamente allo stesso modo senza analisi." },
          { t: 'p', html: "Per la pubblicità, puoi disattivare la personalizzazione degli annunci nelle <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">Impostazioni annunci di Google</a> — vedrai comunque annunci nell'app, ma non saranno basati sui tuoi interessi o sulla tua cronologia di navigazione." },
        ],
      },
      {
        h: 'Modifiche a questa informativa',
        blocks: [
          { t: 'p', html: 'Se le nostre pratiche sui dati cambiano — ad esempio se viene aggiunto un nuovo servizio di terze parti — questa pagina verrà aggiornata e la data in alto verrà rivista.' },
        ],
      },
      {
        h: 'Contatti',
        blocks: [
          { t: 'p', html: 'Domande sulla privacy? Apri una issue su <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> o chiedi nella <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">community Reddit</a>.' },
        ],
      },
    ],
  },

  pt: {
    title: 'Política de Privacidade — KulmanLab',
    desc: 'Como o KulmanLab trata seus dados: os desenhos ficam no seu dispositivo, sem contas. Google Analytics para métricas de uso anônimas; anúncios no app via Google AdSense.',
    heading: 'Política de Privacidade',
    updated: "Última atualização: 22 de dezembro de 2026",
    summaryHeading: 'A versão curta',
    summary: [
      'Seus desenhos são armazenados no seu navegador e ficam no seu dispositivo, a menos que você escolha salvá-los no seu próprio Google Drive. Todo o seu trabalho pertence a você.',
      'Não há contas, cadastro nem e-mail. Não sabemos quem você é.',
      'Usamos o Google Analytics para contar visitas e entender quais recursos são usados. Ele nunca vê o conteúdo dos seus desenhos. A Cloudflare, que hospeda o site e o app, também conta as visitas, sem cookies.',
      "O aplicativo reporta falhas e erros ao Sentry para que possam ser corrigidos. Os relatórios contêm o erro, o navegador e a versão do aplicativo — nunca seus desenhos, nomes de arquivos ou qualquer coisa que o identifique.",
      'O app é gratuito e financiado por anúncios (Google AdSense). Seus desenhos nunca são usados para publicidade, e nunca vendemos seus dados.',
    ],
    sections: [
      {
        h: 'Seus desenhos ficam no seu dispositivo',
        blocks: [
          { t: 'p', html: 'Tudo o que você desenha no KulmanLab CAD é salvo no armazenamento local do seu navegador (IndexedDB), no seu próprio dispositivo. Os desenhos nunca são enviados a nenhum servidor nosso — só saem do seu dispositivo se você os salvar no seu próprio Google Drive, como descrito abaixo. Depois de aberto, o app continua funcionando sem conexão com a internet. É preciso conexão para abri-lo ou recarregá-lo e para usar o Google Drive.' },
          { t: 'p', html: 'Como seus arquivos existem apenas no seu navegador, você tem controle total sobre eles. Você pode excluir desenhos individuais no <a href="/pt/docs/commands/file-manager/">painel Arquivos</a>, apagar tudo de uma vez com o comando <a href="/pt/docs/commands/wipestorage/">wipestorage</a>, ou limpar os dados do site nas configurações do navegador. Não podemos acessar, restaurar ou excluir seus arquivos por você — nós nunca os temos.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Salvar no <strong>Google Drive</strong> é opcional. Se você escolher Google Drive no Gerenciador de exportação, o app salva essa exportação em uma pasta KulmanLab no seu próprio Google Drive. Nada é enviado ao Google Drive a menos que você escolha, e na primeira vez o Google pede que você faça login e permita o acesso." },
          { t: 'p', html: "<strong>Compartilhar um desenho</strong> salva-o na sua pasta KulmanLab e ativa, só para esse arquivo, a configuração do Google \"Qualquer pessoa com o link\", para que qualquer pessoa a quem você enviar o link possa abri-lo, sem conta do Google. Ao abrir o link, o desenho é lido do Google e uma cópia é salva no próprio navegador de quem o abriu; as alterações dessa pessoa nunca chegam ao seu arquivo. O link contém apenas o ID do arquivo, que a análise não registra. Desativar o compartilhamento por link na janela Compartilhar, ou excluir o arquivo permanentemente do seu Drive, faz o link deixar de funcionar." },
          { t: 'p', html: "<strong>Importar do Google Drive</strong> abre o próprio seletor de arquivos do Google, que mostra apenas arquivos DXF e JSON. O arquivo que você escolhe é baixado uma vez para o seu navegador e aberto ali como cópia; o app nunca altera nem exclui o arquivo no seu Drive." },
          { t: 'p', html: "O app pede ao Google apenas a permissão <code>drive.file</code>: ele só pode ver e alterar os arquivos que ele mesmo salva no seu Drive e os que você escolhe para ele no seletor de arquivos do Google, nunca mais nada do seu Drive. Além desse acesso, ele recebe do Google apenas o endereço de e-mail da sua conta, que guarda no seu navegador para dizer ao Google qual conta usar da próxima vez — ele nunca é enviado a nós nem a ninguém. Os arquivos vão diretamente entre o seu navegador e o Google — nunca passam por nenhum servidor nosso nem ficam nele — e nada do seu Drive é usado para publicidade ou análise." },
          { t: 'p', html: "O acesso concedido pelo Google dura no máximo uma hora. Ele fica no armazenamento local do seu navegador junto com esse endereço de e-mail, então recarregar a página ou abrir o app em outra guia não o pede de novo, e quando ele expira o app pede um novo ao Google. Limpar os dados do site no navegador remove os dois. Você pode remover o acesso do KulmanLab a qualquer momento nas <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">configurações da sua Conta do Google</a>. Os arquivos já salvos continuam no seu Drive, onde você os gerencia ou exclui como qualquer outro arquivo." },
          { t: 'p', html: "O uso e a transferência para qualquer outro app das informações que o KulmanLab recebe das APIs do Google seguirão a <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, incluindo os requisitos de uso limitado (Limited Use)." },
        ],
      },
      {
        h: 'Sem contas, sem dados pessoais',
        blocks: [
          { t: 'p', html: 'O KulmanLab não tem login, cadastro nem coleta de e-mails. Não coletamos seu nome, seu endereço de e-mail nem qualquer outra informação que identifique você pessoalmente — e não temos nada para vender ou compartilhar.' },
        ],
      },
      {
        h: 'Análise de uso',
        blocks: [
          { t: 'p', html: 'Este site (kulmanlab.com) e o app (app.kulmanlab.com) usam o <strong>Google Analytics 4</strong> para coletar métricas de uso anônimas. Isso nos mostra, por exemplo, quantas pessoas nos visitam, quais páginas leem, em que país estão (aproximado, derivado do endereço IP — o Google Analytics 4 não armazena endereços IP) e qual navegador e tipo de dispositivo usam.' },
          { t: 'p', html: 'No site também registramos alguns eventos de interação anônimos:' },
          { t: 'ul', items: [
            'cliques em "Abrir o app" e botões semelhantes,',
            'cliques em links externos (o endereço de destino do link),',
            'até onde você rola a página e o idioma de interface que usa.',
          ] },
          { t: 'p', html: 'Nada disso inclui o conteúdo dos seus desenhos, nomes de arquivos ou qualquer coisa que você crie no app. Os dados de análise são processados pelo Google conforme a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de Privacidade do Google</a>.' },
          { t: 'p', html: 'Ambos também usam o <strong>Cloudflare Web Analytics</strong>, da empresa que os hospeda, para contar visitas e medir a velocidade de carregamento das páginas. Ele não usa cookies e nunca vê seus desenhos. Esses dados são processados de acordo com a <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Política de Privacidade da Cloudflare</a>.' },
        ],
      },
      {
        h: "Relatórios de erros",
        blocks: [
          { t: 'p', html: "O aplicativo (app.kulmanlab.com) usa o <strong>Sentry</strong> para encontrar e corrigir bugs. Quando algo no aplicativo falha, um relatório é enviado ao Sentry com a mensagem de erro e o rastreamento de pilha, a versão do aplicativo, o endereço do site em que estava sendo executado, o navegador, o sistema operacional e o tipo de dispositivo, e um breve rastro das ações do próprio aplicativo anteriores ao erro (por exemplo, qual botão foi clicado)." },
          { t: 'p', html: "Os relatórios não incluem o conteúdo dos seus desenhos, nomes de arquivos, saída do console, cookies, cabeçalhos de requisição, parâmetros do endereço da página nem qualquer informação pessoal — o aplicativo está configurado para não coletá-los, e usamos o Sentry apenas para erros, sem rastreamento de desempenho nem gravação de sessão. Cada erro distinto é reportado no máximo uma vez por visita, e no máximo dez por visita. Os relatórios são armazenados nos servidores do Sentry nos Estados Unidos e processados de acordo com a <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Política de Privacidade do Sentry</a>. Bloqueadores de conteúdo que bloqueiam sentry.io impedem o envio dos relatórios, e o aplicativo funciona da mesma forma sem eles." },
        ],
      },
      {
        h: 'Publicidade',
        blocks: [
          { t: 'p', html: 'O app (app.kulmanlab.com) é gratuito e é financiado por anúncios veiculados pelo <strong>Google AdSense</strong>. Este site (kulmanlab.com) não exibe anúncios.' },
          { t: 'p', html: 'Fornecedores terceiros, incluindo o Google, usam cookies para veicular anúncios com base nas suas visitas anteriores a este ou a outros sites. O uso de cookies de publicidade permite que o Google e seus parceiros exibam anúncios com base nas suas visitas ao app e/ou a outros sites da Internet. Os anúncios são selecionados pelo Google — eles nunca veem o conteúdo dos seus desenhos, nomes de arquivos ou qualquer coisa que você crie no app.' },
          { t: 'p', html: 'Você pode desativar a publicidade personalizada nas <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configurações de anúncios do Google</a>, ou recusar cookies de publicidade de terceiros de forma mais ampla em <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (ou <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> na Europa). Como o Google usa dados de sites que exibem seus anúncios está descrito em <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies e armazenamento local',
        blocks: [
          { t: 'p', html: 'Dois tipos de cookies são usados. O Google Analytics define <code>_ga</code> e <code>_ga_*</code> tanto no site quanto no app — eles contêm um identificador aleatório que distingue navegadores para que visitas repetidas não sejam contadas como novos visitantes; expiram em até dois anos e não podem ser usados para identificar você pessoalmente. No app, o Google AdSense e seus parceiros de publicidade definem cookies de publicidade adicionais para veicular e medir anúncios, como descrito na seção Publicidade acima. Não há cookies de redes sociais, e o site em si não define cookies de publicidade.' },
          { t: 'p', html: "Além disso, o site lembra sua preferência de idioma e o app armazena seus desenhos e o histórico de desfazer no armazenamento local do navegador. Esses dados nunca saem do seu dispositivo. Se você usa o Google Drive, o app também guarda ali o acesso do Google e o endereço de e-mail da sua Conta do Google, como descrito na seção Google Drive." },
        ],
      },
      {
        h: 'Suas escolhas',
        blocks: [
          { t: 'p', html: 'Se preferir não ser contado na análise, você pode bloquear os cookies do Google Analytics no seu navegador, usar um bloqueador de conteúdo ou instalar o <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">complemento de desativação do Google Analytics</a>. O site e o app funcionam exatamente da mesma forma sem análise.' },
          { t: 'p', html: 'Quanto à publicidade, você pode desativar a personalização de anúncios nas <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configurações de anúncios do Google</a> — você continuará vendo anúncios no app, mas eles não serão baseados nos seus interesses nem no seu histórico de navegação.' },
        ],
      },
      {
        h: 'Alterações nesta política',
        blocks: [
          { t: 'p', html: 'Se nossas práticas de dados mudarem — por exemplo, se um novo serviço de terceiros for adicionado — esta página será atualizada e a data no topo será revisada.' },
        ],
      },
      {
        h: 'Contato',
        blocks: [
          { t: 'p', html: 'Dúvidas sobre privacidade? Abra uma issue no <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> ou pergunte na <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">comunidade do Reddit</a>.' },
        ],
      },
    ],
  },

  uk: {
    title: 'Політика конфіденційності — KulmanLab',
    desc: 'Як KulmanLab поводиться з вашими даними: креслення залишаються на вашому пристрої, без облікових записів. Google Analytics для анонімної статистики; реклама в застосунку через Google AdSense.',
    heading: 'Політика конфіденційності',
    updated: "Останнє оновлення: 22 грудня 2026",
    summaryHeading: 'Коротко',
    summary: [
      'Ваші креслення зберігаються у вашому браузері й залишаються на вашому пристрої, якщо ви самі не збережете їх на власний Google Диск. Уся ваша робота належить вам.',
      'Немає облікових записів, реєстрації та електронної пошти. Ми не знаємо, хто ви.',
      'Ми використовуємо Google Analytics, щоб рахувати відвідування та розуміти, які функції використовуються. Він ніколи не бачить вміст ваших креслень. Cloudflare, де розміщено сайт і застосунок, також рахує відвідування, без файлів cookie.',
      "Застосунок повідомляє про збої та помилки до Sentry, щоб їх можна було виправити. Звіти містять помилку, браузер і версію застосунку — ніколи ваші креслення, назви файлів чи щось, що вас ідентифікує.",
      'Застосунок безкоштовний і фінансується рекламою (Google AdSense). Ваші креслення ніколи не використовуються для реклами, і ми ніколи не продаємо ваші дані.',
    ],
    sections: [
      {
        h: 'Ваші креслення залишаються на вашому пристрої',
        blocks: [
          { t: 'p', html: "Усе, що ви креслите в KulmanLab CAD, зберігається в локальному сховищі вашого браузера (IndexedDB) на вашому власному пристрої. Креслення ніколи не завантажуються на жоден наш сервер — вони залишають ваш пристрій, лише якщо ви збережете їх на власний Google Диск, як описано нижче. Відкритий застосунок продовжує працювати й без інтернету. З'єднання потрібне, щоб відкрити чи перезавантажити його та щоб користуватися Google Drive." },
          { t: 'p', html: 'Оскільки ваші файли існують лише у вашому браузері, ви маєте повний контроль над ними. Ви можете видаляти окремі креслення в <a href="/uk/docs/commands/file-manager/">панелі «Файли»</a>, стерти все одразу командою <a href="/uk/docs/commands/wipestorage/">wipestorage</a> або очистити дані сайту в налаштуваннях браузера. Ми не можемо отримати доступ до ваших файлів, відновити чи видалити їх за вас — у нас їх ніколи немає.' },
        ],
      },
      {
        h: "Google Диск",
        blocks: [
          { t: 'p', html: "Збереження на <strong>Google Диск</strong> — необов'язкове. Якщо в Менеджері експорту ви оберете Google Диск, застосунок збереже цей експорт у папку KulmanLab на вашому власному Google Диску. Нічого не надсилається на Google Диск, якщо ви цього не оберете, а першого разу Google попросить вас увійти й надати доступ." },
          { t: 'p', html: "<strong>Поширення креслення</strong> зберігає його у вашій папці KulmanLab і вмикає для цього одного файлу налаштування Google «Усі, хто має посилання», тож кожен, кому ви дасте посилання, зможе відкрити його без облікового запису Google. Коли посилання відкривають, креслення читається з Google, а його копія зберігається у власному браузері того, хто відкрив; його зміни ніколи не потрапляють у ваш файл. Посилання містить лише ідентифікатор файлу, який аналітика не записує. Якщо вимкнути доступ за посиланням у вікні «Поширити» або остаточно видалити файл з вашого Google Диска, посилання перестане працювати." },
          { t: 'p', html: "<strong>Імпорт з Google Диска</strong> відкриває власне вікно вибору файлів Google, у якому показано лише файли DXF і JSON. Вибраний файл один раз завантажується у ваш браузер і відкривається там як копія; застосунок ніколи не змінює й не видаляє файл на вашому Google Диску." },
          { t: 'p', html: "Застосунок просить у Google лише дозвіл <code>drive.file</code>: він бачить і змінює тільки ті файли, які сам зберігає на вашому Google Диску, і ті, що ви вибираєте для нього у вікні вибору файлів Google, і ніколи нічого іншого. Крім цього доступу, він отримує від Google лише адресу електронної пошти вашого облікового запису, яку тримає у вашому браузері, щоб наступного разу підказати Google, який обліковий запис використати, — вона ніколи не надсилається ні нам, ні комусь іншому. Файли йдуть безпосередньо між вашим браузером і Google — вони ніколи не проходять через наші сервери й не зберігаються на них, — і ніщо з вашого Google Диска не використовується для реклами чи аналітики." },
          { t: 'p', html: "Доступ, наданий Google, діє щонайбільше годину. Він зберігається в локальному сховищі вашого браузера разом із цією адресою пошти, тож після перезавантаження сторінки чи відкриття застосунку в іншій вкладці його не запитують знову, а коли його термін спливає, застосунок просить у Google новий. Очищення даних сайту в браузері видаляє і те, і те. Ви будь-коли можете скасувати доступ KulmanLab у <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">налаштуваннях облікового запису Google</a>. Уже збережені файли лишаються на вашому Google Диску, де ви керуєте ними чи видаляєте їх, як і будь-які інші файли." },
          { t: 'p', html: "Використання й передавання іншим застосункам інформації, яку KulmanLab отримує через API Google, відповідатимуть <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, зокрема вимогам щодо обмеженого використання (Limited Use)." },
        ],
      },
      {
        h: 'Без облікових записів, без персональних даних',
        blocks: [
          { t: 'p', html: 'У KulmanLab немає входу, реєстрації та збору електронних адрес. Ми не збираємо ваше ім\'я, адресу електронної пошти чи будь-яку іншу інформацію, що ідентифікує вас особисто, — і нам нема чого продавати чи передавати.' },
        ],
      },
      {
        h: 'Аналітика',
        blocks: [
          { t: 'p', html: 'Цей сайт (kulmanlab.com) і застосунок (app.kulmanlab.com) використовують <strong>Google Analytics 4</strong> для збору анонімної статистики використання. Це показує нам, наприклад, скільки людей нас відвідує, які сторінки вони читають, у якій країні перебувають (приблизно, на основі IP-адреси — Google Analytics 4 не зберігає IP-адреси) та який браузер і тип пристрою використовують.' },
          { t: 'p', html: 'На сайті ми також фіксуємо кілька анонімних подій взаємодії:' },
          { t: 'ul', items: [
            'кліки на «Запустити застосунок» та подібні кнопки,',
            'кліки на зовнішні посилання (адреса призначення посилання),',
            'наскільки далеко ви прокручуєте сторінку та яку мову інтерфейсу використовуєте.',
          ] },
          { t: 'p', html: 'Ніщо з цього не містить вмісту ваших креслень, назв файлів чи будь-чого, що ви створюєте в застосунку. Дані аналітики обробляються Google відповідно до <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Політики конфіденційності Google</a>.' },
          { t: 'p', html: 'Обидва також використовують <strong>Cloudflare Web Analytics</strong> від компанії, яка їх розміщує, щоб рахувати відвідування та вимірювати швидкість завантаження сторінок. Він не використовує файлів cookie і ніколи не бачить ваших креслень. Ці дані обробляються відповідно до <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Політики конфіденційності Cloudflare</a>.' },
        ],
      },
      {
        h: "Звіти про помилки",
        blocks: [
          { t: 'p', html: "Застосунок (app.kulmanlab.com) використовує <strong>Sentry</strong>, щоб знаходити й виправляти помилки. Коли в застосунку щось ламається, до Sentry надсилається звіт із повідомленням про помилку та стеком викликів, версією застосунку, адресою сайту, на якому він працював, браузером, операційною системою й типом пристрою, а також коротким слідом дій самого застосунку перед помилкою (наприклад, яку кнопку було натиснуто)." },
          { t: 'p', html: "Звіти не містять вмісту ваших креслеників, назв файлів, виводу консолі, файлів cookie, заголовків запитів, параметрів адреси сторінки чи будь-яких особистих даних — застосунок налаштовано їх не збирати, а Sentry ми використовуємо лише для помилок, без трасування продуктивності та запису сеансів. Кожна окрема помилка повідомляється щонайбільше раз за візит, і щонайбільше десять за візит. Звіти зберігаються на серверах Sentry в США й обробляються відповідно до <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Політики конфіденційності Sentry</a>. Блокувальники вмісту, що блокують sentry.io, не дають надсилати звіти, і застосунок працює так само й без них." },
        ],
      },
      {
        h: 'Реклама',
        blocks: [
          { t: 'p', html: 'Застосунок (app.kulmanlab.com) безкоштовний і фінансується рекламою через <strong>Google AdSense</strong>. Цей сайт (kulmanlab.com) не показує рекламу.' },
          { t: 'p', html: 'Сторонні постачальники, зокрема Google, використовують файли cookie для показу реклами на основі ваших попередніх відвідувань цього чи інших сайтів. Використання рекламних cookie дає змогу Google та його партнерам показувати вам рекламу на основі ваших відвідувань застосунку та/або інших сайтів в Інтернеті. Рекламу добирає Google — вона ніколи не бачить вмісту ваших креслень, назв файлів чи будь-чого, що ви створюєте в застосунку.' },
          { t: 'p', html: 'Ви можете вимкнути персоналізовану рекламу в <a href="https://adssettings.google.com" target="_blank" rel="noopener">Налаштуваннях реклами Google</a> або відмовитися від сторонніх рекламних cookie загалом на <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (або <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> у Європі). Як Google використовує дані сайтів, що показують його рекламу, описано на <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookie та локальне сховище',
        blocks: [
          { t: 'p', html: 'Використовуються два види cookie. Google Analytics встановлює <code>_ga</code> і <code>_ga_*</code> і на сайті, і в застосунку — вони містять випадковий ідентифікатор, що розрізняє браузери, щоб повторні відвідування не рахувалися як нові відвідувачі; вони спливають щонайбільше через два роки й не можуть використовуватися для вашої особистої ідентифікації. У застосунку Google AdSense та його рекламні партнери встановлюють додаткові рекламні cookie для показу й вимірювання реклами, як описано в розділі «Реклама» вище. Cookie соціальних мереж немає, а сам сайт не встановлює рекламних cookie.' },
          { t: 'p', html: "Крім того, сайт запам'ятовує вашу мовну перевагу, а застосунок зберігає ваші креслення та історію скасування дій у локальному сховищі браузера. Ці дані ніколи не залишають ваш пристрій. Якщо ви користуєтеся Google Диском, застосунок також тримає там доступ Google і адресу пошти вашого облікового запису Google, як описано в розділі «Google Диск»." },
        ],
      },
      {
        h: 'Ваш вибір',
        blocks: [
          { t: 'p', html: 'Якщо ви не хочете, щоб вас враховували в аналітиці, можете заблокувати cookie Google Analytics у браузері, використати блокувальник вмісту або встановити <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">додаток для вимкнення Google Analytics</a>. Сайт і застосунок працюють без аналітики точнісінько так само.' },
          { t: 'p', html: 'Щодо реклами — ви можете вимкнути персоналізацію в <a href="https://adssettings.google.com" target="_blank" rel="noopener">Налаштуваннях реклами Google</a>: ви й далі бачитимете рекламу в застосунку, але вона не ґрунтуватиметься на ваших інтересах чи історії перегляду.' },
        ],
      },
      {
        h: 'Зміни до цієї політики',
        blocks: [
          { t: 'p', html: 'Якщо наші практики роботи з даними зміняться — наприклад, буде додано новий сторонній сервіс — цю сторінку буде оновлено, а дату вгорі — змінено.' },
        ],
      },
      {
        h: 'Контакти',
        blocks: [
          { t: 'p', html: 'Питання щодо конфіденційності? Створіть issue на <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> або запитайте у <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">спільноті Reddit</a>.' },
        ],
      },
    ],
  },

  tr: {
    title: 'Gizlilik Politikası — KulmanLab',
    desc: 'KulmanLab verilerinizi nasıl işler: çizimler cihazınızda kalır, hesap yok. Anonim kullanım metrikleri için Google Analytics; uygulamada Google AdSense reklamları.',
    heading: 'Gizlilik Politikası',
    updated: "Son güncelleme: 22 Aralık 2026",
    summaryHeading: 'Kısa özet',
    summary: [
      'Çizimleriniz tarayıcınızda saklanır ve kendi Google Drive\'ınıza kaydetmeyi seçmediğiniz sürece cihazınızda kalır. Tüm çalışmalarınız size aittir.',
      'Hesap, kayıt ve e-posta yoktur. Kim olduğunuzu bilmiyoruz.',
      'Ziyaretleri saymak ve hangi özelliklerin kullanıldığını anlamak için Google Analytics kullanıyoruz. Çizim içeriğinizi asla görmez. Siteyi ve uygulamayı barındıran Cloudflare da ziyaretleri çerez kullanmadan sayar.',
      "Uygulama, çökmeleri ve hataları düzeltilebilmesi için Sentry'ye bildirir. Raporlar hatayı, tarayıcıyı ve uygulama sürümünü içerir — çizimlerinizi, dosya adlarınızı veya sizi tanımlayan hiçbir şeyi asla içermez.",
      'Uygulama ücretsizdir ve reklamlarla finanse edilir (Google AdSense). Çizimleriniz asla reklam için kullanılmaz ve verilerinizi asla satmayız.',
    ],
    sections: [
      {
        h: 'Çizimleriniz cihazınızda kalır',
        blocks: [
          { t: 'p', html: "KulmanLab CAD'de çizdiğiniz her şey, kendi cihazınızda tarayıcınızın yerel depolamasına (IndexedDB) kaydedilir. Çizimler hiçbir zaman bizim herhangi bir sunucumuza yüklenmez — yalnızca aşağıda anlatıldığı gibi kendi Google Drive'ınıza kaydederseniz cihazınızdan çıkar. Uygulama bir kez açıldıktan sonra internet bağlantısı olmadan da çalışmaya devam eder. Açmak veya yeniden yüklemek ve Google Drive'ı kullanmak için bağlantı gerekir." },
          { t: 'p', html: 'Dosyalarınız yalnızca tarayıcınızda bulunduğundan, üzerlerinde tam denetim sizdedir. Tek tek çizimleri <a href="/tr/docs/commands/file-manager/">Dosyalar panelinden</a> silebilir, <a href="/tr/docs/commands/wipestorage/">wipestorage</a> komutuyla her şeyi bir kerede temizleyebilir veya tarayıcı ayarlarından site verilerini silebilirsiniz. Dosyalarınıza erişemez, onları geri yükleyemez veya sizin adınıza silemeyiz — onlar hiçbir zaman bizde olmaz.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "<strong>Google Drive</strong>'a kaydetmek isteğe bağlıdır. Dışa Aktarma Yöneticisi'nde Google Drive'ı seçerseniz uygulama bu dışa aktarımı kendi Google Drive'ınızdaki KulmanLab klasörüne kaydeder. Siz seçmedikçe Google Drive'a hiçbir şey gönderilmez; ilk seferde Google sizden oturum açmanızı ve erişime izin vermenizi ister." },
          { t: 'p', html: "<strong>Bir çizimi paylaşmak</strong> onu KulmanLab klasörünüze kaydeder ve yalnızca o dosya için Google'ın \"Bağlantıya sahip olan herkes\" ayarını açar; böylece bağlantıyı verdiğiniz herkes onu Google hesabı olmadan açabilir. Bağlantı açıldığında çizim Google'dan okunur ve bir kopyası açan kişinin kendi tarayıcısına kaydedilir; o kişinin değişiklikleri dosyanıza asla ulaşmaz. Bağlantı yalnızca dosyanın kimliğini içerir ve analiz bunu kaydetmez. Paylaş penceresinde bağlantıyla paylaşımı kapatmak ya da dosyayı Drive'ınızdan kalıcı olarak silmek bağlantının çalışmasını durdurur." },
          { t: 'p', html: "<strong>Google Drive'dan içe aktarma</strong>, Google'ın kendi dosya seçicisini açar ve bu seçici yalnızca DXF ve JSON dosyalarını gösterir. Seçtiğiniz dosya tarayıcınıza bir kez indirilir ve orada bir kopya olarak açılır; uygulama Drive'ınızdaki dosyayı asla değiştirmez veya silmez." },
          { t: 'p', html: "Uygulama Google'dan yalnızca <code>drive.file</code> iznini ister: yalnızca Drive'ınıza kendisinin kaydettiği dosyaları ve Google'ın dosya seçicisinde onun için seçtiğiniz dosyaları görebilir ve değiştirebilir, Drive'ınızdaki başka hiçbir şeyi asla. Bu erişimin dışında Google'dan yalnızca hesabınızın e-posta adresini alır; bunu bir dahaki sefere Google'a hangi hesabın kullanılacağını söylemek için tarayıcınızda tutar — adres asla bize veya başka birine gönderilmez. Dosyalar doğrudan tarayıcınızla Google arasında gider — hiçbir sunucumuzdan geçmez ve orada kalmaz — ve Drive'ınızdaki hiçbir şey reklam veya analiz için kullanılmaz." },
          { t: 'p', html: "Google'ın verdiği erişim en fazla bir saat geçerlidir. Bu e-posta adresiyle birlikte tarayıcınızın yerel depolamasında tutulur; bu yüzden sayfayı yenilemek veya uygulamayı başka bir sekmede açmak onu yeniden istemez, süresi dolduğunda da uygulama Google'dan yenisini ister. Tarayıcınızda site verilerini temizlemek ikisini de siler. KulmanLab'in erişimini istediğiniz zaman <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google Hesabı ayarlarınızdan</a> kaldırabilirsiniz. Daha önce kaydedilen dosyalar Drive'ınızda kalır; onları diğer dosyalar gibi yönetir veya silersiniz." },
          { t: 'p', html: "KulmanLab'in Google API'lerinden aldığı bilgileri kullanması ve başka herhangi bir uygulamaya aktarması, Sınırlı Kullanım (Limited Use) gereklilikleri dahil olmak üzere <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a> ile uyumlu olacaktır." },
        ],
      },
      {
        h: 'Hesap yok, kişisel veri yok',
        blocks: [
          { t: 'p', html: 'KulmanLab\'de giriş, kayıt veya e-posta toplama yoktur. Adınızı, e-posta adresinizi veya sizi kişisel olarak tanımlayan başka herhangi bir bilgiyi toplamıyoruz — satacak veya paylaşacak hiçbir şeyimiz yok.' },
        ],
      },
      {
        h: 'Analitik',
        blocks: [
          { t: 'p', html: 'Bu web sitesi (kulmanlab.com) ve uygulama (app.kulmanlab.com), anonim kullanım metrikleri toplamak için <strong>Google Analytics 4</strong> kullanır. Bu bize örneğin kaç kişinin ziyaret ettiğini, hangi sayfaları okuduklarını, hangi ülkede olduklarını (yaklaşık; IP adresinden türetilir — Google Analytics 4 IP adreslerini saklamaz) ve hangi tarayıcı ile cihaz türünü kullandıklarını gösterir.' },
          { t: 'p', html: 'Web sitesinde ayrıca birkaç anonim etkileşim olayı kaydediyoruz:' },
          { t: 'ul', items: [
            '"Uygulamayı Başlat" ve benzeri düğmelere tıklamalar,',
            'dış bağlantılara tıklamalar (bağlantının hedef adresi),',
            'sayfayı ne kadar aşağı kaydırdığınız ve kullandığınız arayüz dili.',
          ] },
          { t: 'p', html: 'Bunların hiçbiri çizim içeriğinizi, dosya adlarınızı veya uygulamada oluşturduğunuz herhangi bir şeyi içermez. Analitik veriler, <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Gizlilik Politikası</a> kapsamında Google tarafından işlenir.' },
          { t: 'p', html: 'İkisi de ziyaretleri saymak ve sayfaların ne kadar hızlı yüklendiğini ölçmek için, onları barındıran şirketin sunduğu <strong>Cloudflare Web Analytics</strong> hizmetini de kullanır. Çerez yerleştirmez ve çizimlerinizi asla görmez. Bu veriler <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare Gizlilik Politikası</a> kapsamında işlenir.' },
        ],
      },
      {
        h: "Hata raporlama",
        blocks: [
          { t: 'p', html: "Uygulama (app.kulmanlab.com) hataları bulup düzeltmek için <strong>Sentry</strong> kullanır. Uygulamada bir şey bozulduğunda Sentry'ye hata mesajı ve yığın izi, uygulama sürümü, çalıştığı web sitesi adresi, tarayıcı, işletim sistemi ve cihaz türü ile hatadan önceki uygulamanın kendi eylemlerinin kısa bir izini (örneğin hangi düğmeye tıklandığı) içeren bir rapor gönderilir." },
          { t: 'p', html: "Raporlar çizim içeriğinizi, dosya adlarınızı, konsol çıktısını, çerezleri, istek başlıklarını, sayfa adresi parametrelerini veya herhangi bir kişisel bilgiyi içermez — uygulama bunları toplamayacak şekilde yapılandırılmıştır ve Sentry'yi yalnızca hatalar için, performans izleme ve oturum kaydı olmadan kullanırız. Her farklı hata ziyaret başına en fazla bir kez, ziyaret başına en fazla on kez bildirilir. Raporlar Sentry'nin Amerika Birleşik Devletleri'ndeki sunucularında saklanır ve <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry Gizlilik Politikası</a> uyarınca işlenir. sentry.io'yu engelleyen içerik engelleyiciler raporların gönderilmesini önler ve uygulama onlar olmadan da aynı şekilde çalışır." },
        ],
      },
      {
        h: 'Reklamlar',
        blocks: [
          { t: 'p', html: 'Uygulama (app.kulmanlab.com) ücretsizdir ve <strong>Google AdSense</strong> aracılığıyla sunulan reklamlarla finanse edilir. Bu web sitesi (kulmanlab.com) reklam göstermez.' },
          { t: 'p', html: 'Google dahil üçüncü taraf sağlayıcılar, bu siteye veya diğer web sitelerine önceki ziyaretlerinize dayanarak reklam sunmak için çerezler kullanır. Google\'ın reklam çerezlerini kullanması, Google ve iş ortaklarının uygulamaya ve/veya İnternet\'teki diğer sitelere yaptığınız ziyaretlere göre size reklam göstermesini sağlar. Reklamları Google seçer — çizim içeriğinizi, dosya adlarınızı veya uygulamada oluşturduğunuz hiçbir şeyi asla görmezler.' },
          { t: 'p', html: 'Kişiselleştirilmiş reklamları <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Reklam Ayarları</a>ndan kapatabilir veya üçüncü taraf reklam çerezlerini daha genel olarak <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (Avrupa\'da <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>) üzerinden reddedebilirsiniz. Google\'ın, reklamlarını gösteren sitelerden gelen verileri nasıl kullandığı <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a> adresinde açıklanmıştır.' },
        ],
      },
      {
        h: 'Çerezler ve yerel depolama',
        blocks: [
          { t: 'p', html: 'İki tür çerez kullanılır. Google Analytics hem web sitesinde hem uygulamada <code>_ga</code> ve <code>_ga_*</code> çerezlerini ayarlar — bunlar, tekrar ziyaretlerin yeni ziyaretçi olarak sayılmaması için tarayıcıları ayırt eden rastgele bir tanımlayıcı içerir; en fazla iki yıl sonra sona erer ve sizi kişisel olarak tanımlamak için kullanılamaz. Uygulamada, Google AdSense ve reklam ortakları, yukarıdaki Reklamlar bölümünde açıklandığı gibi reklam sunmak ve ölçmek için ek reklam çerezleri ayarlar. Sosyal medya çerezi yoktur ve web sitesinin kendisi reklam çerezi ayarlamaz.' },
          { t: 'p', html: "Ayrıca web sitesi dil tercihinizi hatırlar; uygulama da çizimlerinizi ve geri alma geçmişinizi tarayıcının yerel depolamasında saklar. Bu veriler cihazınızdan asla ayrılmaz. Google Drive kullanıyorsanız uygulama, Google Drive bölümünde anlatıldığı gibi Google erişimini ve Google hesabınızın e-posta adresini de yerel depolamada tutar." },
        ],
      },
      {
        h: 'Seçenekleriniz',
        blocks: [
          { t: 'p', html: 'Analitikte sayılmak istemiyorsanız, tarayıcınızda Google Analytics çerezlerini engelleyebilir, bir içerik engelleyici kullanabilir veya <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics devre dışı bırakma eklentisini</a> yükleyebilirsiniz. Web sitesi ve uygulama analitik olmadan tamamen aynı şekilde çalışır.' },
          { t: 'p', html: 'Reklamlar için, <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Reklam Ayarları</a>ndan reklam kişiselleştirmeyi kapatabilirsiniz — uygulamada yine reklam görürsünüz, ancak bunlar ilgi alanlarınıza veya gezinme geçmişinize dayanmaz.' },
        ],
      },
      {
        h: 'Bu politikadaki değişiklikler',
        blocks: [
          { t: 'p', html: 'Veri uygulamalarımız değişirse — örneğin yeni bir üçüncü taraf hizmeti eklenirse — bu sayfa güncellenir ve üstteki tarih yenilenir.' },
        ],
      },
      {
        h: 'İletişim',
        blocks: [
          { t: 'p', html: 'Gizlilikle ilgili sorularınız mı var? <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a>\'da bir issue açın veya <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit topluluğunda</a> sorun.' },
        ],
      },
    ],
  },

  zh: {
    title: '隐私政策 — KulmanLab',
    desc: 'KulmanLab 如何处理您的数据：图纸保留在您的设备上，无需账户。使用 Google Analytics 收集匿名使用指标；应用内通过 Google AdSense 展示广告。',
    heading: '隐私政策',
    updated: "最后更新：2026年12月22日",
    summaryHeading: '简要说明',
    summary: [
      '您的图纸存储在您的浏览器中，除非您选择将其保存到您自己的 Google 云端硬盘，否则不会离开您的设备。您的所有作品都属于您自己。',
      '没有账户、无需注册、不收集电子邮件。我们不知道您是谁。',
      '我们使用 Google Analytics 统计访问量并了解哪些功能被使用。它永远看不到您的图纸内容。托管本网站和应用的 Cloudflare 也会统计访问量，但不使用 Cookie。',
      "应用会将崩溃和错误报告给 Sentry，以便修复。报告包含错误、浏览器和应用版本——绝不包含您的图纸、文件名或任何能识别您身份的信息。",
      '应用免费使用，靠广告维持运营（Google AdSense）。您的图纸绝不会被用于广告，我们也绝不出售您的数据。',
    ],
    sections: [
      {
        h: '您的图纸保留在您的设备上',
        blocks: [
          { t: 'p', html: '您在 KulmanLab CAD 中绘制的所有内容都保存在您自己设备上的浏览器本地存储（IndexedDB）中。图纸绝不会上传到我们的任何服务器——只有在您将其保存到自己的 Google 云端硬盘时才会离开您的设备，详见下文。应用打开后，即使没有互联网连接也能继续工作。打开或重新加载应用以及使用 Google Drive 时需要联网。' },
          { t: 'p', html: '由于您的文件只存在于您的浏览器中，您对它们拥有完全的控制权。您可以在<a href="/zh/docs/commands/file-manager/">文件面板</a>中删除单个图纸，使用 <a href="/zh/docs/commands/wipestorage/">wipestorage</a> 命令一次性清除全部内容，或在浏览器设置中清除站点数据。我们无法访问、恢复或替您删除文件——我们从未持有它们。' },
        ],
      },
      {
        h: "Google 云端硬盘",
        blocks: [
          { t: 'p', html: "保存到 <strong>Google 云端硬盘</strong>是可选的。如果您在导出管理器中选择 Google 云端硬盘，应用会把这次导出保存到您自己 Google 云端硬盘中的 KulmanLab 文件夹。除非您主动选择，否则不会向 Google 云端硬盘发送任何内容；第一次使用时，Google 会请您登录并允许访问。" },
          { t: 'p', html: "<strong>分享图纸</strong>会把它保存到您的 KulmanLab 文件夹，并仅对这一个文件开启 Google 的“知道链接的任何人”设置，这样您把链接给到的任何人都能打开它，无需 Google 帐号。打开链接时，图纸从 Google 读取，并在打开者自己的浏览器中保存一份副本；对方的修改永远不会影响您的文件。链接只包含文件的 ID，分析统计不会记录它。在“分享”窗口中关闭链接分享，或从您的云端硬盘中永久删除该文件，链接即失效。" },
          { t: 'p', html: "<strong>从 Google 云端硬盘导入</strong>会打开 Google 自己的文件选择器，其中只显示 DXF 和 JSON 文件。您选择的文件会被下载到浏览器一次，并作为副本在其中打开；应用永远不会修改或删除您云端硬盘中的该文件。" },
          { t: 'p', html: "应用只向 Google 申请 <code>drive.file</code> 权限：它只能查看和修改它自己保存到您云端硬盘的文件，以及您在 Google 文件选择器中为它选择的文件，绝不会触及云端硬盘中的其他任何内容。除这项访问权限外，它只从 Google 获取您帐号的电子邮件地址，并将其保存在您的浏览器中，以便下次告诉 Google 使用哪个帐号——该地址永远不会发送给我们或任何其他人。文件直接在您的浏览器和 Google 之间传输——绝不会经过或停留在我们的任何服务器上——云端硬盘中的任何内容都不会用于广告或分析。" },
          { t: 'p', html: "Google 授予的访问权限最长有效一小时。它与该电子邮件地址一起保存在浏览器的本地存储中，因此重新加载页面或在另一个标签页中打开应用都不会再次请求；过期后，应用会向 Google 申请新的访问权限。在浏览器中清除网站数据会同时删除二者。您可以随时在<a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google 帐号设置</a>中撤销 KulmanLab 的访问权限。已保存的文件会留在您的云端硬盘中，您可以像管理其他文件一样管理或删除它们。" },
          { t: 'p', html: "KulmanLab 对从 Google API 获得的信息的使用以及向任何其他应用的传输，将遵守<a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>，包括其中的有限使用（Limited Use）要求。" },
        ],
      },
      {
        h: '无账户，不收集个人数据',
        blocks: [
          { t: 'p', html: 'KulmanLab 没有登录、没有注册、也不收集电子邮件。我们不收集您的姓名、电子邮件地址或任何其他可识别您个人身份的信息，我们没有任何东西可出售或分享。' },
        ],
      },
      {
        h: '分析统计',
        blocks: [
          { t: 'p', html: '本网站（kulmanlab.com）和应用（app.kulmanlab.com）使用 <strong>Google Analytics 4</strong> 收集匿名使用指标。它告诉我们诸如有多少人访问、阅读了哪些页面、位于哪个国家/地区（大致位置，由 IP 地址推算——Google Analytics 4 不存储 IP 地址），以及使用何种浏览器和设备类型。' },
          { t: 'p', html: '在网站上，我们还记录少量匿名交互事件：' },
          { t: 'ul', items: [
            '点击"启动应用"及类似按钮，',
            '点击外部链接（链接的目标地址），',
            '页面滚动深度，以及您使用的界面语言。',
          ] },
          { t: 'p', html: '这些都不包含您的图纸内容、文件名或您在应用中创建的任何内容。分析数据由 Google 依据 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 隐私权政策</a>处理。' },
          { t: 'p', html: '两者还使用其托管公司提供的 <strong>Cloudflare Web Analytics</strong> 来统计访问量并衡量页面加载速度。它不设置 Cookie，也永远看不到您的图纸。这些数据依据 <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare 隐私政策</a>处理。' },
        ],
      },
      {
        h: "错误报告",
        blocks: [
          { t: 'p', html: "应用（app.kulmanlab.com）使用 <strong>Sentry</strong> 来发现并修复错误。当应用出现故障时，会向 Sentry 发送一份报告，内容包括错误消息和堆栈跟踪、应用版本、运行所在的网站地址、浏览器、操作系统和设备类型，以及错误发生前应用自身操作的简短轨迹（例如点击了哪个按钮）。" },
          { t: 'p', html: "报告不包含您的图纸内容、文件名、控制台输出、Cookie、请求标头、页面地址参数或任何个人信息——应用已配置为不收集这些内容，我们仅将 Sentry 用于错误，不启用性能追踪，也不录制会话。每种不同的错误每次访问最多报告一次，每次访问最多十次。报告存储在 Sentry 位于美国的服务器上，并按照 <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry 隐私政策</a> 处理。屏蔽 sentry.io 的内容拦截器会阻止报告发送，没有这些报告应用的运行也完全一样。" },
        ],
      },
      {
        h: '广告',
        blocks: [
          { t: 'p', html: '应用（app.kulmanlab.com）免费使用，通过 <strong>Google AdSense</strong> 投放的广告维持运营。本网站（kulmanlab.com）不展示广告。' },
          { t: 'p', html: '包括 Google 在内的第三方供应商会使用 Cookie，根据您之前对本网站或其他网站的访问来投放广告。Google 使用广告 Cookie，使其及其合作伙伴能够根据您对本应用和/或互联网上其他网站的访问情况向您展示广告。广告由 Google 挑选——它们永远看不到您的图纸内容、文件名或您在应用中创建的任何内容。' },
          { t: 'p', html: '您可以在 <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google 广告设置</a>中停用个性化广告，或在 <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a>（欧洲用户可访问 <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>）更全面地拒绝第三方广告 Cookie。Google 如何使用展示其广告的网站中的数据，请参阅 <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>。' },
        ],
      },
      {
        h: 'Cookie 与本地存储',
        blocks: [
          { t: 'p', html: '本站使用两类 Cookie。Google Analytics 在网站和应用上都会设置 <code>_ga</code> 和 <code>_ga_*</code>——它们包含一个用于区分浏览器的随机标识符，使重复访问不被计为新访客；有效期最长两年，无法用于识别您的个人身份。在应用中，Google AdSense 及其广告合作伙伴会设置额外的广告 Cookie 来投放和衡量广告，如上文"广告"部分所述。没有社交媒体 Cookie，网站本身也不设置任何广告 Cookie。' },
          { t: 'p', html: "此外，网站会记住您的语言偏好，应用会将您的图纸和撤销历史存储在浏览器本地存储中。这些数据永远不会离开您的设备。如果您使用 Google 云端硬盘，应用还会在本地存储中保存 Google 访问权限和您 Google 帐号的电子邮件地址，详见“Google 云端硬盘”一节。" },
        ],
      },
      {
        h: '您的选择',
        blocks: [
          { t: 'p', html: '如果您不希望被计入分析统计，可以在浏览器中屏蔽 Google Analytics Cookie、使用内容拦截器，或安装 <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics 停用插件</a>。没有分析统计，网站和应用的运行完全不受影响。' },
          { t: 'p', html: '对于广告，您可以在 <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google 广告设置</a>中关闭广告个性化——您在应用中仍会看到广告，但它们不会基于您的兴趣或浏览历史。' },
        ],
      },
      {
        h: '政策变更',
        blocks: [
          { t: 'p', html: '如果我们的数据处理方式发生变化——例如新增第三方服务——本页面将随之更新，顶部的日期也会修改。' },
        ],
      },
      {
        h: '联系我们',
        blocks: [
          { t: 'p', html: '对隐私有疑问？请在 <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> 上提交 issue，或在 <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit 社区</a>提问。' },
        ],
      },
    ],
  },

  hi: {
    title: 'गोपनीयता नीति — KulmanLab',
    desc: 'KulmanLab आपके डेटा को कैसे संभालता है: ड्रॉइंग आपके डिवाइस पर रहती हैं, कोई खाता नहीं। अनाम उपयोग मेट्रिक्स के लिए Google Analytics; ऐप में Google AdSense के विज्ञापन।',
    heading: 'गोपनीयता नीति',
    updated: "अंतिम अद्यतन: 22 दिसंबर 2026",
    summaryHeading: 'संक्षेप में',
    summary: [
      'आपकी ड्रॉइंग आपके ब्राउज़र में संग्रहीत होती हैं और आपके डिवाइस पर ही रहती हैं, जब तक आप उन्हें अपनी Google Drive में सहेजना न चुनें। आपका सारा काम आपका है।',
      'कोई खाता नहीं, कोई साइन-अप नहीं, कोई ईमेल नहीं। हम नहीं जानते कि आप कौन हैं।',
      'हम विज़िट गिनने और यह समझने के लिए Google Analytics का उपयोग करते हैं कि कौन-सी सुविधाएँ उपयोग होती हैं। यह आपकी ड्रॉइंग की सामग्री कभी नहीं देखता। साइट और ऐप को होस्ट करने वाला Cloudflare भी बिना कुकीज़ के विज़िट गिनता है।',
      "ऐप क्रैश और त्रुटियों की रिपोर्ट Sentry को भेजता है ताकि उन्हें ठीक किया जा सके। रिपोर्ट में त्रुटि, ब्राउज़र और ऐप का संस्करण होता है — आपके ड्रॉइंग, फ़ाइल नाम या आपको पहचानने वाली कोई भी चीज़ कभी नहीं।",
      'ऐप मुफ़्त है और विज्ञापनों (Google AdSense) से चलता है। आपकी ड्रॉइंग कभी विज्ञापन के लिए उपयोग नहीं होतीं, और हम आपका डेटा कभी नहीं बेचते।',
    ],
    sections: [
      {
        h: 'आपकी ड्रॉइंग आपके डिवाइस पर रहती हैं',
        blocks: [
          { t: 'p', html: 'KulmanLab CAD में आप जो कुछ भी बनाते हैं, वह आपके अपने डिवाइस पर ब्राउज़र के लोकल स्टोरेज (IndexedDB) में सहेजा जाता है। ड्रॉइंग कभी हमारे किसी सर्वर पर अपलोड नहीं होतीं — वे आपके डिवाइस से बाहर तभी जाती हैं जब उन्हें आपकी अपनी Google Drive में सहेजा जाए, जैसा नीचे बताया गया है। एक बार खुलने के बाद ऐप इंटरनेट कनेक्शन के बिना भी चलता रहता है। इसे खोलने या रीलोड करने और Google Drive का उपयोग करने के लिए कनेक्शन चाहिए।' },
          { t: 'p', html: 'चूँकि आपकी फ़ाइलें केवल आपके ब्राउज़र में मौजूद हैं, उन पर पूरा नियंत्रण आपका है। आप <a href="/hi/docs/commands/file-manager/">फ़ाइल पैनल</a> से अलग-अलग ड्रॉइंग हटा सकते हैं, <a href="/hi/docs/commands/wipestorage/">wipestorage</a> कमांड से एक साथ सब कुछ मिटा सकते हैं, या ब्राउज़र सेटिंग्स में साइट डेटा साफ़ कर सकते हैं। हम आपकी फ़ाइलों तक न पहुँच सकते हैं, न उन्हें पुनर्स्थापित कर सकते हैं, न आपकी ओर से हटा सकते हैं — वे कभी हमारे पास होती ही नहीं।' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "<strong>Google Drive</strong> में सहेजना वैकल्पिक है। एक्सपोर्ट मैनेजर में Google Drive चुनने पर ऐप वह एक्सपोर्ट आपकी अपनी Google Drive के KulmanLab फ़ोल्डर में सहेजता है। जब तक आप इसे न चुनें, Google Drive पर कुछ नहीं भेजा जाता, और पहली बार Google साइन इन करने और अनुमति देने के लिए कहता है।" },
          { t: 'p', html: "<strong>ड्रॉइंग साझा करने</strong> पर वह आपके KulmanLab फ़ोल्डर में सहेजी जाती है और सिर्फ़ उसी फ़ाइल के लिए Google की \"लिंक वाला कोई भी व्यक्ति\" सेटिंग चालू हो जाती है, ताकि जिसे भी लिंक दिया जाए, वह बिना Google खाते के उसे खोल सके। लिंक खोलने पर ड्रॉइंग Google से पढ़ी जाती है और उसकी एक कॉपी खोलने वाले के अपने ब्राउज़र में सहेजी जाती है; उसके बदलाव कभी आपकी फ़ाइल तक नहीं पहुँचते। लिंक में सिर्फ़ फ़ाइल की ID होती है, जिसे एनालिटिक्स दर्ज नहीं करता। साझा करें विंडो में लिंक शेयरिंग बंद करने या फ़ाइल को अपनी Drive से स्थायी रूप से हटाने पर लिंक काम करना बंद कर देता है।" },
          { t: 'p', html: "<strong>Google Drive से आयात</strong> Google का अपना फ़ाइल पिकर खोलता है, जिसमें सिर्फ़ DXF और JSON फ़ाइलें दिखती हैं। चुनी गई फ़ाइल एक बार ब्राउज़र में डाउनलोड होती है और वहीं कॉपी के रूप में खुलती है; ऐप आपकी Drive की फ़ाइल को कभी नहीं बदलता या हटाता।" },
          { t: 'p', html: "ऐप Google से सिर्फ़ <code>drive.file</code> अनुमति माँगता है: वह केवल उन्हीं फ़ाइलों को देख और बदल सकता है जिन्हें वह खुद आपकी Drive में सहेजता है और जिन्हें Google के फ़ाइल पिकर में उसके लिए चुना जाता है, आपकी Drive की और किसी चीज़ को कभी नहीं। इस पहुँच के अलावा उसे Google से सिर्फ़ आपके खाते का ईमेल पता मिलता है, जिसे वह ब्राउज़र में रखता है ताकि अगली बार Google को बता सके कि कौन-सा खाता इस्तेमाल करना है — यह कभी हमें या किसी और को नहीं भेजा जाता। फ़ाइलें सीधे आपके ब्राउज़र और Google के बीच जाती हैं — वे कभी हमारे किसी सर्वर से होकर नहीं गुज़रतीं और न वहाँ रहती हैं — और आपकी Drive की कोई भी चीज़ विज्ञापन या एनालिटिक्स के लिए इस्तेमाल नहीं होती।" },
          { t: 'p', html: "Google से मिली पहुँच अधिकतम एक घंटे तक मान्य होती है। यह उस ईमेल पते के साथ ब्राउज़र के लोकल स्टोरेज में रखी जाती है, इसलिए पेज रीलोड करने या ऐप को दूसरे टैब में खोलने पर यह दोबारा नहीं माँगी जाती, और समय पूरा होने पर ऐप Google से नई पहुँच माँगता है। ब्राउज़र में साइट डेटा साफ़ करने से दोनों हट जाते हैं। KulmanLab की पहुँच कभी भी <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google खाता सेटिंग</a> में हटाई जा सकती है। पहले से सहेजी गई फ़ाइलें आपकी Drive में रहती हैं, जहाँ उन्हें किसी भी दूसरी फ़ाइल की तरह संभाला या हटाया जा सकता है।" },
          { t: 'p', html: "Google API से प्राप्त जानकारी का KulmanLab द्वारा उपयोग और किसी अन्य ऐप को उसका हस्तांतरण <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a> का पालन करेगा, जिसमें सीमित उपयोग (Limited Use) की आवश्यकताएँ भी शामिल हैं।" },
        ],
      },
      {
        h: 'कोई खाता नहीं, कोई व्यक्तिगत डेटा नहीं',
        blocks: [
          { t: 'p', html: 'KulmanLab में कोई लॉगिन, कोई पंजीकरण और कोई ईमेल संग्रह नहीं है। हम आपका नाम, ईमेल पता या ऐसी कोई भी जानकारी एकत्र नहीं करते जो आपकी व्यक्तिगत पहचान कराए — और हमारे पास बेचने या साझा करने के लिए कुछ भी नहीं है।' },
        ],
      },
      {
        h: 'एनालिटिक्स',
        blocks: [
          { t: 'p', html: 'यह वेबसाइट (kulmanlab.com) और ऐप (app.kulmanlab.com) अनाम उपयोग मेट्रिक्स एकत्र करने के लिए <strong>Google Analytics 4</strong> का उपयोग करते हैं। इससे हमें पता चलता है कि कितने लोग आते हैं, कौन-से पेज पढ़ते हैं, वे किस देश में हैं (अनुमानित, IP पते से निकाला गया — Google Analytics 4 IP पते संग्रहीत नहीं करता), और कौन-सा ब्राउज़र व डिवाइस प्रकार उपयोग करते हैं।' },
          { t: 'p', html: 'वेबसाइट पर हम कुछ अनाम इंटरैक्शन इवेंट भी दर्ज करते हैं:' },
          { t: 'ul', items: [
            '"ऐप लॉन्च करें" और इसी तरह के बटनों पर क्लिक,',
            'बाहरी लिंक पर क्लिक (लिंक का गंतव्य पता),',
            'आप पेज को कितना नीचे स्क्रॉल करते हैं, और कौन-सी इंटरफ़ेस भाषा उपयोग करते हैं।',
          ] },
          { t: 'p', html: 'इनमें से किसी में भी आपकी ड्रॉइंग की सामग्री, फ़ाइल नाम या ऐप में आपके द्वारा बनाई गई कोई भी चीज़ शामिल नहीं है। एनालिटिक्स डेटा को Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google गोपनीयता नीति</a> के अंतर्गत संसाधित करता है।' },
          { t: 'p', html: 'दोनों विज़िट गिनने और पेज लोड होने की गति मापने के लिए <strong>Cloudflare Web Analytics</strong> का भी उपयोग करते हैं, जो इन्हें होस्ट करने वाली कंपनी की सेवा है। यह कोई कुकी सेट नहीं करता और आपकी ड्रॉइंग कभी नहीं देखता। यह डेटा <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare की गोपनीयता नीति</a> के अनुसार संसाधित होता है।' },
        ],
      },
      {
        h: "त्रुटि रिपोर्टिंग",
        blocks: [
          { t: 'p', html: "ऐप (app.kulmanlab.com) बग खोजने और ठीक करने के लिए <strong>Sentry</strong> का उपयोग करता है। जब ऐप में कुछ टूटता है, तो Sentry को एक रिपोर्ट भेजी जाती है जिसमें त्रुटि संदेश और स्टैक ट्रेस, ऐप का संस्करण, वह वेबसाइट पता जिस पर वह चल रहा था, ब्राउज़र, ऑपरेटिंग सिस्टम और डिवाइस का प्रकार, तथा त्रुटि से पहले ऐप की अपनी क्रियाओं का एक छोटा सा सिलसिला (जैसे कौन सा बटन क्लिक किया गया) शामिल होता है।" },
          { t: 'p', html: "रिपोर्ट में आपके ड्रॉइंग की सामग्री, फ़ाइल नाम, कंसोल आउटपुट, कुकीज़, अनुरोध हेडर, पृष्ठ पते के पैरामीटर या कोई व्यक्तिगत जानकारी शामिल नहीं होती — ऐप को इन्हें एकत्र न करने के लिए कॉन्फ़िगर किया गया है, और हम Sentry का उपयोग केवल त्रुटियों के लिए करते हैं, प्रदर्शन ट्रेसिंग या सत्र रिकॉर्डिंग के बिना। प्रत्येक अलग त्रुटि प्रति विज़िट अधिकतम एक बार, और प्रति विज़िट अधिकतम दस बार रिपोर्ट की जाती है। रिपोर्ट Sentry के संयुक्त राज्य अमेरिका स्थित सर्वरों पर संग्रहीत होती हैं और <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry की गोपनीयता नीति</a> के अंतर्गत संसाधित की जाती हैं। sentry.io को ब्लॉक करने वाले कंटेंट ब्लॉकर रिपोर्ट भेजे जाने से रोकते हैं, और ऐप उनके बिना भी उसी तरह काम करता है।" },
        ],
      },
      {
        h: 'विज्ञापन',
        blocks: [
          { t: 'p', html: 'ऐप (app.kulmanlab.com) उपयोग के लिए मुफ़्त है और <strong>Google AdSense</strong> के माध्यम से दिखाए गए विज्ञापनों से चलता है। यह वेबसाइट (kulmanlab.com) विज्ञापन नहीं दिखाती।' },
          { t: 'p', html: 'Google सहित तृतीय-पक्ष विक्रेता, इस या अन्य वेबसाइटों पर आपकी पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग करते हैं। विज्ञापन कुकीज़ के उपयोग से Google और उसके भागीदार, ऐप और/या इंटरनेट की अन्य साइटों पर आपकी विज़िट के आधार पर आपको विज्ञापन दिखा पाते हैं। विज्ञापन Google चुनता है — वे आपकी ड्रॉइंग की सामग्री, फ़ाइल नाम या ऐप में बनाई गई कोई भी चीज़ कभी नहीं देखते।' },
          { t: 'p', html: 'आप <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google विज्ञापन सेटिंग</a> में वैयक्तिकृत विज्ञापन बंद कर सकते हैं, या <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (यूरोप में <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>) पर तृतीय-पक्ष विज्ञापन कुकीज़ को व्यापक रूप से अस्वीकार कर सकते हैं। Google अपने विज्ञापन दिखाने वाली साइटों के डेटा का उपयोग कैसे करता है, यह <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a> पर बताया गया है।' },
        ],
      },
      {
        h: 'कुकीज़ और लोकल स्टोरेज',
        blocks: [
          { t: 'p', html: 'दो प्रकार की कुकीज़ उपयोग होती हैं। Google Analytics वेबसाइट और ऐप दोनों पर <code>_ga</code> और <code>_ga_*</code> सेट करता है — इनमें एक यादृच्छिक पहचानकर्ता होता है जो ब्राउज़रों में अंतर करता है ताकि बार-बार की विज़िट नए आगंतुक के रूप में न गिनी जाएँ; ये अधिकतम दो साल में समाप्त हो जाती हैं और आपकी व्यक्तिगत पहचान के लिए उपयोग नहीं की जा सकतीं। ऐप में, Google AdSense और उसके विज्ञापन भागीदार विज्ञापन दिखाने और मापने के लिए अतिरिक्त विज्ञापन कुकीज़ सेट करते हैं, जैसा ऊपर विज्ञापन अनुभाग में बताया गया है। कोई सोशल-मीडिया कुकीज़ नहीं हैं, और वेबसाइट स्वयं कोई विज्ञापन कुकीज़ सेट नहीं करती।' },
          { t: 'p', html: "इसके अलावा, वेबसाइट आपकी भाषा वरीयता याद रखती है और ऐप आपकी ड्रॉइंग तथा पूर्ववत (undo) इतिहास ब्राउज़र के लोकल स्टोरेज में रखता है। यह डेटा कभी आपके डिवाइस से बाहर नहीं जाता। Google Drive इस्तेमाल करने पर ऐप लोकल स्टोरेज में Google की पहुँच और आपके Google खाते का ईमेल पता भी रखता है, जैसा Google Drive अनुभाग में बताया गया है।" },
        ],
      },
      {
        h: 'आपके विकल्प',
        blocks: [
          { t: 'p', html: 'यदि आप एनालिटिक्स में गिने जाना नहीं चाहते, तो आप ब्राउज़र में Google Analytics कुकीज़ ब्लॉक कर सकते हैं, कोई कंटेंट ब्लॉकर उपयोग कर सकते हैं, या <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics ऑप्ट-आउट ऐड-ऑन</a> इंस्टॉल कर सकते हैं। एनालिटिक्स के बिना वेबसाइट और ऐप बिल्कुल वैसे ही काम करते हैं।' },
          { t: 'p', html: 'विज्ञापनों के लिए, आप <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google विज्ञापन सेटिंग</a> में विज्ञापन वैयक्तिकरण बंद कर सकते हैं — ऐप में विज्ञापन फिर भी दिखेंगे, लेकिन वे आपकी रुचियों या ब्राउज़िंग इतिहास पर आधारित नहीं होंगे।' },
        ],
      },
      {
        h: 'इस नीति में बदलाव',
        blocks: [
          { t: 'p', html: 'यदि हमारी डेटा प्रथाएँ बदलती हैं — उदाहरण के लिए, कोई नई तृतीय-पक्ष सेवा जुड़ती है — तो यह पेज अद्यतन किया जाएगा और ऊपर की तारीख़ संशोधित होगी।' },
        ],
      },
      {
        h: 'संपर्क',
        blocks: [
          { t: 'p', html: 'गोपनीयता के बारे में प्रश्न? <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> पर issue खोलें या <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit समुदाय</a> में पूछें।' },
        ],
      },
    ],
  },

  ar: {
    title: 'سياسة الخصوصية — KulmanLab',
    desc: 'كيف يتعامل KulmanLab مع بياناتك: تبقى الرسومات على جهازك، بدون حسابات. Google Analytics لمقاييس استخدام مجهولة الهوية؛ إعلانات في التطبيق عبر Google AdSense.',
    heading: 'سياسة الخصوصية',
    updated: "آخر تحديث: 22 ديسمبر 2026",
    summaryHeading: 'النسخة المختصرة',
    summary: [
      'تُخزَّن رسوماتك في متصفحك وتبقى على جهازك، إلا إذا اخترت حفظها في Google Drive الخاص بك. كل عملك ملك لك.',
      'لا توجد حسابات ولا تسجيل ولا بريد إلكتروني. نحن لا نعرف من أنت.',
      'نستخدم Google Analytics لعدّ الزيارات وفهم الميزات المستخدمة. وهو لا يرى محتوى رسوماتك أبدًا. تعدّ Cloudflare، التي تستضيف الموقع والتطبيق، الزيارات أيضًا دون ملفات تعريف ارتباط.',
      "يبلغ التطبيق Sentry عن الأعطال والأخطاء ليتسنى إصلاحها. تحتوي التقارير على الخطأ والمتصفح وإصدار التطبيق — ولا تحتوي أبدًا على رسوماتك أو أسماء ملفاتك أو أي شيء يحدد هويتك.",
      'التطبيق مجاني ويموَّل بالإعلانات (Google AdSense). لا تُستخدم رسوماتك للإعلانات أبدًا، ولا نبيع بياناتك أبدًا.',
    ],
    sections: [
      {
        h: 'رسوماتك تبقى على جهازك',
        blocks: [
          { t: 'p', html: 'كل ما ترسمه في KulmanLab CAD يُحفظ في التخزين المحلي لمتصفحك (IndexedDB) على جهازك الخاص. لا تُرفَع الرسومات أبدًا إلى أي خادم تابع لنا — ولا تغادر جهازك إلا إذا حفظتها في Google Drive الخاص بك، كما هو موضّح أدناه. بعد فتح التطبيق يستمر في العمل دون اتصال بالإنترنت. تحتاج إلى اتصال لفتحه أو إعادة تحميله ولاستخدام Google Drive.' },
          { t: 'p', html: 'ولأن ملفاتك موجودة في متصفحك فقط، فأنت تتحكم فيها تحكمًا كاملًا. يمكنك حذف رسومات فردية من <a href="/ar/docs/commands/file-manager/">لوحة الملفات</a>، أو مسح كل شيء دفعة واحدة بأمر <a href="/ar/docs/commands/wipestorage/">wipestorage</a>، أو مسح بيانات الموقع من إعدادات المتصفح. لا يمكننا الوصول إلى ملفاتك أو استعادتها أو حذفها نيابة عنك — فهي ليست لدينا أصلًا.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "الحفظ في <strong>Google Drive</strong> اختياري. إذا اخترت Google Drive في مدير التصدير، يحفظ التطبيق ذلك التصدير في مجلد KulmanLab على Google Drive الخاص بك. لا يُرسَل أي شيء إلى Google Drive ما لم تختر ذلك، وفي المرة الأولى تطلب منك Google تسجيل الدخول والسماح بالوصول." },
          { t: 'p', html: "<strong>مشاركة رسم</strong> تحفظه في مجلد KulmanLab وتفعّل لهذا الملف وحده إعداد Google \"أي مستخدم لديه الرابط\"، فيتمكن كل من يصله الرابط من فتحه دون حساب Google. عند فتح الرابط يُقرأ الرسم من Google وتُحفظ نسخة منه في متصفح من فتحه؛ ولا تصل تعديلاته إلى ملفك أبدًا. لا يحمل الرابط سوى معرّف الملف، ولا تسجّله التحليلات. إيقاف المشاركة بالرابط في نافذة المشاركة، أو حذف الملف نهائيًا من Drive الخاص بك، يوقف عمل الرابط." },
          { t: 'p', html: "<strong>الاستيراد من Google Drive</strong> يفتح أداة اختيار الملفات الخاصة بـ Google نفسها، ولا تعرض إلا ملفات DXF وJSON. يُنزَّل الملف المختار مرة واحدة إلى المتصفح ويُفتح فيه كنسخة؛ ولا يغيّر التطبيق الملف في Drive أو يحذفه أبدًا." },
          { t: 'p', html: "لا يطلب التطبيق من Google سوى إذن <code>drive.file</code>: فلا يمكنه أن يرى أو يغيّر إلا الملفات التي يحفظها هو نفسه في Drive الخاص بك والملفات التي تختارها له في أداة اختيار الملفات من Google، ولا شيء آخر في Drive أبدًا. وإلى جانب هذا الوصول، لا يتلقى من Google إلا عنوان البريد الإلكتروني للحساب، ويحتفظ به في المتصفح ليخبر Google في المرة التالية بالحساب الذي يجب استخدامه — ولا يُرسَل أبدًا إلينا أو إلى أي أحد آخر. تنتقل الملفات مباشرة بين المتصفح وGoogle — ولا تمر أبدًا عبر أي خادم لنا ولا تبقى عليه — ولا يُستخدم أي شيء من Drive الخاص بك للإعلانات أو التحليلات." },
          { t: 'p', html: "يبقى الوصول الذي تمنحه Google صالحًا لساعة واحدة على الأكثر. ويُحفظ في التخزين المحلي للمتصفح مع عنوان البريد الإلكتروني هذا، فلا تطلبه إعادة تحميل الصفحة أو فتح التطبيق في علامة تبويب أخرى من جديد، وعند انتهاء صلاحيته يطلب التطبيق من Google وصولًا جديدًا. مسح بيانات الموقع في المتصفح يزيلهما معًا. يمكنك إلغاء وصول KulmanLab في أي وقت من <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">إعدادات حساب Google</a>. تبقى الملفات المحفوظة مسبقًا في Drive الخاص بك، حيث تديرها أو تحذفها مثل أي ملف آخر." },
          { t: 'p', html: "سيلتزم استخدام KulmanLab للمعلومات الواردة من واجهات Google البرمجية ونقلها إلى أي تطبيق آخر بـ<a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>، بما في ذلك متطلبات الاستخدام المحدود (Limited Use)." },
        ],
      },
      {
        h: 'لا حسابات، لا بيانات شخصية',
        blocks: [
          { t: 'p', html: 'لا يوجد في KulmanLab تسجيل دخول ولا تسجيل حساب ولا جمع للبريد الإلكتروني. نحن لا نجمع اسمك أو عنوان بريدك الإلكتروني أو أي معلومات أخرى تحدد هويتك الشخصية — وليس لدينا ما نبيعه أو نشاركه.' },
        ],
      },
      {
        h: 'التحليلات',
        blocks: [
          { t: 'p', html: 'يستخدم هذا الموقع (kulmanlab.com) والتطبيق (app.kulmanlab.com) <strong>Google Analytics 4</strong> لجمع مقاييس استخدام مجهولة الهوية. يخبرنا هذا مثلًا بعدد الزائرين، والصفحات التي يقرؤونها، والبلد الذي يوجدون فيه (تقريبي، مستنتَج من عنوان IP — لا يخزّن Google Analytics 4 عناوين IP)، ونوع المتصفح والجهاز المستخدم.' },
          { t: 'p', html: 'كما نسجّل على الموقع بعض أحداث التفاعل مجهولة الهوية:' },
          { t: 'ul', items: [
            'النقرات على زر «تشغيل التطبيق» والأزرار المشابهة،',
            'النقرات على الروابط الخارجية (عنوان وجهة الرابط)،',
            'مدى تمريرك لأسفل الصفحة، ولغة الواجهة التي تستخدمها.',
          ] },
          { t: 'p', html: 'لا يتضمن أي من ذلك محتوى رسوماتك أو أسماء ملفاتك أو أي شيء تنشئه في التطبيق. تُعالَج بيانات التحليلات بواسطة Google وفق <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">سياسة خصوصية Google</a>.' },
          { t: 'p', html: 'يستخدم كلاهما أيضًا <strong>Cloudflare Web Analytics</strong> من الشركة التي تستضيفهما لعدّ الزيارات وقياس سرعة تحميل الصفحات. لا يضع أي ملفات تعريف ارتباط ولا يرى رسوماتك أبدًا. تُعالَج هذه البيانات وفق <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">سياسة خصوصية Cloudflare</a>.' },
        ],
      },
      {
        h: "الإبلاغ عن الأخطاء",
        blocks: [
          { t: 'p', html: "يستخدم التطبيق (app.kulmanlab.com) خدمة <strong>Sentry</strong> لاكتشاف الأخطاء وإصلاحها. عندما يتعطل شيء في التطبيق، يُرسل تقرير إلى Sentry يتضمن رسالة الخطأ وتتبع المكدس وإصدار التطبيق وعنوان الموقع الذي كان يعمل عليه والمتصفح ونظام التشغيل ونوع الجهاز، إضافة إلى أثر قصير لإجراءات التطبيق نفسه التي سبقت الخطأ (مثل الزر الذي نُقر عليه)." },
          { t: 'p', html: "لا تتضمن التقارير محتوى رسوماتك ولا أسماء الملفات ولا مخرجات وحدة التحكم ولا ملفات تعريف الارتباط ولا ترويسات الطلب ولا معلمات عنوان الصفحة ولا أي معلومات شخصية — فالتطبيق مهيأ لعدم جمعها، ونستخدم Sentry للأخطاء فقط، دون تتبع للأداء ودون تسجيل للجلسات. يُبلَّغ عن كل خطأ مختلف مرة واحدة على الأكثر في الزيارة الواحدة، وعشرة أخطاء على الأكثر في الزيارة. تُخزَّن التقارير على خوادم Sentry في الولايات المتحدة وتُعالج وفق <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">سياسة خصوصية Sentry</a>. تمنع أدوات حظر المحتوى التي تحظر sentry.io إرسال التقارير، ويعمل التطبيق بالطريقة نفسها بدونها." },
        ],
      },
      {
        h: 'الإعلانات',
        blocks: [
          { t: 'p', html: 'التطبيق (app.kulmanlab.com) مجاني الاستخدام ويموَّل بإعلانات تُعرَض عبر <strong>Google AdSense</strong>. هذا الموقع (kulmanlab.com) لا يعرض إعلانات.' },
          { t: 'p', html: 'يستخدم مورّدون خارجيون، ومن بينهم Google، ملفات تعريف الارتباط لعرض إعلانات استنادًا إلى زياراتك السابقة لهذا الموقع أو مواقع أخرى. ويتيح استخدام Google لملفات تعريف الارتباط الإعلانية له ولشركائه عرض إعلانات لك استنادًا إلى زياراتك للتطبيق و/أو مواقع أخرى على الإنترنت. تختار Google الإعلانات — وهي لا ترى أبدًا محتوى رسوماتك أو أسماء ملفاتك أو أي شيء تنشئه في التطبيق.' },
          { t: 'p', html: 'يمكنك إيقاف الإعلانات المخصصة من <a href="https://adssettings.google.com" target="_blank" rel="noopener">إعدادات إعلانات Google</a>، أو رفض ملفات تعريف الارتباط الإعلانية الخارجية على نطاق أوسع عبر <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (أو <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> في أوروبا). ويوضَّح كيف تستخدم Google البيانات من المواقع التي تعرض إعلاناتها على <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'ملفات تعريف الارتباط والتخزين المحلي',
        blocks: [
          { t: 'p', html: 'يُستخدَم نوعان من ملفات تعريف الارتباط. يضبط Google Analytics ملفَي <code>_ga</code> و<code>_ga_*</code> على الموقع والتطبيق معًا — وهما يحتويان على معرّف عشوائي يميّز المتصفحات كي لا تُحسب الزيارات المتكررة كزائرين جدد؛ وتنتهي صلاحيتهما خلال عامين على الأكثر ولا يمكن استخدامهما لتحديد هويتك الشخصية. وفي التطبيق، يضبط Google AdSense وشركاؤه الإعلانيون ملفات تعريف ارتباط إعلانية إضافية لعرض الإعلانات وقياسها، كما هو موضح في قسم الإعلانات أعلاه. لا توجد ملفات تعريف ارتباط لوسائل التواصل الاجتماعي، والموقع نفسه لا يضبط أي ملفات تعريف ارتباط إعلانية.' },
          { t: 'p', html: "إضافة إلى ذلك، يتذكر الموقع تفضيل اللغة لديك، ويخزّن التطبيق رسوماتك وسجلّ التراجع في التخزين المحلي للمتصفح. هذه البيانات لا تغادر جهازك أبدًا. وعند استخدام Google Drive، يحتفظ التطبيق أيضًا في التخزين المحلي بوصول Google وعنوان البريد الإلكتروني لحساب Google، كما هو موضّح في قسم Google Drive." },
        ],
      },
      {
        h: 'خياراتك',
        blocks: [
          { t: 'p', html: 'إذا كنت تفضّل عدم احتسابك في التحليلات، يمكنك حظر ملفات تعريف ارتباط Google Analytics في متصفحك، أو استخدام مانع محتوى، أو تثبيت <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">إضافة إيقاف Google Analytics</a>. يعمل الموقع والتطبيق تمامًا بالطريقة نفسها دون تحليلات.' },
          { t: 'p', html: 'بالنسبة إلى الإعلانات، يمكنك إيقاف تخصيص الإعلانات من <a href="https://adssettings.google.com" target="_blank" rel="noopener">إعدادات إعلانات Google</a> — ستظل ترى إعلانات في التطبيق، لكنها لن تستند إلى اهتماماتك أو سجل تصفحك.' },
        ],
      },
      {
        h: 'تغييرات هذه السياسة',
        blocks: [
          { t: 'p', html: 'إذا تغيّرت ممارساتنا في التعامل مع البيانات — مثلًا عند إضافة خدمة خارجية جديدة — فسيتم تحديث هذه الصفحة ومراجعة التاريخ في الأعلى.' },
        ],
      },
      {
        h: 'التواصل',
        blocks: [
          { t: 'p', html: 'لديك أسئلة حول الخصوصية؟ افتح مشكلة (issue) على <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> أو اسأل في <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">مجتمع Reddit</a>.' },
        ],
      },
    ],
  },

  id: {
    title: 'Kebijakan Privasi — KulmanLab',
    desc: 'Cara KulmanLab menangani data Anda: gambar tetap di perangkat Anda, tanpa akun. Google Analytics untuk metrik penggunaan anonim; iklan di aplikasi melalui Google AdSense.',
    heading: 'Kebijakan Privasi',
    updated: "Terakhir diperbarui: 22 Desember 2026",
    summaryHeading: 'Versi singkat',
    summary: [
      'Gambar Anda disimpan di browser dan tetap berada di perangkat Anda, kecuali Anda memilih menyimpannya ke Google Drive milik Anda sendiri. Semua karya Anda adalah milik Anda.',
      'Tidak ada akun, tidak ada pendaftaran, dan tidak ada email. Kami tidak tahu siapa Anda.',
      'Kami menggunakan Google Analytics untuk menghitung kunjungan dan memahami fitur mana yang digunakan. Ia tidak pernah melihat isi gambar Anda. Cloudflare, yang menghosting situs dan aplikasi, juga menghitung kunjungan, tanpa cookie.',
      "Aplikasi melaporkan crash dan kesalahan ke Sentry agar dapat diperbaiki. Laporan berisi kesalahan, browser, dan versi aplikasi — tidak pernah gambar Anda, nama file, atau apa pun yang mengidentifikasi Anda.",
      'Aplikasi ini gratis dan didanai oleh iklan (Google AdSense). Gambar Anda tidak pernah digunakan untuk iklan, dan kami tidak pernah menjual data Anda.',
    ],
    sections: [
      {
        h: 'Gambar Anda tetap di perangkat Anda',
        blocks: [
          { t: 'p', html: 'Semua yang Anda gambar di KulmanLab CAD disimpan di penyimpanan lokal browser (IndexedDB) di perangkat Anda sendiri. Gambar tidak pernah diunggah ke server kami mana pun — gambar hanya meninggalkan perangkat Anda jika Anda menyimpannya ke Google Drive milik Anda sendiri, seperti dijelaskan di bawah. Setelah dibuka, aplikasi tetap berjalan tanpa koneksi internet. Koneksi diperlukan untuk membuka atau memuat ulang aplikasi dan untuk memakai Google Drive.' },
          { t: 'p', html: 'Karena file Anda hanya ada di browser Anda, Anda memegang kendali penuh atasnya. Anda dapat menghapus gambar satu per satu dari <a href="/id/docs/commands/file-manager/">panel File</a>, menghapus semuanya sekaligus dengan perintah <a href="/id/docs/commands/wipestorage/">wipestorage</a>, atau membersihkan data situs di pengaturan browser. Kami tidak dapat mengakses, memulihkan, atau menghapus file Anda untuk Anda — kami tidak pernah memilikinya.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Menyimpan ke <strong>Google Drive</strong> bersifat opsional. Jika Anda memilih Google Drive di Pengelola Ekspor, aplikasi menyimpan ekspor tersebut ke folder KulmanLab di Google Drive Anda sendiri. Tidak ada yang dikirim ke Google Drive kecuali Anda memilihnya, dan pertama kali Anda melakukannya, Google meminta Anda masuk dan mengizinkan akses." },
          { t: 'p', html: "<strong>Membagikan gambar</strong> menyimpannya ke folder KulmanLab Anda dan menyalakan setelan Google \"Siapa saja yang memiliki link\" untuk file itu saja, sehingga siapa pun yang Anda beri link dapat membukanya tanpa akun Google. Saat link dibuka, gambar dibaca dari Google dan salinannya disimpan di browser milik orang yang membukanya; perubahannya tidak pernah sampai ke file Anda. Link hanya memuat ID file, yang tidak dicatat oleh analitik. Mematikan berbagi link di jendela Bagikan, atau menghapus file secara permanen dari Drive Anda, membuat link berhenti berfungsi." },
          { t: 'p', html: "<strong>Mengimpor dari Google Drive</strong> membuka pemilih file milik Google sendiri, yang hanya menampilkan file DXF dan JSON. File yang Anda pilih diunduh sekali ke browser Anda dan dibuka di sana sebagai salinan; aplikasi tidak pernah mengubah atau menghapus file di Drive Anda." },
          { t: 'p', html: "Aplikasi hanya meminta izin <code>drive.file</code> kepada Google: aplikasi hanya dapat melihat dan mengubah file yang disimpannya sendiri ke Drive Anda dan file yang Anda pilihkan untuknya di pemilih file Google, tidak pernah hal lain di Drive Anda. Selain akses itu, aplikasi hanya menerima alamat email akun Anda dari Google, yang disimpannya di browser Anda untuk memberi tahu Google akun mana yang dipakai lain kali — alamat itu tidak pernah dikirim ke kami atau siapa pun. File berpindah langsung antara browser Anda dan Google — tidak pernah melewati atau tersimpan di server kami mana pun — dan tidak ada isi Drive Anda yang dipakai untuk iklan atau analitik." },
          { t: 'p', html: "Akses yang diberikan Google berlaku paling lama satu jam. Akses itu disimpan di penyimpanan lokal browser Anda bersama alamat email tersebut, sehingga memuat ulang halaman atau membuka aplikasi di tab lain tidak memintanya lagi, dan saat habis aplikasi meminta akses baru ke Google. Menghapus data situs di browser Anda menghapus keduanya. Anda dapat mencabut akses KulmanLab kapan saja di <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">setelan Akun Google</a> Anda. File yang sudah disimpan tetap ada di Drive Anda, tempat Anda mengelola atau menghapusnya seperti file lain." },
          { t: 'p', html: "Penggunaan dan pengalihan informasi yang diterima KulmanLab dari Google API ke aplikasi lain akan mematuhi <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, termasuk persyaratan Penggunaan Terbatas (Limited Use)." },
        ],
      },
      {
        h: 'Tanpa akun, tanpa data pribadi',
        blocks: [
          { t: 'p', html: 'KulmanLab tidak memiliki login, pendaftaran, atau pengumpulan email. Kami tidak mengumpulkan nama Anda, alamat email, atau informasi lain apa pun yang mengidentifikasi Anda secara pribadi — dan kami tidak punya apa pun untuk dijual atau dibagikan.' },
        ],
      },
      {
        h: 'Analitik',
        blocks: [
          { t: 'p', html: 'Situs web ini (kulmanlab.com) dan aplikasi (app.kulmanlab.com) menggunakan <strong>Google Analytics 4</strong> untuk mengumpulkan metrik penggunaan anonim. Ini memberi tahu kami misalnya berapa banyak orang yang berkunjung, halaman mana yang mereka baca, di negara mana mereka berada (perkiraan, diturunkan dari alamat IP — Google Analytics 4 tidak menyimpan alamat IP), serta browser dan jenis perangkat yang mereka gunakan.' },
          { t: 'p', html: 'Di situs web kami juga merekam beberapa peristiwa interaksi anonim:' },
          { t: 'ul', items: [
            'klik pada tombol "Luncurkan Aplikasi" dan tombol serupa,',
            'klik pada tautan keluar (alamat tujuan tautan),',
            'seberapa jauh Anda menggulir halaman, dan bahasa antarmuka yang Anda gunakan.',
          ] },
          { t: 'p', html: 'Tidak satu pun dari ini mencakup isi gambar Anda, nama file, atau apa pun yang Anda buat di aplikasi. Data analitik diproses oleh Google berdasarkan <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Kebijakan Privasi Google</a>.' },
          { t: 'p', html: 'Keduanya juga menggunakan <strong>Cloudflare Web Analytics</strong>, dari perusahaan yang menghostingnya, untuk menghitung kunjungan dan mengukur kecepatan muat halaman. Layanan ini tidak memasang cookie dan tidak pernah melihat gambar Anda. Data ini diproses berdasarkan <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Kebijakan Privasi Cloudflare</a>.' },
        ],
      },
      {
        h: "Pelaporan kesalahan",
        blocks: [
          { t: 'p', html: "Aplikasi (app.kulmanlab.com) menggunakan <strong>Sentry</strong> untuk menemukan dan memperbaiki bug. Saat sesuatu di aplikasi rusak, laporan dikirim ke Sentry berisi pesan kesalahan dan stack trace, versi aplikasi, alamat situs tempat aplikasi berjalan, browser, sistem operasi, dan jenis perangkat, serta jejak singkat tindakan aplikasi itu sendiri sebelum kesalahan (misalnya tombol mana yang diklik)." },
          { t: 'p', html: "Laporan tidak menyertakan isi gambar Anda, nama file, output konsol, cookie, header permintaan, parameter alamat halaman, atau informasi pribadi apa pun — aplikasi dikonfigurasi agar tidak mengumpulkannya, dan kami menggunakan Sentry hanya untuk kesalahan, tanpa pelacakan kinerja dan tanpa perekaman sesi. Setiap kesalahan yang berbeda dilaporkan paling banyak sekali per kunjungan, dan paling banyak sepuluh per kunjungan. Laporan disimpan di server Sentry di Amerika Serikat dan diproses sesuai <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Kebijakan Privasi Sentry</a>. Pemblokir konten yang memblokir sentry.io mencegah laporan terkirim, dan aplikasi berfungsi sama tanpa laporan tersebut." },
        ],
      },
      {
        h: 'Iklan',
        blocks: [
          { t: 'p', html: 'Aplikasi (app.kulmanlab.com) gratis digunakan dan didanai oleh iklan yang ditayangkan melalui <strong>Google AdSense</strong>. Situs web ini (kulmanlab.com) tidak menampilkan iklan.' },
          { t: 'p', html: 'Vendor pihak ketiga, termasuk Google, menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan Anda sebelumnya ke situs ini atau situs web lain. Penggunaan cookie iklan oleh Google memungkinkan Google dan mitranya menampilkan iklan kepada Anda berdasarkan kunjungan Anda ke aplikasi dan/atau situs lain di Internet. Iklan dipilih oleh Google — mereka tidak pernah melihat isi gambar Anda, nama file, atau apa pun yang Anda buat di aplikasi.' },
          { t: 'p', html: 'Anda dapat menonaktifkan iklan yang dipersonalisasi di <a href="https://adssettings.google.com" target="_blank" rel="noopener">Setelan Iklan Google</a>, atau menolak cookie iklan pihak ketiga secara lebih luas di <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (atau <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> di Eropa). Cara Google menggunakan data dari situs yang menampilkan iklannya dijelaskan di <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookie dan penyimpanan lokal',
        blocks: [
          { t: 'p', html: 'Dua jenis cookie digunakan. Google Analytics menyetel <code>_ga</code> dan <code>_ga_*</code> di situs web maupun aplikasi — keduanya berisi pengenal acak yang membedakan browser agar kunjungan berulang tidak dihitung sebagai pengunjung baru; kedaluwarsa paling lama dua tahun dan tidak dapat digunakan untuk mengidentifikasi Anda secara pribadi. Di aplikasi, Google AdSense dan mitra iklannya menyetel cookie iklan tambahan untuk menayangkan dan mengukur iklan, seperti dijelaskan di bagian Iklan di atas. Tidak ada cookie media sosial, dan situs web ini sendiri tidak menyetel cookie iklan.' },
          { t: 'p', html: "Selain itu, situs web mengingat preferensi bahasa Anda dan aplikasi menyimpan gambar serta riwayat undo Anda di penyimpanan lokal browser. Data ini tidak pernah meninggalkan perangkat Anda. Jika Anda memakai Google Drive, aplikasi juga menyimpan akses Google dan alamat email akun Google Anda di penyimpanan lokal, seperti dijelaskan di bagian Google Drive." },
        ],
      },
      {
        h: 'Pilihan Anda',
        blocks: [
          { t: 'p', html: 'Jika Anda tidak ingin dihitung dalam analitik, Anda dapat memblokir cookie Google Analytics di browser, menggunakan pemblokir konten, atau memasang <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">add-on penonaktifan Google Analytics</a>. Situs web dan aplikasi bekerja persis sama tanpa analitik.' },
          { t: 'p', html: 'Untuk iklan, Anda dapat mematikan personalisasi iklan di <a href="https://adssettings.google.com" target="_blank" rel="noopener">Setelan Iklan Google</a> — Anda tetap akan melihat iklan di aplikasi, tetapi iklan tersebut tidak akan didasarkan pada minat atau riwayat penjelajahan Anda.' },
        ],
      },
      {
        h: 'Perubahan kebijakan ini',
        blocks: [
          { t: 'p', html: 'Jika praktik data kami berubah — misalnya jika layanan pihak ketiga baru ditambahkan — halaman ini akan diperbarui dan tanggal di bagian atas akan direvisi.' },
        ],
      },
      {
        h: 'Kontak',
        blocks: [
          { t: 'p', html: 'Ada pertanyaan tentang privasi? Buka issue di <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> atau tanyakan di <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">komunitas Reddit</a>.' },
        ],
      },
    ],
  },

  ja: {
    title: 'プライバシーポリシー — KulmanLab',
    desc: 'KulmanLab のデータの取り扱い：図面はお使いのデバイスに保存され、アカウントは不要です。匿名の利用統計に Google Analytics を使用し、アプリ内では Google AdSense の広告を表示します。',
    heading: 'プライバシーポリシー',
    updated: "最終更新日：2026年12月22日",
    summaryHeading: '要約',
    summary: [
      '図面はブラウザ内に保存され、ご自身の Google ドライブへの保存を選ばない限り、デバイスの外に出ることはありません。作品はすべてあなたのものです。',
      'アカウントも登録もメールアドレスも不要です。私たちはあなたが誰であるかを知りません。',
      '訪問数の集計と機能の利用状況の把握のために Google Analytics を使用しています。図面の内容が見られることはありません。サイトとアプリをホストする Cloudflare も、Cookie を使わずに訪問数を集計しています。',
      "アプリはクラッシュやエラーを修正できるよう Sentry に報告します。レポートにはエラー、ブラウザ、アプリのバージョンが含まれ、図面、ファイル名、あなたを特定できるものは一切含まれません。",
      'アプリは無料で、広告（Google AdSense）によって運営されています。図面が広告に使われることはなく、データを販売することも決してありません。',
    ],
    sections: [
      {
        h: '図面はデバイスから出ません',
        blocks: [
          { t: 'p', html: 'KulmanLab CAD で描いたものはすべて、お使いのデバイス上のブラウザのローカルストレージ（IndexedDB）に保存されます。図面が当方のサーバーにアップロードされることは一切ありません。デバイスの外に出るのは、下記のとおりご自身の Google ドライブに保存した場合だけです。いったん開けば、アプリはインターネット接続がなくても動作し続けます。アプリを開くときや再読み込みするとき、Google ドライブを使うときは接続が必要です。' },
          { t: 'p', html: 'ファイルはブラウザ内にのみ存在するため、完全にあなたの管理下にあります。<a href="/ja/docs/commands/file-manager/">ファイルパネル</a>から個別の図面を削除する、<a href="/ja/docs/commands/wipestorage/">wipestorage</a> コマンドで一括消去する、あるいはブラウザ設定でサイトデータを消去することができます。私たちがファイルにアクセスしたり、復元・削除を代行したりすることはできません — そもそもファイルを保持していないからです。' },
        ],
      },
      {
        h: "Google ドライブ",
        blocks: [
          { t: 'p', html: "<strong>Google ドライブ</strong>への保存は任意です。書き出し管理で Google ドライブを選ぶと、アプリはその書き出しをご自身の Google ドライブの KulmanLab フォルダに保存します。選ばない限り Google ドライブには何も送信されません。初めて使うときは、Google からログインとアクセスの許可を求められます。" },
          { t: 'p', html: "<strong>図面を共有する</strong>と、図面は KulmanLab フォルダに保存され、そのファイルに限って Google の「リンクを知っている全員」の設定がオンになります。リンクを渡した相手は誰でも、Google アカウントなしで開けます。リンクを開くと図面が Google から読み込まれ、開いた人のブラウザにコピーが保存されます。その人の変更があなたのファイルに届くことはありません。リンクに含まれるのはファイルの ID だけで、アナリティクスはこれを記録しません。共有ウィンドウでリンク共有をオフにするか、ファイルをドライブから完全に削除すると、リンクは使えなくなります。" },
          { t: 'p', html: "<strong>Google ドライブからの読み込み</strong>では、Google 自身のファイル選択画面が開き、DXF と JSON のファイルだけが表示されます。選んだファイルはブラウザに一度だけダウンロードされ、コピーとして開かれます。アプリがドライブ上のファイルを変更・削除することはありません。" },
          { t: 'p', html: "アプリが Google に求めるのは <code>drive.file</code> の権限だけです。アプリが見たり変更したりできるのは、アプリ自身がドライブに保存したファイルと、Google のファイル選択画面でアプリのために選んだファイルだけで、ドライブのそれ以外のものには一切触れません。このアクセス以外に Google から受け取るのはアカウントのメールアドレスだけで、次回どのアカウントを使うかを Google に伝えるためにブラウザに保存します。これが当社やほかの誰かに送られることはありません。ファイルはブラウザと Google の間で直接やり取りされ、当社のサーバーを経由したり保存されたりすることはありません。ドライブの内容が広告やアナリティクスに使われることもありません。" },
          { t: 'p', html: "Google が許可したアクセスの有効期間は最長 1 時間です。アクセスはこのメールアドレスと一緒にブラウザのローカルストレージに保存されるため、ページを再読み込みしても別のタブでアプリを開いても改めて求められることはなく、期限が切れるとアプリが Google に新しいアクセスを求めます。ブラウザでサイトデータを消去すると、どちらも削除されます。KulmanLab のアクセスは、<a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google アカウントの設定</a>からいつでも取り消せます。すでに保存したファイルはドライブに残り、ほかのファイルと同じように管理・削除できます。" },
          { t: 'p', html: "KulmanLab による Google API から受け取った情報の使用および他のアプリへの転送は、限定的使用（Limited Use）の要件を含め、<a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>に準拠します。" },
        ],
      },
      {
        h: 'アカウントなし、個人データなし',
        blocks: [
          { t: 'p', html: 'KulmanLab にはログインも登録もメールアドレスの収集もありません。氏名、メールアドレス、その他個人を特定できる情報は一切収集していません。販売・共有できるものは何もありません。' },
        ],
      },
      {
        h: 'アクセス解析',
        blocks: [
          { t: 'p', html: '当サイト（kulmanlab.com）とアプリ（app.kulmanlab.com）は、匿名の利用統計を収集するために <strong>Google Analytics 4</strong> を使用しています。これにより、訪問者数、閲覧されたページ、おおよその国（IP アドレスから推定 — Google Analytics 4 は IP アドレスを保存しません）、使用ブラウザやデバイスの種類などが分かります。' },
          { t: 'p', html: 'サイト上では、次のような匿名の操作イベントも記録しています：' },
          { t: 'ul', items: [
            '「アプリを起動」などのボタンのクリック、',
            '外部リンクのクリック（リンク先のアドレス）、',
            'ページをどこまでスクロールしたか、および使用しているインターフェース言語。',
          ] },
          { t: 'p', html: 'これらに図面の内容、ファイル名、アプリ内で作成したものが含まれることはありません。解析データは <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google プライバシーポリシー</a>に基づいて Google が処理します。' },
          { t: 'p', html: '両者はまた、ホスティング会社が提供する <strong>Cloudflare Web Analytics</strong> を使用して、訪問数の集計とページの読み込み速度の計測を行っています。Cookie は設定されず、図面が見られることはありません。このデータは <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare プライバシーポリシー</a>に基づいて処理されます。' },
        ],
      },
      {
        h: "エラー報告",
        blocks: [
          { t: 'p', html: "アプリ（app.kulmanlab.com）は不具合を見つけて修正するために <strong>Sentry</strong> を使用します。アプリで問題が発生すると、エラーメッセージとスタックトレース、アプリのバージョン、実行されていたウェブサイトのアドレス、ブラウザ、オペレーティングシステム、デバイスの種類、そしてエラーに至るまでのアプリ自身の操作の短い履歴（たとえばどのボタンがクリックされたか）を含むレポートが Sentry に送信されます。" },
          { t: 'p', html: "レポートには、図面の内容、ファイル名、コンソール出力、Cookie、リクエストヘッダー、ページアドレスのパラメーター、個人情報は含まれません。アプリはこれらを収集しないよう設定されており、Sentry はエラーのみに使用し、パフォーマンストレースやセッション記録は行いません。同じ種類のエラーは 1 回の訪問につき最大 1 回、1 回の訪問につき最大 10 件までしか報告されません。レポートは米国にある Sentry のサーバーに保存され、<a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry のプライバシーポリシー</a> に従って処理されます。sentry.io をブロックするコンテンツブロッカーを使うとレポートは送信されず、その場合でもアプリは同じように動作します。" },
        ],
      },
      {
        h: '広告',
        blocks: [
          { t: 'p', html: 'アプリ（app.kulmanlab.com）は無料で利用でき、<strong>Google AdSense</strong> を通じて配信される広告によって運営されています。当サイト（kulmanlab.com）には広告は表示されません。' },
          { t: 'p', html: 'Google を含む第三者配信事業者は Cookie を使用し、当サイトや他のウェブサイトへの過去のアクセスに基づいて広告を配信します。Google が広告 Cookie を使用することで、Google とそのパートナーは、アプリやインターネット上の他のサイトへのアクセスに基づいた広告を表示できます。広告は Google が選定します — 図面の内容、ファイル名、アプリ内で作成したものが見られることは決してありません。' },
          { t: 'p', html: 'パーソナライズ広告は <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google 広告設定</a>で無効にできます。また、<a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a>（ヨーロッパでは <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>）で第三者の広告 Cookie を広く拒否することもできます。Google が広告掲載サイトのデータをどのように使用するかは <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a> に記載されています。' },
        ],
      },
      {
        h: 'Cookie とローカルストレージ',
        blocks: [
          { t: 'p', html: '使用される Cookie は2種類です。Google Analytics はサイトとアプリの両方で <code>_ga</code> と <code>_ga_*</code> を設定します — これらはブラウザを区別するためのランダムな識別子を含み、再訪問が新規訪問者として数えられないようにするものです。有効期限は最長2年で、個人の特定には使用できません。アプリ内では、上記「広告」セクションのとおり、Google AdSense とその広告パートナーが広告の配信・計測のために追加の広告 Cookie を設定します。ソーシャルメディアの Cookie はなく、当サイト自体が広告 Cookie を設定することもありません。' },
          { t: 'p', html: "このほか、サイトは言語設定を記憶し、アプリは図面と元に戻す履歴をブラウザのローカルストレージに保存します。これらのデータがデバイスの外に出ることはありません。Google ドライブを使う場合、アプリは「Google ドライブ」の項で説明したとおり、Google のアクセスと Google アカウントのメールアドレスもローカルストレージに保存します。" },
        ],
      },
      {
        h: '選択肢',
        blocks: [
          { t: 'p', html: 'アクセス解析の対象になりたくない場合は、ブラウザで Google Analytics の Cookie をブロックする、コンテンツブロッカーを使う、または <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics オプトアウト アドオン</a>をインストールしてください。解析なしでもサイトとアプリはまったく同じように動作します。' },
          { t: 'p', html: '広告については、<a href="https://adssettings.google.com" target="_blank" rel="noopener">Google 広告設定</a>で広告のパーソナライズをオフにできます — アプリ内で広告は引き続き表示されますが、興味・関心や閲覧履歴に基づくものではなくなります。' },
        ],
      },
      {
        h: 'このポリシーの変更',
        blocks: [
          { t: 'p', html: 'データの取り扱いが変わる場合 — たとえば新しい第三者サービスを追加する場合 — このページを更新し、冒頭の日付を改訂します。' },
        ],
      },
      {
        h: 'お問い合わせ',
        blocks: [
          { t: 'p', html: 'プライバシーについてのご質問は、<a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> で issue を作成するか、<a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit コミュニティ</a>でお尋ねください。' },
        ],
      },
    ],
  },

  pl: {
    title: 'Polityka prywatności — KulmanLab',
    desc: 'Jak KulmanLab obchodzi się z Twoimi danymi: rysunki pozostają na Twoim urządzeniu, bez kont. Google Analytics do anonimowych statystyk użycia; reklamy w aplikacji przez Google AdSense.',
    heading: 'Polityka prywatności',
    updated: "Ostatnia aktualizacja: 22 grudnia 2026",
    summaryHeading: 'W skrócie',
    summary: [
      'Twoje rysunki są przechowywane w przeglądarce i pozostają na Twoim urządzeniu, chyba że zdecydujesz się zapisać je na własnym Dysku Google. Cała Twoja praca należy do Ciebie.',
      'Nie ma kont, rejestracji ani e-maila. Nie wiemy, kim jesteś.',
      'Używamy Google Analytics, aby liczyć odwiedziny i wiedzieć, które funkcje są używane. Nigdy nie widzi zawartości Twoich rysunków. Cloudflare, który hostuje witrynę i aplikację, także liczy odwiedziny, bez plików cookie.',
      "Aplikacja zgłasza awarie i błędy do Sentry, aby można je było naprawić. Raporty zawierają błąd, przeglądarkę i wersję aplikacji — nigdy Twoich rysunków, nazw plików ani niczego, co Cię identyfikuje.",
      'Aplikacja jest darmowa i finansowana z reklam (Google AdSense). Twoje rysunki nigdy nie są wykorzystywane do reklam i nigdy nie sprzedajemy Twoich danych.',
    ],
    sections: [
      {
        h: 'Twoje rysunki pozostają na Twoim urządzeniu',
        blocks: [
          { t: 'p', html: 'Wszystko, co rysujesz w KulmanLab CAD, jest zapisywane w lokalnej pamięci przeglądarki (IndexedDB) na Twoim własnym urządzeniu. Rysunki nigdy nie są przesyłane na żaden nasz serwer — opuszczają Twoje urządzenie tylko wtedy, gdy zapiszesz je na własnym Dysku Google, jak opisano poniżej. Po otwarciu aplikacja działa dalej bez połączenia z internetem. Połączenie jest potrzebne, aby ją otworzyć lub odświeżyć oraz aby korzystać z Google Drive.' },
          { t: 'p', html: 'Ponieważ Twoje pliki istnieją tylko w Twojej przeglądarce, masz nad nimi pełną kontrolę. Możesz usuwać pojedyncze rysunki w <a href="/pl/docs/commands/file-manager/">panelu Pliki</a>, wymazać wszystko naraz poleceniem <a href="/pl/docs/commands/wipestorage/">wipestorage</a> lub wyczyścić dane witryny w ustawieniach przeglądarki. Nie możemy uzyskać dostępu do Twoich plików, przywrócić ich ani usunąć za Ciebie — nigdy ich nie mamy.' },
        ],
      },
      {
        h: "Dysk Google",
        blocks: [
          { t: 'p', html: "Zapisywanie na <strong>Dysku Google</strong> jest opcjonalne. Jeśli wybierzesz Dysk Google w Menedżerze eksportu, aplikacja zapisze ten eksport w folderze KulmanLab na Twoim własnym Dysku Google. Nic nie jest wysyłane na Dysk Google, dopóki tego nie wybierzesz, a za pierwszym razem Google poprosi Cię o zalogowanie się i zezwolenie na dostęp." },
          { t: 'p', html: "<strong>Udostępnienie rysunku</strong> zapisuje go w Twoim folderze KulmanLab i włącza dla tego jednego pliku ustawienie Google „Każda osoba mająca link”, dzięki czemu każdy, komu dasz link, może go otworzyć bez konta Google. Otwarcie linku odczytuje rysunek z Google i zapisuje kopię we własnej przeglądarce osoby, która go otworzyła; jej zmiany nigdy nie trafiają do Twojego pliku. Link zawiera tylko identyfikator pliku, którego analityka nie zapisuje. Wyłączenie udostępniania przez link w oknie Udostępnij albo trwałe usunięcie pliku z Twojego Dysku Google sprawia, że link przestaje działać." },
          { t: 'p', html: "<strong>Import z Dysku Google</strong> otwiera własne okno wyboru plików Google, które pokazuje tylko pliki DXF i JSON. Wybrany plik jest raz pobierany do Twojej przeglądarki i otwierany w niej jako kopia; aplikacja nigdy nie zmienia ani nie usuwa pliku na Twoim Dysku Google." },
          { t: 'p', html: "Aplikacja prosi Google tylko o uprawnienie <code>drive.file</code>: może widzieć i zmieniać wyłącznie pliki, które sama zapisuje na Twoim Dysku Google, oraz pliki, które wybierzesz dla niej w oknie wyboru plików Google — nigdy nic innego na Twoim Dysku. Poza tym dostępem otrzymuje od Google tylko adres e-mail Twojego konta, który przechowuje w Twojej przeglądarce, żeby następnym razem wskazać Google, którego konta użyć — nigdy nie jest on wysyłany do nas ani do nikogo innego. Pliki przechodzą bezpośrednio między Twoją przeglądarką a Google — nigdy nie przechodzą przez nasze serwery ani na nich nie zostają — a nic z Twojego Dysku nie jest używane do reklam ani analityki." },
          { t: 'p', html: "Dostęp przyznany przez Google jest ważny najwyżej godzinę. Jest przechowywany w pamięci lokalnej Twojej przeglądarki razem z tym adresem e-mail, więc odświeżenie strony ani otwarcie aplikacji w innej karcie nie wymaga ponownej zgody, a gdy wygaśnie, aplikacja prosi Google o nowy. Wyczyszczenie danych witryny w przeglądarce usuwa jedno i drugie. Dostęp KulmanLab możesz w każdej chwili odebrać w <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">ustawieniach konta Google</a>. Już zapisane pliki zostają na Twoim Dysku Google, gdzie zarządzasz nimi lub je usuwasz jak każdym innym plikiem." },
          { t: 'p', html: "Wykorzystywanie i przekazywanie do innych aplikacji informacji otrzymanych przez KulmanLab z interfejsów API Google będzie zgodne z <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, w tym z wymaganiami dotyczącymi ograniczonego użytkowania (Limited Use)." },
        ],
      },
      {
        h: 'Bez kont, bez danych osobowych',
        blocks: [
          { t: 'p', html: 'KulmanLab nie ma logowania, rejestracji ani zbierania adresów e-mail. Nie zbieramy Twojego imienia i nazwiska, adresu e-mail ani żadnych innych informacji identyfikujących Cię osobiście — i nie mamy nic do sprzedania ani udostępnienia.' },
        ],
      },
      {
        h: 'Statystyki',
        blocks: [
          { t: 'p', html: 'Ta witryna (kulmanlab.com) i aplikacja (app.kulmanlab.com) używają <strong>Google Analytics 4</strong> do zbierania anonimowych statystyk użycia. Dzięki temu wiemy np., ile osób nas odwiedza, które strony czytają, w jakim kraju się znajdują (w przybliżeniu, na podstawie adresu IP — Google Analytics 4 nie przechowuje adresów IP) oraz jakiej przeglądarki i typu urządzenia używają.' },
          { t: 'p', html: 'W witrynie rejestrujemy też kilka anonimowych zdarzeń interakcji:' },
          { t: 'ul', items: [
            'kliknięcia przycisku „Uruchom aplikację" i podobnych,',
            'kliknięcia linków wychodzących (adres docelowy linku),',
            'jak daleko przewijasz stronę i jakiego języka interfejsu używasz.',
          ] },
          { t: 'p', html: 'Nic z tego nie obejmuje zawartości Twoich rysunków, nazw plików ani niczego, co tworzysz w aplikacji. Dane statystyczne są przetwarzane przez Google zgodnie z <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Polityką prywatności Google</a>.' },
          { t: 'p', html: 'Obie korzystają też z <strong>Cloudflare Web Analytics</strong> firmy, która je hostuje, aby liczyć odwiedziny i mierzyć szybkość ładowania stron. Usługa nie zapisuje plików cookie i nigdy nie widzi Twoich rysunków. Dane te są przetwarzane zgodnie z <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Polityką prywatności Cloudflare</a>.' },
        ],
      },
      {
        h: "Raportowanie błędów",
        blocks: [
          { t: 'p', html: "Aplikacja (app.kulmanlab.com) używa <strong>Sentry</strong> do wykrywania i naprawiania błędów. Gdy coś w aplikacji się zepsuje, do Sentry wysyłany jest raport z komunikatem o błędzie i śladem stosu, wersją aplikacji, adresem witryny, na której działała, przeglądarką, systemem operacyjnym i typem urządzenia oraz krótkim śladem działań samej aplikacji poprzedzających błąd (na przykład który przycisk kliknięto)." },
          { t: 'p', html: "Raporty nie zawierają zawartości Twoich rysunków, nazw plików, danych wyjściowych konsoli, plików cookie, nagłówków żądań, parametrów adresu strony ani żadnych danych osobowych — aplikacja jest skonfigurowana tak, aby ich nie zbierać, a Sentry używamy wyłącznie do błędów, bez śledzenia wydajności i bez nagrywania sesji. Każdy odrębny błąd jest zgłaszany co najwyżej raz na wizytę, a łącznie najwyżej dziesięć na wizytę. Raporty są przechowywane na serwerach Sentry w Stanach Zjednoczonych i przetwarzane zgodnie z <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Polityką prywatności Sentry</a>. Blokery treści blokujące sentry.io uniemożliwiają wysyłanie raportów, a aplikacja działa tak samo bez nich." },
        ],
      },
      {
        h: 'Reklamy',
        blocks: [
          { t: 'p', html: 'Aplikacja (app.kulmanlab.com) jest darmowa i finansowana z reklam wyświetlanych za pośrednictwem <strong>Google AdSense</strong>. Ta witryna (kulmanlab.com) nie wyświetla reklam.' },
          { t: 'p', html: 'Zewnętrzni dostawcy, w tym Google, używają plików cookie do wyświetlania reklam na podstawie Twoich wcześniejszych odwiedzin tej lub innych witryn. Dzięki reklamowym plikom cookie Google i jego partnerzy mogą wyświetlać Ci reklamy na podstawie Twoich odwiedzin aplikacji i/lub innych stron w Internecie. Reklamy dobiera Google — nigdy nie widzą one zawartości Twoich rysunków, nazw plików ani niczego, co tworzysz w aplikacji.' },
          { t: 'p', html: 'Możesz wyłączyć reklamy spersonalizowane w <a href="https://adssettings.google.com" target="_blank" rel="noopener">Ustawieniach reklam Google</a> lub szerzej zrezygnować z reklamowych plików cookie stron trzecich na <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (lub <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> w Europie). Sposób, w jaki Google wykorzystuje dane z witryn wyświetlających jego reklamy, opisano na <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Pliki cookie i pamięć lokalna',
        blocks: [
          { t: 'p', html: 'Używane są dwa rodzaje plików cookie. Google Analytics ustawia <code>_ga</code> i <code>_ga_*</code> zarówno w witrynie, jak i w aplikacji — zawierają one losowy identyfikator rozróżniający przeglądarki, dzięki czemu powtórne odwiedziny nie są liczone jako nowi odwiedzający; wygasają najpóźniej po dwóch latach i nie mogą służyć do Twojej osobistej identyfikacji. W aplikacji Google AdSense i jego partnerzy reklamowi ustawiają dodatkowe reklamowe pliki cookie do wyświetlania i mierzenia reklam, jak opisano w sekcji Reklamy powyżej. Nie ma plików cookie mediów społecznościowych, a sama witryna nie ustawia żadnych reklamowych plików cookie.' },
          { t: 'p', html: "Ponadto witryna zapamiętuje Twoje preferencje językowe, a aplikacja przechowuje rysunki i historię cofania w pamięci lokalnej przeglądarki. Te dane nigdy nie opuszczają Twojego urządzenia. Jeśli korzystasz z Dysku Google, aplikacja przechowuje tam także dostęp Google i adres e-mail Twojego konta Google, jak opisano w sekcji Dysk Google." },
        ],
      },
      {
        h: 'Twoje wybory',
        blocks: [
          { t: 'p', html: 'Jeśli nie chcesz być liczony w statystykach, możesz zablokować pliki cookie Google Analytics w przeglądarce, użyć blokera treści lub zainstalować <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">dodatek blokujący Google Analytics</a>. Witryna i aplikacja działają bez statystyk dokładnie tak samo.' },
          { t: 'p', html: 'Jeśli chodzi o reklamy, możesz wyłączyć personalizację w <a href="https://adssettings.google.com" target="_blank" rel="noopener">Ustawieniach reklam Google</a> — nadal będziesz widzieć reklamy w aplikacji, ale nie będą one oparte na Twoich zainteresowaniach ani historii przeglądania.' },
        ],
      },
      {
        h: 'Zmiany tej polityki',
        blocks: [
          { t: 'p', html: 'Jeśli nasze praktyki dotyczące danych się zmienią — na przykład po dodaniu nowej usługi zewnętrznej — ta strona zostanie zaktualizowana, a data u góry zmieniona.' },
        ],
      },
      {
        h: 'Kontakt',
        blocks: [
          { t: 'p', html: 'Pytania o prywatność? Otwórz zgłoszenie na <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHubie</a> lub zapytaj w <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">społeczności Reddit</a>.' },
        ],
      },
    ],
  },

  ko: {
    title: '개인정보 처리방침 — KulmanLab',
    desc: 'KulmanLab의 데이터 처리 방식: 도면은 기기에 남고 계정은 없습니다. 익명 사용 통계에 Google Analytics를 사용하며, 앱에서는 Google AdSense 광고가 표시됩니다.',
    heading: '개인정보 처리방침',
    updated: "최종 업데이트: 2026년 12월 22일",
    summaryHeading: '요약',
    summary: [
      '도면은 브라우저에 저장되며, 본인의 Google 드라이브에 저장하기로 직접 선택하지 않는 한 기기를 벗어나지 않습니다. 모든 작업물은 당신의 것입니다.',
      '계정도, 가입도, 이메일도 없습니다. 우리는 당신이 누구인지 모릅니다.',
      '방문 수를 세고 어떤 기능이 사용되는지 파악하기 위해 Google Analytics를 사용합니다. 도면 내용은 절대 보지 않습니다. 사이트와 앱을 호스팅하는 Cloudflare도 쿠키 없이 방문 수를 집계합니다.',
      "앱은 충돌과 오류를 수정할 수 있도록 Sentry에 보고합니다. 보고서에는 오류, 브라우저, 앱 버전이 포함되며 — 도면, 파일 이름 또는 사용자를 식별할 수 있는 정보는 절대 포함되지 않습니다.",
      '앱은 무료이며 광고(Google AdSense)로 운영됩니다. 도면이 광고에 사용되는 일은 없으며, 데이터를 판매하지도 않습니다.',
    ],
    sections: [
      {
        h: '도면은 기기에 남습니다',
        blocks: [
          { t: 'p', html: 'KulmanLab CAD에서 그리는 모든 것은 사용자 기기의 브라우저 로컬 저장소(IndexedDB)에 저장됩니다. 도면은 당사의 어떤 서버에도 업로드되지 않습니다. 아래에 설명한 대로 본인의 Google 드라이브에 저장할 때만 기기 밖으로 나갑니다. 한 번 열어 두면 앱은 인터넷 연결 없이도 계속 작동합니다. 앱을 열거나 새로 고칠 때, 그리고 Google Drive를 사용할 때는 연결이 필요합니다.' },
          { t: 'p', html: '파일이 브라우저에만 존재하므로 완전한 통제권은 사용자에게 있습니다. <a href="/ko/docs/commands/file-manager/">파일 패널</a>에서 개별 도면을 삭제하거나, <a href="/ko/docs/commands/wipestorage/">wipestorage</a> 명령으로 한 번에 모두 지우거나, 브라우저 설정에서 사이트 데이터를 삭제할 수 있습니다. 우리는 파일에 접근하거나 복원하거나 대신 삭제할 수 없습니다 — 애초에 파일을 갖고 있지 않기 때문입니다.' },
        ],
      },
      {
        h: "Google 드라이브",
        blocks: [
          { t: 'p', html: "<strong>Google 드라이브</strong>에 저장하는 것은 선택 사항입니다. 내보내기 관리자에서 Google 드라이브를 선택하면 앱이 해당 내보내기를 본인 Google 드라이브의 KulmanLab 폴더에 저장합니다. 직접 선택하지 않는 한 Google 드라이브로는 아무것도 전송되지 않으며, 처음 사용할 때 Google이 로그인과 액세스 허용을 요청합니다." },
          { t: 'p', html: "<strong>도면을 공유하면</strong> 도면이 KulmanLab 폴더에 저장되고, 그 파일 하나에 대해서만 Google의 \"링크가 있는 모든 사용자\" 설정이 켜집니다. 그래서 링크를 받은 사람은 누구나 Google 계정 없이 열 수 있습니다. 링크를 열면 도면을 Google에서 읽어 와 연 사람의 브라우저에 사본을 저장하며, 그 사람의 변경 사항은 원래 파일에 절대 반영되지 않습니다. 링크에는 파일 ID만 들어 있고, 분석 도구는 이를 기록하지 않습니다. 공유 창에서 링크 공유를 끄거나 드라이브에서 파일을 완전히 삭제하면 링크는 더 이상 작동하지 않습니다." },
          { t: 'p', html: "<strong>Google 드라이브에서 가져오기</strong>는 Google의 자체 파일 선택 도구를 열며, 여기에는 DXF와 JSON 파일만 표시됩니다. 선택한 파일은 브라우저로 한 번 다운로드되어 사본으로 열리며, 앱은 드라이브에 있는 파일을 절대 변경하거나 삭제하지 않습니다." },
          { t: 'p', html: "앱은 Google에 <code>drive.file</code> 권한만 요청합니다. 앱이 보고 변경할 수 있는 것은 앱이 직접 드라이브에 저장한 파일과 Google 파일 선택 도구에서 앱을 위해 고른 파일뿐이며, 드라이브의 다른 항목에는 절대 접근하지 않습니다. 이 액세스 외에 앱이 Google에서 받는 것은 계정의 이메일 주소뿐이며, 다음번에 어떤 계정을 쓸지 Google에 알려 주기 위해 브라우저에 보관합니다. 이 주소는 저희나 다른 누구에게도 전송되지 않습니다. 파일은 브라우저와 Google 사이를 직접 오가며 저희 서버를 거치거나 저희 서버에 남지 않고, 드라이브의 어떤 내용도 광고나 분석에 사용되지 않습니다." },
          { t: 'p', html: "Google이 허용한 액세스는 최대 1시간 동안 유효합니다. 이 액세스는 해당 이메일 주소와 함께 브라우저의 로컬 저장소에 보관되므로, 페이지를 새로고침하거나 다른 탭에서 앱을 열어도 다시 요청하지 않으며, 만료되면 앱이 Google에 새 액세스를 요청합니다. 브라우저에서 사이트 데이터를 지우면 둘 다 삭제됩니다. KulmanLab의 액세스는 언제든지 <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google 계정 설정</a>에서 해제할 수 있습니다. 이미 저장된 파일은 드라이브에 남아 있으며, 다른 파일처럼 관리하거나 삭제할 수 있습니다." },
          { t: 'p', html: "KulmanLab이 Google API로부터 받은 정보를 사용하고 다른 앱으로 전송하는 것은 제한적 사용(Limited Use) 요구사항을 포함한 <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>를 준수합니다." },
        ],
      },
      {
        h: '계정 없음, 개인정보 없음',
        blocks: [
          { t: 'p', html: 'KulmanLab에는 로그인, 가입, 이메일 수집이 없습니다. 이름, 이메일 주소 등 개인을 식별할 수 있는 어떤 정보도 수집하지 않으며, 판매하거나 공유할 것 자체가 없습니다.' },
        ],
      },
      {
        h: '분석',
        blocks: [
          { t: 'p', html: '이 웹사이트(kulmanlab.com)와 앱(app.kulmanlab.com)은 익명 사용 통계를 수집하기 위해 <strong>Google Analytics 4</strong>를 사용합니다. 이를 통해 방문자 수, 읽은 페이지, 대략적인 국가(IP 주소에서 추정 — Google Analytics 4는 IP 주소를 저장하지 않습니다), 사용 브라우저와 기기 유형 등을 파악합니다.' },
          { t: 'p', html: '웹사이트에서는 다음과 같은 익명 상호작용 이벤트도 기록합니다:' },
          { t: 'ul', items: [
            '"앱 실행" 등 버튼 클릭,',
            '외부 링크 클릭(링크의 대상 주소),',
            '페이지를 얼마나 스크롤했는지, 그리고 사용 중인 인터페이스 언어.',
          ] },
          { t: 'p', html: '여기에는 도면 내용, 파일 이름, 앱에서 만든 어떤 것도 포함되지 않습니다. 분석 데이터는 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 개인정보처리방침</a>에 따라 Google이 처리합니다.' },
          { t: 'p', html: '둘 다 호스팅 회사가 제공하는 <strong>Cloudflare Web Analytics</strong>도 사용하여 방문 수를 세고 페이지 로딩 속도를 측정합니다. 쿠키를 설정하지 않으며 도면을 절대 보지 않습니다. 이 데이터는 <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare 개인정보처리방침</a>에 따라 처리됩니다.' },
        ],
      },
      {
        h: "오류 보고",
        blocks: [
          { t: 'p', html: "앱(app.kulmanlab.com)은 버그를 찾아 수정하기 위해 <strong>Sentry</strong>를 사용합니다. 앱에서 문제가 발생하면 오류 메시지와 스택 트레이스, 앱 버전, 실행 중이던 웹사이트 주소, 브라우저, 운영 체제 및 기기 유형, 그리고 오류에 이르기까지 앱 자체 동작의 짧은 기록(예: 어떤 버튼을 클릭했는지)이 담긴 보고서가 Sentry로 전송됩니다." },
          { t: 'p', html: "보고서에는 도면 내용, 파일 이름, 콘솔 출력, 쿠키, 요청 헤더, 페이지 주소 매개변수 또는 어떤 개인 정보도 포함되지 않습니다. 앱은 이를 수집하지 않도록 설정되어 있으며, Sentry는 오류에만 사용하고 성능 추적이나 세션 녹화는 하지 않습니다. 서로 다른 각 오류는 방문당 최대 한 번, 방문당 최대 열 개까지만 보고됩니다. 보고서는 미국에 있는 Sentry 서버에 저장되며 <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry 개인정보 처리방침</a>에 따라 처리됩니다. sentry.io를 차단하는 콘텐츠 차단기는 보고서 전송을 막으며, 앱은 그 없이도 동일하게 작동합니다." },
        ],
      },
      {
        h: '광고',
        blocks: [
          { t: 'p', html: '앱(app.kulmanlab.com)은 무료이며 <strong>Google AdSense</strong>를 통해 게재되는 광고로 운영됩니다. 이 웹사이트(kulmanlab.com)에는 광고가 표시되지 않습니다.' },
          { t: 'p', html: 'Google을 포함한 제3자 공급업체는 쿠키를 사용해 이 사이트나 다른 웹사이트에 대한 이전 방문을 바탕으로 광고를 게재합니다. Google의 광고 쿠키 사용으로 Google과 그 파트너는 앱 및/또는 인터넷의 다른 사이트 방문 기록을 바탕으로 광고를 표시할 수 있습니다. 광고는 Google이 선택하며 — 도면 내용, 파일 이름, 앱에서 만든 어떤 것도 절대 보지 못합니다.' },
          { t: 'p', html: '<a href="https://adssettings.google.com" target="_blank" rel="noopener">Google 광고 설정</a>에서 맞춤 광고를 해제하거나, <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a>(유럽은 <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>)에서 제3자 광고 쿠키를 더 폭넓게 거부할 수 있습니다. Google이 광고를 게재하는 사이트의 데이터를 사용하는 방식은 <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>에 설명되어 있습니다.' },
        ],
      },
      {
        h: '쿠키와 로컬 저장소',
        blocks: [
          { t: 'p', html: '두 종류의 쿠키가 사용됩니다. Google Analytics는 웹사이트와 앱 모두에 <code>_ga</code>와 <code>_ga_*</code>를 설정합니다 — 브라우저를 구분하는 무작위 식별자를 담고 있어 재방문이 새 방문자로 집계되지 않게 하며, 최대 2년 후 만료되고 개인 식별에는 사용할 수 없습니다. 앱에서는 위 광고 섹션에서 설명한 대로 Google AdSense와 그 광고 파트너가 광고 게재 및 측정을 위한 추가 광고 쿠키를 설정합니다. 소셜 미디어 쿠키는 없으며, 웹사이트 자체는 광고 쿠키를 설정하지 않습니다.' },
          { t: 'p', html: "또한 웹사이트는 언어 설정을 기억하고, 앱은 도면과 실행 취소 기록을 브라우저 로컬 저장소에 보관합니다. 이 데이터는 기기를 벗어나지 않습니다. Google 드라이브를 사용하면, 앱은 \"Google 드라이브\" 항목에서 설명한 대로 Google 액세스와 Google 계정의 이메일 주소도 로컬 저장소에 보관합니다." },
        ],
      },
      {
        h: '선택권',
        blocks: [
          { t: 'p', html: '분석에 포함되고 싶지 않다면 브라우저에서 Google Analytics 쿠키를 차단하거나, 콘텐츠 차단기를 사용하거나, <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics 차단 부가기능</a>을 설치하면 됩니다. 분석 없이도 웹사이트와 앱은 완전히 동일하게 작동합니다.' },
          { t: 'p', html: '광고의 경우 <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google 광고 설정</a>에서 광고 맞춤설정을 끌 수 있습니다 — 앱에서 광고는 계속 표시되지만, 관심사나 검색 기록을 바탕으로 하지는 않게 됩니다.' },
        ],
      },
      {
        h: '방침 변경',
        blocks: [
          { t: 'p', html: '데이터 처리 방식이 바뀌면 — 예를 들어 새로운 제3자 서비스가 추가되면 — 이 페이지가 업데이트되고 상단의 날짜가 수정됩니다.' },
        ],
      },
      {
        h: '문의',
        blocks: [
          { t: 'p', html: '개인정보에 대한 질문이 있으신가요? <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a>에 이슈를 열거나 <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit 커뮤니티</a>에 질문해 주세요.' },
        ],
      },
    ],
  },

  vi: {
    title: 'Chính sách quyền riêng tư — KulmanLab',
    desc: 'Cách KulmanLab xử lý dữ liệu của bạn: bản vẽ ở lại trên thiết bị, không có tài khoản. Google Analytics cho số liệu sử dụng ẩn danh; quảng cáo trong ứng dụng qua Google AdSense.',
    heading: 'Chính sách quyền riêng tư',
    updated: "Cập nhật lần cuối: 22 tháng 12, 2026",
    summaryHeading: 'Tóm tắt',
    summary: [
      'Bản vẽ của bạn được lưu trong trình duyệt và ở lại trên thiết bị, trừ khi bạn chọn lưu chúng vào Google Drive của chính mình. Mọi thành quả đều thuộc về bạn.',
      'Không có tài khoản, không đăng ký, không email. Chúng tôi không biết bạn là ai.',
      'Chúng tôi dùng Google Analytics để đếm lượt truy cập và hiểu tính năng nào được sử dụng. Nó không bao giờ thấy nội dung bản vẽ của bạn. Cloudflare, nơi lưu trữ trang web và ứng dụng, cũng đếm lượt truy cập mà không dùng cookie.',
      "Ứng dụng báo cáo sự cố và lỗi cho Sentry để có thể sửa chúng. Báo cáo gồm lỗi, trình duyệt và phiên bản ứng dụng — không bao giờ có bản vẽ, tên tệp của bạn hay bất cứ thứ gì nhận dạng bạn.",
      'Ứng dụng miễn phí và được duy trì bằng quảng cáo (Google AdSense). Bản vẽ của bạn không bao giờ bị dùng cho quảng cáo, và chúng tôi không bao giờ bán dữ liệu của bạn.',
    ],
    sections: [
      {
        h: 'Bản vẽ của bạn ở lại trên thiết bị',
        blocks: [
          { t: 'p', html: 'Mọi thứ bạn vẽ trong KulmanLab CAD được lưu vào bộ nhớ cục bộ của trình duyệt (IndexedDB) trên chính thiết bị của bạn. Bản vẽ không bao giờ được tải lên bất kỳ máy chủ nào của chúng tôi — chúng chỉ rời khỏi thiết bị khi bạn lưu vào Google Drive của chính mình, như mô tả bên dưới. Khi đã mở, ứng dụng vẫn tiếp tục hoạt động mà không cần kết nối internet. Bạn cần kết nối để mở hoặc tải lại ứng dụng và để dùng Google Drive.' },
          { t: 'p', html: 'Vì tệp của bạn chỉ tồn tại trong trình duyệt, bạn có toàn quyền kiểm soát chúng. Bạn có thể xóa từng bản vẽ trong <a href="/vi/docs/commands/file-manager/">bảng Tệp</a>, xóa tất cả cùng lúc bằng lệnh <a href="/vi/docs/commands/wipestorage/">wipestorage</a>, hoặc xóa dữ liệu trang web trong cài đặt trình duyệt. Chúng tôi không thể truy cập, khôi phục hay xóa tệp thay bạn — chúng tôi chưa bao giờ có chúng.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Lưu vào <strong>Google Drive</strong> là tùy chọn. Nếu bạn chọn Google Drive trong Trình quản lý xuất, ứng dụng sẽ lưu bản xuất đó vào thư mục KulmanLab trong Google Drive của chính bạn. Không có gì được gửi tới Google Drive trừ khi bạn chọn, và lần đầu tiên Google sẽ yêu cầu bạn đăng nhập và cho phép truy cập." },
          { t: 'p', html: "<strong>Chia sẻ bản vẽ</strong> sẽ lưu bản vẽ vào thư mục KulmanLab của bạn và bật cài đặt \"Bất kỳ ai có đường liên kết\" của Google cho riêng tệp đó, để bất kỳ ai bạn gửi đường liên kết đều mở được mà không cần tài khoản Google. Khi mở đường liên kết, bản vẽ được đọc từ Google và một bản sao được lưu trong chính trình duyệt của người mở; các thay đổi của họ không bao giờ đến tệp của bạn. Đường liên kết chỉ chứa ID của tệp, và phân tích không ghi lại ID này. Tắt chia sẻ bằng đường liên kết trong cửa sổ Chia sẻ, hoặc xóa vĩnh viễn tệp khỏi Drive của bạn, sẽ khiến đường liên kết ngừng hoạt động." },
          { t: 'p', html: "<strong>Nhập từ Google Drive</strong> mở trình chọn tệp của chính Google, chỉ hiển thị tệp DXF và JSON. Tệp bạn chọn được tải về trình duyệt một lần và mở ở đó dưới dạng bản sao; ứng dụng không bao giờ thay đổi hay xóa tệp trong Drive của bạn." },
          { t: 'p', html: "Ứng dụng chỉ xin Google quyền <code>drive.file</code>: ứng dụng chỉ có thể xem và thay đổi những tệp do chính nó lưu vào Drive của bạn và những tệp bạn chọn cho nó trong trình chọn tệp của Google, không bao giờ đụng đến thứ gì khác trong Drive. Ngoài quyền truy cập đó, ứng dụng chỉ nhận từ Google địa chỉ email của tài khoản bạn, và giữ nó trong trình duyệt để lần sau báo cho Google biết dùng tài khoản nào — địa chỉ này không bao giờ được gửi cho chúng tôi hay bất kỳ ai khác. Tệp đi thẳng giữa trình duyệt của bạn và Google — không bao giờ đi qua hay nằm lại trên máy chủ nào của chúng tôi — và không có gì trong Drive của bạn được dùng cho quảng cáo hay phân tích." },
          { t: 'p', html: "Quyền truy cập Google cấp có hiệu lực tối đa một giờ. Quyền này được giữ trong bộ nhớ cục bộ của trình duyệt cùng với địa chỉ email đó, nên tải lại trang hay mở ứng dụng ở thẻ khác sẽ không hỏi lại, và khi hết hạn ứng dụng sẽ xin Google quyền mới. Xóa dữ liệu trang web trong trình duyệt sẽ xóa cả hai. Bạn có thể thu hồi quyền truy cập của KulmanLab bất cứ lúc nào trong <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">cài đặt Tài khoản Google</a>. Các tệp đã lưu vẫn nằm trong Drive của bạn, nơi bạn quản lý hoặc xóa chúng như mọi tệp khác." },
          { t: 'p', html: "Việc KulmanLab sử dụng và chuyển thông tin nhận được từ API của Google sang bất kỳ ứng dụng nào khác sẽ tuân thủ <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, bao gồm các yêu cầu về Sử dụng có giới hạn (Limited Use)." },
        ],
      },
      {
        h: 'Không tài khoản, không dữ liệu cá nhân',
        blocks: [
          { t: 'p', html: 'KulmanLab không có đăng nhập, không đăng ký, không thu thập email. Chúng tôi không thu thập tên, địa chỉ email hay bất kỳ thông tin nào khác có thể nhận dạng cá nhân bạn — và chúng tôi không có gì để bán hay chia sẻ.' },
        ],
      },
      {
        h: 'Phân tích',
        blocks: [
          { t: 'p', html: 'Trang web này (kulmanlab.com) và ứng dụng (app.kulmanlab.com) dùng <strong>Google Analytics 4</strong> để thu thập số liệu sử dụng ẩn danh. Nhờ đó chúng tôi biết, chẳng hạn, có bao nhiêu người truy cập, họ đọc trang nào, họ ở quốc gia nào (ước lượng, suy ra từ địa chỉ IP — Google Analytics 4 không lưu địa chỉ IP), và họ dùng trình duyệt cùng loại thiết bị nào.' },
          { t: 'p', html: 'Trên trang web, chúng tôi cũng ghi lại một vài sự kiện tương tác ẩn danh:' },
          { t: 'ul', items: [
            'nhấp vào nút "Mở ứng dụng" và các nút tương tự,',
            'nhấp vào liên kết ra ngoài (địa chỉ đích của liên kết),',
            'bạn cuộn trang đến đâu, và ngôn ngữ giao diện bạn dùng.',
          ] },
          { t: 'p', html: 'Không dữ liệu nào trong số này bao gồm nội dung bản vẽ, tên tệp hay bất cứ thứ gì bạn tạo trong ứng dụng. Dữ liệu phân tích do Google xử lý theo <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Chính sách quyền riêng tư của Google</a>.' },
          { t: 'p', html: 'Cả hai cũng dùng <strong>Cloudflare Web Analytics</strong> của công ty lưu trữ chúng để đếm lượt truy cập và đo tốc độ tải trang. Dịch vụ này không đặt cookie và không bao giờ thấy bản vẽ của bạn. Dữ liệu này được xử lý theo <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Chính sách quyền riêng tư của Cloudflare</a>.' },
        ],
      },
      {
        h: "Báo cáo lỗi",
        blocks: [
          { t: 'p', html: "Ứng dụng (app.kulmanlab.com) dùng <strong>Sentry</strong> để tìm và sửa lỗi. Khi có sự cố trong ứng dụng, một báo cáo được gửi đến Sentry gồm thông báo lỗi và stack trace, phiên bản ứng dụng, địa chỉ trang web mà nó đang chạy, trình duyệt, hệ điều hành và loại thiết bị, cùng một dấu vết ngắn về các hành động của chính ứng dụng trước khi lỗi xảy ra (ví dụ nút nào đã được nhấp)." },
          { t: 'p', html: "Báo cáo không bao gồm nội dung bản vẽ, tên tệp, đầu ra bảng điều khiển, cookie, tiêu đề yêu cầu, tham số địa chỉ trang hay bất kỳ thông tin cá nhân nào — ứng dụng được cấu hình để không thu thập chúng, và chúng tôi chỉ dùng Sentry cho lỗi, không theo dõi hiệu năng và không ghi lại phiên. Mỗi lỗi khác nhau được báo cáo tối đa một lần mỗi lượt truy cập, và tối đa mười lỗi mỗi lượt truy cập. Báo cáo được lưu trên máy chủ của Sentry tại Hoa Kỳ và được xử lý theo <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Chính sách quyền riêng tư của Sentry</a>. Trình chặn nội dung chặn sentry.io sẽ ngăn báo cáo được gửi, và ứng dụng hoạt động như cũ khi không có chúng." },
        ],
      },
      {
        h: 'Quảng cáo',
        blocks: [
          { t: 'p', html: 'Ứng dụng (app.kulmanlab.com) miễn phí sử dụng và được duy trì bằng quảng cáo phân phối qua <strong>Google AdSense</strong>. Trang web này (kulmanlab.com) không hiển thị quảng cáo.' },
          { t: 'p', html: 'Các nhà cung cấp bên thứ ba, bao gồm Google, dùng cookie để hiển thị quảng cáo dựa trên các lần truy cập trước của bạn vào trang này hoặc các trang web khác. Việc Google dùng cookie quảng cáo cho phép Google và các đối tác hiển thị quảng cáo cho bạn dựa trên lượt truy cập của bạn vào ứng dụng và/hoặc các trang khác trên Internet. Quảng cáo do Google lựa chọn — chúng không bao giờ thấy nội dung bản vẽ, tên tệp hay bất cứ thứ gì bạn tạo trong ứng dụng.' },
          { t: 'p', html: 'Bạn có thể tắt quảng cáo được cá nhân hóa trong <a href="https://adssettings.google.com" target="_blank" rel="noopener">Cài đặt quảng cáo của Google</a>, hoặc từ chối cookie quảng cáo bên thứ ba rộng hơn tại <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (hoặc <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> ở châu Âu). Cách Google dùng dữ liệu từ các trang hiển thị quảng cáo của họ được mô tả tại <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookie và bộ nhớ cục bộ',
        blocks: [
          { t: 'p', html: 'Có hai loại cookie được dùng. Google Analytics đặt <code>_ga</code> và <code>_ga_*</code> trên cả trang web lẫn ứng dụng — chúng chứa một mã định danh ngẫu nhiên để phân biệt các trình duyệt, nhờ đó các lần truy cập lặp lại không bị tính là khách mới; chúng hết hạn sau tối đa hai năm và không thể dùng để nhận dạng cá nhân bạn. Trong ứng dụng, Google AdSense và các đối tác quảng cáo đặt thêm cookie quảng cáo để phân phối và đo lường quảng cáo, như mô tả ở mục Quảng cáo phía trên. Không có cookie mạng xã hội, và bản thân trang web không đặt cookie quảng cáo nào.' },
          { t: 'p', html: "Ngoài ra, trang web ghi nhớ ngôn ngữ bạn chọn và ứng dụng lưu bản vẽ cùng lịch sử hoàn tác trong bộ nhớ cục bộ của trình duyệt. Dữ liệu này không bao giờ rời khỏi thiết bị của bạn. Nếu bạn dùng Google Drive, ứng dụng cũng giữ quyền truy cập Google và địa chỉ email tài khoản Google của bạn trong bộ nhớ cục bộ, như mô tả ở mục Google Drive." },
        ],
      },
      {
        h: 'Lựa chọn của bạn',
        blocks: [
          { t: 'p', html: 'Nếu không muốn bị tính trong số liệu phân tích, bạn có thể chặn cookie Google Analytics trong trình duyệt, dùng trình chặn nội dung, hoặc cài <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">tiện ích chọn không tham gia Google Analytics</a>. Trang web và ứng dụng hoạt động hoàn toàn như nhau khi không có phân tích.' },
          { t: 'p', html: 'Với quảng cáo, bạn có thể tắt cá nhân hóa quảng cáo trong <a href="https://adssettings.google.com" target="_blank" rel="noopener">Cài đặt quảng cáo của Google</a> — bạn vẫn thấy quảng cáo trong ứng dụng, nhưng chúng sẽ không dựa trên sở thích hay lịch sử duyệt web của bạn.' },
        ],
      },
      {
        h: 'Thay đổi chính sách này',
        blocks: [
          { t: 'p', html: 'Nếu cách chúng tôi xử lý dữ liệu thay đổi — ví dụ khi thêm một dịch vụ bên thứ ba mới — trang này sẽ được cập nhật và ngày ở đầu trang sẽ được sửa lại.' },
        ],
      },
      {
        h: 'Liên hệ',
        blocks: [
          { t: 'p', html: 'Có câu hỏi về quyền riêng tư? Hãy mở issue trên <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> hoặc hỏi trong <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">cộng đồng Reddit</a>.' },
        ],
      },
    ],
  },

  th: {
    title: 'นโยบายความเป็นส่วนตัว — KulmanLab',
    desc: 'KulmanLab จัดการข้อมูลของคุณอย่างไร: แบบเขียนอยู่บนอุปกรณ์ของคุณ ไม่มีบัญชี ใช้ Google Analytics เก็บสถิติการใช้งานแบบไม่ระบุตัวตน และมีโฆษณาในแอปผ่าน Google AdSense',
    heading: 'นโยบายความเป็นส่วนตัว',
    updated: "อัปเดตล่าสุด: 22 ธันวาคม 2026",
    summaryHeading: 'สรุปสั้น ๆ',
    summary: [
      'แบบเขียนของคุณถูกเก็บในเบราว์เซอร์และอยู่บนอุปกรณ์ของคุณ เว้นแต่คุณเลือกบันทึกไว้ใน Google ไดรฟ์ของคุณเอง ผลงานทั้งหมดเป็นของคุณ',
      'ไม่มีบัญชี ไม่ต้องสมัครสมาชิก ไม่ต้องใช้อีเมล เราไม่รู้ว่าคุณเป็นใคร',
      'เราใช้ Google Analytics เพื่อนับจำนวนผู้เข้าชมและดูว่าฟีเจอร์ใดถูกใช้งาน มันไม่มีวันเห็นเนื้อหาแบบเขียนของคุณ Cloudflare ซึ่งเป็นผู้ให้บริการโฮสต์เว็บไซต์และแอป ก็นับจำนวนผู้เข้าชมเช่นกัน โดยไม่ใช้คุกกี้',
      "แอปรายงานการขัดข้องและข้อผิดพลาดไปยัง Sentry เพื่อให้แก้ไขได้ รายงานประกอบด้วยข้อผิดพลาด เบราว์เซอร์ และเวอร์ชันของแอป — ไม่มีแบบร่าง ชื่อไฟล์ หรือสิ่งใดที่ระบุตัวตนของคุณเลย",
      'แอปใช้งานฟรีและอยู่ได้ด้วยโฆษณา (Google AdSense) แบบเขียนของคุณไม่มีวันถูกใช้เพื่อโฆษณา และเราไม่มีวันขายข้อมูลของคุณ',
    ],
    sections: [
      {
        h: 'แบบเขียนของคุณอยู่บนอุปกรณ์ของคุณ',
        blocks: [
          { t: 'p', html: 'ทุกสิ่งที่คุณเขียนใน KulmanLab CAD จะถูกบันทึกลงในพื้นที่จัดเก็บภายในของเบราว์เซอร์ (IndexedDB) บนอุปกรณ์ของคุณเอง แบบเขียนไม่มีวันถูกอัปโหลดไปยังเซิร์ฟเวอร์ใด ๆ ของเรา — จะออกจากอุปกรณ์ก็ต่อเมื่อคุณบันทึกไว้ใน Google ไดรฟ์ของคุณเองตามที่อธิบายด้านล่าง เมื่อเปิดแอปแล้ว แอปจะทำงานต่อได้แม้ไม่มีการเชื่อมต่ออินเทอร์เน็ต คุณต้องเชื่อมต่อเพื่อเปิดหรือโหลดแอปใหม่ และเพื่อใช้ Google ไดรฟ์' },
          { t: 'p', html: 'เนื่องจากไฟล์ของคุณมีอยู่เฉพาะในเบราว์เซอร์ คุณจึงควบคุมมันได้เต็มที่ คุณสามารถลบแบบเขียนทีละไฟล์จาก<a href="/th/docs/commands/file-manager/">แผงไฟล์</a> ล้างทั้งหมดในครั้งเดียวด้วยคำสั่ง <a href="/th/docs/commands/wipestorage/">wipestorage</a> หรือล้างข้อมูลเว็บไซต์ในการตั้งค่าเบราว์เซอร์ เราไม่สามารถเข้าถึง กู้คืน หรือลบไฟล์แทนคุณได้ — เราไม่เคยมีไฟล์เหล่านั้นเลย' },
        ],
      },
      {
        h: "Google ไดรฟ์",
        blocks: [
          { t: 'p', html: "การบันทึกไปยัง <strong>Google ไดรฟ์</strong> เป็นทางเลือก หากคุณเลือก Google ไดรฟ์ในตัวจัดการการส่งออก แอปจะบันทึกการส่งออกนั้นลงในโฟลเดอร์ KulmanLab ใน Google ไดรฟ์ของคุณเอง จะไม่มีสิ่งใดถูกส่งไปยัง Google ไดรฟ์เว้นแต่คุณเลือก และในครั้งแรก Google จะขอให้คุณลงชื่อเข้าใช้และอนุญาตการเข้าถึง" },
          { t: 'p', html: "<strong>การแชร์แบบเขียน</strong>จะบันทึกแบบเขียนลงในโฟลเดอร์ KulmanLab ของคุณ และเปิดการตั้งค่า \"ทุกคนที่มีลิงก์\" ของ Google ให้กับไฟล์นั้นไฟล์เดียว เพื่อให้ทุกคนที่คุณให้ลิงก์เปิดได้โดยไม่ต้องมีบัญชี Google เมื่อเปิดลิงก์ แบบเขียนจะถูกอ่านจาก Google และบันทึกสำเนาไว้ในเบราว์เซอร์ของผู้ที่เปิดเอง การแก้ไขของผู้นั้นจะไม่มีวันไปถึงไฟล์ของคุณ ลิงก์มีเพียง ID ของไฟล์ ซึ่งการวิเคราะห์ไม่บันทึกไว้ การปิดการแชร์ลิงก์ในหน้าต่างแชร์ หรือการลบไฟล์ออกจากไดรฟ์ของคุณอย่างถาวร จะทำให้ลิงก์ใช้ไม่ได้อีก" },
          { t: 'p', html: "<strong>การนำเข้าจาก Google ไดรฟ์</strong>จะเปิดตัวเลือกไฟล์ของ Google เอง ซึ่งแสดงเฉพาะไฟล์ DXF และ JSON ไฟล์ที่คุณเลือกจะถูกดาวน์โหลดลงเบราว์เซอร์หนึ่งครั้งและเปิดขึ้นเป็นสำเนา แอปจะไม่แก้ไขหรือลบไฟล์ในไดรฟ์ของคุณเลย" },
          { t: 'p', html: "แอปขอสิทธิ์จาก Google เพียง <code>drive.file</code> เท่านั้น: แอปมองเห็นและแก้ไขได้เฉพาะไฟล์ที่แอปบันทึกลงไดรฟ์ของคุณเอง และไฟล์ที่คุณเลือกให้แอปในตัวเลือกไฟล์ของ Google ไม่มีวันเข้าถึงสิ่งอื่นในไดรฟ์ของคุณ นอกจากสิทธิ์นี้ แอปได้รับจาก Google เพียงที่อยู่อีเมลของบัญชีคุณ ซึ่งเก็บไว้ในเบราว์เซอร์เพื่อบอก Google ว่าจะใช้บัญชีใดในครั้งถัดไป และจะไม่มีวันส่งไปให้เราหรือผู้ใด ไฟล์จะส่งตรงระหว่างเบราว์เซอร์ของคุณกับ Google โดยไม่ผ่านหรือค้างอยู่บนเซิร์ฟเวอร์ใดของเรา และไม่มีสิ่งใดจากไดรฟ์ของคุณถูกนำไปใช้เพื่อโฆษณาหรือการวิเคราะห์" },
          { t: 'p', html: "สิทธิ์การเข้าถึงที่ Google มอบให้ใช้ได้นานสุดหนึ่งชั่วโมง สิทธิ์นี้จะเก็บไว้ในพื้นที่จัดเก็บภายในของเบราว์เซอร์พร้อมกับที่อยู่อีเมลนั้น การโหลดหน้าใหม่หรือเปิดแอปในแท็บอื่นจึงไม่ต้องขอใหม่ และเมื่อหมดอายุ แอปจะขอสิทธิ์ใหม่จาก Google การล้างข้อมูลเว็บไซต์ในเบราว์เซอร์จะลบทั้งสองอย่าง คุณสามารถยกเลิกการเข้าถึงของ KulmanLab ได้ทุกเมื่อใน<a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">การตั้งค่าบัญชี Google</a> ไฟล์ที่บันทึกไว้แล้วจะยังอยู่ในไดรฟ์ของคุณ ซึ่งคุณจัดการหรือลบได้เหมือนไฟล์อื่น" },
          { t: 'p', html: "การใช้และการโอนข้อมูลที่ KulmanLab ได้รับจาก Google API ไปยังแอปอื่นใดจะเป็นไปตาม<a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a> รวมถึงข้อกำหนดการใช้งานแบบจำกัด (Limited Use)" },
        ],
      },
      {
        h: 'ไม่มีบัญชี ไม่มีข้อมูลส่วนบุคคล',
        blocks: [
          { t: 'p', html: 'KulmanLab ไม่มีการเข้าสู่ระบบ ไม่มีการลงทะเบียน และไม่เก็บอีเมล เราไม่เก็บชื่อ ที่อยู่อีเมล หรือข้อมูลอื่นใดที่ระบุตัวตนของคุณ — และเราไม่มีอะไรจะขายหรือแบ่งปัน' },
        ],
      },
      {
        h: 'การวิเคราะห์',
        blocks: [
          { t: 'p', html: 'เว็บไซต์นี้ (kulmanlab.com) และแอป (app.kulmanlab.com) ใช้ <strong>Google Analytics 4</strong> เพื่อเก็บสถิติการใช้งานแบบไม่ระบุตัวตน ข้อมูลนี้บอกเราว่ามีผู้เข้าชมกี่คน อ่านหน้าใดบ้าง อยู่ประเทศใด (โดยประมาณ คำนวณจากที่อยู่ IP — Google Analytics 4 ไม่เก็บที่อยู่ IP) และใช้เบราว์เซอร์กับอุปกรณ์ประเภทใด' },
          { t: 'p', html: 'บนเว็บไซต์ เรายังบันทึกเหตุการณ์การโต้ตอบแบบไม่ระบุตัวตนบางอย่างด้วย:' },
          { t: 'ul', items: [
            'การคลิกปุ่ม "เปิดแอป" และปุ่มที่คล้ายกัน',
            'การคลิกลิงก์ออกไปภายนอก (ที่อยู่ปลายทางของลิงก์)',
            'คุณเลื่อนหน้าลงไปลึกแค่ไหน และภาษาอินเทอร์เฟซที่คุณใช้',
          ] },
          { t: 'p', html: 'ข้อมูลเหล่านี้ไม่มีส่วนใดที่รวมเนื้อหาแบบเขียน ชื่อไฟล์ หรือสิ่งใดที่คุณสร้างในแอป ข้อมูลการวิเคราะห์ได้รับการประมวลผลโดย Google ตาม<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">นโยบายความเป็นส่วนตัวของ Google</a>' },
          { t: 'p', html: 'ทั้งสองยังใช้ <strong>Cloudflare Web Analytics</strong> จากบริษัทที่ให้บริการโฮสต์ เพื่อนับจำนวนผู้เข้าชมและวัดความเร็วในการโหลดหน้าเว็บ บริการนี้ไม่ตั้งคุกกี้และไม่มีวันเห็นแบบเขียนของคุณ ข้อมูลนี้ประมวลผลภายใต้<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">นโยบายความเป็นส่วนตัวของ Cloudflare</a>' },
        ],
      },
      {
        h: "การรายงานข้อผิดพลาด",
        blocks: [
          { t: 'p', html: "แอป (app.kulmanlab.com) ใช้ <strong>Sentry</strong> เพื่อค้นหาและแก้ไขบั๊ก เมื่อมีบางอย่างในแอปเสียหาย จะมีรายงานส่งไปยัง Sentry ซึ่งประกอบด้วยข้อความแสดงข้อผิดพลาดและ stack trace เวอร์ชันของแอป ที่อยู่เว็บไซต์ที่แอปทำงานอยู่ เบราว์เซอร์ ระบบปฏิบัติการ และประเภทอุปกรณ์ รวมถึงร่องรอยสั้น ๆ ของการกระทำของแอปเองก่อนเกิดข้อผิดพลาด (เช่น ปุ่มใดถูกคลิก)" },
          { t: 'p', html: "รายงานไม่รวมเนื้อหาแบบร่างของคุณ ชื่อไฟล์ เอาต์พุตของคอนโซล คุกกี้ เฮดเดอร์คำขอ พารามิเตอร์ของที่อยู่หน้า หรือข้อมูลส่วนบุคคลใด ๆ — แอปถูกตั้งค่าไม่ให้เก็บสิ่งเหล่านี้ และเราใช้ Sentry สำหรับข้อผิดพลาดเท่านั้น โดยไม่มีการติดตามประสิทธิภาพและไม่บันทึกเซสชัน ข้อผิดพลาดที่แตกต่างกันแต่ละรายการจะถูกรายงานไม่เกินหนึ่งครั้งต่อการเข้าชม และไม่เกินสิบครั้งต่อการเข้าชม รายงานถูกจัดเก็บบนเซิร์ฟเวอร์ของ Sentry ในสหรัฐอเมริกาและประมวลผลตาม <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">นโยบายความเป็นส่วนตัวของ Sentry</a> ตัวบล็อกเนื้อหาที่บล็อก sentry.io จะป้องกันไม่ให้ส่งรายงาน และแอปทำงานเหมือนเดิมแม้ไม่มีรายงานเหล่านั้น" },
        ],
      },
      {
        h: 'โฆษณา',
        blocks: [
          { t: 'p', html: 'แอป (app.kulmanlab.com) ใช้งานฟรีและอยู่ได้ด้วยโฆษณาที่แสดงผ่าน <strong>Google AdSense</strong> เว็บไซต์นี้ (kulmanlab.com) ไม่แสดงโฆษณา' },
          { t: 'p', html: 'ผู้ให้บริการบุคคลที่สาม รวมถึง Google ใช้คุกกี้เพื่อแสดงโฆษณาตามการเข้าชมเว็บไซต์นี้หรือเว็บไซต์อื่นของคุณก่อนหน้านี้ การที่ Google ใช้คุกกี้โฆษณาทำให้ Google และพันธมิตรสามารถแสดงโฆษณาให้คุณตามการเข้าชมแอปและ/หรือเว็บไซต์อื่นบนอินเทอร์เน็ต โฆษณาถูกคัดเลือกโดย Google — พวกเขาไม่มีวันเห็นเนื้อหาแบบเขียน ชื่อไฟล์ หรือสิ่งใดที่คุณสร้างในแอป' },
          { t: 'p', html: 'คุณสามารถปิดโฆษณาที่ปรับตามโปรไฟล์ได้ใน<a href="https://adssettings.google.com" target="_blank" rel="noopener">การตั้งค่าโฆษณาของ Google</a> หรือปฏิเสธคุกกี้โฆษณาของบุคคลที่สามในวงกว้างที่ <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (หรือ <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> ในยุโรป) วิธีที่ Google ใช้ข้อมูลจากเว็บไซต์ที่แสดงโฆษณาของตนอธิบายไว้ที่ <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>' },
        ],
      },
      {
        h: 'คุกกี้และพื้นที่จัดเก็บภายใน',
        blocks: [
          { t: 'p', html: 'มีการใช้คุกกี้สองประเภท Google Analytics ตั้งค่า <code>_ga</code> และ <code>_ga_*</code> ทั้งบนเว็บไซต์และในแอป — คุกกี้เหล่านี้มีตัวระบุแบบสุ่มเพื่อแยกแยะเบราว์เซอร์ เพื่อไม่ให้การเข้าชมซ้ำถูกนับเป็นผู้เข้าชมใหม่ หมดอายุภายในไม่เกินสองปี และไม่สามารถใช้ระบุตัวตนของคุณได้ ในแอป Google AdSense และพันธมิตรโฆษณาจะตั้งค่าคุกกี้โฆษณาเพิ่มเติมเพื่อแสดงและวัดผลโฆษณา ตามที่อธิบายในส่วนโฆษณาด้านบน ไม่มีคุกกี้โซเชียลมีเดีย และตัวเว็บไซต์เองไม่ตั้งค่าคุกกี้โฆษณาใด ๆ' },
          { t: 'p', html: "นอกจากนี้ เว็บไซต์จะจดจำภาษาที่คุณเลือก และแอปจะเก็บแบบเขียนกับประวัติการเลิกทำไว้ในพื้นที่จัดเก็บภายในของเบราว์เซอร์ ข้อมูลเหล่านี้ไม่มีวันออกจากอุปกรณ์ของคุณ หากคุณใช้ Google ไดรฟ์ แอปจะเก็บสิทธิ์การเข้าถึงของ Google และที่อยู่อีเมลของบัญชี Google ของคุณไว้ในพื้นที่จัดเก็บภายในด้วย ตามที่อธิบายไว้ในหัวข้อ Google ไดรฟ์" },
        ],
      },
      {
        h: 'ทางเลือกของคุณ',
        blocks: [
          { t: 'p', html: 'หากไม่ต้องการถูกนับในสถิติ คุณสามารถบล็อกคุกกี้ Google Analytics ในเบราว์เซอร์ ใช้ตัวบล็อกเนื้อหา หรือติดตั้ง<a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">ส่วนเสริมยกเลิก Google Analytics</a> เว็บไซต์และแอปทำงานเหมือนเดิมทุกอย่างโดยไม่มีการวิเคราะห์' },
          { t: 'p', html: 'สำหรับโฆษณา คุณสามารถปิดการปรับโฆษณาตามโปรไฟล์ได้ใน<a href="https://adssettings.google.com" target="_blank" rel="noopener">การตั้งค่าโฆษณาของ Google</a> — คุณจะยังเห็นโฆษณาในแอป แต่โฆษณาจะไม่อิงตามความสนใจหรือประวัติการท่องเว็บของคุณ' },
        ],
      },
      {
        h: 'การเปลี่ยนแปลงนโยบายนี้',
        blocks: [
          { t: 'p', html: 'หากแนวปฏิบัติด้านข้อมูลของเราเปลี่ยนไป — เช่น มีการเพิ่มบริการบุคคลที่สามใหม่ — หน้านี้จะได้รับการอัปเดตและวันที่ด้านบนจะถูกแก้ไข' },
        ],
      },
      {
        h: 'ติดต่อ',
        blocks: [
          { t: 'p', html: 'มีคำถามเกี่ยวกับความเป็นส่วนตัว? เปิด issue บน <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> หรือถามใน<a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">ชุมชน Reddit</a>' },
        ],
      },
    ],
  },

  ms: {
    title: 'Dasar Privasi — KulmanLab',
    desc: 'Cara KulmanLab mengendalikan data anda: lukisan kekal pada peranti anda, tiada akaun. Google Analytics untuk metrik penggunaan tanpa nama; iklan dalam aplikasi melalui Google AdSense.',
    heading: 'Dasar Privasi',
    updated: "Kemas kini terakhir: 22 Disember 2026",
    summaryHeading: 'Versi ringkas',
    summary: [
      'Lukisan anda disimpan dalam pelayar dan kekal pada peranti anda, melainkan anda memilih untuk menyimpannya ke Google Drive anda sendiri. Semua hasil kerja anda adalah milik anda.',
      'Tiada akaun, tiada pendaftaran dan tiada e-mel. Kami tidak tahu siapa anda.',
      'Kami menggunakan Google Analytics untuk mengira lawatan dan memahami ciri yang digunakan. Ia tidak pernah melihat kandungan lukisan anda. Cloudflare, yang mengehos laman dan aplikasi, turut mengira lawatan, tanpa kuki.',
      "Aplikasi melaporkan ranap dan ralat kepada Sentry supaya ia boleh dibaiki. Laporan mengandungi ralat, pelayar dan versi aplikasi — tidak sekali-kali lukisan anda, nama fail, atau apa-apa yang mengenal pasti anda.",
      'Aplikasi ini percuma dan dibiayai oleh iklan (Google AdSense). Lukisan anda tidak pernah digunakan untuk pengiklanan, dan kami tidak pernah menjual data anda.',
    ],
    sections: [
      {
        h: 'Lukisan anda kekal pada peranti anda',
        blocks: [
          { t: 'p', html: 'Semua yang anda lukis dalam KulmanLab CAD disimpan dalam storan setempat pelayar (IndexedDB) pada peranti anda sendiri. Lukisan tidak pernah dimuat naik ke mana-mana pelayan kami — ia hanya meninggalkan peranti anda jika anda menyimpannya ke Google Drive anda sendiri, seperti yang diterangkan di bawah. Setelah dibuka, aplikasi terus berfungsi tanpa sambungan internet. Sambungan diperlukan untuk membuka atau memuat semula aplikasi dan untuk menggunakan Google Drive.' },
          { t: 'p', html: 'Oleh sebab fail anda wujud hanya dalam pelayar anda, anda mempunyai kawalan penuh ke atasnya. Anda boleh memadamkan lukisan satu persatu daripada <a href="/ms/docs/commands/file-manager/">panel Fail</a>, memadamkan semuanya sekali gus dengan perintah <a href="/ms/docs/commands/wipestorage/">wipestorage</a>, atau mengosongkan data tapak dalam tetapan pelayar. Kami tidak boleh mengakses, memulihkan atau memadamkan fail anda bagi pihak anda — kami tidak pernah memilikinya.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Menyimpan ke <strong>Google Drive</strong> adalah pilihan. Jika anda memilih Google Drive dalam Pengurus Eksport, aplikasi menyimpan eksport itu ke folder KulmanLab dalam Google Drive anda sendiri. Tiada apa-apa dihantar ke Google Drive melainkan anda memilihnya, dan kali pertama, Google meminta anda log masuk dan membenarkan akses." },
          { t: 'p', html: "<strong>Berkongsi lukisan</strong> menyimpannya ke folder KulmanLab anda dan menghidupkan tetapan Google \"Sesiapa sahaja yang mempunyai pautan\" untuk fail itu sahaja, supaya sesiapa yang anda beri pautan boleh membukanya tanpa akaun Google. Apabila pautan dibuka, lukisan dibaca daripada Google dan salinannya disimpan dalam pelayar orang yang membukanya; perubahan mereka tidak pernah sampai ke fail anda. Pautan hanya mengandungi ID fail, yang tidak direkodkan oleh analitis. Mematikan perkongsian pautan dalam tetingkap Kongsi, atau memadam fail secara kekal daripada Drive anda, menyebabkan pautan berhenti berfungsi." },
          { t: 'p', html: "<strong>Mengimport dari Google Drive</strong> membuka pemilih fail Google sendiri, yang hanya menunjukkan fail DXF dan JSON. Fail yang anda pilih dimuat turun sekali ke pelayar anda dan dibuka di situ sebagai salinan; aplikasi tidak pernah mengubah atau memadam fail dalam Drive anda." },
          { t: 'p', html: "Aplikasi hanya meminta kebenaran <code>drive.file</code> daripada Google: ia hanya boleh melihat dan mengubah fail yang disimpannya sendiri ke Drive anda dan fail yang anda pilih untuknya dalam pemilih fail Google, tidak pernah apa-apa yang lain dalam Drive anda. Selain akses itu, ia hanya menerima alamat e-mel akaun anda daripada Google, yang disimpannya dalam pelayar anda untuk memberitahu Google akaun mana yang hendak digunakan pada kali seterusnya — alamat itu tidak pernah dihantar kepada kami atau sesiapa pun. Fail bergerak terus antara pelayar anda dan Google — tidak pernah melalui atau kekal pada mana-mana pelayan kami — dan tiada apa-apa daripada Drive anda digunakan untuk pengiklanan atau analitis." },
          { t: 'p', html: "Akses yang diberikan Google sah selama paling lama satu jam. Ia disimpan dalam storan setempat pelayar anda bersama alamat e-mel itu, jadi memuat semula halaman atau membuka aplikasi dalam tab lain tidak memintanya lagi, dan apabila tamat tempoh aplikasi meminta akses baharu daripada Google. Mengosongkan data tapak dalam pelayar anda membuang kedua-duanya. Anda boleh menarik balik akses KulmanLab pada bila-bila masa dalam <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">tetapan Akaun Google</a> anda. Fail yang telah disimpan kekal dalam Drive anda, tempat anda mengurus atau memadamnya seperti fail lain." },
          { t: 'p', html: "Penggunaan dan pemindahan maklumat yang diterima KulmanLab daripada API Google kepada mana-mana aplikasi lain akan mematuhi <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, termasuk keperluan Penggunaan Terhad (Limited Use)." },
        ],
      },
      {
        h: 'Tiada akaun, tiada data peribadi',
        blocks: [
          { t: 'p', html: 'KulmanLab tiada log masuk, tiada pendaftaran dan tiada pengumpulan e-mel. Kami tidak mengumpul nama anda, alamat e-mel anda atau apa-apa maklumat lain yang mengenal pasti anda secara peribadi — dan kami tiada apa-apa untuk dijual atau dikongsi.' },
        ],
      },
      {
        h: 'Analitik',
        blocks: [
          { t: 'p', html: 'Laman web ini (kulmanlab.com) dan aplikasi (app.kulmanlab.com) menggunakan <strong>Google Analytics 4</strong> untuk mengumpul metrik penggunaan tanpa nama. Ini memberitahu kami contohnya berapa ramai yang melawat, halaman yang mereka baca, di negara mana mereka berada (anggaran, diperoleh daripada alamat IP — Google Analytics 4 tidak menyimpan alamat IP), serta pelayar dan jenis peranti yang mereka gunakan.' },
          { t: 'p', html: 'Di laman web kami juga merekodkan beberapa peristiwa interaksi tanpa nama:' },
          { t: 'ul', items: [
            'klik pada butang "Lancarkan Aplikasi" dan butang seumpamanya,',
            'klik pada pautan keluar (alamat destinasi pautan),',
            'sejauh mana anda menatal halaman, dan bahasa antara muka yang anda gunakan.',
          ] },
          { t: 'p', html: 'Tiada satu pun daripadanya merangkumi kandungan lukisan anda, nama fail atau apa-apa yang anda cipta dalam aplikasi. Data analitik diproses oleh Google di bawah <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Dasar Privasi Google</a>.' },
          { t: 'p', html: 'Kedua-duanya juga menggunakan <strong>Cloudflare Web Analytics</strong>, daripada syarikat yang mengehosnya, untuk mengira lawatan dan mengukur kelajuan muatan halaman. Ia tidak menetapkan kuki dan tidak pernah melihat lukisan anda. Data ini diproses di bawah <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Dasar Privasi Cloudflare</a>.' },
        ],
      },
      {
        h: "Pelaporan ralat",
        blocks: [
          { t: 'p', html: "Aplikasi (app.kulmanlab.com) menggunakan <strong>Sentry</strong> untuk mencari dan membaiki pepijat. Apabila sesuatu dalam aplikasi rosak, laporan dihantar kepada Sentry yang mengandungi mesej ralat dan jejak tindanan, versi aplikasi, alamat tapak web tempat ia berjalan, pelayar, sistem pengendalian dan jenis peranti, serta jejak ringkas tindakan aplikasi itu sendiri sebelum ralat (contohnya butang mana yang diklik)." },
          { t: 'p', html: "Laporan tidak termasuk kandungan lukisan anda, nama fail, output konsol, kuki, pengepala permintaan, parameter alamat halaman atau sebarang maklumat peribadi — aplikasi dikonfigurasikan supaya tidak mengumpulnya, dan kami menggunakan Sentry untuk ralat sahaja, tanpa penjejakan prestasi dan tanpa rakaman sesi. Setiap ralat yang berbeza dilaporkan paling banyak sekali setiap lawatan, dan paling banyak sepuluh setiap lawatan. Laporan disimpan pada pelayan Sentry di Amerika Syarikat dan diproses mengikut <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Dasar Privasi Sentry</a>. Penyekat kandungan yang menyekat sentry.io menghalang laporan daripada dihantar, dan aplikasi berfungsi sama tanpanya." },
        ],
      },
      {
        h: 'Pengiklanan',
        blocks: [
          { t: 'p', html: 'Aplikasi (app.kulmanlab.com) percuma untuk digunakan dan dibiayai oleh iklan yang disiarkan melalui <strong>Google AdSense</strong>. Laman web ini (kulmanlab.com) tidak memaparkan iklan.' },
          { t: 'p', html: 'Vendor pihak ketiga, termasuk Google, menggunakan kuki untuk menyiarkan iklan berdasarkan lawatan terdahulu anda ke laman ini atau laman web lain. Penggunaan kuki pengiklanan oleh Google membolehkan Google dan rakan kongsinya memaparkan iklan kepada anda berdasarkan lawatan anda ke aplikasi dan/atau laman lain di Internet. Iklan dipilih oleh Google — mereka tidak pernah melihat kandungan lukisan anda, nama fail atau apa-apa yang anda cipta dalam aplikasi.' },
          { t: 'p', html: 'Anda boleh mematikan iklan diperibadikan dalam <a href="https://adssettings.google.com" target="_blank" rel="noopener">Tetapan Iklan Google</a>, atau menolak kuki pengiklanan pihak ketiga secara lebih meluas di <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (atau <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> di Eropah). Cara Google menggunakan data daripada laman yang memaparkan iklannya diterangkan di <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Kuki dan storan setempat',
        blocks: [
          { t: 'p', html: 'Dua jenis kuki digunakan. Google Analytics menetapkan <code>_ga</code> dan <code>_ga_*</code> pada laman web dan aplikasi — ia mengandungi pengecam rawak yang membezakan pelayar supaya lawatan berulang tidak dikira sebagai pelawat baharu; ia luput selepas maksimum dua tahun dan tidak boleh digunakan untuk mengenal pasti anda secara peribadi. Dalam aplikasi, Google AdSense dan rakan kongsi pengiklanannya menetapkan kuki pengiklanan tambahan untuk menyiarkan dan mengukur iklan, seperti yang diterangkan dalam bahagian Pengiklanan di atas. Tiada kuki media sosial, dan laman web itu sendiri tidak menetapkan sebarang kuki pengiklanan.' },
          { t: 'p', html: "Selain itu, laman web mengingati pilihan bahasa anda dan aplikasi menyimpan lukisan serta sejarah buat asal anda dalam storan setempat pelayar. Data ini tidak pernah meninggalkan peranti anda. Jika anda menggunakan Google Drive, aplikasi juga menyimpan akses Google dan alamat e-mel akaun Google anda dalam storan setempat, seperti yang diterangkan dalam bahagian Google Drive." },
        ],
      },
      {
        h: 'Pilihan anda',
        blocks: [
          { t: 'p', html: 'Jika anda tidak mahu dikira dalam analitik, anda boleh menyekat kuki Google Analytics dalam pelayar, menggunakan penyekat kandungan, atau memasang <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">tambahan pilih keluar Google Analytics</a>. Laman web dan aplikasi berfungsi sama sahaja tanpa analitik.' },
          { t: 'p', html: 'Bagi pengiklanan, anda boleh mematikan pemperibadian iklan dalam <a href="https://adssettings.google.com" target="_blank" rel="noopener">Tetapan Iklan Google</a> — anda masih akan melihat iklan dalam aplikasi, tetapi ia tidak akan berdasarkan minat atau sejarah pelayaran anda.' },
        ],
      },
      {
        h: 'Perubahan kepada dasar ini',
        blocks: [
          { t: 'p', html: 'Jika amalan data kami berubah — contohnya jika perkhidmatan pihak ketiga baharu ditambah — halaman ini akan dikemas kini dan tarikh di atas akan disemak.' },
        ],
      },
      {
        h: 'Hubungi',
        blocks: [
          { t: 'p', html: 'Ada soalan tentang privasi? Buka isu di <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> atau tanya dalam <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">komuniti Reddit</a>.' },
        ],
      },
    ],
  },

  bn: {
    title: 'গোপনীয়তা নীতি — KulmanLab',
    desc: 'KulmanLab আপনার ডেটা কীভাবে সামলায়: অঙ্কন আপনার ডিভাইসেই থাকে, কোনো অ্যাকাউন্ট নেই। বেনামি ব্যবহার পরিসংখ্যানের জন্য Google Analytics; অ্যাপে Google AdSense-এর বিজ্ঞাপন।',
    heading: 'গোপনীয়তা নীতি',
    updated: "সর্বশেষ আপডেট: ২২ ডিসেম্বর ২০২৬",
    summaryHeading: 'সংক্ষেপে',
    summary: [
      'আপনার অঙ্কন আপনার ব্রাউজারে সংরক্ষিত হয় এবং আপনার ডিভাইসেই থাকে, যদি না আপনি নিজের Google Drive-এ সংরক্ষণ করতে বেছে নেন। আপনার সব কাজ আপনারই।',
      'কোনো অ্যাকাউন্ট নেই, সাইন-আপ নেই, ইমেইল নেই। আমরা জানি না আপনি কে।',
      'ভিজিট গণনা এবং কোন ফিচার ব্যবহৃত হয় তা বোঝার জন্য আমরা Google Analytics ব্যবহার করি। এটি কখনো আপনার অঙ্কনের বিষয়বস্তু দেখে না। সাইট ও অ্যাপটি যারা হোস্ট করে, সেই Cloudflare-ও কুকি ছাড়াই ভিজিট গণনা করে।',
      "অ্যাপটি ক্র্যাশ ও ত্রুটি Sentry-তে রিপোর্ট করে, যাতে সেগুলো ঠিক করা যায়। রিপোর্টে থাকে ত্রুটি, ব্রাউজার ও অ্যাপের সংস্করণ — আপনার ড্রয়িং, ফাইলের নাম বা আপনাকে শনাক্ত করে এমন কিছুই কখনও থাকে না।",
      'অ্যাপটি বিনামূল্যের এবং বিজ্ঞাপনে (Google AdSense) চলে। আপনার অঙ্কন কখনো বিজ্ঞাপনের জন্য ব্যবহৃত হয় না, এবং আমরা কখনো আপনার ডেটা বিক্রি করি না।',
    ],
    sections: [
      {
        h: 'আপনার অঙ্কন আপনার ডিভাইসেই থাকে',
        blocks: [
          { t: 'p', html: 'KulmanLab CAD-এ আপনি যা কিছু আঁকেন, তা আপনার নিজের ডিভাইসে ব্রাউজারের লোকাল স্টোরেজে (IndexedDB) সংরক্ষিত হয়। অঙ্কন কখনো আমাদের কোনো সার্ভারে আপলোড করা হয় না — আপনি নিজের Google Drive-এ সংরক্ষণ করলেই কেবল তা আপনার ডিভাইসের বাইরে যায়, যেমনটি নিচে বর্ণনা করা হয়েছে। একবার খোলার পর অ্যাপটি ইন্টারনেট সংযোগ ছাড়াই চলতে থাকে। এটি খুলতে বা রিলোড করতে এবং Google Drive ব্যবহার করতে সংযোগ দরকার।' },
          { t: 'p', html: 'যেহেতু আপনার ফাইল শুধু আপনার ব্রাউজারেই আছে, সেগুলোর পূর্ণ নিয়ন্ত্রণ আপনার হাতে। আপনি <a href="/bn/docs/commands/file-manager/">ফাইল প্যানেল</a> থেকে আলাদা আলাদা অঙ্কন মুছতে পারেন, <a href="/bn/docs/commands/wipestorage/">wipestorage</a> কমান্ড দিয়ে একবারে সব মুছে ফেলতে পারেন, অথবা ব্রাউজার সেটিংসে সাইট ডেটা পরিষ্কার করতে পারেন। আমরা আপনার ফাইলে প্রবেশ করতে, পুনরুদ্ধার করতে বা আপনার হয়ে মুছতে পারি না — সেগুলো কখনোই আমাদের কাছে থাকে না।' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "<strong>Google Drive</strong>-এ সংরক্ষণ ঐচ্ছিক। এক্সপোর্ট ম্যানেজারে Google Drive বেছে নিলে অ্যাপটি সেই এক্সপোর্ট আপনার নিজের Google Drive-এর KulmanLab ফোল্ডারে সংরক্ষণ করে। আপনি বেছে না নিলে Google Drive-এ কিছুই পাঠানো হয় না, আর প্রথমবার Google আপনাকে সাইন ইন করে অ্যাক্সেসের অনুমতি দিতে বলে।" },
          { t: 'p', html: "<strong>অঙ্কন শেয়ার করলে</strong> সেটি আপনার KulmanLab ফোল্ডারে সংরক্ষিত হয় এবং শুধু সেই ফাইলের জন্য Google-এর \"লিঙ্ক থাকা যে কেউ\" সেটিং চালু হয়, ফলে আপনি যাকে লিঙ্ক দেবেন তিনিই Google অ্যাকাউন্ট ছাড়া সেটি খুলতে পারবেন। লিঙ্ক খুললে অঙ্কনটি Google থেকে পড়া হয় এবং যিনি খুলছেন তাঁর নিজের ব্রাউজারে একটি কপি সংরক্ষিত হয়; তাঁর পরিবর্তন কখনো আপনার ফাইলে পৌঁছায় না। লিঙ্কে শুধু ফাইলের ID থাকে, যা অ্যানালিটিক্স রেকর্ড করে না। শেয়ার উইন্ডোতে লিঙ্ক শেয়ারিং বন্ধ করলে, বা আপনার Drive থেকে ফাইলটি স্থায়ীভাবে মুছে ফেললে, লিঙ্কটি আর কাজ করে না।" },
          { t: 'p', html: "<strong>Google Drive থেকে আমদানি</strong> Google-এর নিজস্ব ফাইল পিকার খোলে, যাতে শুধু DXF ও JSON ফাইল দেখায়। আপনার বেছে নেওয়া ফাইল একবার ব্রাউজারে ডাউনলোড হয় এবং সেখানে কপি হিসেবে খোলে; অ্যাপ কখনো আপনার Drive-এর ফাইল পরিবর্তন বা মুছে ফেলে না।" },
          { t: 'p', html: "অ্যাপটি Google-এর কাছে শুধু <code>drive.file</code> অনুমতি চায়: এটি কেবল সেই ফাইলগুলো দেখতে ও বদলাতে পারে যেগুলো এটি নিজে আপনার Drive-এ সংরক্ষণ করে এবং যেগুলো আপনি Google-এর ফাইল পিকারে এর জন্য বেছে নেন, আপনার Drive-এর অন্য কিছু কখনো নয়। এই অ্যাক্সেস ছাড়া এটি Google থেকে শুধু আপনার অ্যাকাউন্টের ইমেল ঠিকানা পায়, যা ব্রাউজারে রাখা হয় যাতে পরের বার Google-কে জানানো যায় কোন অ্যাকাউন্ট ব্যবহার করতে হবে — এটি কখনো আমাদের বা অন্য কাউকে পাঠানো হয় না। ফাইল সরাসরি আপনার ব্রাউজার ও Google-এর মধ্যে যায় — আমাদের কোনো সার্ভারের মধ্য দিয়ে যায় না বা সেখানে থাকে না — এবং আপনার Drive-এর কিছুই বিজ্ঞাপন বা অ্যানালিটিক্সে ব্যবহার হয় না।" },
          { t: 'p', html: "Google-এর দেওয়া অ্যাক্সেস সর্বোচ্চ এক ঘণ্টা বৈধ থাকে। এটি সেই ইমেল ঠিকানার সঙ্গে আপনার ব্রাউজারের লোকাল স্টোরেজে রাখা হয়, তাই পেজ রিলোড করলে বা অন্য ট্যাবে অ্যাপ খুললে আবার চাওয়া হয় না, আর মেয়াদ ফুরোলে অ্যাপ Google-এর কাছে নতুন অ্যাক্সেস চায়। ব্রাউজারে সাইটের ডেটা মুছলে দুটোই সরে যায়। আপনি যেকোনো সময় আপনার <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google অ্যাকাউন্ট সেটিংসে</a> KulmanLab-এর অ্যাক্সেস সরিয়ে দিতে পারেন। আগে সংরক্ষিত ফাইলগুলো আপনার Drive-এ থাকে, যেখানে আপনি অন্য যেকোনো ফাইলের মতো সেগুলো পরিচালনা বা মুছতে পারেন।" },
          { t: 'p', html: "Google API থেকে পাওয়া তথ্যের KulmanLab-এর ব্যবহার এবং অন্য যেকোনো অ্যাপে তার স্থানান্তর <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a> মেনে চলবে, যার মধ্যে সীমিত ব্যবহারের (Limited Use) শর্তাবলিও রয়েছে।" },
        ],
      },
      {
        h: 'কোনো অ্যাকাউন্ট নেই, কোনো ব্যক্তিগত ডেটা নেই',
        blocks: [
          { t: 'p', html: 'KulmanLab-এ কোনো লগইন, নিবন্ধন বা ইমেইল সংগ্রহ নেই। আমরা আপনার নাম, ইমেইল ঠিকানা বা আপনাকে ব্যক্তিগতভাবে শনাক্ত করে এমন কোনো তথ্য সংগ্রহ করি না — এবং আমাদের কাছে বিক্রি বা শেয়ার করার মতো কিছুই নেই।' },
        ],
      },
      {
        h: 'অ্যানালিটিক্স',
        blocks: [
          { t: 'p', html: 'এই ওয়েবসাইট (kulmanlab.com) এবং অ্যাপ (app.kulmanlab.com) বেনামি ব্যবহার পরিসংখ্যান সংগ্রহের জন্য <strong>Google Analytics 4</strong> ব্যবহার করে। এটি আমাদের জানায়, যেমন কতজন ভিজিট করেন, কোন পৃষ্ঠাগুলো পড়েন, কোন দেশে আছেন (আনুমানিক, IP ঠিকানা থেকে নির্ণীত — Google Analytics 4 IP ঠিকানা সংরক্ষণ করে না), এবং কোন ব্রাউজার ও ডিভাইস ধরন ব্যবহার করেন।' },
          { t: 'p', html: 'ওয়েবসাইটে আমরা কিছু বেনামি ইন্টারঅ্যাকশন ইভেন্টও রেকর্ড করি:' },
          { t: 'ul', items: [
            '"অ্যাপ চালু করুন" ও অনুরূপ বোতামে ক্লিক,',
            'বহির্গামী লিংকে ক্লিক (লিংকের গন্তব্য ঠিকানা),',
            'আপনি পৃষ্ঠা কতদূর স্ক্রল করেন, এবং কোন ইন্টারফেস ভাষা ব্যবহার করেন।',
          ] },
          { t: 'p', html: 'এর কোনোটিতেই আপনার অঙ্কনের বিষয়বস্তু, ফাইলের নাম বা অ্যাপে আপনার তৈরি কোনো কিছু অন্তর্ভুক্ত নয়। অ্যানালিটিক্স ডেটা Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google গোপনীয়তা নীতির</a> অধীনে প্রক্রিয়া করে।' },
          { t: 'p', html: 'উভয়ই ভিজিট গণনা এবং পৃষ্ঠা লোডের গতি মাপতে তাদের হোস্টিং কোম্পানির <strong>Cloudflare Web Analytics</strong>-ও ব্যবহার করে। এটি কোনো কুকি বসায় না এবং কখনো আপনার অঙ্কন দেখে না। এই ডেটা <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare-এর গোপনীয়তা নীতি</a> অনুযায়ী প্রক্রিয়া করা হয়।' },
        ],
      },
      {
        h: "ত্রুটি রিপোর্টিং",
        blocks: [
          { t: 'p', html: "অ্যাপটি (app.kulmanlab.com) বাগ খুঁজে বের করে ঠিক করতে <strong>Sentry</strong> ব্যবহার করে। অ্যাপে কিছু ভেঙে গেলে Sentry-তে একটি রিপোর্ট পাঠানো হয়, যাতে থাকে ত্রুটির বার্তা ও স্ট্যাক ট্রেস, অ্যাপের সংস্করণ, যে ওয়েবসাইট ঠিকানায় এটি চলছিল, ব্রাউজার, অপারেটিং সিস্টেম ও ডিভাইসের ধরন, এবং ত্রুটির আগে অ্যাপের নিজস্ব কার্যকলাপের একটি সংক্ষিপ্ত ধারা (যেমন কোন বোতামে ক্লিক করা হয়েছিল)।" },
          { t: 'p', html: "রিপোর্টে আপনার ড্রয়িংয়ের বিষয়বস্তু, ফাইলের নাম, কনসোল আউটপুট, কুকি, অনুরোধ হেডার, পৃষ্ঠার ঠিকানার প্যারামিটার বা কোনো ব্যক্তিগত তথ্য থাকে না — অ্যাপটি এগুলো সংগ্রহ না করার জন্য কনফিগার করা, এবং আমরা Sentry শুধু ত্রুটির জন্য ব্যবহার করি, পারফরম্যান্স ট্রেসিং বা সেশন রেকর্ডিং ছাড়াই। প্রতিটি আলাদা ত্রুটি প্রতি ভিজিটে সর্বোচ্চ একবার, এবং প্রতি ভিজিটে সর্বোচ্চ দশটি রিপোর্ট করা হয়। রিপোর্ট যুক্তরাষ্ট্রে Sentry-র সার্ভারে সংরক্ষিত হয় এবং <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry-র গোপনীয়তা নীতি</a> অনুযায়ী প্রক্রিয়া করা হয়। sentry.io ব্লক করা কনটেন্ট ব্লকার রিপোর্ট পাঠানো আটকে দেয়, এবং সেগুলো ছাড়াও অ্যাপ একইভাবে কাজ করে।" },
        ],
      },
      {
        h: 'বিজ্ঞাপন',
        blocks: [
          { t: 'p', html: 'অ্যাপটি (app.kulmanlab.com) বিনামূল্যে ব্যবহারযোগ্য এবং <strong>Google AdSense</strong>-এর মাধ্যমে প্রদর্শিত বিজ্ঞাপনে চলে। এই ওয়েবসাইট (kulmanlab.com) কোনো বিজ্ঞাপন দেখায় না।' },
          { t: 'p', html: 'Google-সহ তৃতীয় পক্ষের বিক্রেতারা এই বা অন্যান্য ওয়েবসাইটে আপনার পূর্ববর্তী ভিজিটের ভিত্তিতে বিজ্ঞাপন দেখাতে কুকি ব্যবহার করে। বিজ্ঞাপন কুকির মাধ্যমে Google ও তার অংশীদাররা অ্যাপ এবং/অথবা ইন্টারনেটের অন্যান্য সাইটে আপনার ভিজিটের ভিত্তিতে আপনাকে বিজ্ঞাপন দেখাতে পারে। বিজ্ঞাপন Google নির্বাচন করে — তারা কখনো আপনার অঙ্কনের বিষয়বস্তু, ফাইলের নাম বা অ্যাপে তৈরি কোনো কিছু দেখে না।' },
          { t: 'p', html: 'আপনি <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google বিজ্ঞাপন সেটিংসে</a> ব্যক্তিগতকৃত বিজ্ঞাপন বন্ধ করতে পারেন, অথবা <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a>-তে (ইউরোপে <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>) তৃতীয় পক্ষের বিজ্ঞাপন কুকি আরও ব্যাপকভাবে প্রত্যাখ্যান করতে পারেন। Google তার বিজ্ঞাপন প্রদর্শনকারী সাইটের ডেটা কীভাবে ব্যবহার করে তা <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>-এ বর্ণিত আছে।' },
        ],
      },
      {
        h: 'কুকি ও লোকাল স্টোরেজ',
        blocks: [
          { t: 'p', html: 'দুই ধরনের কুকি ব্যবহৃত হয়। Google Analytics ওয়েবসাইট ও অ্যাপ উভয় জায়গায় <code>_ga</code> ও <code>_ga_*</code> সেট করে — এগুলোতে একটি এলোমেলো শনাক্তকারী থাকে যা ব্রাউজার আলাদা করে, যাতে পুনরায় ভিজিট নতুন ভিজিটর হিসেবে গণনা না হয়; এগুলো সর্বোচ্চ দুই বছরে মেয়াদোত্তীর্ণ হয় এবং আপনাকে ব্যক্তিগতভাবে শনাক্ত করতে ব্যবহার করা যায় না। অ্যাপে, উপরের বিজ্ঞাপন অংশে বর্ণিত অনুযায়ী, Google AdSense ও তার বিজ্ঞাপন অংশীদাররা বিজ্ঞাপন প্রদর্শন ও পরিমাপের জন্য অতিরিক্ত বিজ্ঞাপন কুকি সেট করে। কোনো সোশ্যাল-মিডিয়া কুকি নেই, এবং ওয়েবসাইট নিজে কোনো বিজ্ঞাপন কুকি সেট করে না।' },
          { t: 'p', html: "এছাড়া, ওয়েবসাইট আপনার ভাষা পছন্দ মনে রাখে এবং অ্যাপ আপনার অঙ্কন ও আনডু ইতিহাস ব্রাউজারের লোকাল স্টোরেজে রাখে। এই ডেটা কখনো আপনার ডিভাইস ছেড়ে যায় না। Google Drive ব্যবহার করলে অ্যাপ লোকাল স্টোরেজে Google-এর অ্যাক্সেস ও আপনার Google অ্যাকাউন্টের ইমেল ঠিকানাও রাখে, যেমন Google Drive অংশে বলা হয়েছে।" },
        ],
      },
      {
        h: 'আপনার পছন্দ',
        blocks: [
          { t: 'p', html: 'অ্যানালিটিক্সে গণ্য হতে না চাইলে আপনি ব্রাউজারে Google Analytics কুকি ব্লক করতে পারেন, কনটেন্ট ব্লকার ব্যবহার করতে পারেন, অথবা <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics অপ্ট-আউট অ্যাড-অন</a> ইনস্টল করতে পারেন। অ্যানালিটিক্স ছাড়াও ওয়েবসাইট ও অ্যাপ হুবহু একইভাবে কাজ করে।' },
          { t: 'p', html: 'বিজ্ঞাপনের ক্ষেত্রে, আপনি <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google বিজ্ঞাপন সেটিংসে</a> বিজ্ঞাপন ব্যক্তিগতকরণ বন্ধ করতে পারেন — অ্যাপে বিজ্ঞাপন তখনও দেখবেন, তবে তা আপনার আগ্রহ বা ব্রাউজিং ইতিহাসের ভিত্তিতে হবে না।' },
        ],
      },
      {
        h: 'এই নীতির পরিবর্তন',
        blocks: [
          { t: 'p', html: 'আমাদের ডেটা চর্চা বদলালে — যেমন নতুন কোনো তৃতীয় পক্ষের পরিষেবা যুক্ত হলে — এই পৃষ্ঠা আপডেট করা হবে এবং উপরের তারিখ সংশোধিত হবে।' },
        ],
      },
      {
        h: 'যোগাযোগ',
        blocks: [
          { t: 'p', html: 'গোপনীয়তা নিয়ে প্রশ্ন? <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a>-এ একটি ইস্যু খুলুন বা <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit কমিউনিটিতে</a> জিজ্ঞাসা করুন।' },
        ],
      },
    ],
  },

  sw: {
    title: 'Sera ya Faragha — KulmanLab',
    desc: 'Jinsi KulmanLab inavyoshughulikia data yako: michoro hukaa kwenye kifaa chako, hakuna akaunti. Google Analytics kwa takwimu za matumizi zisizo na utambulisho; matangazo ndani ya programu kupitia Google AdSense.',
    heading: 'Sera ya Faragha',
    updated: "Ilisasishwa mwisho: 22 Desemba 2026",
    summaryHeading: 'Toleo fupi',
    summary: [
      'Michoro yako huhifadhiwa kwenye kivinjari chako na hubaki kwenye kifaa chako, isipokuwa ukichagua kuihifadhi kwenye Hifadhi yako ya Google. Kazi yako yote ni mali yako.',
      'Hakuna akaunti, hakuna usajili, wala barua pepe. Hatujui wewe ni nani.',
      'Tunatumia Google Analytics kuhesabu wageni na kuelewa vipengele vinavyotumika. Kamwe haioni maudhui ya michoro yako. Cloudflare, inayohifadhi tovuti na programu, pia huhesabu matembezi, bila vidakuzi.',
      "Programu huripoti hitilafu na kuharibika kwa programu kwa Sentry ili ziweze kurekebishwa. Ripoti zina hitilafu, kivinjari na toleo la programu — kamwe hazina michoro yako, majina ya faili, wala chochote kinachokutambulisha.",
      'Programu ni ya bure na inagharamiwa na matangazo (Google AdSense). Michoro yako kamwe haitumiki kwa matangazo, na kamwe hatuuzi data yako.',
    ],
    sections: [
      {
        h: 'Michoro yako hukaa kwenye kifaa chako',
        blocks: [
          { t: 'p', html: 'Kila kitu unachochora katika KulmanLab CAD huhifadhiwa kwenye hifadhi ya ndani ya kivinjari chako (IndexedDB) kwenye kifaa chako mwenyewe. Michoro kamwe haipakiwi kwenye seva yetu yoyote — huondoka kwenye kifaa chako tu ukiihifadhi kwenye Hifadhi yako ya Google, kama ilivyoelezwa hapa chini. Ikishafunguliwa, programu inaendelea kufanya kazi bila muunganisho wa intaneti. Unahitaji muunganisho ili kuifungua au kuipakia upya, na kutumia Google Drive.' },
          { t: 'p', html: 'Kwa kuwa faili zako zipo kwenye kivinjari chako pekee, una udhibiti kamili juu yake. Unaweza kufuta michoro moja moja kutoka kwenye <a href="/sw/docs/commands/file-manager/">paneli ya Faili</a>, kufuta yote kwa mara moja kwa amri ya <a href="/sw/docs/commands/wipestorage/">wipestorage</a>, au kufuta data ya tovuti katika mipangilio ya kivinjari. Hatuwezi kufikia, kurejesha au kufuta faili zako kwa niaba yako — kamwe hatuna faili hizo.' },
        ],
      },
      {
        h: "Hifadhi ya Google",
        blocks: [
          { t: 'p', html: "Kuhifadhi kwenye <strong>Hifadhi ya Google</strong> ni hiari. Ukichagua Hifadhi ya Google katika Kidhibiti cha Uhamishaji, programu huhifadhi uhamishaji huo kwenye folda ya KulmanLab katika Hifadhi yako ya Google. Hakuna kinachotumwa kwenye Hifadhi ya Google usipochagua, na mara ya kwanza Google itakuomba uingie na kuruhusu ufikiaji." },
          { t: 'p', html: "<strong>Kushiriki mchoro</strong> huuhifadhi kwenye folda yako ya KulmanLab na huwasha mpangilio wa Google wa \"Mtu yeyote aliye na kiungo\" kwa faili hiyo moja tu, ili mtu yeyote unayempa kiungo aweze kuufungua bila akaunti ya Google. Kiungo kikifunguliwa, mchoro husomwa kutoka Google na nakala huhifadhiwa kwenye kivinjari cha mtu aliyeufungua; mabadiliko yake hayafiki kamwe kwenye faili yako. Kiungo kina kitambulisho cha faili pekee, ambacho takwimu hazirekodi. Kuzima kushiriki kwa kiungo kwenye dirisha la Shiriki, au kufuta faili kabisa kwenye Hifadhi yako ya Google, hufanya kiungo kiache kufanya kazi." },
          { t: 'p', html: "<strong>Kuleta kutoka Hifadhi ya Google</strong> hufungua kichagua faili cha Google chenyewe, kinachoonyesha faili za DXF na JSON pekee. Faili unayochagua hupakuliwa mara moja kwenye kivinjari chako na kufunguliwa humo kama nakala; programu haibadilishi wala haifuti kamwe faili iliyo kwenye Hifadhi yako ya Google." },
          { t: 'p', html: "Programu huomba Google ruhusa ya <code>drive.file</code> pekee: inaweza kuona na kubadilisha tu faili inazohifadhi yenyewe kwenye Hifadhi yako ya Google na faili unazoichagulia katika kichagua faili cha Google, kamwe si kitu kingine chochote kwenye Hifadhi yako. Mbali na ufikiaji huo, hupokea kutoka Google anwani ya barua pepe ya akaunti yako pekee, ambayo huiweka kwenye kivinjari chako ili kuiambia Google akaunti ipi itumike wakati ujao — haitumwi kamwe kwetu wala kwa mtu mwingine yeyote. Faili husafiri moja kwa moja kati ya kivinjari chako na Google — kamwe hazipiti wala kubaki kwenye seva yetu yoyote — na hakuna chochote kutoka kwenye Hifadhi yako kinachotumika kwa matangazo au takwimu." },
          { t: 'p', html: "Ufikiaji ambao Google hutoa hudumu kwa muda usiozidi saa moja. Huwekwa kwenye hifadhi ya ndani ya kivinjari chako pamoja na anwani hiyo ya barua pepe, kwa hivyo kupakia upya ukurasa au kufungua programu kwenye kichupo kingine hakuuombi tena, na muda wake ukiisha programu huomba Google ufikiaji mpya. Kufuta data ya tovuti kwenye kivinjari chako huondoa vyote viwili. Unaweza kuondoa ufikiaji wa KulmanLab wakati wowote katika <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">mipangilio ya Akaunti yako ya Google</a>. Faili ambazo tayari zimehifadhiwa hubaki kwenye Hifadhi yako ya Google, ambapo unazisimamia au kuzifuta kama faili nyingine yoyote." },
          { t: 'p', html: "Matumizi ya KulmanLab ya taarifa zinazopokelewa kutoka API za Google na uhamishaji wake kwenda programu nyingine yoyote yatazingatia <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, ikiwemo masharti ya Matumizi Machache (Limited Use)." },
        ],
      },
      {
        h: 'Hakuna akaunti, hakuna data ya binafsi',
        blocks: [
          { t: 'p', html: 'KulmanLab haina kuingia, haina usajili, wala ukusanyaji wa barua pepe. Hatukusanyi jina lako, anwani yako ya barua pepe, wala taarifa nyingine yoyote inayokutambulisha binafsi — na hatuna chochote cha kuuza au kushiriki.' },
        ],
      },
      {
        h: 'Takwimu',
        blocks: [
          { t: 'p', html: 'Tovuti hii (kulmanlab.com) na programu (app.kulmanlab.com) hutumia <strong>Google Analytics 4</strong> kukusanya takwimu za matumizi zisizo na utambulisho. Hii hutuambia mambo kama watu wangapi wanatembelea, kurasa gani wanasoma, wako nchi gani (kwa makadirio, kutokana na anwani ya IP — Google Analytics 4 haihifadhi anwani za IP), na kivinjari na aina ya kifaa wanachotumia.' },
          { t: 'p', html: 'Kwenye tovuti pia tunarekodi matukio machache ya mwingiliano yasiyo na utambulisho:' },
          { t: 'ul', items: [
            'kubofya kitufe cha "Fungua Programu" na vitufe kama hivyo,',
            'kubofya viungo vya nje (anwani ya lengwa la kiungo),',
            'ni kiasi gani unasogeza ukurasa chini, na lugha ya kiolesura unayotumia.',
          ] },
          { t: 'p', html: 'Hakuna hata mojawapo inayojumuisha maudhui ya michoro yako, majina ya faili, au chochote unachokiunda kwenye programu. Data ya takwimu huchakatwa na Google chini ya <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Sera ya Faragha ya Google</a>.' },
          { t: 'p', html: 'Zote mbili pia hutumia <strong>Cloudflare Web Analytics</strong>, kutoka kampuni inayozihifadhi, kuhesabu matembezi na kupima kasi ya kupakia kurasa. Haiweki vidakuzi na kamwe haioni michoro yako. Data hii huchakatwa chini ya <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Sera ya Faragha ya Cloudflare</a>.' },
        ],
      },
      {
        h: "Kuripoti hitilafu",
        blocks: [
          { t: 'p', html: "Programu (app.kulmanlab.com) hutumia <strong>Sentry</strong> kutafuta na kurekebisha hitilafu. Kitu kikiharibika katika programu, ripoti hutumwa kwa Sentry yenye ujumbe wa hitilafu na stack trace, toleo la programu, anwani ya tovuti ilipokuwa ikifanya kazi, kivinjari, mfumo wa uendeshaji na aina ya kifaa, pamoja na mfuatano mfupi wa vitendo vya programu yenyewe kabla ya hitilafu (kwa mfano ni kitufe kipi kilibofya)." },
          { t: 'p', html: "Ripoti hazijumuishi maudhui ya michoro yako, majina ya faili, matokeo ya kiweko, vidakuzi, vichwa vya ombi, vigezo vya anwani ya ukurasa, wala taarifa yoyote binafsi — programu imewekwa isizikusanye, na tunatumia Sentry kwa hitilafu pekee, bila ufuatiliaji wa utendaji na bila kurekodi vikao. Kila hitilafu tofauti huripotiwa mara moja kwa kiwango cha juu kwa kila ziara, na kumi kwa kiwango cha juu kwa kila ziara. Ripoti huhifadhiwa kwenye seva za Sentry nchini Marekani na kuchakatwa kwa mujibu wa <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sera ya Faragha ya Sentry</a>. Vizuizi vya maudhui vinavyozuia sentry.io huzuia ripoti kutumwa, na programu hufanya kazi vivyo hivyo bila hizo." },
        ],
      },
      {
        h: 'Matangazo',
        blocks: [
          { t: 'p', html: 'Programu (app.kulmanlab.com) ni ya bure kutumia na inagharamiwa na matangazo yanayoonyeshwa kupitia <strong>Google AdSense</strong>. Tovuti hii (kulmanlab.com) haionyeshi matangazo.' },
          { t: 'p', html: 'Wauzaji wa nje, wakiwemo Google, hutumia vidakuzi kuonyesha matangazo kulingana na ziara zako za awali kwenye tovuti hii au tovuti nyingine. Matumizi ya vidakuzi vya matangazo na Google huwezesha Google na washirika wake kukuonyesha matangazo kulingana na ziara zako kwenye programu na/au tovuti nyingine mtandaoni. Matangazo huchaguliwa na Google — kamwe hayaoni maudhui ya michoro yako, majina ya faili, au chochote unachokiunda kwenye programu.' },
          { t: 'p', html: 'Unaweza kuzima matangazo yanayokufaa binafsi katika <a href="https://adssettings.google.com" target="_blank" rel="noopener">Mipangilio ya Matangazo ya Google</a>, au kukataa vidakuzi vya matangazo vya wahusika wengine kwa upana zaidi kwenye <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (au <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> barani Ulaya). Jinsi Google inavyotumia data kutoka kwa tovuti zinazoonyesha matangazo yake imeelezwa kwenye <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Vidakuzi na hifadhi ya ndani',
        blocks: [
          { t: 'p', html: 'Aina mbili za vidakuzi hutumika. Google Analytics huweka <code>_ga</code> na <code>_ga_*</code> kwenye tovuti na programu — vina kitambulisho cha nasibu kinachotofautisha vivinjari ili ziara za marudio zisihesabiwe kama wageni wapya; huisha muda baada ya miaka miwili au chini yake na haviwezi kutumika kukutambulisha binafsi. Ndani ya programu, Google AdSense na washirika wake wa matangazo huweka vidakuzi vya ziada vya matangazo ili kuonyesha na kupima matangazo, kama ilivyoelezwa katika sehemu ya Matangazo hapo juu. Hakuna vidakuzi vya mitandao ya kijamii, na tovuti yenyewe haiweki vidakuzi vyovyote vya matangazo.' },
          { t: 'p', html: "Zaidi ya hayo, tovuti hukumbuka lugha uliyochagua na programu huhifadhi michoro yako na historia ya kutendua kwenye hifadhi ya ndani ya kivinjari. Data hii kamwe haiondoki kwenye kifaa chako. Ukitumia Hifadhi ya Google, programu pia huweka ufikiaji wa Google na anwani ya barua pepe ya akaunti yako ya Google kwenye hifadhi ya ndani, kama ilivyoelezwa katika sehemu ya Hifadhi ya Google." },
        ],
      },
      {
        h: 'Chaguo zako',
        blocks: [
          { t: 'p', html: 'Ikiwa hupendi kuhesabiwa kwenye takwimu, unaweza kuzuia vidakuzi vya Google Analytics kwenye kivinjari chako, kutumia kizuizi cha maudhui, au kusakinisha <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">programu-jalizi ya kujiondoa ya Google Analytics</a>. Tovuti na programu hufanya kazi sawa kabisa bila takwimu.' },
          { t: 'p', html: 'Kwa matangazo, unaweza kuzima ubinafsishaji wa matangazo katika <a href="https://adssettings.google.com" target="_blank" rel="noopener">Mipangilio ya Matangazo ya Google</a> — bado utaona matangazo kwenye programu, lakini hayatategemea mapendezi yako au historia yako ya kuvinjari.' },
        ],
      },
      {
        h: 'Mabadiliko ya sera hii',
        blocks: [
          { t: 'p', html: 'Ikiwa mbinu zetu za data zitabadilika — kwa mfano, huduma mpya ya mhusika mwingine ikiongezwa — ukurasa huu utasasishwa na tarehe ya juu itarekebishwa.' },
        ],
      },
      {
        h: 'Mawasiliano',
        blocks: [
          { t: 'p', html: 'Una maswali kuhusu faragha? Fungua hoja (issue) kwenye <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> au uliza katika <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">jumuiya ya Reddit</a>.' },
        ],
      },
    ],
  },

  ur: {
    title: 'رازداری کی پالیسی — KulmanLab',
    desc: 'KulmanLab آپ کے ڈیٹا کو کیسے سنبھالتا ہے: ڈرائنگز آپ کے آلے پر رہتی ہیں، کوئی اکاؤنٹ نہیں۔ گمنام استعمال کے اعداد و شمار کے لیے Google Analytics؛ ایپ میں Google AdSense کے اشتہارات۔',
    heading: 'رازداری کی پالیسی',
    updated: "آخری تازہ کاری: 22 دسمبر 2026",
    summaryHeading: 'مختصر خلاصہ',
    summary: [
      'آپ کی ڈرائنگز آپ کے براؤزر میں محفوظ ہوتی ہیں اور آپ کے آلے پر ہی رہتی ہیں، جب تک آپ انہیں اپنی Google Drive میں محفوظ کرنا منتخب نہ کریں۔ آپ کا سارا کام آپ کی ملکیت ہے۔',
      'نہ کوئی اکاؤنٹ ہے، نہ سائن اپ، نہ ای میل۔ ہم نہیں جانتے کہ آپ کون ہیں۔',
      'ہم وزٹ گننے اور یہ سمجھنے کے لیے کہ کون سے فیچر استعمال ہوتے ہیں Google Analytics استعمال کرتے ہیں۔ یہ آپ کی ڈرائنگ کا مواد کبھی نہیں دیکھتا۔ سائٹ اور ایپ کی میزبانی کرنے والا Cloudflare بھی کوکیز کے بغیر وزٹ گنتا ہے۔',
      "ایپ کریش اور خرابیوں کی اطلاع Sentry کو دیتی ہے تاکہ انہیں ٹھیک کیا جا سکے۔ رپورٹس میں خرابی، براؤزر اور ایپ کا ورژن ہوتا ہے — آپ کی ڈرائنگز، فائل کے نام یا آپ کی شناخت کرنے والی کوئی چیز کبھی نہیں ہوتی۔",
      'ایپ مفت ہے اور اشتہارات (Google AdSense) سے چلتی ہے۔ آپ کی ڈرائنگز کبھی اشتہارات کے لیے استعمال نہیں ہوتیں، اور ہم آپ کا ڈیٹا کبھی نہیں بیچتے۔',
    ],
    sections: [
      {
        h: 'آپ کی ڈرائنگز آپ کے آلے پر رہتی ہیں',
        blocks: [
          { t: 'p', html: 'KulmanLab CAD میں آپ جو کچھ بھی بناتے ہیں وہ آپ کے اپنے آلے پر براؤزر کے لوکل اسٹوریج (IndexedDB) میں محفوظ ہوتا ہے۔ ڈرائنگز کبھی ہمارے کسی سرور پر اپ لوڈ نہیں کی جاتیں — یہ آپ کے آلے سے صرف تب باہر جاتی ہیں جب آپ انہیں اپنی Google Drive میں محفوظ کریں، جیسا کہ نیچے بیان کیا گیا ہے۔ ایک بار کھلنے کے بعد ایپ انٹرنیٹ کنکشن کے بغیر بھی چلتی رہتی ہے۔ اسے کھولنے یا دوبارہ لوڈ کرنے اور Google Drive استعمال کرنے کے لیے کنکشن درکار ہے۔' },
          { t: 'p', html: 'چونکہ آپ کی فائلیں صرف آپ کے براؤزر میں موجود ہیں، ان پر مکمل اختیار آپ کا ہے۔ آپ <a href="/ur/docs/commands/file-manager/">فائل پینل</a> سے انفرادی ڈرائنگز حذف کر سکتے ہیں، <a href="/ur/docs/commands/wipestorage/">wipestorage</a> کمانڈ سے ایک ساتھ سب کچھ مٹا سکتے ہیں، یا براؤزر کی ترتیبات میں سائٹ ڈیٹا صاف کر سکتے ہیں۔ ہم آپ کی فائلوں تک نہ رسائی حاصل کر سکتے ہیں، نہ انہیں بحال کر سکتے ہیں، نہ آپ کی طرف سے حذف کر سکتے ہیں — وہ کبھی ہمارے پاس ہوتی ہی نہیں۔' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "<strong>Google Drive</strong> میں محفوظ کرنا اختیاری ہے۔ اگر آپ ایکسپورٹ مینیجر میں Google Drive منتخب کریں تو ایپ وہ ایکسپورٹ آپ کی اپنی Google Drive کے KulmanLab فولڈر میں محفوظ کرتی ہے۔ جب تک آپ اسے منتخب نہ کریں، Google Drive پر کچھ نہیں بھیجا جاتا، اور پہلی بار Google سائن اِن کرنے اور رسائی کی اجازت دینے کو کہتا ہے۔" },
          { t: 'p', html: "<strong>ڈرائنگ شیئر کرنے</strong> پر وہ آپ کے KulmanLab فولڈر میں محفوظ ہو جاتی ہے اور صرف اسی فائل کے لیے Google کی \"لنک والا کوئی بھی\" ترتیب آن ہو جاتی ہے، تاکہ جسے بھی لنک دیا جائے وہ Google اکاؤنٹ کے بغیر اسے کھول سکے۔ لنک کھولنے پر ڈرائنگ Google سے پڑھی جاتی ہے اور اس کی ایک کاپی کھولنے والے کے اپنے براؤزر میں محفوظ ہوتی ہے؛ اس کی تبدیلیاں کبھی آپ کی فائل تک نہیں پہنچتیں۔ لنک میں صرف فائل کی ID ہوتی ہے، جسے اینالیٹکس ریکارڈ نہیں کرتا۔ شیئر ونڈو میں لنک شیئرنگ بند کرنے، یا فائل کو اپنی Drive سے مستقل طور پر حذف کرنے پر لنک کام کرنا بند کر دیتا ہے۔" },
          { t: 'p', html: "<strong>Google Drive سے درآمد</strong> Google کا اپنا فائل پکر کھولتا ہے، جس میں صرف DXF اور JSON فائلیں دکھائی جاتی ہیں۔ چنی گئی فائل ایک بار براؤزر میں ڈاؤن لوڈ ہوتی ہے اور وہیں کاپی کے طور پر کھلتی ہے؛ ایپ آپ کی Drive کی فائل کو کبھی نہیں بدلتی یا حذف کرتی۔" },
          { t: 'p', html: "ایپ Google سے صرف <code>drive.file</code> اجازت مانگتی ہے: وہ صرف انہی فائلوں کو دیکھ اور بدل سکتی ہے جو وہ خود آپ کی Drive میں محفوظ کرتی ہے اور جو Google کے فائل پکر میں اس کے لیے چنی جاتی ہیں، آپ کی Drive کی کسی اور چیز کو کبھی نہیں۔ اس رسائی کے علاوہ اسے Google سے صرف آپ کے اکاؤنٹ کا ای میل پتہ ملتا ہے، جسے وہ براؤزر میں رکھتی ہے تاکہ اگلی بار Google کو بتا سکے کہ کون سا اکاؤنٹ استعمال کرنا ہے — یہ کبھی ہمیں یا کسی اور کو نہیں بھیجا جاتا۔ فائلیں براہ راست آپ کے براؤزر اور Google کے درمیان جاتی ہیں — وہ کبھی ہمارے کسی سرور سے نہیں گزرتیں اور نہ وہاں رہتی ہیں — اور آپ کی Drive کی کوئی چیز اشتہارات یا اینالیٹکس کے لیے استعمال نہیں ہوتی۔" },
          { t: 'p', html: "Google کی دی ہوئی رسائی زیادہ سے زیادہ ایک گھنٹے تک کارآمد رہتی ہے۔ یہ اس ای میل پتے کے ساتھ براؤزر کے لوکل اسٹوریج میں رکھی جاتی ہے، اس لیے صفحہ ری لوڈ کرنے یا ایپ کو دوسرے ٹیب میں کھولنے پر یہ دوبارہ نہیں مانگی جاتی، اور میعاد ختم ہونے پر ایپ Google سے نئی رسائی مانگتی ہے۔ براؤزر میں سائٹ کا ڈیٹا صاف کرنے سے دونوں ہٹ جاتے ہیں۔ KulmanLab کی رسائی کسی بھی وقت <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google اکاؤنٹ کی ترتیبات</a> میں ختم کی جا سکتی ہے۔ پہلے سے محفوظ فائلیں آپ کی Drive میں رہتی ہیں، جہاں انہیں کسی بھی دوسری فائل کی طرح سنبھالا یا حذف کیا جا سکتا ہے۔" },
          { t: 'p', html: "Google API سے حاصل ہونے والی معلومات کا KulmanLab کی جانب سے استعمال اور کسی دوسری ایپ کو اس کی منتقلی <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a> کے مطابق ہوگی، بشمول محدود استعمال (Limited Use) کی شرائط۔" },
        ],
      },
      {
        h: 'نہ اکاؤنٹ، نہ ذاتی ڈیٹا',
        blocks: [
          { t: 'p', html: 'KulmanLab میں نہ لاگ اِن ہے، نہ رجسٹریشن، نہ ای میل جمع کرنا۔ ہم آپ کا نام، ای میل پتا یا کوئی بھی ایسی معلومات جمع نہیں کرتے جو آپ کی ذاتی شناخت کرے — اور ہمارے پاس بیچنے یا شیئر کرنے کے لیے کچھ بھی نہیں۔' },
        ],
      },
      {
        h: 'تجزیات',
        blocks: [
          { t: 'p', html: 'یہ ویب سائٹ (kulmanlab.com) اور ایپ (app.kulmanlab.com) گمنام استعمال کے اعداد و شمار جمع کرنے کے لیے <strong>Google Analytics 4</strong> استعمال کرتی ہیں۔ اس سے ہمیں مثلاً یہ پتا چلتا ہے کہ کتنے لوگ آتے ہیں، کون سے صفحات پڑھتے ہیں، کس ملک میں ہیں (تخمینی، IP پتے سے اخذ شدہ — Google Analytics 4 IP پتے محفوظ نہیں کرتا)، اور کون سا براؤزر اور آلے کی قسم استعمال کرتے ہیں۔' },
          { t: 'p', html: 'ویب سائٹ پر ہم کچھ گمنام تعاملاتی واقعات بھی ریکارڈ کرتے ہیں:' },
          { t: 'ul', items: [
            '"ایپ شروع کریں" اور اسی طرح کے بٹنوں پر کلک،',
            'بیرونی لنکس پر کلک (لنک کا منزل کا پتا)،',
            'آپ صفحہ کتنا نیچے اسکرول کرتے ہیں، اور کون سی انٹرفیس زبان استعمال کرتے ہیں۔',
          ] },
          { t: 'p', html: 'ان میں سے کسی میں بھی آپ کی ڈرائنگ کا مواد، فائلوں کے نام یا ایپ میں آپ کی بنائی ہوئی کوئی چیز شامل نہیں۔ تجزیاتی ڈیٹا کو Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google کی رازداری کی پالیسی</a> کے تحت پروسیس کرتا ہے۔' },
          { t: 'p', html: 'دونوں وزٹ گننے اور صفحات کے لوڈ ہونے کی رفتار ناپنے کے لیے اپنی میزبان کمپنی کی سروس <strong>Cloudflare Web Analytics</strong> بھی استعمال کرتے ہیں۔ یہ کوئی کوکی نہیں رکھتی اور آپ کی ڈرائنگز کبھی نہیں دیکھتی۔ یہ ڈیٹا <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare کی رازداری کی پالیسی</a> کے تحت پروسیس ہوتا ہے۔' },
        ],
      },
      {
        h: "خرابی کی رپورٹنگ",
        blocks: [
          { t: 'p', html: "ایپ (app.kulmanlab.com) بگز تلاش کرنے اور ٹھیک کرنے کے لیے <strong>Sentry</strong> استعمال کرتی ہے۔ جب ایپ میں کچھ خراب ہوتا ہے تو Sentry کو ایک رپورٹ بھیجی جاتی ہے جس میں خرابی کا پیغام اور اسٹیک ٹریس، ایپ کا ورژن، وہ ویب سائٹ ایڈریس جس پر یہ چل رہی تھی، براؤزر، آپریٹنگ سسٹم اور ڈیوائس کی قسم، اور خرابی سے پہلے ایپ کے اپنے اقدامات کا مختصر سلسلہ (مثلاً کون سا بٹن کلک کیا گیا) شامل ہوتا ہے۔" },
          { t: 'p', html: "رپورٹس میں آپ کی ڈرائنگز کا مواد، فائل کے نام، کنسول آؤٹ پٹ، کوکیز، ریکویسٹ ہیڈرز، صفحے کے ایڈریس کے پیرامیٹرز یا کوئی ذاتی معلومات شامل نہیں ہوتیں — ایپ کو انہیں جمع نہ کرنے کے لیے ترتیب دیا گیا ہے، اور ہم Sentry صرف خرابیوں کے لیے استعمال کرتے ہیں، کارکردگی کی ٹریسنگ یا سیشن ریکارڈنگ کے بغیر۔ ہر الگ خرابی فی وزٹ زیادہ سے زیادہ ایک بار، اور فی وزٹ زیادہ سے زیادہ دس بار رپورٹ کی جاتی ہے۔ رپورٹس Sentry کے ریاستہائے متحدہ میں موجود سرورز پر محفوظ ہوتی ہیں اور <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry کی رازداری کی پالیسی</a> کے تحت پراسیس کی جاتی ہیں۔ sentry.io کو بلاک کرنے والے کنٹینٹ بلاکرز رپورٹس کو بھیجے جانے سے روکتے ہیں، اور ایپ ان کے بغیر بھی اسی طرح کام کرتی ہے۔" },
        ],
      },
      {
        h: 'اشتہارات',
        blocks: [
          { t: 'p', html: 'ایپ (app.kulmanlab.com) استعمال کے لیے مفت ہے اور <strong>Google AdSense</strong> کے ذریعے دکھائے جانے والے اشتہارات سے چلتی ہے۔ یہ ویب سائٹ (kulmanlab.com) اشتہارات نہیں دکھاتی۔' },
          { t: 'p', html: 'Google سمیت فریق ثالث فروش، اس یا دوسری ویب سائٹس پر آپ کے سابقہ وزٹ کی بنیاد پر اشتہارات دکھانے کے لیے کوکیز استعمال کرتے ہیں۔ اشتہاری کوکیز کے استعمال سے Google اور اس کے شراکت دار آپ کو ایپ اور/یا انٹرنیٹ کی دوسری سائٹس پر آپ کے وزٹ کی بنیاد پر اشتہارات دکھا سکتے ہیں۔ اشتہارات Google منتخب کرتا ہے — وہ کبھی آپ کی ڈرائنگ کا مواد، فائلوں کے نام یا ایپ میں بنائی ہوئی کوئی چیز نہیں دیکھتے۔' },
          { t: 'p', html: 'آپ <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google اشتہارات کی ترتیبات</a> میں ذاتی نوعیت کے اشتہارات بند کر سکتے ہیں، یا <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> پر (یورپ میں <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>) فریق ثالث کی اشتہاری کوکیز کو وسیع تر طور پر مسترد کر سکتے ہیں۔ Google اپنے اشتہارات دکھانے والی سائٹس کے ڈیٹا کو کیسے استعمال کرتا ہے، یہ <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a> پر بیان کیا گیا ہے۔' },
        ],
      },
      {
        h: 'کوکیز اور لوکل اسٹوریج',
        blocks: [
          { t: 'p', html: 'دو قسم کی کوکیز استعمال ہوتی ہیں۔ Google Analytics ویب سائٹ اور ایپ دونوں پر <code>_ga</code> اور <code>_ga_*</code> سیٹ کرتا ہے — ان میں ایک بے ترتیب شناخت کنندہ ہوتا ہے جو براؤزرز میں فرق کرتا ہے تاکہ دوبارہ وزٹ نئے وزیٹر کے طور پر نہ گنے جائیں؛ یہ زیادہ سے زیادہ دو سال میں ختم ہو جاتی ہیں اور آپ کی ذاتی شناخت کے لیے استعمال نہیں ہو سکتیں۔ ایپ میں، جیسا کہ اوپر اشتہارات کے حصے میں بیان ہوا، Google AdSense اور اس کے اشتہاری شراکت دار اشتہارات دکھانے اور ناپنے کے لیے اضافی اشتہاری کوکیز سیٹ کرتے ہیں۔ سوشل میڈیا کی کوئی کوکیز نہیں ہیں، اور ویب سائٹ خود کوئی اشتہاری کوکیز سیٹ نہیں کرتی۔' },
          { t: 'p', html: "اس کے علاوہ، ویب سائٹ آپ کی زبان کی ترجیح یاد رکھتی ہے اور ایپ آپ کی ڈرائنگز اور انڈو کی تاریخ براؤزر کے لوکل اسٹوریج میں رکھتی ہے۔ یہ ڈیٹا کبھی آپ کے آلے سے باہر نہیں جاتا۔ Google Drive استعمال کرنے پر ایپ لوکل اسٹوریج میں Google کی رسائی اور آپ کے Google اکاؤنٹ کا ای میل پتہ بھی رکھتی ہے، جیسا کہ Google Drive والے حصے میں بتایا گیا ہے۔" },
        ],
      },
      {
        h: 'آپ کے اختیارات',
        blocks: [
          { t: 'p', html: 'اگر آپ تجزیات میں شمار نہیں ہونا چاہتے تو براؤزر میں Google Analytics کی کوکیز بلاک کر سکتے ہیں، کوئی کانٹینٹ بلاکر استعمال کر سکتے ہیں، یا <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics آپٹ آؤٹ ایڈ آن</a> انسٹال کر سکتے ہیں۔ تجزیات کے بغیر ویب سائٹ اور ایپ بالکل ویسے ہی کام کرتی ہیں۔' },
          { t: 'p', html: 'اشتہارات کے لیے، آپ <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google اشتہارات کی ترتیبات</a> میں اشتہاری ذاتی نوعیت بند کر سکتے ہیں — ایپ میں اشتہارات پھر بھی نظر آئیں گے، لیکن وہ آپ کی دلچسپیوں یا براؤزنگ کی تاریخ پر مبنی نہیں ہوں گے۔' },
        ],
      },
      {
        h: 'اس پالیسی میں تبدیلیاں',
        blocks: [
          { t: 'p', html: 'اگر ہمارے ڈیٹا کے طریقے بدلیں — مثلاً کوئی نئی فریق ثالث سروس شامل ہو — تو یہ صفحہ اپ ڈیٹ کیا جائے گا اور اوپر کی تاریخ نظرثانی ہوگی۔' },
        ],
      },
      {
        h: 'رابطہ',
        blocks: [
          { t: 'p', html: 'رازداری کے بارے میں سوالات؟ <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> پر ایک issue کھولیں یا <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit کمیونٹی</a> میں پوچھیں۔' },
        ],
      },
    ],
  },

  el: {
    title: 'Πολιτική Απορρήτου — KulmanLab',
    desc: 'Πώς το KulmanLab χειρίζεται τα δεδομένα σας: τα σχέδια μένουν στη συσκευή σας, χωρίς λογαριασμούς. Google Analytics για ανώνυμα στατιστικά χρήσης· διαφημίσεις στην εφαρμογή μέσω Google AdSense.',
    heading: 'Πολιτική Απορρήτου',
    updated: "Τελευταία ενημέρωση: 22 Δεκεμβρίου 2026",
    summaryHeading: 'Η σύντομη εκδοχή',
    summary: [
      'Τα σχέδιά σας αποθηκεύονται στον περιηγητή σας και μένουν στη συσκευή σας, εκτός αν επιλέξετε να τα αποθηκεύσετε στο δικό σας Google Drive. Όλη η δουλειά σας ανήκει σε εσάς.',
      'Δεν υπάρχουν λογαριασμοί, εγγραφή ή email. Δεν ξέρουμε ποιοι είστε.',
      'Χρησιμοποιούμε το Google Analytics για να μετράμε επισκέψεις και να καταλαβαίνουμε ποιες λειτουργίες χρησιμοποιούνται. Δεν βλέπει ποτέ το περιεχόμενο των σχεδίων σας. Η Cloudflare, που φιλοξενεί τον ιστότοπο και την εφαρμογή, μετρά επίσης επισκέψεις, χωρίς cookies.',
      "Η εφαρμογή αναφέρει καταρρεύσεις και σφάλματα στο Sentry ώστε να μπορούν να διορθωθούν. Οι αναφορές περιέχουν το σφάλμα, το πρόγραμμα περιήγησης και την έκδοση της εφαρμογής — ποτέ τα σχέδιά σας, τα ονόματα αρχείων ή οτιδήποτε σας προσδιορίζει.",
      'Η εφαρμογή είναι δωρεάν και χρηματοδοτείται από διαφημίσεις (Google AdSense). Τα σχέδιά σας δεν χρησιμοποιούνται ποτέ για διαφημίσεις και δεν πουλάμε ποτέ τα δεδομένα σας.',
    ],
    sections: [
      {
        h: 'Τα σχέδιά σας μένουν στη συσκευή σας',
        blocks: [
          { t: 'p', html: 'Ό,τι σχεδιάζετε στο KulmanLab CAD αποθηκεύεται στον τοπικό χώρο αποθήκευσης του περιηγητή σας (IndexedDB), στη δική σας συσκευή. Τα σχέδια δεν ανεβαίνουν ποτέ σε κανέναν δικό μας διακομιστή — φεύγουν από τη συσκευή σας μόνο αν τα αποθηκεύσετε στο δικό σας Google Drive, όπως περιγράφεται παρακάτω. Μόλις ανοίξει, η εφαρμογή συνεχίζει να λειτουργεί χωρίς σύνδεση στο διαδίκτυο. Χρειάζεστε σύνδεση για να την ανοίξετε ή να τη φορτώσετε ξανά και για να χρησιμοποιήσετε το Google Drive.' },
          { t: 'p', html: 'Επειδή τα αρχεία σας υπάρχουν μόνο στον περιηγητή σας, έχετε τον πλήρη έλεγχό τους. Μπορείτε να διαγράψετε μεμονωμένα σχέδια από το <a href="/el/docs/commands/file-manager/">πάνελ Αρχείων</a>, να τα σβήσετε όλα μαζί με την εντολή <a href="/el/docs/commands/wipestorage/">wipestorage</a>, ή να καθαρίσετε τα δεδομένα ιστότοπου στις ρυθμίσεις του περιηγητή. Δεν μπορούμε να αποκτήσουμε πρόσβαση στα αρχεία σας, να τα επαναφέρουμε ή να τα διαγράψουμε για λογαριασμό σας — δεν τα έχουμε ποτέ.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Η αποθήκευση στο <strong>Google Drive</strong> είναι προαιρετική. Αν επιλέξετε Google Drive στη Διαχείριση εξαγωγής, η εφαρμογή αποθηκεύει την εξαγωγή σε φάκελο KulmanLab στο δικό σας Google Drive. Τίποτα δεν στέλνεται στο Google Drive αν δεν το επιλέξετε, και την πρώτη φορά η Google σας ζητά να συνδεθείτε και να επιτρέψετε την πρόσβαση." },
          { t: 'p', html: "<strong>Η κοινοποίηση ενός σχεδίου</strong> το αποθηκεύει στον φάκελο KulmanLab σας και ενεργοποιεί μόνο για αυτό το αρχείο τη ρύθμιση της Google «Οποιοσδήποτε έχει τον σύνδεσμο», ώστε όποιος λάβει τον σύνδεσμο να μπορεί να το ανοίξει χωρίς λογαριασμό Google. Όταν ανοίγει ο σύνδεσμος, το σχέδιο διαβάζεται από τη Google και ένα αντίγραφο αποθηκεύεται στον δικό του περιηγητή εκείνου που το ανοίγει· οι αλλαγές του δεν φτάνουν ποτέ στο αρχείο σας. Ο σύνδεσμος περιέχει μόνο το αναγνωριστικό του αρχείου, το οποίο τα στατιστικά δεν καταγράφουν. Αν απενεργοποιήσετε την κοινοποίηση με σύνδεσμο στο παράθυρο Κοινοποίηση ή διαγράψετε οριστικά το αρχείο από το Drive σας, ο σύνδεσμος παύει να λειτουργεί." },
          { t: 'p', html: "<strong>Η εισαγωγή από το Google Drive</strong> ανοίγει το επιλογέα αρχείων της ίδιας της Google, που δείχνει μόνο αρχεία DXF και JSON. Το αρχείο που επιλέγετε κατεβαίνει μία φορά στον περιηγητή σας και ανοίγει εκεί ως αντίγραφο· η εφαρμογή δεν αλλάζει ούτε διαγράφει ποτέ το αρχείο στο Drive σας." },
          { t: 'p', html: "Η εφαρμογή ζητά από τη Google μόνο την άδεια <code>drive.file</code>: μπορεί να βλέπει και να αλλάζει μόνο τα αρχεία που αποθηκεύει η ίδια στο Drive σας και όσα επιλέγετε για αυτήν στον επιλογέα αρχείων της Google, ποτέ τίποτε άλλο στο Drive σας. Πέρα από αυτή την πρόσβαση, λαμβάνει από τη Google μόνο τη διεύθυνση email του λογαριασμού σας, την οποία κρατά στον περιηγητή σας για να πει στη Google ποιον λογαριασμό να χρησιμοποιήσει την επόμενη φορά — δεν στέλνεται ποτέ σε εμάς ή σε οποιονδήποτε άλλο. Τα αρχεία πηγαίνουν απευθείας ανάμεσα στον περιηγητή σας και τη Google — δεν περνούν ποτέ από κανέναν διακομιστή μας ούτε μένουν σε αυτόν — και τίποτα από το Drive σας δεν χρησιμοποιείται για διαφήμιση ή στατιστικά." },
          { t: 'p', html: "Η πρόσβαση που δίνει η Google ισχύει το πολύ μία ώρα. Κρατιέται στον τοπικό χώρο αποθήκευσης του περιηγητή σας μαζί με αυτή τη διεύθυνση email, οπότε η ανανέωση της σελίδας ή το άνοιγμα της εφαρμογής σε άλλη καρτέλα δεν τη ζητούν ξανά, και όταν λήξει η εφαρμογή ζητά νέα από τη Google. Η διαγραφή των δεδομένων του ιστότοπου στον περιηγητή σας αφαιρεί και τα δύο. Μπορείτε να αφαιρέσετε την πρόσβαση του KulmanLab οποιαδήποτε στιγμή από τις <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">ρυθμίσεις του Λογαριασμού σας Google</a>. Τα αρχεία που έχουν ήδη αποθηκευτεί μένουν στο Drive σας, όπου τα διαχειρίζεστε ή τα διαγράφετε όπως κάθε άλλο αρχείο." },
          { t: 'p', html: "Η χρήση και η μεταφορά σε οποιαδήποτε άλλη εφαρμογή των πληροφοριών που λαμβάνει το KulmanLab από τα API της Google θα συμμορφώνονται με την <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, συμπεριλαμβανομένων των απαιτήσεων περιορισμένης χρήσης (Limited Use)." },
        ],
      },
      {
        h: 'Χωρίς λογαριασμούς, χωρίς προσωπικά δεδομένα',
        blocks: [
          { t: 'p', html: 'Το KulmanLab δεν έχει σύνδεση, εγγραφή ή συλλογή email. Δεν συλλέγουμε το όνομά σας, τη διεύθυνση email σας ή οποιαδήποτε άλλη πληροφορία που σας ταυτοποιεί προσωπικά — και δεν έχουμε τίποτα να πουλήσουμε ή να μοιραστούμε.' },
        ],
      },
      {
        h: 'Στατιστικά',
        blocks: [
          { t: 'p', html: 'Αυτός ο ιστότοπος (kulmanlab.com) και η εφαρμογή (app.kulmanlab.com) χρησιμοποιούν το <strong>Google Analytics 4</strong> για τη συλλογή ανώνυμων στατιστικών χρήσης. Έτσι μαθαίνουμε π.χ. πόσοι άνθρωποι μας επισκέπτονται, ποιες σελίδες διαβάζουν, σε ποια χώρα βρίσκονται (κατά προσέγγιση, από τη διεύθυνση IP — το Google Analytics 4 δεν αποθηκεύει διευθύνσεις IP) και ποιον περιηγητή και τύπο συσκευής χρησιμοποιούν.' },
          { t: 'p', html: 'Στον ιστότοπο καταγράφουμε επίσης μερικά ανώνυμα συμβάντα αλληλεπίδρασης:' },
          { t: 'ul', items: [
            'κλικ στο κουμπί «Εκκίνηση εφαρμογής» και σε παρόμοια κουμπιά,',
            'κλικ σε εξωτερικούς συνδέσμους (τη διεύθυνση προορισμού του συνδέσμου),',
            'πόσο κάτω κάνετε κύλιση σε μια σελίδα και ποια γλώσσα διεπαφής χρησιμοποιείτε.',
          ] },
          { t: 'p', html: 'Τίποτα από αυτά δεν περιλαμβάνει το περιεχόμενο των σχεδίων σας, ονόματα αρχείων ή οτιδήποτε δημιουργείτε στην εφαρμογή. Τα στατιστικά δεδομένα επεξεργάζεται η Google σύμφωνα με την <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Πολιτική Απορρήτου της Google</a>.' },
          { t: 'p', html: 'Και τα δύο χρησιμοποιούν επίσης το <strong>Cloudflare Web Analytics</strong>, της εταιρείας που τα φιλοξενεί, για να μετρούν επισκέψεις και την ταχύτητα φόρτωσης των σελίδων. Δεν τοποθετεί cookies και δεν βλέπει ποτέ τα σχέδιά σας. Τα δεδομένα αυτά υποβάλλονται σε επεξεργασία σύμφωνα με την <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Πολιτική Απορρήτου της Cloudflare</a>.' },
        ],
      },
      {
        h: "Αναφορά σφαλμάτων",
        blocks: [
          { t: 'p', html: "Η εφαρμογή (app.kulmanlab.com) χρησιμοποιεί το <strong>Sentry</strong> για να εντοπίζει και να διορθώνει σφάλματα. Όταν κάτι στην εφαρμογή χαλάσει, στέλνεται στο Sentry μια αναφορά με το μήνυμα σφάλματος και το ίχνος στοίβας, την έκδοση της εφαρμογής, τη διεύθυνση του ιστότοπου στον οποίο εκτελούνταν, το πρόγραμμα περιήγησης, το λειτουργικό σύστημα και τον τύπο συσκευής, καθώς και ένα σύντομο ίχνος των ενεργειών της ίδιας της εφαρμογής πριν από το σφάλμα (για παράδειγμα, ποιο κουμπί πατήθηκε)." },
          { t: 'p', html: "Οι αναφορές δεν περιλαμβάνουν το περιεχόμενο των σχεδίων σας, ονόματα αρχείων, έξοδο κονσόλας, cookies, κεφαλίδες αιτημάτων, παραμέτρους της διεύθυνσης της σελίδας ούτε οποιαδήποτε προσωπική πληροφορία — η εφαρμογή έχει ρυθμιστεί να μην τα συλλέγει, και χρησιμοποιούμε το Sentry μόνο για σφάλματα, χωρίς ίχνη απόδοσης και χωρίς εγγραφή συνεδριών. Κάθε διαφορετικό σφάλμα αναφέρεται το πολύ μία φορά ανά επίσκεψη, και το πολύ δέκα ανά επίσκεψη. Οι αναφορές αποθηκεύονται στους διακομιστές του Sentry στις Ηνωμένες Πολιτείες και υποβάλλονται σε επεξεργασία σύμφωνα με την <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Πολιτική Απορρήτου του Sentry</a>. Οι αποκλειστές περιεχομένου που αποκλείουν το sentry.io εμποδίζουν την αποστολή αναφορών, και η εφαρμογή λειτουργεί το ίδιο χωρίς αυτές." },
        ],
      },
      {
        h: 'Διαφημίσεις',
        blocks: [
          { t: 'p', html: 'Η εφαρμογή (app.kulmanlab.com) είναι δωρεάν και χρηματοδοτείται από διαφημίσεις που προβάλλονται μέσω του <strong>Google AdSense</strong>. Αυτός ο ιστότοπος (kulmanlab.com) δεν εμφανίζει διαφημίσεις.' },
          { t: 'p', html: 'Τρίτοι προμηθευτές, συμπεριλαμβανομένης της Google, χρησιμοποιούν cookies για την προβολή διαφημίσεων με βάση τις προηγούμενες επισκέψεις σας σε αυτόν ή άλλους ιστότοπους. Η χρήση διαφημιστικών cookies από την Google επιτρέπει σε αυτήν και στους συνεργάτες της να σας εμφανίζουν διαφημίσεις με βάση τις επισκέψεις σας στην εφαρμογή και/ή σε άλλους ιστότοπους στο Διαδίκτυο. Τις διαφημίσεις τις επιλέγει η Google — δεν βλέπουν ποτέ το περιεχόμενο των σχεδίων σας, ονόματα αρχείων ή οτιδήποτε δημιουργείτε στην εφαρμογή.' },
          { t: 'p', html: 'Μπορείτε να απενεργοποιήσετε τις εξατομικευμένες διαφημίσεις στις <a href="https://adssettings.google.com" target="_blank" rel="noopener">Ρυθμίσεις διαφημίσεων της Google</a>, ή να απορρίψετε ευρύτερα τα διαφημιστικά cookies τρίτων στο <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (ή στο <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> στην Ευρώπη). Ο τρόπος με τον οποίο η Google χρησιμοποιεί δεδομένα από ιστότοπους που εμφανίζουν τις διαφημίσεις της περιγράφεται στο <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies και τοπική αποθήκευση',
        blocks: [
          { t: 'p', html: 'Χρησιμοποιούνται δύο είδη cookies. Το Google Analytics ορίζει τα <code>_ga</code> και <code>_ga_*</code> τόσο στον ιστότοπο όσο και στην εφαρμογή — περιέχουν ένα τυχαίο αναγνωριστικό που ξεχωρίζει τους περιηγητές, ώστε οι επαναλαμβανόμενες επισκέψεις να μην μετρώνται ως νέοι επισκέπτες· λήγουν το αργότερο σε δύο χρόνια και δεν μπορούν να χρησιμοποιηθούν για την προσωπική σας ταυτοποίηση. Στην εφαρμογή, το Google AdSense και οι διαφημιστικοί συνεργάτες του ορίζουν επιπλέον διαφημιστικά cookies για την προβολή και τη μέτρηση διαφημίσεων, όπως περιγράφεται στην ενότητα «Διαφημίσεις» παραπάνω. Δεν υπάρχουν cookies μέσων κοινωνικής δικτύωσης και ο ίδιος ο ιστότοπος δεν ορίζει κανένα διαφημιστικό cookie.' },
          { t: 'p', html: "Επιπλέον, ο ιστότοπος θυμάται την προτίμηση γλώσσας σας και η εφαρμογή αποθηκεύει τα σχέδιά σας και το ιστορικό αναίρεσης στον τοπικό χώρο αποθήκευσης του περιηγητή. Αυτά τα δεδομένα δεν φεύγουν ποτέ από τη συσκευή σας. Αν χρησιμοποιείτε το Google Drive, η εφαρμογή κρατά επίσης εκεί την πρόσβαση της Google και τη διεύθυνση email του λογαριασμού σας Google, όπως περιγράφεται στην ενότητα Google Drive." },
        ],
      },
      {
        h: 'Οι επιλογές σας',
        blocks: [
          { t: 'p', html: 'Αν προτιμάτε να μην καταμετράστε στα στατιστικά, μπορείτε να αποκλείσετε τα cookies του Google Analytics στον περιηγητή σας, να χρησιμοποιήσετε έναν αποκλειστή περιεχομένου ή να εγκαταστήσετε το <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">πρόσθετο εξαίρεσης από το Google Analytics</a>. Ο ιστότοπος και η εφαρμογή λειτουργούν ακριβώς το ίδιο χωρίς στατιστικά.' },
          { t: 'p', html: 'Για τις διαφημίσεις, μπορείτε να απενεργοποιήσετε την εξατομίκευση στις <a href="https://adssettings.google.com" target="_blank" rel="noopener">Ρυθμίσεις διαφημίσεων της Google</a> — θα εξακολουθείτε να βλέπετε διαφημίσεις στην εφαρμογή, αλλά δεν θα βασίζονται στα ενδιαφέροντά σας ή στο ιστορικό περιήγησής σας.' },
        ],
      },
      {
        h: 'Αλλαγές σε αυτήν την πολιτική',
        blocks: [
          { t: 'p', html: 'Αν αλλάξουν οι πρακτικές μας για τα δεδομένα — για παράδειγμα, αν προστεθεί μια νέα υπηρεσία τρίτων — αυτή η σελίδα θα ενημερωθεί και η ημερομηνία στην κορυφή θα αναθεωρηθεί.' },
        ],
      },
      {
        h: 'Επικοινωνία',
        blocks: [
          { t: 'p', html: 'Ερωτήσεις για το απόρρητο; Ανοίξτε ένα issue στο <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> ή ρωτήστε στην <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">κοινότητα του Reddit</a>.' },
        ],
      },
    ],
  },

  pa: {
    title: 'ਪਰਦੇਦਾਰੀ ਨੀਤੀ — KulmanLab',
    desc: 'KulmanLab ਤੁਹਾਡੇ ਡੇਟਾ ਨੂੰ ਕਿਵੇਂ ਸੰਭਾਲਦਾ ਹੈ: ਡਰਾਇੰਗਾਂ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੇ ਰਹਿੰਦੀਆਂ ਹਨ, ਕੋਈ ਖਾਤਾ ਨਹੀਂ। ਗੁਮਨਾਮ ਵਰਤੋਂ ਅੰਕੜਿਆਂ ਲਈ Google Analytics; ਐਪ ਵਿੱਚ Google AdSense ਰਾਹੀਂ ਇਸ਼ਤਿਹਾਰ।',
    heading: 'ਪਰਦੇਦਾਰੀ ਨੀਤੀ',
    updated: "ਆਖਰੀ ਅੱਪਡੇਟ: 22 ਦਸੰਬਰ 2026",
    summaryHeading: 'ਸੰਖੇਪ ਵਿੱਚ',
    summary: [
      'ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਟੋਰ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੇ ਹੀ ਰਹਿੰਦੀਆਂ ਹਨ, ਜਦੋਂ ਤੱਕ ਉਹਨਾਂ ਨੂੰ ਤੁਹਾਡੀ ਆਪਣੀ Google Drive ਵਿੱਚ ਸੰਭਾਲਣਾ ਨਾ ਚੁਣਿਆ ਜਾਵੇ। ਤੁਹਾਡਾ ਸਾਰਾ ਕੰਮ ਤੁਹਾਡਾ ਹੈ।',
      'ਕੋਈ ਖਾਤਾ ਨਹੀਂ, ਕੋਈ ਸਾਈਨ-ਅੱਪ ਨਹੀਂ, ਕੋਈ ਈਮੇਲ ਨਹੀਂ। ਸਾਨੂੰ ਨਹੀਂ ਪਤਾ ਕਿ ਤੁਸੀਂ ਕੌਣ ਹੋ।',
      'ਅਸੀਂ ਮੁਲਾਕਾਤਾਂ ਗਿਣਨ ਅਤੇ ਇਹ ਸਮਝਣ ਲਈ ਕਿ ਕਿਹੜੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, Google Analytics ਵਰਤਦੇ ਹਾਂ। ਇਹ ਤੁਹਾਡੀ ਡਰਾਇੰਗ ਦੀ ਸਮੱਗਰੀ ਕਦੇ ਨਹੀਂ ਦੇਖਦਾ। ਸਾਈਟ ਅਤੇ ਐਪ ਨੂੰ ਹੋਸਟ ਕਰਨ ਵਾਲਾ Cloudflare ਵੀ ਕੂਕੀਜ਼ ਤੋਂ ਬਿਨਾਂ ਮੁਲਾਕਾਤਾਂ ਗਿਣਦਾ ਹੈ।',
      "ਐਪ ਕ੍ਰੈਸ਼ ਅਤੇ ਗਲਤੀਆਂ ਦੀ ਰਿਪੋਰਟ Sentry ਨੂੰ ਭੇਜਦੀ ਹੈ ਤਾਂ ਜੋ ਉਹਨਾਂ ਨੂੰ ਠੀਕ ਕੀਤਾ ਜਾ ਸਕੇ। ਰਿਪੋਰਟਾਂ ਵਿੱਚ ਗਲਤੀ, ਬ੍ਰਾਊਜ਼ਰ ਅਤੇ ਐਪ ਦਾ ਵਰਜਨ ਹੁੰਦਾ ਹੈ — ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ, ਫ਼ਾਈਲ ਨਾਮ ਜਾਂ ਤੁਹਾਨੂੰ ਪਛਾਣਨ ਵਾਲੀ ਕੋਈ ਵੀ ਚੀਜ਼ ਕਦੇ ਨਹੀਂ।",
      'ਐਪ ਮੁਫ਼ਤ ਹੈ ਅਤੇ ਇਸ਼ਤਿਹਾਰਾਂ (Google AdSense) ਨਾਲ ਚੱਲਦੀ ਹੈ। ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਕਦੇ ਵੀ ਇਸ਼ਤਿਹਾਰਬਾਜ਼ੀ ਲਈ ਨਹੀਂ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ, ਅਤੇ ਅਸੀਂ ਤੁਹਾਡਾ ਡੇਟਾ ਕਦੇ ਨਹੀਂ ਵੇਚਦੇ।',
    ],
    sections: [
      {
        h: 'ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੇ ਰਹਿੰਦੀਆਂ ਹਨ',
        blocks: [
          { t: 'p', html: 'ਜੋ ਕੁਝ ਵੀ ਤੁਸੀਂ KulmanLab CAD ਵਿੱਚ ਬਣਾਉਂਦੇ ਹੋ, ਉਹ ਤੁਹਾਡੀ ਆਪਣੀ ਡਿਵਾਈਸ ਤੇ ਬ੍ਰਾਊਜ਼ਰ ਦੇ ਲੋਕਲ ਸਟੋਰੇਜ (IndexedDB) ਵਿੱਚ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ। ਡਰਾਇੰਗਾਂ ਕਦੇ ਵੀ ਸਾਡੇ ਕਿਸੇ ਸਰਵਰ ਤੇ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦੀਆਂ — ਉਹ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੋਂ ਸਿਰਫ਼ ਤਾਂ ਬਾਹਰ ਜਾਂਦੀਆਂ ਹਨ ਜਦੋਂ ਉਹਨਾਂ ਨੂੰ ਤੁਹਾਡੀ ਆਪਣੀ Google Drive ਵਿੱਚ ਸੰਭਾਲਿਆ ਜਾਵੇ, ਜਿਵੇਂ ਹੇਠਾਂ ਦੱਸਿਆ ਗਿਆ ਹੈ। ਇੱਕ ਵਾਰ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਐਪ ਇੰਟਰਨੈਟ ਕਨੈਕਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਵੀ ਚੱਲਦੀ ਰਹਿੰਦੀ ਹੈ। ਇਸਨੂੰ ਖੋਲ੍ਹਣ ਜਾਂ ਰੀਲੋਡ ਕਰਨ ਅਤੇ Google Drive ਵਰਤਣ ਲਈ ਕਨੈਕਸ਼ਨ ਚਾਹੀਦਾ ਹੈ।' },
          { t: 'p', html: 'ਕਿਉਂਕਿ ਤੁਹਾਡੀਆਂ ਫਾਈਲਾਂ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹਨ, ਉਹਨਾਂ ਤੇ ਪੂਰਾ ਕੰਟਰੋਲ ਤੁਹਾਡਾ ਹੈ। ਤੁਸੀਂ <a href="/pa/docs/commands/file-manager/">ਫਾਈਲ ਪੈਨਲ</a> ਤੋਂ ਵੱਖ-ਵੱਖ ਡਰਾਇੰਗਾਂ ਮਿਟਾ ਸਕਦੇ ਹੋ, <a href="/pa/docs/commands/wipestorage/">wipestorage</a> ਕਮਾਂਡ ਨਾਲ ਇੱਕੋ ਵਾਰ ਸਭ ਕੁਝ ਮਿਟਾ ਸਕਦੇ ਹੋ, ਜਾਂ ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਸਾਈਟ ਡੇਟਾ ਸਾਫ਼ ਕਰ ਸਕਦੇ ਹੋ। ਅਸੀਂ ਤੁਹਾਡੀਆਂ ਫਾਈਲਾਂ ਤੱਕ ਨਾ ਪਹੁੰਚ ਸਕਦੇ ਹਾਂ, ਨਾ ਬਹਾਲ ਕਰ ਸਕਦੇ ਹਾਂ, ਨਾ ਤੁਹਾਡੀ ਥਾਂ ਮਿਟਾ ਸਕਦੇ ਹਾਂ — ਉਹ ਕਦੇ ਸਾਡੇ ਕੋਲ ਹੁੰਦੀਆਂ ਹੀ ਨਹੀਂ।' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "<strong>Google Drive</strong> ਵਿੱਚ ਸੰਭਾਲਣਾ ਵਿਕਲਪਿਕ ਹੈ। ਜੇ ਐਕਸਪੋਰਟ ਮੈਨੇਜਰ ਵਿੱਚ Google Drive ਚੁਣਿਆ ਜਾਵੇ, ਤਾਂ ਐਪ ਉਹ ਐਕਸਪੋਰਟ ਤੁਹਾਡੀ ਆਪਣੀ Google Drive ਦੇ KulmanLab ਫੋਲਡਰ ਵਿੱਚ ਸੰਭਾਲਦੀ ਹੈ। ਜਦੋਂ ਤੱਕ ਇਹ ਚੁਣਿਆ ਨਾ ਜਾਵੇ, Google Drive ਤੇ ਕੁਝ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ, ਅਤੇ ਪਹਿਲੀ ਵਾਰ Google ਸਾਈਨ ਇਨ ਕਰਨ ਅਤੇ ਪਹੁੰਚ ਦੀ ਇਜਾਜ਼ਤ ਦੇਣ ਲਈ ਕਹਿੰਦਾ ਹੈ।" },
          { t: 'p', html: "<strong>ਡਰਾਇੰਗ ਸਾਂਝੀ ਕਰਨ</strong> ਤੇ ਉਹ ਤੁਹਾਡੇ KulmanLab ਫੋਲਡਰ ਵਿੱਚ ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਉਸੇ ਫਾਈਲ ਲਈ Google ਦੀ \"ਲਿੰਕ ਵਾਲਾ ਕੋਈ ਵੀ\" ਸੈਟਿੰਗ ਚਾਲੂ ਹੋ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਜੋ ਜਿਸ ਨੂੰ ਵੀ ਲਿੰਕ ਦਿੱਤਾ ਜਾਵੇ ਉਹ Google ਖਾਤੇ ਤੋਂ ਬਿਨਾਂ ਇਸ ਨੂੰ ਖੋਲ੍ਹ ਸਕੇ। ਲਿੰਕ ਖੋਲ੍ਹਣ ਤੇ ਡਰਾਇੰਗ Google ਤੋਂ ਪੜ੍ਹੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇਸ ਦੀ ਇੱਕ ਕਾਪੀ ਖੋਲ੍ਹਣ ਵਾਲੇ ਦੇ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ; ਉਸ ਦੀਆਂ ਤਬਦੀਲੀਆਂ ਕਦੇ ਤੁਹਾਡੀ ਫਾਈਲ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਦੀਆਂ। ਲਿੰਕ ਵਿੱਚ ਸਿਰਫ਼ ਫਾਈਲ ਦੀ ID ਹੁੰਦੀ ਹੈ, ਜਿਸ ਨੂੰ ਐਨਾਲਿਟਿਕਸ ਦਰਜ ਨਹੀਂ ਕਰਦਾ। ਸਾਂਝਾ ਕਰੋ ਵਿੰਡੋ ਵਿੱਚ ਲਿੰਕ ਸ਼ੇਅਰਿੰਗ ਬੰਦ ਕਰਨ ਜਾਂ ਫਾਈਲ ਨੂੰ ਆਪਣੀ Drive ਤੋਂ ਪੱਕੇ ਤੌਰ ਤੇ ਮਿਟਾਉਣ ਨਾਲ ਲਿੰਕ ਕੰਮ ਕਰਨਾ ਬੰਦ ਕਰ ਦਿੰਦਾ ਹੈ।" },
          { t: 'p', html: "<strong>Google Drive ਤੋਂ ਆਯਾਤ</strong> Google ਦਾ ਆਪਣਾ ਫਾਈਲ ਪਿਕਰ ਖੋਲ੍ਹਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਸਿਰਫ਼ DXF ਅਤੇ JSON ਫਾਈਲਾਂ ਦਿਖਦੀਆਂ ਹਨ। ਚੁਣੀ ਗਈ ਫਾਈਲ ਇੱਕ ਵਾਰ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਡਾਊਨਲੋਡ ਹੁੰਦੀ ਹੈ ਅਤੇ ਉੱਥੇ ਕਾਪੀ ਵਜੋਂ ਖੁੱਲ੍ਹਦੀ ਹੈ; ਐਪ ਤੁਹਾਡੀ Drive ਦੀ ਫਾਈਲ ਨੂੰ ਕਦੇ ਨਹੀਂ ਬਦਲਦੀ ਜਾਂ ਮਿਟਾਉਂਦੀ।" },
          { t: 'p', html: "ਐਪ Google ਤੋਂ ਸਿਰਫ਼ <code>drive.file</code> ਇਜਾਜ਼ਤ ਮੰਗਦੀ ਹੈ: ਇਹ ਸਿਰਫ਼ ਉਹੀ ਫਾਈਲਾਂ ਦੇਖ ਅਤੇ ਬਦਲ ਸਕਦੀ ਹੈ ਜੋ ਇਹ ਖੁਦ ਤੁਹਾਡੀ Drive ਵਿੱਚ ਸੰਭਾਲਦੀ ਹੈ ਅਤੇ ਜੋ Google ਦੇ ਫਾਈਲ ਪਿਕਰ ਵਿੱਚ ਇਸ ਲਈ ਚੁਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਤੁਹਾਡੀ Drive ਦੀ ਕੋਈ ਹੋਰ ਚੀਜ਼ ਕਦੇ ਨਹੀਂ। ਇਸ ਪਹੁੰਚ ਤੋਂ ਇਲਾਵਾ ਇਸ ਨੂੰ Google ਤੋਂ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਖਾਤੇ ਦਾ ਈਮੇਲ ਪਤਾ ਮਿਲਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਇਹ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਰੱਖਦੀ ਹੈ ਤਾਂ ਜੋ ਅਗਲੀ ਵਾਰ Google ਨੂੰ ਦੱਸ ਸਕੇ ਕਿ ਕਿਹੜਾ ਖਾਤਾ ਵਰਤਣਾ ਹੈ — ਇਹ ਕਦੇ ਸਾਨੂੰ ਜਾਂ ਕਿਸੇ ਹੋਰ ਨੂੰ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ। ਫਾਈਲਾਂ ਸਿੱਧੀਆਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਅਤੇ Google ਵਿਚਕਾਰ ਜਾਂਦੀਆਂ ਹਨ — ਇਹ ਕਦੇ ਸਾਡੇ ਕਿਸੇ ਸਰਵਰ ਵਿੱਚੋਂ ਨਹੀਂ ਲੰਘਦੀਆਂ ਅਤੇ ਨਾ ਉੱਥੇ ਰਹਿੰਦੀਆਂ ਹਨ — ਅਤੇ ਤੁਹਾਡੀ Drive ਦੀ ਕੋਈ ਵੀ ਚੀਜ਼ ਇਸ਼ਤਿਹਾਰਾਂ ਜਾਂ ਐਨਾਲਿਟਿਕਸ ਲਈ ਨਹੀਂ ਵਰਤੀ ਜਾਂਦੀ।" },
          { t: 'p', html: "Google ਵੱਲੋਂ ਦਿੱਤੀ ਪਹੁੰਚ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਘੰਟੇ ਲਈ ਵੈਧ ਹੁੰਦੀ ਹੈ। ਇਹ ਉਸ ਈਮੇਲ ਪਤੇ ਨਾਲ ਬ੍ਰਾਊਜ਼ਰ ਦੇ ਲੋਕਲ ਸਟੋਰੇਜ ਵਿੱਚ ਰੱਖੀ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਪੰਨਾ ਰੀਲੋਡ ਕਰਨ ਜਾਂ ਐਪ ਨੂੰ ਦੂਜੀ ਟੈਬ ਵਿੱਚ ਖੋਲ੍ਹਣ ਤੇ ਇਹ ਦੁਬਾਰਾ ਨਹੀਂ ਮੰਗੀ ਜਾਂਦੀ, ਅਤੇ ਮਿਆਦ ਪੁੱਗਣ ਤੇ ਐਪ Google ਤੋਂ ਨਵੀਂ ਪਹੁੰਚ ਮੰਗਦੀ ਹੈ। ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਾਈਟ ਡੇਟਾ ਸਾਫ਼ ਕਰਨ ਨਾਲ ਦੋਵੇਂ ਹਟ ਜਾਂਦੇ ਹਨ। KulmanLab ਦੀ ਪਹੁੰਚ ਕਿਸੇ ਵੀ ਵੇਲੇ <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google ਖਾਤਾ ਸੈਟਿੰਗਾਂ</a> ਵਿੱਚ ਹਟਾਈ ਜਾ ਸਕਦੀ ਹੈ। ਪਹਿਲਾਂ ਸੰਭਾਲੀਆਂ ਫਾਈਲਾਂ ਤੁਹਾਡੀ Drive ਵਿੱਚ ਰਹਿੰਦੀਆਂ ਹਨ, ਜਿੱਥੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕਿਸੇ ਵੀ ਹੋਰ ਫਾਈਲ ਵਾਂਗ ਸੰਭਾਲਿਆ ਜਾਂ ਮਿਟਾਇਆ ਜਾ ਸਕਦਾ ਹੈ।" },
          { t: 'p', html: "Google API ਤੋਂ ਪ੍ਰਾਪਤ ਜਾਣਕਾਰੀ ਦੀ KulmanLab ਵੱਲੋਂ ਵਰਤੋਂ ਅਤੇ ਕਿਸੇ ਹੋਰ ਐਪ ਨੂੰ ਉਸਦਾ ਤਬਾਦਲਾ <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a> ਦੀ ਪਾਲਣਾ ਕਰੇਗਾ, ਜਿਸ ਵਿੱਚ ਸੀਮਤ ਵਰਤੋਂ (Limited Use) ਦੀਆਂ ਸ਼ਰਤਾਂ ਵੀ ਸ਼ਾਮਲ ਹਨ।" },
        ],
      },
      {
        h: 'ਕੋਈ ਖਾਤਾ ਨਹੀਂ, ਕੋਈ ਨਿੱਜੀ ਡੇਟਾ ਨਹੀਂ',
        blocks: [
          { t: 'p', html: 'KulmanLab ਵਿੱਚ ਕੋਈ ਲੌਗਇਨ, ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਜਾਂ ਈਮੇਲ ਇਕੱਠਾ ਕਰਨਾ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਤੁਹਾਡਾ ਨਾਮ, ਈਮੇਲ ਪਤਾ ਜਾਂ ਕੋਈ ਹੋਰ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਨਹੀਂ ਕਰਦੇ ਜੋ ਤੁਹਾਡੀ ਨਿੱਜੀ ਪਛਾਣ ਕਰੇ — ਅਤੇ ਸਾਡੇ ਕੋਲ ਵੇਚਣ ਜਾਂ ਸਾਂਝਾ ਕਰਨ ਲਈ ਕੁਝ ਵੀ ਨਹੀਂ ਹੈ।' },
        ],
      },
      {
        h: 'ਵਿਸ਼ਲੇਸ਼ਣ',
        blocks: [
          { t: 'p', html: 'ਇਹ ਵੈੱਬਸਾਈਟ (kulmanlab.com) ਅਤੇ ਐਪ (app.kulmanlab.com) ਗੁਮਨਾਮ ਵਰਤੋਂ ਅੰਕੜੇ ਇਕੱਠੇ ਕਰਨ ਲਈ <strong>Google Analytics 4</strong> ਵਰਤਦੀਆਂ ਹਨ। ਇਸ ਨਾਲ ਸਾਨੂੰ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਕਿੰਨੇ ਲੋਕ ਆਉਂਦੇ ਹਨ, ਕਿਹੜੇ ਪੰਨੇ ਪੜ੍ਹਦੇ ਹਨ, ਕਿਸ ਦੇਸ਼ ਵਿੱਚ ਹਨ (ਲਗਭਗ, IP ਪਤੇ ਤੋਂ ਕੱਢਿਆ ਗਿਆ — Google Analytics 4 IP ਪਤੇ ਸਟੋਰ ਨਹੀਂ ਕਰਦਾ), ਅਤੇ ਕਿਹੜਾ ਬ੍ਰਾਊਜ਼ਰ ਤੇ ਡਿਵਾਈਸ ਕਿਸਮ ਵਰਤਦੇ ਹਨ।' },
          { t: 'p', html: 'ਵੈੱਬਸਾਈਟ ਤੇ ਅਸੀਂ ਕੁਝ ਗੁਮਨਾਮ ਇੰਟਰੈਕਸ਼ਨ ਘਟਨਾਵਾਂ ਵੀ ਰਿਕਾਰਡ ਕਰਦੇ ਹਾਂ:' },
          { t: 'ul', items: [
            '"ਐਪ ਚਲਾਓ" ਅਤੇ ਇਸ ਵਰਗੇ ਬਟਨਾਂ ਤੇ ਕਲਿੱਕ,',
            'ਬਾਹਰੀ ਲਿੰਕਾਂ ਤੇ ਕਲਿੱਕ (ਲਿੰਕ ਦਾ ਮੰਜ਼ਿਲ ਪਤਾ),',
            'ਤੁਸੀਂ ਪੰਨਾ ਕਿੰਨਾ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰਦੇ ਹੋ, ਅਤੇ ਕਿਹੜੀ ਇੰਟਰਫੇਸ ਭਾਸ਼ਾ ਵਰਤਦੇ ਹੋ।',
          ] },
          { t: 'p', html: 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵਿੱਚ ਵੀ ਤੁਹਾਡੀ ਡਰਾਇੰਗ ਦੀ ਸਮੱਗਰੀ, ਫਾਈਲਾਂ ਦੇ ਨਾਮ ਜਾਂ ਐਪ ਵਿੱਚ ਤੁਹਾਡੀ ਬਣਾਈ ਕੋਈ ਚੀਜ਼ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ। ਵਿਸ਼ਲੇਸ਼ਣ ਡੇਟਾ ਨੂੰ Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google ਦੀ ਪਰਦੇਦਾਰੀ ਨੀਤੀ</a> ਅਧੀਨ ਪ੍ਰੋਸੈਸ ਕਰਦਾ ਹੈ।' },
          { t: 'p', html: 'ਦੋਵੇਂ ਮੁਲਾਕਾਤਾਂ ਗਿਣਨ ਅਤੇ ਪੰਨੇ ਲੋਡ ਹੋਣ ਦੀ ਗਤੀ ਮਾਪਣ ਲਈ ਆਪਣੀ ਹੋਸਟਿੰਗ ਕੰਪਨੀ ਦੀ ਸੇਵਾ <strong>Cloudflare Web Analytics</strong> ਵੀ ਵਰਤਦੀਆਂ ਹਨ। ਇਹ ਕੋਈ ਕੂਕੀ ਨਹੀਂ ਰੱਖਦੀ ਅਤੇ ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਕਦੇ ਨਹੀਂ ਦੇਖਦੀ। ਇਹ ਡੇਟਾ <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare ਦੀ ਪਰਦੇਦਾਰੀ ਨੀਤੀ</a> ਅਧੀਨ ਪ੍ਰੋਸੈਸ ਹੁੰਦਾ ਹੈ।' },
        ],
      },
      {
        h: "ਗਲਤੀ ਰਿਪੋਰਟਿੰਗ",
        blocks: [
          { t: 'p', html: "ਐਪ (app.kulmanlab.com) ਬੱਗ ਲੱਭਣ ਅਤੇ ਠੀਕ ਕਰਨ ਲਈ <strong>Sentry</strong> ਦੀ ਵਰਤੋਂ ਕਰਦੀ ਹੈ। ਜਦੋਂ ਐਪ ਵਿੱਚ ਕੁਝ ਟੁੱਟਦਾ ਹੈ, ਤਾਂ Sentry ਨੂੰ ਇੱਕ ਰਿਪੋਰਟ ਭੇਜੀ ਜਾਂਦੀ ਹੈ ਜਿਸ ਵਿੱਚ ਗਲਤੀ ਸੁਨੇਹਾ ਅਤੇ ਸਟੈਕ ਟਰੇਸ, ਐਪ ਦਾ ਵਰਜਨ, ਉਹ ਵੈੱਬਸਾਈਟ ਪਤਾ ਜਿਸ ਉੱਤੇ ਇਹ ਚੱਲ ਰਹੀ ਸੀ, ਬ੍ਰਾਊਜ਼ਰ, ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ ਅਤੇ ਡਿਵਾਈਸ ਦੀ ਕਿਸਮ, ਅਤੇ ਗਲਤੀ ਤੋਂ ਪਹਿਲਾਂ ਐਪ ਦੀਆਂ ਆਪਣੀਆਂ ਕਾਰਵਾਈਆਂ ਦਾ ਇੱਕ ਛੋਟਾ ਸਿਲਸਿਲਾ (ਜਿਵੇਂ ਕਿਹੜਾ ਬਟਨ ਕਲਿੱਕ ਕੀਤਾ ਗਿਆ) ਸ਼ਾਮਲ ਹੁੰਦਾ ਹੈ।" },
          { t: 'p', html: "ਰਿਪੋਰਟਾਂ ਵਿੱਚ ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਦੀ ਸਮੱਗਰੀ, ਫ਼ਾਈਲ ਨਾਮ, ਕੰਸੋਲ ਆਉਟਪੁੱਟ, ਕੁਕੀਜ਼, ਬੇਨਤੀ ਹੈਡਰ, ਪੰਨੇ ਦੇ ਪਤੇ ਦੇ ਪੈਰਾਮੀਟਰ ਜਾਂ ਕੋਈ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਸ਼ਾਮਲ ਨਹੀਂ ਹੁੰਦੀ — ਐਪ ਨੂੰ ਇਹਨਾਂ ਨੂੰ ਇਕੱਠਾ ਨਾ ਕਰਨ ਲਈ ਸੰਰਚਿਤ ਕੀਤਾ ਗਿਆ ਹੈ, ਅਤੇ ਅਸੀਂ Sentry ਸਿਰਫ਼ ਗਲਤੀਆਂ ਲਈ ਵਰਤਦੇ ਹਾਂ, ਪ੍ਰਦਰਸ਼ਨ ਟਰੇਸਿੰਗ ਜਾਂ ਸੈਸ਼ਨ ਰਿਕਾਰਡਿੰਗ ਤੋਂ ਬਿਨਾਂ। ਹਰੇਕ ਵੱਖਰੀ ਗਲਤੀ ਪ੍ਰਤੀ ਵਿਜ਼ਿਟ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਵਾਰ, ਅਤੇ ਪ੍ਰਤੀ ਵਿਜ਼ਿਟ ਵੱਧ ਤੋਂ ਵੱਧ ਦਸ ਰਿਪੋਰਟ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਰਿਪੋਰਟਾਂ ਸੰਯੁਕਤ ਰਾਜ ਵਿੱਚ Sentry ਦੇ ਸਰਵਰਾਂ ਉੱਤੇ ਸਟੋਰ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry ਦੀ ਗੋਪਨੀਯਤਾ ਨੀਤੀ</a> ਅਨੁਸਾਰ ਪ੍ਰੋਸੈਸ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। sentry.io ਨੂੰ ਬਲਾਕ ਕਰਨ ਵਾਲੇ ਕੰਟੈਂਟ ਬਲਾਕਰ ਰਿਪੋਰਟਾਂ ਨੂੰ ਭੇਜੇ ਜਾਣ ਤੋਂ ਰੋਕਦੇ ਹਨ, ਅਤੇ ਐਪ ਉਹਨਾਂ ਤੋਂ ਬਿਨਾਂ ਵੀ ਉਸੇ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਦੀ ਹੈ।" },
        ],
      },
      {
        h: 'ਇਸ਼ਤਿਹਾਰਬਾਜ਼ੀ',
        blocks: [
          { t: 'p', html: 'ਐਪ (app.kulmanlab.com) ਵਰਤਣ ਲਈ ਮੁਫ਼ਤ ਹੈ ਅਤੇ <strong>Google AdSense</strong> ਰਾਹੀਂ ਦਿਖਾਏ ਜਾਂਦੇ ਇਸ਼ਤਿਹਾਰਾਂ ਨਾਲ ਚੱਲਦੀ ਹੈ। ਇਹ ਵੈੱਬਸਾਈਟ (kulmanlab.com) ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ ਦਿਖਾਉਂਦੀ।' },
          { t: 'p', html: 'Google ਸਮੇਤ ਤੀਜੀ-ਧਿਰ ਦੇ ਵਿਕਰੇਤਾ, ਇਸ ਜਾਂ ਹੋਰ ਵੈੱਬਸਾਈਟਾਂ ਤੇ ਤੁਹਾਡੀਆਂ ਪਿਛਲੀਆਂ ਮੁਲਾਕਾਤਾਂ ਦੇ ਆਧਾਰ ਤੇ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾਉਣ ਲਈ ਕੂਕੀਜ਼ ਵਰਤਦੇ ਹਨ। ਇਸ਼ਤਿਹਾਰੀ ਕੂਕੀਜ਼ ਦੀ ਵਰਤੋਂ ਨਾਲ Google ਅਤੇ ਉਸਦੇ ਸਾਥੀ ਤੁਹਾਨੂੰ ਐਪ ਅਤੇ/ਜਾਂ ਇੰਟਰਨੈੱਟ ਦੀਆਂ ਹੋਰ ਸਾਈਟਾਂ ਤੇ ਤੁਹਾਡੀਆਂ ਮੁਲਾਕਾਤਾਂ ਦੇ ਆਧਾਰ ਤੇ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾ ਸਕਦੇ ਹਨ। ਇਸ਼ਤਿਹਾਰ Google ਚੁਣਦਾ ਹੈ — ਉਹ ਕਦੇ ਵੀ ਤੁਹਾਡੀ ਡਰਾਇੰਗ ਦੀ ਸਮੱਗਰੀ, ਫਾਈਲਾਂ ਦੇ ਨਾਮ ਜਾਂ ਐਪ ਵਿੱਚ ਬਣਾਈ ਕੋਈ ਚੀਜ਼ ਨਹੀਂ ਦੇਖਦੇ।' },
          { t: 'p', html: 'ਤੁਸੀਂ <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google ਇਸ਼ਤਿਹਾਰ ਸੈਟਿੰਗਾਂ</a> ਵਿੱਚ ਵਿਅਕਤੀਗਤ ਇਸ਼ਤਿਹਾਰ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ, ਜਾਂ <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> ਤੇ (ਯੂਰਪ ਵਿੱਚ <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>) ਤੀਜੀ-ਧਿਰ ਦੀਆਂ ਇਸ਼ਤਿਹਾਰੀ ਕੂਕੀਜ਼ ਨੂੰ ਵਿਆਪਕ ਤੌਰ ਤੇ ਠੁਕਰਾ ਸਕਦੇ ਹੋ। Google ਆਪਣੇ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾਉਣ ਵਾਲੀਆਂ ਸਾਈਟਾਂ ਦੇ ਡੇਟਾ ਨੂੰ ਕਿਵੇਂ ਵਰਤਦਾ ਹੈ, ਇਹ <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a> ਤੇ ਦੱਸਿਆ ਗਿਆ ਹੈ।' },
        ],
      },
      {
        h: 'ਕੂਕੀਜ਼ ਅਤੇ ਲੋਕਲ ਸਟੋਰੇਜ',
        blocks: [
          { t: 'p', html: 'ਦੋ ਕਿਸਮ ਦੀਆਂ ਕੂਕੀਜ਼ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। Google Analytics ਵੈੱਬਸਾਈਟ ਅਤੇ ਐਪ ਦੋਹਾਂ ਤੇ <code>_ga</code> ਅਤੇ <code>_ga_*</code> ਸੈੱਟ ਕਰਦਾ ਹੈ — ਇਹਨਾਂ ਵਿੱਚ ਇੱਕ ਬੇਤਰਤੀਬ ਪਛਾਣਕਰਤਾ ਹੁੰਦਾ ਹੈ ਜੋ ਬ੍ਰਾਊਜ਼ਰਾਂ ਵਿੱਚ ਫ਼ਰਕ ਕਰਦਾ ਹੈ ਤਾਂ ਜੋ ਦੁਬਾਰਾ ਮੁਲਾਕਾਤਾਂ ਨਵੇਂ ਮਹਿਮਾਨ ਵਜੋਂ ਨਾ ਗਿਣੀਆਂ ਜਾਣ; ਇਹ ਵੱਧ ਤੋਂ ਵੱਧ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਮਿਆਦ ਪੁੱਗ ਜਾਂਦੀਆਂ ਹਨ ਅਤੇ ਤੁਹਾਡੀ ਨਿੱਜੀ ਪਛਾਣ ਲਈ ਵਰਤੀਆਂ ਨਹੀਂ ਜਾ ਸਕਦੀਆਂ। ਐਪ ਵਿੱਚ, ਜਿਵੇਂ ਉੱਪਰ ਇਸ਼ਤਿਹਾਰਬਾਜ਼ੀ ਭਾਗ ਵਿੱਚ ਦੱਸਿਆ ਗਿਆ ਹੈ, Google AdSense ਅਤੇ ਉਸਦੇ ਇਸ਼ਤਿਹਾਰੀ ਸਾਥੀ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾਉਣ ਅਤੇ ਮਾਪਣ ਲਈ ਵਾਧੂ ਇਸ਼ਤਿਹਾਰੀ ਕੂਕੀਜ਼ ਸੈੱਟ ਕਰਦੇ ਹਨ। ਕੋਈ ਸੋਸ਼ਲ-ਮੀਡੀਆ ਕੂਕੀਜ਼ ਨਹੀਂ ਹਨ, ਅਤੇ ਵੈੱਬਸਾਈਟ ਖ਼ੁਦ ਕੋਈ ਇਸ਼ਤਿਹਾਰੀ ਕੂਕੀਜ਼ ਸੈੱਟ ਨਹੀਂ ਕਰਦੀ।' },
          { t: 'p', html: "ਇਸ ਤੋਂ ਇਲਾਵਾ, ਵੈੱਬਸਾਈਟ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਦੀ ਪਸੰਦ ਯਾਦ ਰੱਖਦੀ ਹੈ ਅਤੇ ਐਪ ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਤੇ ਅਨਡੂ ਇਤਿਹਾਸ ਬ੍ਰਾਊਜ਼ਰ ਦੇ ਲੋਕਲ ਸਟੋਰੇਜ ਵਿੱਚ ਰੱਖਦੀ ਹੈ। ਇਹ ਡੇਟਾ ਕਦੇ ਵੀ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੋਂ ਬਾਹਰ ਨਹੀਂ ਜਾਂਦਾ। Google Drive ਵਰਤਣ ਤੇ ਐਪ ਲੋਕਲ ਸਟੋਰੇਜ ਵਿੱਚ Google ਦੀ ਪਹੁੰਚ ਅਤੇ ਤੁਹਾਡੇ Google ਖਾਤੇ ਦਾ ਈਮੇਲ ਪਤਾ ਵੀ ਰੱਖਦੀ ਹੈ, ਜਿਵੇਂ Google Drive ਵਾਲੇ ਹਿੱਸੇ ਵਿੱਚ ਦੱਸਿਆ ਗਿਆ ਹੈ।" },
        ],
      },
      {
        h: 'ਤੁਹਾਡੇ ਵਿਕਲਪ',
        blocks: [
          { t: 'p', html: 'ਜੇ ਤੁਸੀਂ ਵਿਸ਼ਲੇਸ਼ਣ ਵਿੱਚ ਗਿਣੇ ਨਹੀਂ ਜਾਣਾ ਚਾਹੁੰਦੇ, ਤਾਂ ਤੁਸੀਂ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ Google Analytics ਕੂਕੀਜ਼ ਬਲੌਕ ਕਰ ਸਕਦੇ ਹੋ, ਕੋਈ ਕੰਟੈਂਟ ਬਲੌਕਰ ਵਰਤ ਸਕਦੇ ਹੋ, ਜਾਂ <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics ਔਪਟ-ਆਊਟ ਐਡ-ਆਨ</a> ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ। ਵਿਸ਼ਲੇਸ਼ਣ ਤੋਂ ਬਿਨਾਂ ਵੀ ਵੈੱਬਸਾਈਟ ਅਤੇ ਐਪ ਬਿਲਕੁਲ ਉਸੇ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਦੀਆਂ ਹਨ।' },
          { t: 'p', html: 'ਇਸ਼ਤਿਹਾਰਾਂ ਲਈ, ਤੁਸੀਂ <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google ਇਸ਼ਤਿਹਾਰ ਸੈਟਿੰਗਾਂ</a> ਵਿੱਚ ਇਸ਼ਤਿਹਾਰ ਵਿਅਕਤੀਗਤਕਰਨ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ — ਐਪ ਵਿੱਚ ਇਸ਼ਤਿਹਾਰ ਫਿਰ ਵੀ ਦਿਸਣਗੇ, ਪਰ ਉਹ ਤੁਹਾਡੀਆਂ ਦਿਲਚਸਪੀਆਂ ਜਾਂ ਬ੍ਰਾਊਜ਼ਿੰਗ ਇਤਿਹਾਸ ਤੇ ਆਧਾਰਿਤ ਨਹੀਂ ਹੋਣਗੇ।' },
        ],
      },
      {
        h: 'ਇਸ ਨੀਤੀ ਵਿੱਚ ਬਦਲਾਅ',
        blocks: [
          { t: 'p', html: 'ਜੇ ਸਾਡੇ ਡੇਟਾ ਅਭਿਆਸ ਬਦਲਦੇ ਹਨ — ਮਿਸਾਲ ਵਜੋਂ, ਕੋਈ ਨਵੀਂ ਤੀਜੀ-ਧਿਰ ਸੇਵਾ ਜੁੜਦੀ ਹੈ — ਤਾਂ ਇਹ ਪੰਨਾ ਅੱਪਡੇਟ ਕੀਤਾ ਜਾਵੇਗਾ ਅਤੇ ਉੱਪਰਲੀ ਤਾਰੀਖ਼ ਸੋਧੀ ਜਾਵੇਗੀ।' },
        ],
      },
      {
        h: 'ਸੰਪਰਕ',
        blocks: [
          { t: 'p', html: 'ਪਰਦੇਦਾਰੀ ਬਾਰੇ ਸਵਾਲ? <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> ਤੇ ਇੱਕ issue ਖੋਲ੍ਹੋ ਜਾਂ <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit ਭਾਈਚਾਰੇ</a> ਵਿੱਚ ਪੁੱਛੋ।' },
        ],
      },
    ],
  },

  sv: {
    title: 'Integritetspolicy — KulmanLab',
    desc: 'Hur KulmanLab hanterar dina data: ritningar stannar på din enhet, inga konton. Google Analytics för anonym användningsstatistik; annonser i appen via Google AdSense.',
    heading: 'Integritetspolicy',
    updated: "Senast uppdaterad: 22 december 2026",
    summaryHeading: 'Den korta versionen',
    summary: [
      'Dina ritningar lagras i din webbläsare och stannar på din enhet, om du inte själv väljer att spara dem i din egen Google Drive. Allt ditt arbete tillhör dig.',
      'Det finns inga konton, ingen registrering och ingen e-post. Vi vet inte vem du är.',
      'Vi använder Google Analytics för att räkna besök och förstå vilka funktioner som används. Det ser aldrig innehållet i dina ritningar. Cloudflare, som driver webbhotellet för webbplatsen och appen, räknar också besök, utan kakor.',
      "Appen rapporterar krascher och fel till Sentry så att de kan åtgärdas. Rapporterna innehåller felet, webbläsaren och appens version — aldrig dina ritningar, filnamn eller något som identifierar dig.",
      'Appen är gratis och finansieras av annonser (Google AdSense). Dina ritningar används aldrig för reklam, och vi säljer aldrig dina data.',
    ],
    sections: [
      {
        h: 'Dina ritningar stannar på din enhet',
        blocks: [
          { t: 'p', html: 'Allt du ritar i KulmanLab CAD sparas i webbläsarens lokala lagring (IndexedDB) på din egen enhet. Ritningar laddas aldrig upp till någon av våra servrar — de lämnar din enhet bara om du sparar dem i din egen Google Drive, som beskrivs nedan. När appen väl är öppen fortsätter den fungera utan internetanslutning. Du behöver en anslutning för att öppna eller ladda om den och för att använda Google Drive.' },
          { t: 'p', html: 'Eftersom dina filer bara finns i din webbläsare har du full kontroll över dem. Du kan ta bort enskilda ritningar i <a href="/sv/docs/commands/file-manager/">filpanelen</a>, radera allt på en gång med kommandot <a href="/sv/docs/commands/wipestorage/">wipestorage</a>, eller rensa webbplatsdata i webbläsarens inställningar. Vi kan inte komma åt, återställa eller ta bort dina filer åt dig — vi har dem aldrig.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Att spara i <strong>Google Drive</strong> är frivilligt. Om du väljer Google Drive i exporthanteraren sparar appen exporten i en KulmanLab-mapp i din egen Google Drive. Ingenting skickas till Google Drive om du inte väljer det, och första gången ber Google dig logga in och tillåta åtkomst." },
          { t: 'p', html: "<strong>Att dela en ritning</strong> sparar den i din KulmanLab-mapp och slår på Googles inställning \"Alla som har länken\" för just den filen, så att alla du ger länken kan öppna den utan Google-konto. När länken öppnas läses ritningen från Google och en kopia sparas i den egna webbläsaren hos den som öppnar den; hens ändringar når aldrig din fil. Länken innehåller bara filens ID, som analysen inte registrerar. Om du stänger av länkdelningen i fönstret Dela, eller raderar filen permanent från din Google Drive, slutar länken att fungera." },
          { t: 'p', html: "<strong>Import från Google Drive</strong> öppnar Googles egen filväljare, som bara visar DXF- och JSON-filer. Filen du väljer laddas ner en gång till din webbläsare och öppnas där som en kopia; appen ändrar eller raderar aldrig filen i din Drive." },
          { t: 'p', html: "Appen ber Google bara om behörigheten <code>drive.file</code>: den kan bara se och ändra de filer den själv sparar i din Drive och de filer du väljer åt den i Googles filväljare, aldrig något annat i din Drive. Utöver den åtkomsten får den från Google bara ditt kontos e-postadress, som den sparar i din webbläsare för att tala om för Google vilket konto som ska användas nästa gång — den skickas aldrig till oss eller någon annan. Filer går direkt mellan din webbläsare och Google — de passerar aldrig och ligger aldrig kvar på någon av våra servrar — och inget från din Drive används för reklam eller analys." },
          { t: 'p', html: "Åtkomsten som Google ger gäller i högst en timme. Den sparas i webbläsarens lokala lagring tillsammans med den e-postadressen, så att du inte tillfrågas igen när du laddar om sidan eller öppnar appen i en annan flik, och när den gått ut ber appen Google om en ny. Om du rensar webbplatsdata i webbläsaren tas båda bort. Du kan när som helst ta bort KulmanLabs åtkomst i <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">inställningarna för ditt Google-konto</a>. Filer som redan sparats ligger kvar i din Drive, där du hanterar eller raderar dem som vilken annan fil som helst." },
          { t: 'p', html: "KulmanLabs användning och överföring till andra appar av information som tas emot från Googles API:er följer <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, inklusive kraven på begränsad användning (Limited Use)." },
        ],
      },
      {
        h: 'Inga konton, inga personuppgifter',
        blocks: [
          { t: 'p', html: 'KulmanLab har ingen inloggning, ingen registrering och ingen insamling av e-post. Vi samlar inte in ditt namn, din e-postadress eller någon annan information som identifierar dig personligen — och vi har inget att sälja eller dela.' },
        ],
      },
      {
        h: 'Statistik',
        blocks: [
          { t: 'p', html: 'Den här webbplatsen (kulmanlab.com) och appen (app.kulmanlab.com) använder <strong>Google Analytics 4</strong> för att samla in anonym användningsstatistik. Det visar oss t.ex. hur många som besöker oss, vilka sidor de läser, vilket land de befinner sig i (ungefärligt, härlett från IP-adressen — Google Analytics 4 lagrar inte IP-adresser) och vilken webbläsare och enhetstyp de använder.' },
          { t: 'p', html: 'På webbplatsen registrerar vi också några anonyma interaktionshändelser:' },
          { t: 'ul', items: [
            'klick på "Starta appen" och liknande knappar,',
            'klick på utgående länkar (länkens måladress),',
            'hur långt ner du skrollar på en sida och vilket gränssnittsspråk du använder.',
          ] },
          { t: 'p', html: 'Inget av detta innehåller dina ritningars innehåll, filnamn eller något du skapar i appen. Statistikdata behandlas av Google enligt <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Googles integritetspolicy</a>.' },
          { t: 'p', html: 'Båda använder också <strong>Cloudflare Web Analytics</strong>, från företaget som är deras webbhotell, för att räkna besök och mäta hur snabbt sidorna laddas. Tjänsten sätter inga kakor och ser aldrig dina ritningar. Uppgifterna behandlas enligt <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflares integritetspolicy</a>.' },
        ],
      },
      {
        h: "Felrapportering",
        blocks: [
          { t: 'p', html: "Appen (app.kulmanlab.com) använder <strong>Sentry</strong> för att hitta och åtgärda buggar. När något i appen går sönder skickas en rapport till Sentry med felmeddelandet och stackspårningen, appens version, adressen till webbplatsen den körde på, webbläsare, operativsystem och enhetstyp samt ett kort spår av appens egna åtgärder före felet (till exempel vilken knapp som klickades)." },
          { t: 'p', html: "Rapporterna innehåller inte innehållet i dina ritningar, filnamn, konsolutdata, cookies, begärandehuvuden, parametrar i sidans adress eller några personuppgifter — appen är konfigurerad för att inte samla in dem, och vi använder Sentry endast för fel, utan prestandaspårning och utan sessionsinspelning. Varje enskilt fel rapporteras högst en gång per besök och högst tio per besök. Rapporterna lagras på Sentrys servrar i USA och behandlas enligt <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentrys integritetspolicy</a>. Innehållsblockerare som blockerar sentry.io hindrar rapporter från att skickas, och appen fungerar likadant utan dem." },
        ],
      },
      {
        h: 'Annonser',
        blocks: [
          { t: 'p', html: 'Appen (app.kulmanlab.com) är gratis att använda och finansieras av annonser som visas via <strong>Google AdSense</strong>. Den här webbplatsen (kulmanlab.com) visar inga annonser.' },
          { t: 'p', html: 'Tredjepartsleverantörer, däribland Google, använder cookies för att visa annonser baserat på dina tidigare besök på den här eller andra webbplatser. Googles användning av annonscookies gör att Google och dess partner kan visa dig annonser baserat på dina besök i appen och/eller på andra webbplatser på Internet. Annonserna väljs av Google — de ser aldrig dina ritningars innehåll, filnamn eller något du skapar i appen.' },
          { t: 'p', html: 'Du kan stänga av personanpassade annonser i <a href="https://adssettings.google.com" target="_blank" rel="noopener">Googles annonsinställningar</a>, eller välja bort tredjeparts annonscookies mer generellt på <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (eller <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> i Europa). Hur Google använder data från webbplatser som visar dess annonser beskrivs på <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies och lokal lagring',
        blocks: [
          { t: 'p', html: 'Två sorters cookies används. Google Analytics sätter <code>_ga</code> och <code>_ga_*</code> på både webbplatsen och i appen — de innehåller en slumpmässig identifierare som skiljer webbläsare åt så att återkommande besök inte räknas som nya besökare; de går ut efter högst två år och kan inte användas för att identifiera dig personligen. I appen sätter Google AdSense och dess annonspartner ytterligare annonscookies för att visa och mäta annonser, som beskrivs i avsnittet Annonser ovan. Det finns inga cookies från sociala medier, och webbplatsen i sig sätter inga annonscookies.' },
          { t: 'p', html: "Dessutom kommer webbplatsen ihåg ditt språkval och appen lagrar dina ritningar och ångra-historik i webbläsarens lokala lagring. Dessa data lämnar aldrig din enhet. Om du använder Google Drive sparar appen även Googles åtkomst och ditt Google-kontos e-postadress i lokal lagring, så som beskrivs i avsnittet Google Drive." },
        ],
      },
      {
        h: 'Dina val',
        blocks: [
          { t: 'p', html: 'Om du inte vill räknas i statistiken kan du blockera Google Analytics-cookies i din webbläsare, använda en innehållsblockerare eller installera <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Googles Analytics-avaktiveringstillägg</a>. Webbplatsen och appen fungerar exakt likadant utan statistik.' },
          { t: 'p', html: 'För annonser kan du stänga av annonsanpassning i <a href="https://adssettings.google.com" target="_blank" rel="noopener">Googles annonsinställningar</a> — du ser fortfarande annonser i appen, men de baseras inte på dina intressen eller din webbhistorik.' },
        ],
      },
      {
        h: 'Ändringar av denna policy',
        blocks: [
          { t: 'p', html: 'Om våra datarutiner ändras — till exempel om en ny tredjepartstjänst läggs till — uppdateras den här sidan och datumet högst upp revideras.' },
        ],
      },
      {
        h: 'Kontakt',
        blocks: [
          { t: 'p', html: 'Frågor om integritet? Öppna ett ärende på <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> eller fråga i <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit-communityn</a>.' },
        ],
      },
    ],
  },

  tl: {
    title: 'Patakaran sa Privacy — KulmanLab',
    desc: 'Paano hinahawakan ng KulmanLab ang iyong data: nananatili sa iyong device ang mga drawing, walang account. Google Analytics para sa anonymous na istatistika ng paggamit; mga ad sa app sa pamamagitan ng Google AdSense.',
    heading: 'Patakaran sa Privacy',
    updated: "Huling na-update: Disyembre 22, 2026",
    summaryHeading: 'Ang maikling bersyon',
    summary: [
      'Ang iyong mga drawing ay nakaimbak sa iyong browser at nananatili sa iyong device, maliban kung pipiliin mong i-save ang mga ito sa sarili mong Google Drive. Lahat ng iyong gawa ay pagmamay-ari mo.',
      'Walang account, walang pag-sign-up, at walang email. Hindi namin alam kung sino ka.',
      'Gumagamit kami ng Google Analytics para bilangin ang mga pagbisita at maunawaan kung aling mga feature ang ginagamit. Hindi nito kailanman nakikita ang nilalaman ng iyong mga drawing. Binibilang din ng Cloudflare, na nagho-host ng site at ng app, ang mga pagbisita, nang walang cookies.',
      "Iniuulat ng app ang mga pag-crash at error sa Sentry para maayos ang mga ito. Naglalaman ang mga ulat ng error, browser, at bersyon ng app — hindi kailanman ang iyong mga drowing, pangalan ng file, o anumang nagpapakilala sa iyo.",
      'Libre ang app at pinopondohan ng mga ad (Google AdSense). Hindi kailanman ginagamit ang iyong mga drawing para sa advertising, at hindi namin kailanman ibinebenta ang iyong data.',
    ],
    sections: [
      {
        h: 'Nananatili sa iyong device ang iyong mga drawing',
        blocks: [
          { t: 'p', html: 'Lahat ng iginuguhit mo sa KulmanLab CAD ay naka-save sa lokal na storage ng iyong browser (IndexedDB) sa sarili mong device. Hindi kailanman ina-upload ang mga drawing sa alinman sa aming mga server — umaalis lang ang mga ito sa iyong device kung ise-save mo sa sarili mong Google Drive, gaya ng inilalarawan sa ibaba. Kapag nakabukas na, patuloy na gumagana ang app kahit walang internet connection. Kailangan mo ng koneksyon para buksan o i-reload ito, at para gamitin ang Google Drive.' },
          { t: 'p', html: 'Dahil ang iyong mga file ay nasa browser mo lamang, ikaw ang may buong kontrol sa mga ito. Maaari mong burahin ang mga indibidwal na drawing mula sa <a href="/tl/docs/commands/file-manager/">panel ng Files</a>, burahin ang lahat nang sabay-sabay gamit ang command na <a href="/tl/docs/commands/wipestorage/">wipestorage</a>, o i-clear ang data ng site sa mga setting ng browser. Hindi namin maaaring ma-access, maibalik, o mabura ang iyong mga file para sa iyo — hindi kailanman napupunta sa amin ang mga ito.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Opsyonal ang pag-save sa <strong>Google Drive</strong>. Kung pipiliin mo ang Google Drive sa Export Manager, ise-save ng app ang export na iyon sa isang KulmanLab folder sa sarili mong Google Drive. Walang ipinapadala sa Google Drive maliban kung pipiliin mo ito, at sa unang pagkakataon, hihilingin ng Google na mag-sign in ka at payagan ang access." },
          { t: 'p', html: "<strong>Ang pagbabahagi ng drawing</strong> ay sine-save ito sa iyong KulmanLab folder at binubuksan ang setting ng Google na \"Sinumang may link\" para sa file na iyon lang, kaya mabubuksan ito ng sinumang bibigyan mo ng link, kahit walang Google account. Kapag binuksan ang link, binabasa ang drawing mula sa Google at sine-save ang isang kopya sa sariling browser ng nagbukas; hindi kailanman umaabot sa file mo ang mga binago niya. ID lang ng file ang laman ng link, at hindi ito itinatala ng analytics. Kapag pinatay mo ang pagbabahagi ng link sa Share window, o permanenteng binura ang file sa iyong Drive, hindi na gagana ang link." },
          { t: 'p', html: "<strong>Ang pag-import mula sa Google Drive</strong> ay nagbubukas ng sariling file picker ng Google, na DXF at JSON na file lang ang ipinapakita. Ang file na pipiliin mo ay ida-download nang isang beses sa iyong browser at bubuksan doon bilang kopya; hindi kailanman binabago o binubura ng app ang file sa iyong Drive." },
          { t: 'p', html: "Ang hinihingi lang ng app sa Google ay ang pahintulot na <code>drive.file</code>: ang nakikita at nababago lang nito ay ang mga file na ito mismo ang nag-save sa iyong Drive at ang mga file na pipiliin mo para dito sa file picker ng Google, hindi kailanman ang iba pa sa iyong Drive. Bukod sa access na iyon, ang tanging natatanggap nito mula sa Google ay ang email address ng iyong account, na itinatago nito sa iyong browser para masabi sa Google kung aling account ang gagamitin sa susunod — hindi ito kailanman ipinapadala sa amin o sa iba. Direktang dumadaan ang mga file sa pagitan ng iyong browser at ng Google — hindi kailanman dumadaan o naiiwan sa anumang server namin — at walang anuman mula sa iyong Drive ang ginagamit para sa advertising o analytics." },
          { t: 'p', html: "Tumatagal nang hanggang isang oras lang ang access na ibinibigay ng Google. Itinatago ito sa lokal na storage ng iyong browser kasama ang email address na iyon, kaya hindi na ito hinihingi ulit kapag ni-reload mo ang page o binuksan ang app sa ibang tab, at kapag nag-expire ito, humihingi ang app ng bago sa Google. Kapag binura mo ang site data sa iyong browser, mabubura ang dalawa. Maaari mong alisin ang access ng KulmanLab anumang oras sa <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">mga setting ng iyong Google Account</a>. Nananatili sa iyong Drive ang mga file na na-save na, kung saan pinamamahalaan o binubura mo ang mga ito gaya ng ibang file." },
          { t: 'p', html: "Ang paggamit at paglilipat ng KulmanLab sa anumang ibang app ng impormasyong natatanggap mula sa mga Google API ay susunod sa <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, kasama ang mga kinakailangan sa Limited Use." },
        ],
      },
      {
        h: 'Walang account, walang personal na data',
        blocks: [
          { t: 'p', html: 'Walang login, walang rehistrasyon, at walang pagkolekta ng email ang KulmanLab. Hindi namin kinokolekta ang iyong pangalan, email address, o anumang iba pang impormasyong makakapagpakilala sa iyo — at wala kaming anumang maibebenta o maibabahagi.' },
        ],
      },
      {
        h: 'Analytics',
        blocks: [
          { t: 'p', html: 'Ang website na ito (kulmanlab.com) at ang app (app.kulmanlab.com) ay gumagamit ng <strong>Google Analytics 4</strong> para mangolekta ng anonymous na istatistika ng paggamit. Sinasabi nito sa amin, halimbawa, kung ilang tao ang bumibisita, aling mga pahina ang binabasa nila, nasaang bansa sila (tinatantiya, hinango mula sa IP address — hindi nag-iimbak ng IP address ang Google Analytics 4), at anong browser at uri ng device ang ginagamit nila.' },
          { t: 'p', html: 'Sa website, nagtatala rin kami ng ilang anonymous na interaction event:' },
          { t: 'ul', items: [
            'mga pag-click sa "Ilunsad ang App" at katulad na mga button,',
            'mga pag-click sa palabas na link (ang patutunguhang address ng link),',
            'kung gaano kalayo ang pag-scroll mo sa pahina, at anong wika ng interface ang ginagamit mo.',
          ] },
          { t: 'p', html: 'Wala sa mga ito ang naglalaman ng nilalaman ng iyong mga drawing, mga pangalan ng file, o anumang ginawa mo sa app. Ang data ng analytics ay pinoproseso ng Google sa ilalim ng <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Patakaran sa Privacy ng Google</a>.' },
          { t: 'p', html: 'Gumagamit din ang dalawa ng <strong>Cloudflare Web Analytics</strong>, mula sa kumpanyang nagho-host sa mga ito, para bilangin ang mga pagbisita at sukatin kung gaano kabilis mag-load ang mga pahina. Hindi ito naglalagay ng cookies at hindi nito kailanman nakikita ang iyong mga drawing. Pinoproseso ang data na ito sa ilalim ng <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Patakaran sa Privacy ng Cloudflare</a>.' },
        ],
      },
      {
        h: "Pag-uulat ng error",
        blocks: [
          { t: 'p', html: "Gumagamit ang app (app.kulmanlab.com) ng <strong>Sentry</strong> para hanapin at ayusin ang mga bug. Kapag may nasira sa app, may ipinapadalang ulat sa Sentry na may mensahe ng error at stack trace, bersyon ng app, address ng website kung saan ito tumatakbo, browser, operating system at uri ng device, at maikling bakas ng sariling mga aksyon ng app bago ang error (halimbawa, kung aling button ang na-click)." },
          { t: 'p', html: "Hindi kasama sa mga ulat ang nilalaman ng iyong mga drowing, pangalan ng file, output ng console, cookies, request header, parameter ng address ng pahina, o anumang personal na impormasyon — naka-configure ang app na huwag kolektahin ang mga ito, at ginagamit lang namin ang Sentry para sa mga error, nang walang performance tracing at walang pag-record ng session. Bawat natatanging error ay iniuulat nang hindi hihigit sa isang beses bawat pagbisita, at hindi hihigit sa sampu bawat pagbisita. Iniimbak ang mga ulat sa mga server ng Sentry sa Estados Unidos at pinoproseso alinsunod sa <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Patakaran sa Privacy ng Sentry</a>. Pinipigilan ng mga content blocker na nagba-block sa sentry.io ang pagpapadala ng mga ulat, at gumagana ang app nang pareho kahit wala ang mga ito." },
        ],
      },
      {
        h: 'Advertising',
        blocks: [
          { t: 'p', html: 'Libre ang app (app.kulmanlab.com) at pinopondohan ito ng mga ad na inihahatid sa pamamagitan ng <strong>Google AdSense</strong>. Hindi nagpapakita ng mga ad ang website na ito (kulmanlab.com).' },
          { t: 'p', html: 'Ang mga third-party vendor, kabilang ang Google, ay gumagamit ng cookies para maghatid ng mga ad batay sa iyong mga nakaraang pagbisita sa site na ito o sa ibang mga website. Ang paggamit ng Google ng advertising cookies ay nagbibigay-daan dito at sa mga partner nito na magpakita sa iyo ng mga ad batay sa iyong mga pagbisita sa app at/o sa iba pang mga site sa Internet. Ang mga ad ay pinipili ng Google — hindi nila kailanman nakikita ang nilalaman ng iyong mga drawing, mga pangalan ng file, o anumang ginawa mo sa app.' },
          { t: 'p', html: 'Maaari mong i-off ang personalized na advertising sa <a href="https://adssettings.google.com" target="_blank" rel="noopener">Mga Setting ng Ad ng Google</a>, o tanggihan ang third-party na advertising cookies nang mas malawak sa <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (o <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> sa Europa). Kung paano ginagamit ng Google ang data mula sa mga site na nagpapakita ng mga ad nito ay inilalarawan sa <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies at lokal na storage',
        blocks: [
          { t: 'p', html: 'Dalawang uri ng cookies ang ginagamit. Ang Google Analytics ay nagtatakda ng <code>_ga</code> at <code>_ga_*</code> sa website at sa app — naglalaman ang mga ito ng random na identifier na nagpapaiba sa mga browser upang ang mga paulit-ulit na pagbisita ay hindi mabilang bilang mga bagong bisita; nag-e-expire ang mga ito pagkatapos ng hanggang dalawang taon at hindi magagamit para makilala ka nang personal. Sa app, ang Google AdSense at ang mga advertising partner nito ay nagtatakda ng karagdagang advertising cookies para maghatid at sumukat ng mga ad, gaya ng inilarawan sa seksyong Advertising sa itaas. Walang cookies ng social media, at ang website mismo ay hindi nagtatakda ng anumang advertising cookies.' },
          { t: 'p', html: "Bukod pa rito, tinatandaan ng website ang iyong napiling wika at iniimbak ng app ang iyong mga drawing at undo history sa lokal na storage ng browser. Hindi kailanman umaalis sa iyong device ang data na ito. Kung gumagamit ka ng Google Drive, itinatago rin ng app sa lokal na storage ang access ng Google at ang email address ng iyong Google account, gaya ng inilarawan sa seksyong Google Drive." },
        ],
      },
      {
        h: 'Ang iyong mga pagpipilian',
        blocks: [
          { t: 'p', html: 'Kung ayaw mong mabilang sa analytics, maaari mong i-block ang mga cookie ng Google Analytics sa iyong browser, gumamit ng content blocker, o i-install ang <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics opt-out add-on</a>. Eksaktong pareho ang paggana ng website at app kahit walang analytics.' },
          { t: 'p', html: 'Para sa advertising, maaari mong i-off ang ad personalization sa <a href="https://adssettings.google.com" target="_blank" rel="noopener">Mga Setting ng Ad ng Google</a> — makikita mo pa rin ang mga ad sa app, ngunit hindi na ang mga ito nakabatay sa iyong mga interes o browsing history.' },
        ],
      },
      {
        h: 'Mga pagbabago sa patakarang ito',
        blocks: [
          { t: 'p', html: 'Kung magbago ang aming mga gawi sa data — halimbawa, kung may idagdag na bagong serbisyo ng third party — ia-update ang pahinang ito at rerebisahin ang petsa sa itaas.' },
        ],
      },
      {
        h: 'Makipag-ugnayan',
        blocks: [
          { t: 'p', html: 'May mga tanong tungkol sa privacy? Magbukas ng issue sa <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> o magtanong sa <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">komunidad sa Reddit</a>.' },
        ],
      },
    ],
  },

  nl: {
    title: 'Privacybeleid — KulmanLab',
    desc: 'Hoe KulmanLab met uw gegevens omgaat: tekeningen blijven op uw apparaat, geen accounts. Google Analytics voor anonieme gebruiksstatistieken; advertenties in de app via Google AdSense.',
    heading: 'Privacybeleid',
    updated: "Laatst bijgewerkt: 22 december 2026",
    summaryHeading: 'De korte versie',
    summary: [
      'Uw tekeningen worden opgeslagen in uw browser en blijven op uw apparaat, tenzij u ervoor kiest ze in uw eigen Google Drive op te slaan. Al uw werk is van u.',
      'Er zijn geen accounts, geen registratie en geen e-mail. Wij weten niet wie u bent.',
      'Wij gebruiken Google Analytics om bezoeken te tellen en te begrijpen welke functies worden gebruikt. Het ziet nooit de inhoud van uw tekeningen. Ook Cloudflare, dat de website en de app host, telt bezoeken, zonder cookies.',
      "De app meldt crashes en fouten aan Sentry zodat ze verholpen kunnen worden. Meldingen bevatten de fout, de browser en de appversie — nooit je tekeningen, bestandsnamen of iets dat jou identificeert.",
      'De app is gratis en wordt gefinancierd door advertenties (Google AdSense). Uw tekeningen worden nooit gebruikt voor reclame, en wij verkopen nooit uw gegevens.',
    ],
    sections: [
      {
        h: 'Uw tekeningen blijven op uw apparaat',
        blocks: [
          { t: 'p', html: "Alles wat u tekent in KulmanLab CAD wordt opgeslagen in de lokale opslag (IndexedDB) van uw browser, op uw eigen apparaat. Tekeningen worden nooit naar een server van ons geüpload — ze verlaten uw apparaat alleen als u ze in uw eigen Google Drive opslaat, zoals hieronder beschreven. Eenmaal geopend blijft de app werken zonder internetverbinding. Er is een verbinding nodig om de app te openen of te herladen en om Google Drive te gebruiken." },
          { t: 'p', html: 'Omdat uw bestanden alleen in uw browser bestaan, heeft u er volledige controle over. U kunt individuele tekeningen verwijderen via het <a href="/nl/docs/commands/file-manager/">Bestanden-paneel</a>, alles in één keer wissen met het commando <a href="/nl/docs/commands/wipestorage/">wipestorage</a>, of de sitegegevens wissen in uw browserinstellingen. Wij kunnen uw bestanden niet voor u benaderen, herstellen of verwijderen — wij hebben ze nooit gehad.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Opslaan in <strong>Google Drive</strong> is optioneel. Als u in Exportbeheer Google Drive kiest, slaat de app die export op in een KulmanLab-map in uw eigen Google Drive. Er wordt niets naar Google Drive gestuurd tenzij u dat kiest, en de eerste keer vraagt Google u om in te loggen en toegang te geven." },
          { t: 'p', html: "<strong>Een tekening delen</strong> slaat haar op in uw KulmanLab-map en zet voor dat ene bestand de Google-instelling \"Iedereen met de link\" aan, zodat iedereen aan wie u de link geeft haar kan openen, zonder Google-account. Bij het openen van de link wordt de tekening uit Google gelezen en wordt een kopie opgeslagen in de eigen browser van degene die haar opent; diens wijzigingen bereiken uw bestand nooit. De link bevat alleen de ID van het bestand, die analytics niet vastlegt. Als u het delen via link uitzet in het venster Delen, of het bestand definitief uit uw Drive verwijdert, werkt de link niet meer." },
          { t: 'p', html: "<strong>Importeren uit Google Drive</strong> opent de eigen bestandskiezer van Google, die alleen DXF- en JSON-bestanden toont. Het bestand dat u kiest wordt één keer naar uw browser gedownload en daar als kopie geopend; de app wijzigt of verwijdert het bestand in uw Drive nooit." },
          { t: 'p', html: "De app vraagt Google alleen om de machtiging <code>drive.file</code>: hij kan alleen de bestanden zien en wijzigen die hij zelf in uw Drive opslaat en de bestanden die u voor hem kiest in de bestandskiezer van Google, nooit iets anders in uw Drive. Naast die toegang ontvangt hij van Google alleen het e-mailadres van uw account, dat hij in uw browser bewaart om Google de volgende keer te laten weten welk account gebruikt moet worden — het wordt nooit naar ons of iemand anders gestuurd. Bestanden gaan rechtstreeks tussen uw browser en Google — ze gaan nooit via een van onze servers en blijven daar nooit staan — en niets uit uw Drive wordt gebruikt voor advertenties of analyses." },
          { t: 'p', html: "De toegang die Google verleent, geldt hooguit een uur. Hij wordt samen met dat e-mailadres in de lokale opslag van uw browser bewaard, zodat het herladen van de pagina of het openen van de app in een ander tabblad er niet opnieuw om vraagt, en als hij verloopt vraagt de app Google om een nieuwe. Het wissen van de sitegegevens in uw browser verwijdert beide. U kunt de toegang van KulmanLab op elk moment intrekken in de <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">instellingen van uw Google-account</a>. Al opgeslagen bestanden blijven in uw Drive staan, waar u ze beheert of verwijdert zoals elk ander bestand." },
          { t: 'p', html: "Het gebruik door KulmanLab van informatie die via Google API's is ontvangen, en de overdracht daarvan naar andere apps, voldoet aan de <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, inclusief de vereisten voor beperkt gebruik (Limited Use)." },
        ],
      },
      {
        h: 'Geen accounts, geen persoonsgegevens',
        blocks: [
          { t: 'p', html: 'KulmanLab heeft geen login, geen registratie en verzamelt geen e-mailadressen. Wij verzamelen uw naam, e-mailadres of andere informatie die u persoonlijk identificeert niet, en wij hebben niets te verkopen of te delen.' },
        ],
      },
      {
        h: 'Analytics',
        blocks: [
          { t: 'p', html: 'Deze website (kulmanlab.com) en de app (app.kulmanlab.com) gebruiken <strong>Google Analytics 4</strong> om anonieme gebruiksstatistieken te verzamelen. Dit vertelt ons bijvoorbeeld hoeveel mensen ons bezoeken, welke pagina\'s ze lezen, in welk land ze zich bevinden (bij benadering, afgeleid van het IP-adres — Google Analytics 4 slaat geen IP-adressen op), en welke browser en apparaattype ze gebruiken.' },
          { t: 'p', html: 'Op de website registreren wij ook enkele anonieme interactiegebeurtenissen:' },
          { t: 'ul', items: [
            'klikken op "App starten" en soortgelijke knoppen,',
            'klikken op uitgaande links (het bestemmingsadres van de link),',
            'hoever u naar beneden scrollt op een pagina, en de interfacetaal die u gebruikt.',
          ] },
          { t: 'p', html: 'Niets hiervan omvat de inhoud van uw tekeningen, bestandsnamen, of iets anders dat u in de app maakt. Analytics-gegevens worden door Google verwerkt onder het <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacybeleid van Google</a>.' },
          { t: 'p', html: "Beide gebruiken ook <strong>Cloudflare Web Analytics</strong>, van het bedrijf dat ze host, om bezoeken te tellen en te meten hoe snel pagina's laden. Het plaatst geen cookies en ziet uw tekeningen nooit. Deze gegevens worden verwerkt volgens het <a href=\"https://www.cloudflare.com/privacypolicy/\" target=\"_blank\" rel=\"noopener\">privacybeleid van Cloudflare</a>." },
        ],
      },
      {
        h: "Foutrapportage",
        blocks: [
          { t: 'p', html: "De app (app.kulmanlab.com) gebruikt <strong>Sentry</strong> om bugs te vinden en te verhelpen. Als er iets in de app misgaat, wordt er een melding naar Sentry gestuurd met de foutmelding en stacktrace, de appversie, het webadres waarop de app draaide, de browser, het besturingssysteem en het apparaattype, en een korte sporenreeks van de eigen acties van de app voorafgaand aan de fout (bijvoorbeeld op welke knop is geklikt)." },
          { t: 'p', html: "Meldingen bevatten niet de inhoud van je tekeningen, bestandsnamen, console-uitvoer, cookies, request-headers, parameters van het paginaadres of andere persoonlijke gegevens — de app is zo geconfigureerd dat ze niet worden verzameld, en we gebruiken Sentry alleen voor fouten, zonder prestatietracering en zonder sessie-opnames. Elke afzonderlijke fout wordt maximaal één keer per bezoek gemeld, en maximaal tien per bezoek. Meldingen worden opgeslagen op de servers van Sentry in de Verenigde Staten en verwerkt volgens het <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">privacybeleid van Sentry</a>. Contentblockers die sentry.io blokkeren voorkomen dat meldingen worden verzonden, en de app werkt zonder deze meldingen hetzelfde." },
        ],
      },
      {
        h: 'Adverteren',
        blocks: [
          { t: 'p', html: 'De app (app.kulmanlab.com) is gratis te gebruiken en wordt gefinancierd door advertenties die via <strong>Google AdSense</strong> worden weergegeven. Deze website (kulmanlab.com) toont geen advertenties.' },
          { t: 'p', html: "Externe leveranciers, waaronder Google, gebruiken cookies om advertenties te tonen op basis van uw eerdere bezoeken aan deze of andere websites. Het gebruik van advertentiecookies door Google stelt Google en zijn partners in staat u advertenties te tonen op basis van uw bezoeken aan de app en/of andere sites op internet. Advertenties worden door Google geselecteerd — ze zien nooit de inhoud van uw tekeningen, bestandsnamen, of iets anders dat u in de app maakt." },
          { t: 'p', html: "U kunt gepersonaliseerde advertenties uitschakelen in de <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">advertentie-instellingen van Google</a>, of breder afzien van externe advertentiecookies via <a href=\"https://www.aboutads.info/choices\" target=\"_blank\" rel=\"noopener\">aboutads.info</a> (of <a href=\"https://www.youronlinechoices.eu\" target=\"_blank\" rel=\"noopener\">youronlinechoices.eu</a> in Europa). Hoe Google gegevens gebruikt van sites die zijn advertenties tonen, wordt beschreven op <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" rel=\"noopener\">policies.google.com/technologies/partner-sites</a>." },
        ],
      },
      {
        h: 'Cookies en lokale opslag',
        blocks: [
          { t: 'p', html: 'Er worden twee soorten cookies gebruikt. Google Analytics plaatst <code>_ga</code> en <code>_ga_*</code> op zowel de website als de app — deze bevatten een willekeurige identificatiecode die browsers onderscheidt, zodat herhaalde bezoeken niet als nieuwe bezoekers worden geteld, verlopen na maximaal twee jaar en kunnen niet worden gebruikt om u persoonlijk te identificeren. In de app plaatsen Google AdSense en zijn advertentiepartners aanvullende advertentiecookies om advertenties te tonen en te meten, zoals beschreven in de sectie Adverteren hierboven. Er zijn geen sociale-mediacookies, en de website zelf plaatst geen advertentiecookies.' },
          { t: 'p', html: "Daarnaast onthoudt de website uw taalvoorkeur en slaat de app uw tekeningen en ongedaanmaakgeschiedenis op in de lokale opslag van de browser. Deze gegevens verlaten nooit uw apparaat. Als u Google Drive gebruikt, bewaart de app daar ook de Google-toegang en het e-mailadres van uw Google-account, zoals beschreven in het onderdeel Google Drive." },
        ],
      },
      {
        h: 'Uw keuzes',
        blocks: [
          { t: 'p', html: 'Als u liever niet meetelt in de statistieken, kunt u de Google Analytics-cookies in uw browser blokkeren, een contentblocker gebruiken, of de <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics-opt-outadd-on</a> installeren. De website en de app werken precies hetzelfde zonder analytics.' },
          { t: 'p', html: 'Voor advertenties kunt u advertentiepersonalisatie uitschakelen in de <a href="https://adssettings.google.com" target="_blank" rel="noopener">advertentie-instellingen van Google</a> — u ziet nog steeds advertenties in de app, maar deze zijn niet gebaseerd op uw interesses of browsegeschiedenis.' },
        ],
      },
      {
        h: 'Wijzigingen in dit beleid',
        blocks: [
          { t: 'p', html: 'Als onze gegevenspraktijken veranderen — bijvoorbeeld als er een nieuwe externe dienst wordt toegevoegd — wordt deze pagina bijgewerkt en de datum bovenaan herzien.' },
        ],
      },
      {
        h: 'Contact',
        blocks: [
          { t: 'p', html: 'Vragen over privacy? Open een issue op <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> of vraag het in de <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit-community</a>.' },
        ],
      },
    ],
  },

  ha: {
    title: 'Manufar Sirri — KulmanLab',
    desc: 'Yadda KulmanLab ke sarrafa bayananka: zanen-zane suna zama a naʼurarka, babu asusu. Google Analytics don ƙididdigar amfani ba tare da bayyana suna ba; tallace-tallace a cikin manhajar ta hanyar Google AdSense.',
    heading: 'Manufar Sirri',
    updated: "An sabunta na ƙarshe: 22 Disamba, 2026",
    summaryHeading: 'Gajeriyar sigar',
    summary: [
      'Ana ajiye zanen-zanenka a burauzarka kuma suna zama a naʼurarka, sai dai idan ka zaɓi ajiye su a Google Drive ɗinka. Dukkan aikinka naka ne.',
      'Babu asusu, babu rijista, kuma babu imel. Ba mu san ko su waye ba.',
      'Muna amfani da Google Analytics don ƙidaya ziyara da fahimtar waɗanne fasaloli ake amfani da su. Ba ya taɓa ganin abin da ke cikin zanenka. Cloudflare, wanda ke ɗaukar nauyin shafin da manhajar, shi ma yana ƙidaya ziyara, ba tare da kukis ba.',
      "Manhajar tana ba Sentry rahoton rushewa da kurakurai domin a gyara su. Rahotannin sun ƙunshi kuskuren, burauza da sigar manhajar — ba za su taɓa ƙunsar zane-zanenka, sunayen fayiloli ko wani abu da ke gane ka ba.",
      'Manhajar kyauta ce kuma tallace-tallace (Google AdSense) ke tallafa mata. Ba a taɓa amfani da zanen-zanenka don talla ba, kuma ba mu taɓa sayar da bayananka ba.',
    ],
    sections: [
      {
        h: 'Zanen-zanenka suna zama a naʼurarka',
        blocks: [
          { t: 'p', html: 'Duk abin da ka zana a KulmanLab CAD ana ajiye shi a ajiyar gida ta burauzarka (IndexedDB) a naʼurarka. Ba a taɓa loda zanen-zane zuwa wani uwar garkenmu ba — suna barin naʼurarka ne kawai idan ka ajiye su a Google Drive ɗinka, kamar yadda aka bayyana a ƙasa. Da zarar an buɗe ta, manhajar tana ci gaba da aiki ba tare da haɗin intanet ba. Kana buƙatar haɗi don buɗe ta ko sake loda ta, da kuma amfani da Google Drive.' },
          { t: 'p', html: 'Tunda fayilolinka suna wanzuwa a burauzarka kaɗai, kana da cikakken iko a kansu. Za ka iya share zanen-zane guda ɗaya daga <a href="/ha/docs/commands/file-manager/">panel na Files</a>, share komai lokaci guda da umarnin <a href="/ha/docs/commands/wipestorage/">wipestorage</a>, ko share bayanan shafi a saitunan burauzarka. Ba za mu iya shiga, mayar da su, ko share fayilolinka a madadinka ba — ba mu taɓa samun su ba.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Ajiye a <strong>Google Drive</strong> zaɓi ne. Idan ka zaɓi Google Drive a Manajan Fitarwa, manhajar tana ajiye wannan fitarwar a babban fayil na KulmanLab a Google Drive ɗinka. Ba a aika komai zuwa Google Drive sai idan ka zaɓa, kuma a karon farko Google zai nemi ka shiga ka kuma ba da izinin shiga." },
          { t: 'p', html: "<strong>Raba zane</strong> yana ajiye shi a babban fayil ɗinka na KulmanLab kuma yana kunna saitin Google na \"Duk wanda ke da hanyar haɗin\" ga wannan fayil ɗin kaɗai, don duk wanda ka ba hanyar haɗin ya iya buɗe shi ba tare da asusun Google ba. Idan aka buɗe hanyar haɗin, ana karanta zanen daga Google kuma ana ajiye kwafinsa a burauzar wanda ya buɗe shi; canje-canjensa ba sa taɓa isa fayil ɗinka. Hanyar haɗin tana ɗauke da ID na fayil ɗin kawai, wanda bincike ba ya rubutawa. Kashe raba hanyar haɗi a tagar Raba, ko goge fayil ɗin dindindin daga Drive ɗinka, yana sa hanyar haɗin ta daina aiki." },
          { t: 'p', html: "<strong>Shigo daga Google Drive</strong> yana buɗe mai zaɓar fayil na Google kansa, wanda ke nuna fayilolin DXF da JSON kawai. Ana sauke fayil ɗin da ka zaɓa sau ɗaya zuwa burauzarka kuma a buɗe shi a can a matsayin kwafi; manhajar ba ta taɓa canza ko goge fayil ɗin da ke Drive ɗinka ba." },
          { t: 'p', html: "Manhajar tana neman izinin <code>drive.file</code> kawai daga Google: tana iya gani da canza fayilolin da ita kanta ta ajiye a Drive ɗinka da fayilolin da ka zaɓa mata a mai zaɓar fayil na Google kawai, ba ta taɓa wani abu dabam a Drive ɗinka ba. Ban da wannan izinin, tana karɓar adireshin imel na asusunka kawai daga Google, wanda take ajiye a burauzarka don ta gaya wa Google wane asusu za a yi amfani da shi a gaba — ba a taɓa aika shi gare mu ko ga wani ba. Fayiloli suna tafiya kai tsaye tsakanin burauzarka da Google — ba sa taɓa wucewa ta kowace sabar mu ko zama a kanta — kuma babu wani abu daga Drive ɗinka da ake amfani da shi don talla ko bincike." },
          { t: 'p', html: "Izinin da Google ke bayarwa yana aiki na tsawon awa ɗaya a mafi yawa. Ana ajiye shi a ajiyar gida ta burauzarka tare da wannan adireshin imel, don haka sake loda shafin ko buɗe manhajar a wani shafi ba sa sake nemansa, kuma idan lokacinsa ya ƙare manhajar tana neman sabo daga Google. Share bayanan shafin a burauzarka yana cire su duka biyun. Kana iya cire izinin KulmanLab a kowane lokaci a <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">saitunan Asusun Google ɗinka</a>. Fayilolin da aka riga aka ajiye suna nan a Drive ɗinka, inda kake sarrafa su ko goge su kamar kowane fayil." },
          { t: 'p', html: "Amfanin KulmanLab da bayanan da aka karɓa daga API na Google da kuma tura su zuwa wata manhaja za su bi <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, har da ƙaʼidodin Ƙayyadadden Amfani (Limited Use)." },
        ],
      },
      {
        h: 'Babu asusu, babu bayanan sirri',
        blocks: [
          { t: 'p', html: 'KulmanLab ba shi da shiga, rijista, ko tattara imel. Ba mu tattara sunanka, adireshin imel, ko wani bayani da ke gano ka a matsayin mutum, kuma ba mu da wani abu da za mu sayar ko raba.' },
        ],
      },
      {
        h: 'Analytics',
        blocks: [
          { t: 'p', html: 'Wannan shafin (kulmanlab.com) da manhajar (app.kulmanlab.com) suna amfani da <strong>Google Analytics 4</strong> don tattara ƙididdigar amfani ba tare da bayyana suna ba. Wannan yana gaya mana abubuwa kamar yawan mutanen da suke ziyara, waɗanne shafuka suke karantawa, a wace ƙasa suke (kimantawa, daga adireshin IP — Google Analytics 4 ba ya ajiye adireshin IP), da irin burauza da naʼurar da suke amfani da su.' },
          { t: 'p', html: 'A shafin, muna kuma rikodin wasu abubuwan hulɗa ba tare da bayyana suna ba:' },
          { t: 'ul', items: [
            'danna "Buɗe Manhaja" da irin waɗannan maɓallai,',
            'danna hanyoyin haɗi na waje (adireshin da hanyar haɗin ke kaiwa),',
            'har wace zurfi kake scroll a shafi, da harshen interface da kake amfani da shi.',
          ] },
          { t: 'p', html: 'Babu ɗayan waɗannan da ya haɗa da abin da ke cikin zanenka, sunayen fayiloli, ko wani abu da ka ƙirƙira a manhajar. Google ce ke sarrafa bayanan Analytics a ƙarƙashin <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Manufar Sirri ta Google</a>.' },
          { t: 'p', html: 'Dukansu kuma suna amfani da <strong>Cloudflare Web Analytics</strong>, na kamfanin da ke ɗaukar nauyinsu, don ƙidaya ziyara da auna saurin loda shafuka. Ba ya sanya kukis kuma ba ya taɓa ganin zanen-zanenka. Ana sarrafa waɗannan bayanai ƙarƙashin <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Manufar Sirri ta Cloudflare</a>.' },
        ],
      },
      {
        h: "Bayar da rahoton kurakurai",
        blocks: [
          { t: 'p', html: "Manhajar (app.kulmanlab.com) tana amfani da <strong>Sentry</strong> don gano da gyara kurakurai. Idan wani abu ya lalace a cikin manhajar, ana aika rahoto zuwa Sentry mai ɗauke da saƙon kuskure da stack trace, sigar manhajar, adireshin gidan yanar gizon da take gudana a kai, burauza, tsarin aiki da nau'in na'ura, da taƙaitaccen jerin ayyukan manhajar kafin kuskuren (misali wane maɓalli aka danna)." },
          { t: 'p', html: "Rahotanni ba su ƙunshi abubuwan zane-zanenka, sunayen fayiloli, fitowar console, kukis, kan buƙata, sigogin adireshin shafi ko wani bayanan sirri ba — an saita manhajar kada ta tattara su, kuma muna amfani da Sentry don kurakurai kawai, ba tare da bin diddigin aiki ko rikodin zama ba. Ana ba da rahoton kowane kuskure daban sau ɗaya a mafi yawa a kowace ziyara, da goma a mafi yawa a kowace ziyara. Ana adana rahotanni a sabar Sentry a Amurka kuma ana sarrafa su bisa <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Manufar Sirri ta Sentry</a>. Masu toshe abun ciki da ke toshe sentry.io suna hana aika rahotanni, kuma manhajar tana aiki iri ɗaya ba tare da su ba." },
        ],
      },
      {
        h: 'Talla',
        blocks: [
          { t: 'p', html: 'Manhajar (app.kulmanlab.com) kyauta ce a yi amfani da ita kuma tallace-tallace da ake bayarwa ta hanyar <strong>Google AdSense</strong> ke tallafa mata. Wannan shafin (kulmanlab.com) ba ya nuna tallace-tallace.' },
          { t: 'p', html: "Kamfanoni na waje, ciki har da Google, suna amfani da cookies don bayar da tallace-tallace bisa ziyarorinka na baya zuwa wannan ko wasu shafuka. Amfanin Google da cookies na talla yana ba shi da abokan hulɗarsa damar nuna maka tallace-tallace bisa ziyarorinka zuwa manhajar da/ko wasu shafuka a Intanet. Google ce ke zaɓen tallace-tallace — ba sa taɓa ganin abin da ke cikin zanenka, sunayen fayiloli, ko wani abu da ka ƙirƙira a manhajar." },
          { t: 'p', html: 'Za ka iya fita daga tallace-tallace na keɓance a <a href="https://adssettings.google.com" target="_blank" rel="noopener">Saitunan Tallace-tallace na Google</a>, ko fita daga cookies na talla na kamfanoni na waje gaba ɗaya a <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (ko <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> a Turai). Yadda Google ke amfani da bayanai daga shafukan da ke nuna tallace-tallacenta an bayyana su a <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies da ajiyar gida',
        blocks: [
          { t: 'p', html: 'Ana amfani da nauʼukan cookies guda biyu. Google Analytics tana saita <code>_ga</code> da <code>_ga_*</code> a shafin da kuma manhajar — suna ɗauke da alamar bazuwar da ke bambanta burauza domin kada a ƙidaya ziyara maimaitawa a matsayin sabbin baƙi, suna ƙarewa bayan har shekaru biyu, kuma ba za a iya amfani da su don gane ka a matsayin mutum ba. A manhajar, Google AdSense da abokan hulɗarta na talla suna saita ƙarin cookies na talla don bayarwa da auna tallace-tallace, kamar yadda aka bayyana a sashin Talla a sama. Babu cookies na kafofin sada zumunta, kuma shafin da kansa ba ya saita cookies na talla.' },
          { t: 'p', html: "Bugu da ƙari, shafin yana tuna zaɓin harshenka kuma manhajar tana ajiye zanen-zanenka da tarihin undo a ajiyar gida ta burauza. Wannan bayanin ba ya taɓa barin naʼurarka. Idan kana amfani da Google Drive, manhajar kuma tana ajiye izinin Google da adireshin imel na asusunka na Google a ajiyar gida, kamar yadda aka bayyana a sashen Google Drive." },
        ],
      },
      {
        h: 'Zaɓinka',
        blocks: [
          { t: 'p', html: 'Idan ba ka son a ƙidaya ka a analytics, za ka iya toshe cookies na Google Analytics a burauzarka, yi amfani da content blocker, ko shigar da <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">ƙarin na fita daga Google Analytics</a>. Shafin da manhajar suna aiki daidai iri ɗaya ba tare da analytics ba.' },
          { t: 'p', html: "Don talla, za ka iya kashe keɓance talla a <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">Saitunan Talla na Google</a> — har yanzu za ka ga tallace-tallace a manhajar, amma ba za su dogara da abubuwan da kake shaʼawa ko tarihin bincikenka ba." },
        ],
      },
      {
        h: 'Canje-canje ga wannan manufar',
        blocks: [
          { t: 'p', html: 'Idan ayyukan bayananmu suka canza — misali, idan an ƙara sabon aikin kamfani na waje — za a sabunta wannan shafin kuma a sake kwanan wata a sama.' },
        ],
      },
      {
        h: 'Tuntuɓi mu',
        blocks: [
          { t: 'p', html: 'Tambayoyi game da sirri? Buɗe issue a <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> ko tambaya a <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">alʼummar Reddit</a>.' },
        ],
      },
    ],
  },

  no: {
    title: 'Personvernerklæring — KulmanLab',
    desc: 'Hvordan KulmanLab håndterer dataene dine: tegninger forblir på enheten din, ingen kontoer. Google Analytics for anonyme bruksmålinger; annonser i appen via Google AdSense.',
    heading: 'Personvernerklæring',
    updated: "Sist oppdatert: 22. desember 2026",
    summaryHeading: 'Kortversjonen',
    summary: [
      'Tegningene dine lagres i nettleseren din og blir på enheten din, med mindre du selv velger å lagre dem i din egen Google Disk. Alt arbeidet ditt tilhører deg.',
      'Det finnes ingen kontoer, ingen registrering og ingen e-post. Vi vet ikke hvem du er.',
      'Vi bruker Google Analytics til å telle besøk og forstå hvilke funksjoner som brukes. Den ser aldri tegneinnholdet ditt. Cloudflare, som drifter nettstedet og appen, teller også besøk, uten informasjonskapsler.',
      "Appen rapporterer krasj og feil til Sentry slik at de kan rettes. Rapportene inneholder feilen, nettleseren og appversjonen — aldri tegningene dine, filnavn eller noe som identifiserer deg.",
      'Appen er gratis og finansiert av annonser (Google AdSense). Tegningene dine brukes aldri til reklame, og vi selger aldri dataene dine.',
    ],
    sections: [
      {
        h: 'Tegningene dine forblir på enheten din',
        blocks: [
          { t: 'p', html: 'Alt du tegner i KulmanLab CAD lagres i nettleserens lokale lagring (IndexedDB) på din egen enhet. Tegninger lastes aldri opp til noen av våre servere — de forlater enheten din bare hvis du lagrer dem i din egen Google Disk, som beskrevet nedenfor. Når appen først er åpen, fortsetter den å fungere uten internettforbindelse. Du trenger en forbindelse for å åpne eller laste den på nytt, og for å bruke Google Drive.' },
          { t: 'p', html: 'Fordi filene dine kun finnes i nettleseren din, har du full kontroll over dem. Du kan slette individuelle tegninger fra <a href="/no/docs/commands/file-manager/">Files-panelet</a>, slette alt på én gang med <a href="/no/docs/commands/wipestorage/">wipestorage</a>-kommandoen, eller tømme nettstedsdataene i nettleserinnstillingene dine. Vi kan ikke få tilgang til, gjenopprette eller slette filene dine for deg — vi har dem aldri.' },
        ],
      },
      {
        h: "Google Disk",
        blocks: [
          { t: 'p', html: "Lagring i <strong>Google Disk</strong> er valgfritt. Hvis du velger Google Disk i eksportbehandleren, lagrer appen eksporten i en KulmanLab-mappe i din egen Google Disk. Ingenting sendes til Google Disk med mindre du velger det, og første gang ber Google deg logge inn og gi tilgang." },
          { t: 'p', html: "<strong>Å dele en tegning</strong> lagrer den i KulmanLab-mappen din og slår på Googles innstilling «Alle som har linken» for akkurat den filen, slik at alle du gir linken til, kan åpne den uten Google-konto. Når linken åpnes, leses tegningen fra Google og en kopi lagres i nettleseren til den som åpner den; vedkommendes endringer når aldri filen din. Linken inneholder bare filens ID, som analysen ikke registrerer. Hvis du slår av linkdeling i Del-vinduet, eller sletter filen permanent fra Google Disk, slutter linken å virke." },
          { t: 'p', html: "<strong>Import fra Google Disk</strong> åpner Googles egen filvelger, som bare viser DXF- og JSON-filer. Filen du velger, lastes ned én gang til nettleseren din og åpnes der som en kopi; appen endrer eller sletter aldri filen i Google Disk." },
          { t: 'p', html: "Appen ber Google bare om tillatelsen <code>drive.file</code>: den kan bare se og endre filene den selv lagrer i Google Disk, og filene du velger for den i Googles filvelger, aldri noe annet i Google Disk. Utenom denne tilgangen får den fra Google bare e-postadressen til kontoen din, som den oppbevarer i nettleseren for å fortelle Google hvilken konto som skal brukes neste gang — den sendes aldri til oss eller noen andre. Filer går direkte mellom nettleseren din og Google — de går aldri via og blir aldri liggende på noen av våre servere — og ingenting fra Google Disk brukes til reklame eller analyse." },
          { t: 'p', html: "Tilgangen Google gir, varer i høyst én time. Den lagres i nettleserens lokale lagring sammen med den e-postadressen, så du blir ikke spurt igjen når du laster inn siden på nytt eller åpner appen i en annen fane, og når den utløper, ber appen Google om en ny. Hvis du sletter nettstedsdataene i nettleseren, fjernes begge. Du kan når som helst fjerne KulmanLabs tilgang i <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">innstillingene for Google-kontoen din</a>. Filer som allerede er lagret, blir liggende i Google Disk, der du administrerer eller sletter dem som alle andre filer." },
          { t: 'p', html: "KulmanLabs bruk og overføring til andre apper av informasjon mottatt fra Googles API-er vil følge <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, inkludert kravene om begrenset bruk (Limited Use)." },
        ],
      },
      {
        h: 'Ingen kontoer, ingen personopplysninger',
        blocks: [
          { t: 'p', html: 'KulmanLab har ingen innlogging, ingen registrering og ingen innsamling av e-post. Vi samler ikke inn navnet ditt, e-postadressen din eller annen informasjon som identifiserer deg personlig, og vi har ingenting å selge eller dele.' },
        ],
      },
      {
        h: 'Analyse',
        blocks: [
          { t: 'p', html: 'Dette nettstedet (kulmanlab.com) og appen (app.kulmanlab.com) bruker <strong>Google Analytics 4</strong> til å samle inn anonyme bruksmålinger. Dette forteller oss ting som hvor mange som besøker, hvilke sider de leser, hvilket land de befinner seg i (omtrentlig, utledet fra IP-adressen — Google Analytics 4 lagrer ikke IP-adresser), og hvilken nettleser og enhetstype de bruker.' },
          { t: 'p', html: 'På nettstedet registrerer vi også noen få anonyme interaksjonshendelser:' },
          { t: 'ul', items: [
            'klikk på "Launch App" og lignende knapper,',
            'klikk på utgående lenker (destinasjonsadressen til lenken),',
            'hvor langt ned på en side du ruller, og grensesnittspråket du bruker.',
          ] },
          { t: 'p', html: 'Ingenting av dette inkluderer tegneinnholdet ditt, filnavn, eller noe du oppretter i appen. Analysedata behandles av Google i henhold til <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Googles personvernerklæring</a>.' },
          { t: 'p', html: 'Begge bruker også <strong>Cloudflare Web Analytics</strong>, fra selskapet som drifter dem, til å telle besøk og måle hvor raskt sidene lastes. Tjenesten setter ingen informasjonskapsler og ser aldri tegningene dine. Disse dataene behandles i henhold til <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflares personvernerklæring</a>.' },
        ],
      },
      {
        h: "Feilrapportering",
        blocks: [
          { t: 'p', html: "Appen (app.kulmanlab.com) bruker <strong>Sentry</strong> for å finne og rette feil. Når noe i appen går i stykker, sendes en rapport til Sentry med feilmeldingen og stakksporet, appversjonen, adressen til nettstedet den kjørte på, nettleser, operativsystem og enhetstype, og et kort spor av appens egne handlinger før feilen (for eksempel hvilken knapp som ble klikket)." },
          { t: 'p', html: "Rapportene inneholder ikke innholdet i tegningene dine, filnavn, konsollutdata, informasjonskapsler, forespørselshoder, parametere i sideadressen eller personopplysninger — appen er konfigurert til å ikke samle dem inn, og vi bruker Sentry kun til feil, uten ytelsessporing og uten øktopptak. Hver enkelt feil rapporteres høyst én gang per besøk, og høyst ti per besøk. Rapportene lagres på Sentrys servere i USA og behandles i samsvar med <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentrys personvernerklæring</a>. Innholdsblokkere som blokkerer sentry.io hindrer at rapporter sendes, og appen fungerer likt uten dem." },
        ],
      },
      {
        h: 'Annonsering',
        blocks: [
          { t: 'p', html: 'Appen (app.kulmanlab.com) er gratis å bruke og finansieres av annonser levert gjennom <strong>Google AdSense</strong>. Dette nettstedet (kulmanlab.com) viser ikke annonser.' },
          { t: 'p', html: 'Tredjepartsleverandører, inkludert Google, bruker informasjonskapsler til å vise annonser basert på tidligere besøk du har gjort på dette eller andre nettsteder. Googles bruk av annonseinformasjonskapsler gjør det mulig for det og partnerne dets å vise deg annonser basert på besøkene dine i appen og/eller andre nettsteder på internett. Annonser velges av Google — de ser aldri tegneinnholdet ditt, filnavn, eller noe du oppretter i appen.' },
          { t: 'p', html: 'Du kan velge bort personlig tilpasset annonsering i Googles <a href="https://adssettings.google.com" target="_blank" rel="noopener">annonseinnstillinger</a>, eller velge bort tredjeparts annonseinformasjonskapsler mer generelt på <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (eller <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> i Europa). Hvordan Google bruker data fra nettsteder som viser annonsene sine, er beskrevet på <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Informasjonskapsler og lokal lagring',
        blocks: [
          { t: 'p', html: 'To typer informasjonskapsler brukes. Google Analytics setter <code>_ga</code> og <code>_ga_*</code> både på nettstedet og i appen — de inneholder en tilfeldig identifikator som skiller nettlesere fra hverandre, slik at gjentatte besøk ikke telles som nye besøkende, utløper etter opptil to år, og kan ikke brukes til å identifisere deg personlig. I appen setter Google AdSense og annonsepartnerne dets ytterligere annonseinformasjonskapsler for å vise og måle annonser, som beskrevet i Annonsering-delen ovenfor. Det finnes ingen informasjonskapsler for sosiale medier, og nettstedet selv setter ingen annonseinformasjonskapsler.' },
          { t: 'p', html: "I tillegg husker nettstedet språkpreferansen din, og appen lagrer tegningene dine og angre-historikken i nettleserens lokale lagring. Disse dataene forlater aldri enheten din. Hvis du bruker Google Disk, lagrer appen også Googles tilgang og e-postadressen til Google-kontoen din i lokal lagring, slik det er beskrevet i delen Google Disk." },
        ],
      },
      {
        h: 'Dine valg',
        blocks: [
          { t: 'p', html: 'Hvis du foretrekker å ikke bli talt i analyser, kan du blokkere Google Analytics-informasjonskapslene i nettleseren din, bruke en innholdsblokkerer, eller installere <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics-reservasjonstillegget</a>. Nettstedet og appen fungerer akkurat likt uten analyse.' },
          { t: 'p', html: 'For annonsering kan du slå av annonsepersonalisering i <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Ads-innstillinger</a> — du vil fortsatt se annonser i appen, men de vil ikke være basert på interessene eller nettleserhistorikken din.' },
        ],
      },
      {
        h: 'Endringer i denne erklæringen',
        blocks: [
          { t: 'p', html: 'Hvis dataspraksisene våre endres — for eksempel hvis en ny tredjepartstjeneste legges til — vil denne siden oppdateres og datoen øverst revideres.' },
        ],
      },
      {
        h: 'Kontakt',
        blocks: [
          { t: 'p', html: 'Spørsmål om personvern? Åpne en issue på <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> eller spør i <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit-fellesskapet</a>.' },
        ],
      },
    ],
  },

  da: {
    title: 'Privatlivspolitik — KulmanLab',
    desc: 'Sådan håndterer KulmanLab dine data: tegninger forbliver på din enhed, ingen konti. Google Analytics til anonyme brugsmålinger; reklamer i appen via Google AdSense.',
    heading: 'Privatlivspolitik',
    updated: "Sidst opdateret: 22. december 2026",
    summaryHeading: 'Den korte version',
    summary: [
      'Dine tegninger gemmes i din browser og bliver på din enhed, medmindre du selv vælger at gemme dem i dit eget Google Drev. Alt dit arbejde tilhører dig.',
      'Der er ingen konti, ingen tilmelding og ingen e-mail. Vi ved ikke, hvem du er.',
      'Vi bruger Google Analytics til at tælle besøg og forstå, hvilke funktioner der bruges. Det ser aldrig dit tegneindhold. Cloudflare, som hoster hjemmesiden og appen, tæller også besøg, uden cookies.',
      "Appen rapporterer nedbrud og fejl til Sentry, så de kan rettes. Rapporterne indeholder fejlen, browseren og appversionen — aldrig dine tegninger, filnavne eller noget, der identificerer dig.",
      'Appen er gratis og finansieret af reklamer (Google AdSense). Dine tegninger bruges aldrig til reklame, og vi sælger aldrig dine data.',
    ],
    sections: [
      {
        h: 'Dine tegninger forbliver på din enhed',
        blocks: [
          { t: 'p', html: 'Alt du tegner i KulmanLab CAD gemmes i din browsers lokale lagring (IndexedDB) på din egen enhed. Tegninger uploades aldrig til nogen af vores servere — de forlader kun din enhed, hvis du gemmer dem i dit eget Google Drev, som beskrevet nedenfor. Når appen først er åben, fortsætter den med at fungere uden internetforbindelse. Du skal bruge en forbindelse for at åbne eller genindlæse den og for at bruge Google Drive.' },
          { t: 'p', html: 'Fordi dine filer kun findes i din browser, har du fuld kontrol over dem. Du kan slette individuelle tegninger fra <a href="/da/docs/commands/file-manager/">Files-panelet</a>, slette alt på én gang med <a href="/da/docs/commands/wipestorage/">wipestorage</a>-kommandoen, eller rydde webstedsdataene i dine browserindstillinger. Vi kan ikke tilgå, gendanne eller slette dine filer for dig — vi har dem aldrig.' },
        ],
      },
      {
        h: "Google Drev",
        blocks: [
          { t: 'p', html: "Det er valgfrit at gemme i <strong>Google Drev</strong>. Hvis du vælger Google Drev i eksportstyringen, gemmer appen eksporten i en KulmanLab-mappe i dit eget Google Drev. Intet sendes til Google Drev, medmindre du vælger det, og første gang beder Google dig om at logge ind og give adgang." },
          { t: 'p', html: "<strong>Når du deler en tegning</strong>, gemmes den i din KulmanLab-mappe, og Googles indstilling \"Alle med linket\" slås til for netop den fil, så alle, du giver linket, kan åbne den uden en Google-konto. Når linket åbnes, læses tegningen fra Google, og en kopi gemmes i den åbnende persons egen browser; vedkommendes ændringer når aldrig din fil. Linket indeholder kun filens ID, som analysen ikke registrerer. Hvis du slår linkdeling fra i vinduet Del, eller sletter filen permanent fra dit Google Drev, holder linket op med at virke." },
          { t: 'p', html: "<strong>Import fra Google Drev</strong> åbner Googles egen filvælger, som kun viser DXF- og JSON-filer. Den fil, du vælger, downloades én gang til din browser og åbnes der som en kopi; appen ændrer eller sletter aldrig filen i dit Google Drev." },
          { t: 'p', html: "Appen beder kun Google om tilladelsen <code>drive.file</code>: den kan kun se og ændre de filer, den selv gemmer i dit Google Drev, og de filer, du vælger til den i Googles filvælger, aldrig noget andet i dit Drev. Ud over den adgang modtager den kun din kontos e-mailadresse fra Google, som den gemmer i din browser for at fortælle Google, hvilken konto der skal bruges næste gang — den sendes aldrig til os eller nogen anden. Filer går direkte mellem din browser og Google — de går aldrig via og bliver aldrig liggende på nogen af vores servere — og intet fra dit Drev bruges til reklame eller analyse." },
          { t: 'p', html: "Den adgang, Google giver, gælder i højst en time. Den gemmes i browserens lokale lagring sammen med den e-mailadresse, så du ikke bliver spurgt igen, når du genindlæser siden eller åbner appen i en anden fane, og når den udløber, beder appen Google om en ny. Hvis du rydder webstedsdataene i din browser, fjernes begge dele. Du kan til enhver tid fjerne KulmanLabs adgang i <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">indstillingerne for din Google-konto</a>. Filer, der allerede er gemt, bliver i dit Google Drev, hvor du administrerer eller sletter dem som alle andre filer." },
          { t: 'p', html: "KulmanLabs brug og overførsel til andre apps af oplysninger modtaget fra Googles API'er vil overholde <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, herunder kravene om begrænset brug (Limited Use)." },
        ],
      },
      {
        h: 'Ingen konti, ingen personoplysninger',
        blocks: [
          { t: 'p', html: 'KulmanLab har ingen login, ingen registrering og ingen indsamling af e-mail. Vi indsamler ikke dit navn, din e-mailadresse eller anden information, der identificerer dig personligt, og vi har intet at sælge eller dele.' },
        ],
      },
      {
        h: 'Analyse',
        blocks: [
          { t: 'p', html: 'Denne hjemmeside (kulmanlab.com) og appen (app.kulmanlab.com) bruger <strong>Google Analytics 4</strong> til at indsamle anonyme brugsmålinger. Dette fortæller os ting som, hvor mange der besøger, hvilke sider de læser, hvilket land de er i (omtrentligt, udledt fra IP-adressen — Google Analytics 4 gemmer ikke IP-adresser), og hvilken browser og enhedstype de bruger.' },
          { t: 'p', html: 'På hjemmesiden registrerer vi også nogle få anonyme interaktionshændelser:' },
          { t: 'ul', items: [
            'klik på "Launch App" og lignende knapper,',
            'klik på udgående links (linkets destinationsadresse),',
            'hvor langt ned på en side du scroller, og det grænsefladesprog du bruger.',
          ] },
          { t: 'p', html: 'Intet af dette inkluderer dit tegneindhold, filnavne eller noget, du opretter i appen. Analysedata behandles af Google under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Googles privatlivspolitik</a>.' },
          { t: 'p', html: 'Begge bruger også <strong>Cloudflare Web Analytics</strong>, fra virksomheden der hoster dem, til at tælle besøg og måle, hvor hurtigt siderne indlæses. Tjenesten sætter ingen cookies og ser aldrig dine tegninger. Disse data behandles i henhold til <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflares privatlivspolitik</a>.' },
        ],
      },
      {
        h: "Fejlrapportering",
        blocks: [
          { t: 'p', html: "Appen (app.kulmanlab.com) bruger <strong>Sentry</strong> til at finde og rette fejl. Når noget i appen går i stykker, sendes en rapport til Sentry med fejlmeddelelsen og stakssporet, appversionen, adressen på det websted, den kørte på, browser, operativsystem og enhedstype samt et kort spor af appens egne handlinger før fejlen (for eksempel hvilken knap der blev klikket på)." },
          { t: 'p', html: "Rapporterne indeholder ikke indholdet af dine tegninger, filnavne, konsoloutput, cookies, anmodningshoveder, parametre i sideadressen eller nogen personlige oplysninger — appen er konfigureret til ikke at indsamle dem, og vi bruger kun Sentry til fejl, uden ydelsessporing og uden sessionsoptagelse. Hver enkelt fejl rapporteres højst én gang pr. besøg og højst ti pr. besøg. Rapporterne gemmes på Sentrys servere i USA og behandles i overensstemmelse med <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentrys privatlivspolitik</a>. Indholdsblokkere, der blokerer sentry.io, forhindrer rapporter i at blive sendt, og appen fungerer på samme måde uden dem." },
        ],
      },
      {
        h: 'Reklame',
        blocks: [
          { t: 'p', html: 'Appen (app.kulmanlab.com) er gratis at bruge og finansieres af reklamer leveret gennem <strong>Google AdSense</strong>. Denne hjemmeside (kulmanlab.com) viser ikke reklamer.' },
          { t: 'p', html: 'Tredjepartsleverandører, inklusive Google, bruger cookies til at vise reklamer baseret på dine tidligere besøg på denne eller andre hjemmesider. Googles brug af reklamecookies gør det muligt for den og dens partnere at vise dig reklamer baseret på dine besøg i appen og/eller andre hjemmesider på internettet. Reklamer vælges af Google — de ser aldrig dit tegneindhold, filnavne eller noget, du opretter i appen.' },
          { t: 'p', html: 'Du kan fravælge personaliseret reklame i Googles <a href="https://adssettings.google.com" target="_blank" rel="noopener">Annonceindstillinger</a>, eller fravælge tredjeparts reklamecookies mere bredt på <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (eller <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> i Europa). Hvordan Google bruger data fra hjemmesider, der viser dens reklamer, er beskrevet på <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies og lokal lagring',
        blocks: [
          { t: 'p', html: 'Der bruges to typer cookies. Google Analytics sætter <code>_ga</code> og <code>_ga_*</code> på både hjemmesiden og appen — de indeholder en tilfældig identifikator, der skelner browsere fra hinanden, så gentagne besøg ikke tælles som nye besøgende, udløber efter op til to år, og kan ikke bruges til at identificere dig personligt. I appen sætter Google AdSense og dets reklamepartnere yderligere reklamecookies for at vise og måle reklamer, som beskrevet i Reklame-afsnittet ovenfor. Der er ingen sociale medie-cookies, og hjemmesiden selv sætter ingen reklamecookies.' },
          { t: 'p', html: "Derudover husker hjemmesiden din sprogpræference, og appen gemmer dine tegninger og fortryd-historik i browserens lokale lagring. Disse data forlader aldrig din enhed. Hvis du bruger Google Drev, gemmer appen også Googles adgang og din Google-kontos e-mailadresse i lokal lagring, som beskrevet i afsnittet Google Drev." },
        ],
      },
      {
        h: 'Dine valg',
        blocks: [
          { t: 'p', html: 'Hvis du foretrækker ikke at blive talt med i analyse, kan du blokere Google Analytics-cookies i din browser, bruge en indholdsblokering, eller installere <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics-fravælgelsestilføjelsen</a>. Hjemmesiden og appen fungerer nøjagtigt det samme uden analyse.' },
          { t: 'p', html: 'For reklame kan du slå annoncepersonalisering fra i <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Ads-indstillinger</a> — du vil stadig se reklamer i appen, men de vil ikke være baseret på dine interesser eller browserhistorik.' },
        ],
      },
      {
        h: 'Ændringer til denne politik',
        blocks: [
          { t: 'p', html: 'Hvis vores datapraksisser ændres — for eksempel hvis en ny tredjepartstjeneste tilføjes — vil denne side blive opdateret, og datoen øverst revideret.' },
        ],
      },
      {
        h: 'Kontakt',
        blocks: [
          { t: 'p', html: 'Spørgsmål om privatliv? Åbn en issue på <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> eller spørg i <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit-fællesskabet</a>.' },
        ],
      },
    ],
  },

  fi: {
    title: 'Tietosuojakäytäntö — KulmanLab',
    desc: 'Miten KulmanLab käsittelee tietojasi: piirustukset pysyvät laitteellasi, ei tilejä. Google Analytics anonyymiin käyttötilastointiin; mainoksia sovelluksessa Google AdSensen kautta.',
    heading: 'Tietosuojakäytäntö',
    updated: "Viimeksi päivitetty: 22. joulukuuta 2026",
    summaryHeading: 'Lyhyt versio',
    summary: [
      'Piirustuksesi tallennetaan selaimeesi ja pysyvät laitteellasi, ellet itse valitse niiden tallentamista omaan Google Driveesi. Kaikki työsi kuuluu sinulle.',
      'Tilejä, rekisteröitymistä tai sähköpostia ei ole. Emme tiedä, kuka olet.',
      'Käytämme Google Analyticsia laskeaksemme vierailuja ja ymmärtääksemme mitä ominaisuuksia käytetään. Se ei koskaan näe piirustussisältöäsi. Myös sivustoa ja sovellusta ylläpitävä Cloudflare laskee vierailuja, ilman evästeitä.',
      "Sovellus ilmoittaa kaatumisista ja virheistä Sentrylle, jotta ne voidaan korjata. Raportit sisältävät virheen, selaimen ja sovelluksen version — ei koskaan piirustuksiasi, tiedostonimiä tai mitään, mikä tunnistaa sinut.",
      'Sovellus on ilmainen ja rahoitetaan mainoksilla (Google AdSense). Piirustuksiasi ei koskaan käytetä mainontaan, emmekä koskaan myy tietojasi.',
    ],
    sections: [
      {
        h: 'Piirustuksesi pysyvät laitteellasi',
        blocks: [
          { t: 'p', html: 'Kaikki KulmanLab CAD:issa piirtämäsi tallennetaan selaimesi paikalliseen tallennustilaan (IndexedDB) omalle laitteellesi. Piirustuksia ei koskaan ladata millekään palvelimellemme — ne lähtevät laitteeltasi vain, jos tallennat ne omaan Google Driveesi, kuten alla kuvataan. Kun sovellus on kerran avattu, se toimii edelleen ilman internetyhteyttä. Yhteys tarvitaan sovelluksen avaamiseen tai uudelleenlataamiseen ja Google Driven käyttöön.' },
          { t: 'p', html: 'Koska tiedostosi ovat olemassa vain selaimessasi, olet täysin niiden hallinnassa. Voit poistaa yksittäisiä piirustuksia <a href="/fi/docs/commands/file-manager/">Files-paneelista</a>, poistaa kaiken kerralla <a href="/fi/docs/commands/wipestorage/">wipestorage</a>-komennolla, tai tyhjentää sivuston tiedot selaimesi asetuksista. Emme voi käyttää, palauttaa tai poistaa tiedostojasi puolestasi — emme koskaan saa niitä.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Tallentaminen <strong>Google Driveen</strong> on vapaaehtoista. Jos valitset vientityökalussa Google Driven, sovellus tallentaa viennin KulmanLab-kansioon omassa Google Drivessasi. Google Driveen ei lähetetä mitään, ellet itse valitse sitä, ja ensimmäisellä kerralla Google pyytää sinua kirjautumaan ja sallimaan pääsyn." },
          { t: 'p', html: "<strong>Piirustuksen jakaminen</strong> tallentaa sen KulmanLab-kansioosi ja ottaa juuri sille tiedostolle käyttöön Googlen asetuksen \"Kaikki, joilla on linkki\", jolloin kuka tahansa, jolle annat linkin, voi avata sen ilman Google-tiliä. Kun linkki avataan, piirustus luetaan Googlesta ja sen kopio tallennetaan avaajan omaan selaimeen; hänen muutoksensa eivät koskaan päädy tiedostoosi. Linkissä on vain tiedoston tunnus, jota analytiikka ei tallenna. Linkkijaon poistaminen käytöstä Jaa-ikkunassa tai tiedoston poistaminen pysyvästi Google Drivestasi lopettaa linkin toiminnan." },
          { t: 'p', html: "<strong>Tuonti Google Drivesta</strong> avaa Googlen oman tiedostovalitsimen, joka näyttää vain DXF- ja JSON-tiedostot. Valitsemasi tiedosto ladataan kerran selaimeesi ja avataan siellä kopiona; sovellus ei koskaan muuta tai poista tiedostoa Google Drivessasi." },
          { t: 'p', html: "Sovellus pyytää Googlelta vain <code>drive.file</code>-oikeuden: se näkee ja voi muuttaa vain tiedostoja, jotka se itse tallentaa Google Driveesi, ja tiedostoja, jotka valitset sille Googlen tiedostovalitsimessa, ei koskaan mitään muuta Drivessasi. Tämän pääsyn lisäksi se saa Googlelta vain tilisi sähköpostiosoitteen, jonka se säilyttää selaimessasi kertoakseen Googlelle seuraavalla kerralla, mitä tiliä käytetään — sitä ei koskaan lähetetä meille eikä kenellekään muulle. Tiedostot kulkevat suoraan selaimesi ja Googlen välillä — ne eivät koskaan kulje palvelimiemme kautta eivätkä jää niille — eikä mitään Drivestasi käytetä mainontaan tai analytiikkaan." },
          { t: 'p', html: "Googlen myöntämä pääsy on voimassa enintään tunnin. Se säilytetään selaimesi paikallisessa tallennustilassa yhdessä tuon sähköpostiosoitteen kanssa, joten sivun lataaminen uudelleen tai sovelluksen avaaminen toisessa välilehdessä ei kysy sitä uudelleen, ja kun se vanhenee, sovellus pyytää Googlelta uuden. Sivuston tietojen tyhjentäminen selaimesta poistaa molemmat. Voit poistaa KulmanLabin pääsyn milloin tahansa <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google-tilisi asetuksista</a>. Jo tallennetut tiedostot jäävät Google Driveesi, jossa hallitset tai poistat niitä kuten mitä tahansa muita tiedostoja." },
          { t: 'p', html: "KulmanLabin tapa käyttää Googlen rajapinnoista saatuja tietoja ja siirtää niitä muihin sovelluksiin noudattaa käytäntöä <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, mukaan lukien rajoitetun käytön (Limited Use) vaatimukset." },
        ],
      },
      {
        h: 'Ei tilejä, ei henkilötietoja',
        blocks: [
          { t: 'p', html: 'KulmanLabissa ei ole kirjautumista, rekisteröitymistä eikä sähköpostin keräämistä. Emme kerää nimeäsi, sähköpostiosoitettasi tai muita tietoja, jotka tunnistavat sinut henkilökohtaisesti, eikä meillä ole mitään myytävää tai jaettavaa.' },
        ],
      },
      {
        h: 'Analytiikka',
        blocks: [
          { t: 'p', html: 'Tämä verkkosivusto (kulmanlab.com) ja sovellus (app.kulmanlab.com) käyttävät <strong>Google Analytics 4</strong> -palvelua anonyymien käyttötilastojen keräämiseen. Tämä kertoo meille asioita kuten kuinka moni vierailee, mitä sivuja he lukevat, missä maassa he ovat (arvio, johdettu IP-osoitteesta — Google Analytics 4 ei tallenna IP-osoitteita), ja mitä selainta ja laitetyyppiä he käyttävät.' },
          { t: 'p', html: 'Verkkosivustolla tallennamme myös muutamia anonyymejä vuorovaikutustapahtumia:' },
          { t: 'ul', items: [
            'klikkaukset "Launch App"- ja vastaaviin painikkeisiin,',
            'klikkaukset ulkoisiin linkkeihin (linkin kohdeosoite),',
            'kuinka pitkälle vierität sivua, ja käyttöliittymän kieli jota käytät.',
          ] },
          { t: 'p', html: 'Mikään tästä ei sisällä piirustussisältöäsi, tiedostonimiä tai mitään, mitä luot sovelluksessa. Analytiikkatiedot käsittelee Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Googlen tietosuojakäytännön</a> mukaisesti.' },
          { t: 'p', html: 'Molemmat käyttävät myös niitä ylläpitävän yrityksen <strong>Cloudflare Web Analytics</strong> -palvelua vierailujen laskemiseen ja sivujen latausnopeuden mittaamiseen. Se ei aseta evästeitä eikä koskaan näe piirustuksiasi. Näitä tietoja käsitellään <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflaren tietosuojakäytännön</a> mukaisesti.' },
        ],
      },
      {
        h: "Virheraportointi",
        blocks: [
          { t: 'p', html: "Sovellus (app.kulmanlab.com) käyttää <strong>Sentryä</strong> vikojen löytämiseen ja korjaamiseen. Kun sovelluksessa jokin menee rikki, Sentrylle lähetetään raportti, jossa on virheilmoitus ja pinojäljitys, sovelluksen versio, sen verkkosivuston osoite, jolla se oli käynnissä, selain, käyttöjärjestelmä ja laitetyyppi sekä lyhyt jälki sovelluksen omista toimista ennen virhettä (esimerkiksi mitä painiketta napsautettiin)." },
          { t: 'p', html: "Raportit eivät sisällä piirustustesi sisältöä, tiedostonimiä, konsolitulosteita, evästeitä, pyyntöotsikoita, sivun osoitteen parametreja tai henkilötietoja — sovellus on määritetty niin, ettei se kerää niitä, ja käytämme Sentryä vain virheisiin, ilman suorituskyvyn seurantaa ja istuntojen tallennusta. Kukin erillinen virhe ilmoitetaan enintään kerran käyntiä kohti, ja enintään kymmenen käyntiä kohti. Raportit tallennetaan Sentryn palvelimille Yhdysvalloissa ja käsitellään <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentryn tietosuojakäytännön</a> mukaisesti. Sentry.io:n estävät sisällönestot estävät raporttien lähettämisen, ja sovellus toimii ilman niitä samalla tavalla." },
        ],
      },
      {
        h: 'Mainonta',
        blocks: [
          { t: 'p', html: 'Sovellus (app.kulmanlab.com) on ilmainen käyttää ja rahoitetaan <strong>Google AdSensen</strong> kautta tarjottavilla mainoksilla. Tämä verkkosivusto (kulmanlab.com) ei näytä mainoksia.' },
          { t: 'p', html: 'Kolmannen osapuolen toimittajat, mukaan lukien Google, käyttävät evästeitä mainosten tarjoamiseen aiempien vierailujesi perusteella tällä tai muilla verkkosivustoilla. Googlen mainosevästeiden käyttö mahdollistaa sen ja sen kumppaneiden näyttää sinulle mainoksia sovellusvierailujesi ja/tai muiden internet-sivustojen perusteella. Mainokset valitsee Google — he eivät koskaan näe piirustussisältöäsi, tiedostonimiäsi tai mitään mitä luot sovelluksessa.' },
          { t: 'p', html: 'Voit kieltäytyä personoidusta mainonnasta Googlen <a href="https://adssettings.google.com" target="_blank" rel="noopener">mainosasetuksissa</a>, tai kieltäytyä kolmannen osapuolen mainosevästeistä laajemmin osoitteessa <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (tai <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a> Euroopassa). Miten Google käyttää tietoja sivustoilta, jotka näyttävät sen mainoksia, kuvataan osoitteessa <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Evästeet ja paikallinen tallennustila',
        blocks: [
          { t: 'p', html: 'Kahta evästetyyppiä käytetään. Google Analytics asettaa <code>_ga</code>- ja <code>_ga_*</code>-evästeet sekä verkkosivustolle että sovellukselle — ne sisältävät satunnaisen tunnisteen, joka erottaa selaimet toisistaan niin, ettei toistuvia vierailuja lasketa uusiksi kävijöiksi, vanhenevat enintään kahden vuoden kuluttua, eikä niitä voida käyttää henkilökohtaiseen tunnistamiseesi. Sovelluksessa Google AdSense ja sen mainoskumppanit asettavat lisäksi mainosevästeitä mainosten tarjoamiseksi ja mittaamiseksi, kuten yllä olevassa Mainonta-osiossa kuvataan. Sosiaalisen median evästeitä ei ole, eikä verkkosivusto itse aseta mainosevästeitä.' },
          { t: 'p', html: "Lisäksi verkkosivusto muistaa kieliasetuksesi, ja sovellus tallentaa piirustuksesi ja kumoushistoriasi selaimen paikalliseen tallennustilaan. Nämä tiedot eivät koskaan poistu laitteeltasi. Jos käytät Google Drivea, sovellus säilyttää paikallisessa tallennustilassa myös Googlen pääsyn ja Google-tilisi sähköpostiosoitteen, kuten Google Drive -osiossa kerrotaan." },
        ],
      },
      {
        h: 'Valintasi',
        blocks: [
          { t: 'p', html: 'Jos et halua tulla laskettua analytiikassa, voit estää Google Analytics -evästeet selaimessasi, käyttää sisällönestäjää, tai asentaa <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analyticsin kieltäytymislisäosan</a>. Verkkosivusto ja sovellus toimivat täsmälleen samalla tavalla ilman analytiikkaa.' },
          { t: 'p', html: 'Mainonnan osalta voit kytkeä pois mainosten personoinnin <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Ads -asetuksissa</a> — näet edelleen mainoksia sovelluksessa, mutta ne eivät perustu kiinnostuksen kohteisiisi tai selaushistoriaasi.' },
        ],
      },
      {
        h: 'Muutokset tähän käytäntöön',
        blocks: [
          { t: 'p', html: 'Jos tietokäytäntömme muuttuvat — esimerkiksi jos uusi kolmannen osapuolen palvelu lisätään — tämä sivu päivitetään ja yläreunan päivämäärä tarkistetaan.' },
        ],
      },
      {
        h: 'Yhteystiedot',
        blocks: [
          { t: 'p', html: 'Kysymyksiä tietosuojasta? Avaa issue <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHubissa</a> tai kysy <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit-yhteisössä</a>.' },
        ],
      },
    ],
  },

  cs: {
    title: 'Zásady ochrany soukromí — KulmanLab',
    desc: 'Jak KulmanLab nakládá s vašimi daty: výkresy zůstávají ve vašem zařízení, žádné účty. Google Analytics pro anonymní statistiky použití; reklamy v aplikaci přes Google AdSense.',
    heading: 'Zásady ochrany soukromí',
    updated: "Poslední aktualizace: 22. prosince 2026",
    summaryHeading: 'Ve zkratce',
    summary: [
      'Vaše výkresy jsou uloženy ve vašem prohlížeči a zůstávají ve vašem zařízení, pokud se sami nerozhodnete uložit je na svůj Google Drive. Veškerá vaše práce patří vám.',
      'Žádné účty, žádná registrace, žádný e-mail. Nevíme, kdo jste.',
      'Google Analytics používáme k počítání návštěv a k pochopení, které funkce se používají. Obsah vašich výkresů nikdy nevidí. Návštěvy počítá také Cloudflare, který web i aplikaci hostuje, a to bez cookies.',
      "Aplikace hlásí pády a chyby do Sentry, aby je bylo možné opravit. Hlášení obsahují chybu, prohlížeč a verzi aplikace — nikdy vaše výkresy, názvy souborů ani nic, co vás identifikuje.",
      'Aplikace je zdarma a je financována reklamami (Google AdSense). Vaše výkresy se nikdy nepoužívají pro reklamu a vaše data nikdy neprodáváme.',
    ],
    sections: [
      {
        h: 'Vaše výkresy zůstávají ve vašem zařízení',
        blocks: [
          { t: 'p', html: 'Vše, co v KulmanLab CAD nakreslíte, se ukládá do místního úložiště prohlížeče (IndexedDB) ve vašem vlastním zařízení. Výkresy se nikdy nenahrávají na žádný náš server — zařízení opouštějí jen tehdy, když je uložíte na svůj vlastní Google Drive, jak je popsáno níže. Jakmile je aplikace otevřená, funguje dál i bez připojení k internetu. Připojení je potřeba k jejímu otevření nebo opětovnému načtení a k používání Google Drive.' },
          { t: 'p', html: 'Protože vaše soubory existují pouze ve vašem prohlížeči, máte nad nimi plnou kontrolu. Jednotlivé výkresy můžete smazat v panelu <a href="/cs/docs/commands/file-manager/">File Manager</a>, vše najednou smažete příkazem <a href="/cs/docs/commands/wipestorage/">wipestorage</a> nebo vymažete data webu v nastavení prohlížeče. Nemůžeme vaše soubory zobrazit, obnovit ani za vás smazat — nikdy je totiž nemáme.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Ukládání na <strong>Google Drive</strong> je volitelné. Pokud ve Správci exportu zvolíte Google Drive, aplikace uloží export do složky KulmanLab na vašem vlastním Google Drive. Na Google Drive se nic neodesílá, dokud to nezvolíte, a poprvé vás Google požádá o přihlášení a povolení přístupu." },
          { t: 'p', html: "<strong>Sdílení výkresu</strong> ho uloží do vaší složky KulmanLab a pro tento jediný soubor zapne nastavení Google „Kdokoli s odkazem“, takže ho může otevřít každý, komu odkaz dáte, i bez účtu Google. Při otevření odkazu se výkres načte z Google a jeho kopie se uloží ve vlastním prohlížeči toho, kdo ho otevřel; jeho změny se do vašeho souboru nikdy nedostanou. Odkaz obsahuje jen ID souboru, které analytika nezaznamenává. Když sdílení odkazem vypnete v okně Sdílet, nebo soubor ze svého Google Drive trvale smažete, odkaz přestane fungovat." },
          { t: 'p', html: "<strong>Import z Google Drive</strong> otevře vlastní výběr souborů od Google, který zobrazuje jen soubory DXF a JSON. Vybraný soubor se jednou stáhne do vašeho prohlížeče a otevře se v něm jako kopie; aplikace soubor na vašem Google Drive nikdy nezmění ani nesmaže." },
          { t: 'p', html: "Aplikace žádá Google jen o oprávnění <code>drive.file</code>: vidí a může měnit pouze soubory, které sama uloží na váš Google Drive, a soubory, které pro ni vyberete ve výběru souborů Google, nikdy nic jiného na vašem Drive. Kromě tohoto přístupu dostává od Google jen e-mailovou adresu vašeho účtu, kterou uchovává ve vašem prohlížeči, aby příště Googlu řekla, který účet použít — nikdy se neodesílá nám ani nikomu jinému. Soubory putují přímo mezi vaším prohlížečem a Googlem — nikdy neprocházejí žádným naším serverem ani na něm nezůstávají — a nic z vašeho Drive se nepoužívá pro reklamu ani analytiku." },
          { t: 'p', html: "Přístup, který Google udělí, platí nejvýše hodinu. Uchovává se v místním úložišti vašeho prohlížeče spolu s touto e-mailovou adresou, takže opětovné načtení stránky ani otevření aplikace na jiné kartě se na něj znovu neptá, a když vyprší, aplikace požádá Google o nový. Vymazání dat webu v prohlížeči odstraní obojí. Přístup KulmanLab můžete kdykoli odebrat v <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">nastavení účtu Google</a>. Již uložené soubory zůstávají na vašem Drive, kde je spravujete nebo mažete jako jakýkoli jiný soubor." },
          { t: 'p', html: "Používání informací získaných z rozhraní API Google aplikací KulmanLab a jejich předávání jakékoli jiné aplikaci bude v souladu se zásadami <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, včetně požadavků na omezené použití (Limited Use)." },
        ],
      },
      {
        h: 'Žádné účty, žádné osobní údaje',
        blocks: [
          { t: 'p', html: 'KulmanLab nemá přihlášení, registraci ani sběr e-mailů. Neshromažďujeme vaše jméno, e-mailovou adresu ani jiné informace, které by vás osobně identifikovaly, a nemáme co prodávat ani sdílet.' },
        ],
      },
      {
        h: 'Analytika',
        blocks: [
          { t: 'p', html: 'Tento web (kulmanlab.com) i aplikace (app.kulmanlab.com) používají <strong>Google Analytics 4</strong> ke sběru anonymních statistik použití. Ty nám říkají například to, kolik lidí web navštěvuje, které stránky čtou, z jaké země jsou (přibližně, odvozeno z IP adresy — Google Analytics 4 IP adresy neukládá) a jaký prohlížeč a typ zařízení používají.' },
          { t: 'p', html: 'Na webu navíc zaznamenáváme několik anonymních událostí interakce:' },
          { t: 'ul', items: [
            'kliknutí na „Spustit aplikaci“ a podobná tlačítka,',
            'kliknutí na odchozí odkazy (cílová adresa odkazu),',
            'jak daleko na stránce rolujete a jaký jazyk rozhraní používáte.',
          ] },
          { t: 'p', html: 'Nic z toho nezahrnuje obsah vašich výkresů, názvy souborů ani cokoli, co v aplikaci vytvoříte. Analytická data zpracovává Google v souladu se <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">zásadami ochrany soukromí Google</a>.' },
          { t: 'p', html: 'Oba také používají <strong>Cloudflare Web Analytics</strong> od společnosti, která je hostuje, k počítání návštěv a měření rychlosti načítání stránek. Služba neukládá žádné cookies a vaše výkresy nikdy nevidí. Tato data se zpracovávají podle <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">zásad ochrany osobních údajů společnosti Cloudflare</a>.' },
        ],
      },
      {
        h: "Hlášení chyb",
        blocks: [
          { t: 'p', html: "Aplikace (app.kulmanlab.com) používá <strong>Sentry</strong> k vyhledávání a opravám chyb. Když se v aplikaci něco pokazí, odešle se do Sentry hlášení s chybovou zprávou a výpisem zásobníku, verzí aplikace, adresou webu, na kterém běžela, prohlížečem, operačním systémem a typem zařízení a krátkou stopou vlastních akcí aplikace před chybou (například na které tlačítko se kliklo)." },
          { t: 'p', html: "Hlášení neobsahují obsah vašich výkresů, názvy souborů, výstup konzoly, soubory cookie, hlavičky požadavků, parametry adresy stránky ani žádné osobní údaje — aplikace je nakonfigurována tak, aby je neshromažďovala, a Sentry používáme pouze pro chyby, bez sledování výkonu a bez záznamu relací. Každá jednotlivá chyba se hlásí nejvýše jednou za návštěvu a nejvýše deset za návštěvu. Hlášení se ukládají na serverech Sentry ve Spojených státech a zpracovávají se podle <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Zásad ochrany osobních údajů Sentry</a>. Blokátory obsahu, které blokují sentry.io, odesílání hlášení zabrání a aplikace funguje stejně i bez nich." },
        ],
      },
      {
        h: 'Reklama',
        blocks: [
          { t: 'p', html: 'Aplikace (app.kulmanlab.com) je zdarma a je financována reklamami zobrazovanými prostřednictvím <strong>Google AdSense</strong>. Tento web (kulmanlab.com) reklamy nezobrazuje.' },
          { t: 'p', html: 'Poskytovatelé třetích stran, včetně Googlu, používají cookies k zobrazování reklam na základě vašich předchozích návštěv tohoto nebo jiných webů. Používání reklamních cookies umožňuje Googlu a jeho partnerům zobrazovat vám reklamy na základě vašich návštěv aplikace a/nebo jiných webů na internetu. Reklamy vybírá Google — nikdy nevidí obsah vašich výkresů, názvy souborů ani cokoli, co v aplikaci vytvoříte.' },
          { t: 'p', html: 'Personalizovanou reklamu můžete odmítnout v <a href="https://adssettings.google.com" target="_blank" rel="noopener">Nastavení reklam Google</a> nebo můžete šířeji odmítnout reklamní cookies třetích stran na <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a> (v Evropě na <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>). Jak Google využívá data z webů, které zobrazují jeho reklamy, je popsáno na <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.' },
        ],
      },
      {
        h: 'Cookies a místní úložiště',
        blocks: [
          { t: 'p', html: 'Používají se dva druhy cookies. Google Analytics nastavuje <code>_ga</code> a <code>_ga_*</code> na webu i v aplikaci — obsahují náhodný identifikátor, který rozlišuje prohlížeče, aby se opakované návštěvy nepočítaly jako noví návštěvníci; vyprší nejpozději po dvou letech a nelze je použít k vaší osobní identifikaci. V aplikaci Google AdSense a jeho reklamní partneři nastavují další reklamní cookies pro zobrazování a měření reklam, jak je popsáno v části Reklama výše. Žádné cookies sociálních sítí se nepoužívají a samotný web žádné reklamní cookies nenastavuje.' },
          { t: 'p', html: "Web si navíc pamatuje vaši jazykovou předvolbu a aplikace ukládá vaše výkresy a historii kroků zpět do místního úložiště prohlížeče. Tato data nikdy neopouštějí vaše zařízení. Pokud používáte Google Drive, aplikace v místním úložišti uchovává také přístup Google a e-mailovou adresu vašeho účtu Google, jak je popsáno v části Google Drive." },
        ],
      },
      {
        h: 'Vaše možnosti',
        blocks: [
          { t: 'p', html: 'Pokud nechcete být započítáni v analytice, můžete ve svém prohlížeči zablokovat cookies Google Analytics, použít blokátor obsahu nebo nainstalovat <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">doplněk Google Analytics Opt-out</a>. Web i aplikace fungují bez analytiky úplně stejně.' },
          { t: 'p', html: 'U reklamy můžete personalizaci reklam vypnout v <a href="https://adssettings.google.com" target="_blank" rel="noopener">Nastavení reklam Google</a> — reklamy v aplikaci uvidíte i nadále, ale nebudou vycházet z vašich zájmů ani historie procházení.' },
        ],
      },
      {
        h: 'Změny těchto zásad',
        blocks: [
          { t: 'p', html: 'Pokud se naše postupy nakládání s daty změní — například přidáním nové služby třetí strany — bude tato stránka aktualizována a datum nahoře upraveno.' },
        ],
      },
      {
        h: 'Kontakt',
        blocks: [
          { t: 'p', html: 'Máte otázky k ochraně soukromí? Otevřete issue na <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHubu</a> nebo se zeptejte v <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">komunitě na Redditu</a>.' },
        ],
      },
    ],
  },
  lt: {
    title: 'Privatumo politika — KulmanLab',
    desc: 'Kaip KulmanLab tvarko jūsų duomenis: brėžiniai lieka jūsų įrenginyje, jokių paskyrų. Google Analytics anoniminei naudojimo statistikai; programoje rodoma reklama per Google AdSense.',
    heading: 'Privatumo politika',
    updated: "Paskutinį kartą atnaujinta: 2026 m. gruodžio 22 d.",
    summaryHeading: 'Trumpai',
    summary: [
      'Jūsų brėžiniai saugomi jūsų naršyklėje ir lieka jūsų įrenginyje, nebent patys nuspręsite juos įrašyti į savo Google Drive. Visas jūsų darbas priklauso jums.',
      'Nėra paskyrų, registracijos ir el. pašto. Mes nežinome, kas jūs esate.',
      'Naudojame Google Analytics apsilankymams skaičiuoti ir suprasti, kurios funkcijos naudojamos. Ji niekada nemato jūsų brėžinių turinio. „Cloudflare“, kurios serveriuose veikia svetainė ir programa, taip pat skaičiuoja apsilankymus, be slapukų.',
      "Programa praneša apie strigimus ir klaidas Sentry, kad jas būtų galima ištaisyti. Ataskaitose yra klaida, naršyklė ir programos versija — niekada jūsų brėžiniai, failų pavadinimai ar kas nors, kas jus identifikuoja.",
      'Programa nemokama ir finansuojama reklama (Google AdSense). Jūsų brėžiniai niekada nenaudojami reklamai ir mes niekada neparduodame jūsų duomenų.',
    ],
    sections: [
      {
        h: 'Jūsų brėžiniai lieka jūsų įrenginyje',
        blocks: [
          { t: 'p', html: "Viskas, ką nubraižote KulmanLab CAD, išsaugoma jūsų naršyklės vietinėje saugykloje (IndexedDB) jūsų pačių įrenginyje. Brėžiniai niekada neįkeliami į jokį mūsų serverį — jūsų įrenginį jie palieka tik tada, kai juos įrašote į savo Google Drive, kaip aprašyta toliau. Atidaryta programa toliau veikia ir be interneto ryšio. Ryšio reikia programai atidaryti ar įkelti iš naujo ir naudotis „Google Drive“." },
          { t: 'p', html: 'Kadangi jūsų failai egzistuoja tik jūsų naršyklėje, jūs visiškai juos valdote. Atskirus brėžinius galite ištrinti <a href="/lt/docs/commands/file-manager/">Failų tvarkytuvės skydelyje</a>, viską ištrinti iš karto komanda <a href="/lt/docs/commands/wipestorage/">wipestorage</a> arba išvalyti svetainės duomenis naršyklės nustatymuose. Mes negalime pasiekti, atkurti ar ištrinti jūsų failų už jus — jų niekada neturime.' },
        ],
      },
      {
        h: "Google Drive",
        blocks: [
          { t: 'p', html: "Įrašymas į <strong>Google Drive</strong> yra neprivalomas. Jei Eksporto tvarkyklėje pasirinksite Google Drive, programa įrašys tą eksportą į KulmanLab aplanką jūsų pačių Google Drive. Į Google Drive nieko nesiunčiama, kol to nepasirenkate, o pirmą kartą Google paprašys prisijungti ir leisti prieigą." },
          { t: 'p', html: "<strong>Bendrinant brėžinį</strong> jis įrašomas į jūsų KulmanLab aplanką, o tik tam vienam failui įjungiamas Google nustatymas „Bet kuris, turintis nuorodą“, todėl kiekvienas, kam duosite nuorodą, galės jį atidaryti be Google paskyros. Atidarius nuorodą, brėžinys nuskaitomas iš Google, o jo kopija įrašoma paties atidariusiojo naršyklėje; jo pakeitimai niekada nepasiekia jūsų failo. Nuorodoje yra tik failo ID, kurio analitika neįrašo. Išjungus bendrinimą nuoroda lange „Bendrinti“ arba visam laikui ištrynus failą iš jūsų Google Drive, nuoroda nustoja veikti." },
          { t: 'p', html: "<strong>Importavimas iš Google Drive</strong> atveria paties Google failų parinkiklį, kuriame rodomi tik DXF ir JSON failai. Pasirinktas failas vieną kartą atsisiunčiamas į jūsų naršyklę ir atidaromas joje kaip kopija; programa niekada nekeičia ir netrina failo jūsų Google Drive." },
          { t: 'p', html: "Programa prašo Google tik <code>drive.file</code> leidimo: ji gali matyti ir keisti tik tuos failus, kuriuos pati įrašo į jūsų Google Drive, ir tuos, kuriuos jai pasirenkate Google failų parinkiklyje, niekada nieko kito jūsų Drive. Be šios prieigos, iš Google ji gauna tik jūsų paskyros el. pašto adresą, kurį laiko jūsų naršyklėje, kad kitą kartą galėtų pasakyti Google, kurią paskyrą naudoti — jis niekada nesiunčiamas nei mums, nei kam nors kitam. Failai keliauja tiesiai tarp jūsų naršyklės ir Google — jie niekada neina per mūsų serverius ir juose nelieka — ir niekas iš jūsų Drive nenaudojama reklamai ar analitikai." },
          { t: 'p', html: "Google suteikta prieiga galioja ne ilgiau kaip valandą. Ji laikoma jūsų naršyklės vietinėje saugykloje kartu su tuo el. pašto adresu, todėl iš naujo įkėlus puslapį ar atidarius programą kitame skirtuke jos neprašoma dar kartą, o kai ji baigiasi, programa prašo Google naujos. Išvalius svetainės duomenis naršyklėje, pašalinami abu. KulmanLab prieigą bet kada galite atšaukti <a href=\"https://myaccount.google.com/permissions\" target=\"_blank\" rel=\"noopener\">Google paskyros nustatymuose</a>. Jau įrašyti failai lieka jūsų Drive, kur juos tvarkote ar triname kaip bet kurį kitą failą." },
          { t: 'p', html: "KulmanLab iš Google API gautos informacijos naudojimas ir perdavimas bet kuriai kitai programai atitiks <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, įskaitant ribotojo naudojimo (Limited Use) reikalavimus." },
        ],
      },
      {
        h: 'Jokių paskyrų, jokių asmens duomenų',
        blocks: [
          { t: 'p', html: 'KulmanLab neturi prisijungimo, registracijos ir el. pašto rinkimo. Nerenkame jūsų vardo, el. pašto adreso ar jokios kitos informacijos, kuri asmeniškai jus identifikuotų, ir neturime ką parduoti ar dalytis.' },
        ],
      },
      {
        h: 'Analitika',
        blocks: [
          { t: 'p', html: 'Ši svetainė (kulmanlab.com) ir programa (app.kulmanlab.com) naudoja <strong>Google Analytics 4</strong> anoniminei naudojimo statistikai rinkti. Ji leidžia sužinoti, kiek žmonių apsilanko, kokius puslapius skaito, kurioje šalyje yra (apytiksliai, nustatoma pagal IP adresą — Google Analytics 4 IP adresų nesaugo) ir kokią naršyklę bei įrenginio tipą naudoja.' },
          { t: 'p', html: 'Svetainėje taip pat fiksuojame keletą anoniminių sąveikos įvykių:' },
          { t: 'ul', items: [
            'paspaudimai ant „Paleisti programą" ir panašių mygtukų,',
            'paspaudimai ant išorinių nuorodų (nuorodos paskirties adresas),',
            'kaip toli nuslenkate puslapyje ir kokią sąsajos kalbą naudojate.',
          ] },
          { t: 'p', html: 'Nieko iš to neapima jūsų brėžinio turinio, failų pavadinimų ar bet ko, ką sukuriate programoje. Analitikos duomenis apdoroja Google pagal <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google privatumo politiką</a>.' },
          { t: 'p', html: 'Abi taip pat naudoja jas talpinančios bendrovės paslaugą <strong>Cloudflare Web Analytics</strong> apsilankymams skaičiuoti ir puslapių įkėlimo greičiui matuoti. Ji nenaudoja slapukų ir niekada nemato jūsų brėžinių. Šie duomenys tvarkomi pagal <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">„Cloudflare“ privatumo politiką</a>.' },
        ],
      },
      {
        h: "Klaidų pranešimas",
        blocks: [
          { t: 'p', html: "Programa (app.kulmanlab.com) naudoja <strong>Sentry</strong> klaidoms rasti ir taisyti. Kai programoje kas nors sugenda, į Sentry išsiunčiama ataskaita su klaidos pranešimu ir dėklo pėdsaku, programos versija, svetainės adresu, kuriame ji veikė, naršykle, operacine sistema ir įrenginio tipu bei trumpu paties programos veiksmų pėdsaku prieš klaidą (pavyzdžiui, kuris mygtukas buvo paspaustas)." },
          { t: 'p', html: "Ataskaitose nėra jūsų brėžinių turinio, failų pavadinimų, konsolės išvesties, slapukų, užklausų antraščių, puslapio adreso parametrų ar jokios asmeninės informacijos — programa sukonfigūruota jų nerinkti, o Sentry naudojame tik klaidoms, be našumo sekimo ir be seansų įrašymo. Kiekviena atskira klaida pranešama daugiausia kartą per apsilankymą, o iš viso daugiausia dešimt per apsilankymą. Ataskaitos saugomos Sentry serveriuose Jungtinėse Valstijose ir tvarkomos pagal <a href=\"https://sentry.io/privacy/\" target=\"_blank\" rel=\"noopener\">Sentry privatumo politiką</a>. Turinio blokatoriai, blokuojantys sentry.io, neleidžia išsiųsti ataskaitų, o programa be jų veikia taip pat." },
        ],
      },
      {
        h: 'Reklama',
        blocks: [
          { t: 'p', html: 'Programa (app.kulmanlab.com) naudojama nemokamai ir finansuojama reklama, teikiama per <strong>Google AdSense</strong>. Ši svetainė (kulmanlab.com) reklamos nerodo.' },
          { t: 'p', html: "Trečiųjų šalių tiekėjai, įskaitant Google, naudoja slapukus reklamai rodyti pagal ankstesnius jūsų apsilankymus šioje ar kitose svetainėse. Dėl Google reklaminių slapukų naudojimo jis ir jo partneriai gali rodyti jums reklamą pagal jūsų apsilankymus programoje ir (arba) kitose interneto svetainėse. Reklamą parenka Google — jie niekada nemato jūsų brėžinių turinio, failų pavadinimų ar bet ko, ką sukuriate programoje." },
          { t: 'p', html: "Nuo suasmenintos reklamos galite atsisakyti Google <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">reklamos nustatymuose</a> arba plačiau atsisakyti trečiųjų šalių reklaminių slapukų adresu <a href=\"https://www.aboutads.info/choices\" target=\"_blank\" rel=\"noopener\">aboutads.info</a> (arba Europoje <a href=\"https://www.youronlinechoices.eu\" target=\"_blank\" rel=\"noopener\">youronlinechoices.eu</a>). Kaip Google naudoja duomenis iš svetainių, kuriose rodoma jo reklama, aprašyta adresu <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" rel=\"noopener\">policies.google.com/technologies/partner-sites</a>." },
        ],
      },
      {
        h: 'Slapukai ir vietinė saugykla',
        blocks: [
          { t: 'p', html: 'Naudojami dviejų rūšių slapukai. Google Analytics nustato <code>_ga</code> ir <code>_ga_*</code> tiek svetainėje, tiek programoje — juose yra atsitiktinis identifikatorius, skiriantis naršykles, kad pakartotiniai apsilankymai nebūtų skaičiuojami kaip nauji lankytojai; jie galioja iki dvejų metų ir negali būti naudojami jums asmeniškai identifikuoti. Programoje Google AdSense ir jos reklamos partneriai nustato papildomus reklaminius slapukus reklamai teikti ir matuoti, kaip aprašyta aukščiau esančiame skyriuje „Reklama". Socialinių tinklų slapukų nėra, o pati svetainė reklaminių slapukų nenustato.' },
          { t: 'p', html: "Be to, svetainė prisimena jūsų kalbos pasirinkimą, o programa saugo jūsų brėžinius ir atšaukimo istoriją naršyklės vietinėje saugykloje. Šie duomenys niekada nepalieka jūsų įrenginio. Jei naudojate Google Drive, programa vietinėje saugykloje taip pat laiko Google prieigą ir jūsų Google paskyros el. pašto adresą, kaip aprašyta skyriuje „Google Drive“." },
        ],
      },
      {
        h: 'Jūsų pasirinkimai',
        blocks: [
          { t: 'p', html: 'Jei nenorite būti įtraukti į analitiką, galite užblokuoti Google Analytics slapukus naršyklėje, naudoti turinio blokatorių arba įdiegti <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics atsisakymo priedą</a>. Svetainė ir programa be analitikos veikia lygiai taip pat.' },
          { t: 'p', html: 'Dėl reklamos galite išjungti reklamos suasmeninimą <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google reklamos nustatymuose</a> — programoje vis tiek matysite reklamą, tačiau ji nebus pagrįsta jūsų interesais ar naršymo istorija.' },
        ],
      },
      {
        h: 'Šios politikos pakeitimai',
        blocks: [
          { t: 'p', html: 'Jei mūsų duomenų tvarkymo praktika pasikeis — pavyzdžiui, jei bus pridėta nauja trečiosios šalies paslauga — šis puslapis bus atnaujintas, o data viršuje pakeista.' },
        ],
      },
      {
        h: 'Kontaktai',
        blocks: [
          { t: 'p', html: 'Klausimų dėl privatumo? Atverkite užklausą <a href="https://github.com/volodymyr4509/kulmanlab/issues" target="_blank" rel="noopener">GitHub</a> arba klauskite <a href="https://www.reddit.com/r/kulmanlab/" target="_blank" rel="noopener">Reddit bendruomenėje</a>.' },
        ],
      },
    ],
  },
};
