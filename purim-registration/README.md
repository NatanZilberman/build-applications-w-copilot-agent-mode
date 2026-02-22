# 🎭 סעודת פורים – מצפה הנחל | Purim Feast Registration

דף רישום דו-לשוני (עברית/אנגלית) לסעודת פורים של מניין מצפה הנחל.
Bilingual (Hebrew/English) registration page for the Mitzpe HaNachal Purim feast.

---

## קבצים | Files

| File | Description |
|------|-------------|
| `index.html` | The registration page (open this in any browser) |
| `google-apps-script.js` | Backend script — paste into Google Apps Script |

---

## הגדרה ב-5 צעדים | 5-Step Setup

### שלב 1 – צור גיליון Google Sheets | Create a Spreadsheet
1. פתח [Google Sheets](https://sheets.google.com) וצור גיליון חדש.
2. שנה את שם הגיליון הראשון ל-**Registrations** (לשונית למטה).

### שלב 2 – הוסף את הסקריפט | Add the Script
1. בתפריט בחר **Extensions → Apps Script**.
2. מחק את הקוד הקיים והדבק את תוכן `google-apps-script.js`.
3. שמור (💾).

### שלב 3 – פרסם כ-Web App | Deploy as Web App
1. **Deploy → New deployment**
2. Type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. לחץ **Deploy** ואשר את ההרשאות.
6. **העתק את ה-URL** שמופיע.

### שלב 4 – חבר לטופס | Connect to the Form
פתח את `index.html` ומצא את השורה:
```js
const APPS_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
```
החלף את הטקסט ב-URL שהעתקת.

### שלב 5 – העלה לאינטרנט | Host the Page
**אפשרות קלה:** גרור את `index.html` אל [Netlify Drop](https://app.netlify.com/drop)
או העלה ל-GitHub Pages, Vercel, וכו׳.

---

## תכולת הטופס | Form Fields

| שדה | Field | Notes |
|-----|-------|-------|
| שם משפחה | Family name | Required |
| מבוגרים | Adults | Stepper (default 2) |
| ילדים | Children | Stepper (default 0) |
| מה מביאים? | What are you bringing? | Free text |

---

## Google Sheets Output

The spreadsheet will have these columns, auto-formatted in purple:

`Timestamp · Family Name · Adults · Children · Total People · Bringing`

Each row is alternately coloured for easy reading.

---

חג פורים שמח! 🎉
