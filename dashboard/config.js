// Everything personal lives here. Replace the placeholders with your own details,
// and don't commit the edited file to a public repository.
window.DASHBOARD_CONFIG = {
  candidate: {
    name: "Demo Candidate",
    email: "candidate@example.com",
    phone: "050-000-0000",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
    // Used verbatim by the CV-tailoring prompt, so links are never invented.
    projectLinks: 'Demo Project → "GitHub: https://github.com/example/demo-project"'
  },

  // Optional. When set, new applications are also appended to this Google Sheet
  // through the Google Sheets connector. Leave empty to turn the sync off.
  googleSheetId: "",

  // Libraries and fonts for the one-page PDF export. A published Claude artifact may
  // block some of these hosts; there, upload the files as artifact assets and put
  // their URLs here instead.
  pdfAssets: {
    lib: "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
    fk: "https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js",
    reg: "https://cdn.jsdelivr.net/npm/@expo-google-fonts/heebo@0.4.2/400Regular/Heebo_400Regular.ttf",
    bold: "https://cdn.jsdelivr.net/npm/@expo-google-fonts/heebo@0.4.2/700Bold/Heebo_700Bold.ttf"
  }
};
