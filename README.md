# Perf Notes

A zero-build static site converted from the public Wix site for free Vercel hosting. The original public Google Docs, Quizlet, SAT, and college links are stored in `resources.js`.

## Publish on Vercel

1. Create a new GitHub repository and upload these files.
2. In Vercel, select **Add New → Project**, import the repository, and keep the framework preset as **Other**.
3. Click **Deploy**. No build command is required.

## Contact form

The original Wix contact page did not expose an email destination. Before publishing a working form, create a free Formspree form and paste its endpoint into `contactFormEndpoint` near the top of `app.js`.

## Link inventory

`resources.js` contains 264 original Google Doc and Quizlet links plus the original SAT and college resource links. They were collected directly from the public Wix pages on August 28, 2026.
