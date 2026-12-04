# Contact form email delivery

The contact form posts to FormSubmit's AJAX endpoint for
`info@insideoutarcherymedia.com`. It works with the existing GitHub Pages
deployment and does not require SMTP credentials or an API key in the browser.
All contact fields are forwarded, and Reply-To uses the visitor's email address.

## Activation and release check

1. Publish the change through the existing GitHub Pages workflow (push to `main`).
2. Submit a clearly labelled test enquiry from the deployed contact page.
3. Open the FormSubmit activation email in `info@insideoutarcherymedia.com`
   (check spam too) and confirm the address. First use triggers this email;
   do not assume normal delivery works before activation.
   While activation is pending, the AJAX service returns HTTP 200 with
   `success: "false"` and a message starting with `This form needs Activation.`
   The page shows an activation notice and the direct email address, preserves
   the enquiry, and does not display a delivery confirmation.
4. Submit a second test with every field filled in. Verify it arrives in the
   inbox, includes all fields, and replying addresses the visitor.
5. Test offline submission: the page must keep the entered details and offer
   retrying or emailing directly, without displaying a thank-you confirmation.

The in-page confirmation means FormSubmit accepted the request. It does not
prove inbox delivery. Requests time out after 20 seconds; if a connection is
lost after the service accepted the request, retrying can produce a duplicate.
The button is disabled while a request is pending, and a hidden spam trap
blocks basic bots. FormSubmit may also apply its own spam filtering and limits.

FormSubmit processes visitors' submitted data; the form discloses this below
the send button. No local submission archive existed before this integration,
so earlier messages cannot be recovered from this website's code.

References: [setup](https://formsubmit.co/),
[AJAX and email options](https://formsubmit.co/documentation).
