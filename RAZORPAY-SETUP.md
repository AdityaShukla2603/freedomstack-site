# Setting up Razorpay Payment Links for FreedomStack

You need to create **4 Payment Links** in your own Razorpay Dashboard — one per product. Each one takes about 2 minutes. Do this once; the 4 URLs you get go into `index.html` (already marked with `REPLACE_...` placeholders) and nowhere else needs to change.

If you don't have a Razorpay account yet: sign up at https://dashboard.razorpay.com/signup with your business details (PAN, bank account) and complete KYC — this can take 1-2 business days to activate for live payments. You can create the links before KYC finishes; they just won't accept real payments until activation completes.

---

## Step 1 — Go to Payment Links

Razorpay Dashboard → **Payment Links** (left sidebar) → **Create Payment Link**.

## Step 2 — Create these 4 links (exact settings below)

For **each** of the 4 products, fill in:

| Field | Career Choice | YouTube Builder | Trading Agent | Bundle |
|---|---|---|---|---|
| **Title** | FreedomStack — Career Choice | FreedomStack — YouTube Builder | FreedomStack — Trading Agent | FreedomStack — Full Bundle |
| **Amount** | ₹299 | ₹199 | ₹99 | ₹399 |
| **Description** | Career Choice module — one-time purchase | YouTube Builder module — one-time purchase | Trading Agent module — one-time purchase | All 3 modules — one-time purchase |
| **Accept partial payments** | No | No | No | No |

Also, for all 4:
- **Customer details to collect**: turn ON **Email** (required — this is how the receipt + delivery page link reaches them if they close the tab). Phone number optional.
- **Notes** (optional but useful): add a note like `product: career-choice` so you can tell which product a payment was for when you check your Razorpay dashboard later.

## Step 3 — Set the redirect URL (the important part)

Scroll to **Advanced Options** (or **After Payment** settings, Razorpay's UI names this slightly differently depending on your account version) and set:

- **Redirect after payment**: turn this ON.
- **Redirect URL** — this now goes to `consent.html` first (not straight to the delivery page). That page collects the customer's Name/Email/Phone + license consent, logs it, and only then forwards them to their delivery page. The `?product=...` part on each URL is what tells `consent.html` which delivery page to send them to next — use the matching URL for each link (replace `freedomstack.in` with your actual live domain if different):

| Product | Redirect URL |
|---|---|
| Career Choice | `https://freedomstack.in/consent.html?product=career-choice` |
| YouTube Builder | `https://freedomstack.in/consent.html?product=youtube-builder` |
| Trading Agent | `https://freedomstack.in/consent.html?product=trading-agent` |
| Bundle | `https://freedomstack.in/consent.html?product=bundle` |

This is what makes the "post-payment delivery" work with no backend: Razorpay sends the customer to `consent.html` right after they pay successfully; once they tick the consent box and submit, `consent.html` sends them on to the matching `deliver-*.html` page with their build prompts.

## Step 4 — Save and copy the link

After creating each Payment Link, Razorpay shows you a URL like `https://rzp.io/l/abc123xyz`. Copy it.

## Step 5 — Paste the 4 URLs into the site

Open `index.html` in this folder, find the block that starts with:
```
window.RAZORPAY_LINKS = {
```
(search for `RAZORPAY_LINKS` — it's near the Pricing section) and replace the 4 placeholder text values with your real 4 URLs, matching each key to the right product:

```js
window.RAZORPAY_LINKS = {
  "buy-career-choice":   "https://rzp.io/l/YOUR_REAL_LINK_1",
  "buy-youtube-builder": "https://rzp.io/l/YOUR_REAL_LINK_2",
  "buy-trading-agent":   "https://rzp.io/l/YOUR_REAL_LINK_3",
  "buy-bundle":          "https://rzp.io/l/YOUR_REAL_LINK_4"
};
```

Save, commit, and push — the 4 "Buy" buttons on the live site will then point straight to Razorpay checkout.

## Step 6 — Test before going live

Razorpay Payment Links support a **Test Mode** (toggle in the dashboard, top right). Switch to Test Mode, create one test link with Razorpay's test card numbers (listed in their docs), and click through your own "Buy" button to confirm: checkout opens → test payment succeeds → you land on `consent.html` → after filling the consent form you land on the correct `deliver-*.html` page. Once confirmed, switch back to Live Mode and re-create the 4 links for real (test-mode links and live-mode links are separate — don't ship a test link).

---

### What this does NOT do (know this going in)
- No webhook, no server — if a customer closes the tab right after paying before the redirect finishes, they won't see the delivery page, but they will still get Razorpay's own email receipt; you'll want to manually send them the right `deliver-*.html` link if they write in. (Flag this to the support agent once it's built — it should know to do this.)
- Refund handling is manual — initiate it from the Razorpay Dashboard → Payments tab, there's no automation for this yet.
