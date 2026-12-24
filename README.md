# Kamora Technologies website

React, Vite and Tailwind. Needs Node 20.19 or newer.

    npm install
    npm run dev      # work on it locally
    npm run build    # make the files for the live site

The contact form uses EmailJS. Set these in Vercel, or in a local `.env` file that is not committed:

    VITE_EMAILJS_SERVICE_ID
    VITE_EMAILJS_TEMPLATE_ID
    VITE_EMAILJS_PUBLIC_KEY

- Email address and LinkedIn link: `src/site.js`
- Services: `src/components/Services.jsx`, their drawings: `src/components/Vignettes.jsx`
- Page sections: `src/components`
