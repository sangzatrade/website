SANGZA TRADE SOLUTIONS - MULTI-PAGE WEBSITE

FILES
- index.html: Home page
- about.html: About page
- services.html: Services page
- projects.html: Our Work page
- contact.html: Contact page and enquiry form
- styles.css: Shared design and responsive layout
- script.js: Shared navigation, contact details, footer year and enquiry form

HOW THE MENU WORKS
Each navigation item opens a separate HTML page. Upload all HTML, CSS and JS files together into the same website root folder. Do not upload only index.html.

ENQUIRY FORM
The contact form uses Web3Forms and is configured to send enquiries to the email address used when you create the Web3Forms access key.
SETUP REQUIRED BEFORE THE FORM CAN SEND:
1. Visit https://web3forms.com/ and create a form/access key using info.sangza@gmail.com.
2. Verify the email if Web3Forms asks you to.
3. Copy the access key supplied by Web3Forms.
4. Open contact.html and replace YOUR_WEB3FORMS_ACCESS_KEY with your real access key.
5. In the Web3Forms dashboard, add your live website domain to Allowed Domains if that setting is available for your account.
6. Deploy the updated files and send a test enquiry. Confirm it arrives at info.sangza@gmail.com.
The form stays on your website and displays its success/error message without redirecting visitors. Web3Forms is a third-party service; its current limits and terms apply.

BUSINESS PHONE
In script.js, replace YOUR_PHONE_NUMBER with the business phone number including country code, e.g. +61 4XX XXX XXX. Until then, the contact page shows the email address and a note to contact by email.

IMAGES
The existing Unsplash photographs have been retained as illustrative images. The Our Work page clearly identifies them as inspiration images, not confirmed Sangza completed projects. Replace these with genuine project photographs when available.

DEPLOYMENT
Upload the contents of this folder to the root of your existing Cloudflare Pages project or your hosting repository, keeping all files together. For GitHub, commit and push the new files to the main branch. Confirm the site loads at index.html and test every menu link on desktop and mobile.
