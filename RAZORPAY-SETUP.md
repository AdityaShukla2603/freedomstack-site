# Setting up Razorpay Payment Pages for FreedomStack

You need **4 Payment Pages** in your own Razorpay Dashboard — one per product. Each one takes about 3-4 minutes. Do this once; the 4 URLs you get go into `index.html` (in the `window.RAZORPAY_LINKS` block) and nowhere else needs to change.

**Important: use Payment Pages, not Payment Links.** Razorpay "Payment Links" (Dashboard → Payment Links) are **single-use** — the moment one customer pays through a link, it locks permanently to "PAID" and can never accept a second payment from anyone else. That makes them unusable for a storefront "Buy" button that many different customers click over time. "Payment Pages" (Dashboard → Payment Pages) are a separate product built for exactly this — reusable by unlimited customers, with a dashboard-configurable automatic redirect after payment. This guide only covers Payment Pages.

If you don't have a Razorpay account yet: sign up at https://dashboard.razorpay.com/signup with your business details (PAN, bank account) and complete KYC — this can take 1-2 business days to activate for live payments.

---

## Step 1 — Go to Payment Pages

Razorpay Dashboard → **Payment Pages** (left sidebar) → **+ New Payment Page** → **Select Payment page**.

## Step 2 — Create these 4 pages (exact settings below)

For **each** of the 4 products, fill in:

| Field | Career Choice | Youtube Automation Builder | Trading Agent | Bundle |
|---|---|---|---|---|
| **Title** | Career Choice | Youtube Automation Builder | Trading Agent | Freedomstack Bundle |
| **Description** | Congratulations! Your future self just thanked you for the choice you made today - Career Choice | Congratulations! Your future self just thanked you for the choice you made today - Youtube Automation Builder | Congratulations! Your future self just thanked you for the choice you made today - Trading Agent | Congratulations! Your future self just thanked you for the choice you made today - All 3 Modules |
| **Amount (Fixed Amount)** | ₹349.00 | ₹249.00 | ₹149.00 | ₹549.00 |

Also, for all 4, under **Contact Us** (required to publish — the page won't publish without both):
- **Support email**: `support@freedomstack.in`
- **Support phone**: `9200002603`

## Step 3 — Set the URL slug and redirect (Page Settings → gear icon)

Click the gear/settings icon at the top of the page builder. Set:

- **URL of this page** (slug) — use a clean, memorable slug per product:

| Product | Slug |
|---|---|
| Career Choice | `freedomstack-career-choice` |
| Youtube Automation Builder | `freedomstack-youtube-builder` |
| Trading Agent | `freedomstack-trading-agent` |
| Bundle | `freedomstack-bundle` |

- **Action after successful payment?** → check **Redirect to your website** and set the URL to the matching delivery page:

| Product | Redirect URL |
|---|---|
| Career Choice | `https://freedomstack.in/deliver-career-choice.html` |
| Youtube Automation Builder | `https://freedomstack.in/deliver-youtube-builder.html` |
| Trading Agent | `https://freedomstack.in/deliver-trading-agent.html` |
| Bundle | `https://freedomstack.in/deliver-bundle.html` |

Click **Save** on this modal.

This is what makes "post-payment delivery" work with no backend: Razorpay sends the customer straight to their delivery page right after they pay successfully; that page shows up blurred behind a consent pop-up (Name/Email/Phone + license tick), and once they submit it, the page unlocks and shows their build prompts.

## Step 4 — Publish and copy the link

Click **Publish Page**. Razorpay shows "Your page is now live!" with a **Page URL** like `https://rzp.io/rzp/freedomstack-career-choice`. Copy it.

## Step 5 — Paste the 4 URLs into the site

Open `index.html` in this folder, find the block that starts with:
```
window.RAZORPAY_LINKS = {
```
(search for `RAZORPAY_LINKS` — it's near the Pricing section) and make sure the 4 values match your real published Payment Page URLs:

```js
window.RAZORPAY_LINKS = {
  "buy-career-choice":  "https://rzp.io/rzp/freedomstack-career-choice",
  "buy-youtube-builder":"https://rzp.io/rzp/freedomstack-youtube-builder",
  "buy-trading-agent":  "https://rzp.io/rzp/freedomstack-trading-agent",
  "buy-bundle":         "https://rzp.io/rzp/freedomstack-bundle"
};
```

Save, commit, and push — the 4 "Buy" buttons on the live site will then point straight to Razorpay checkout, and each will support unlimited repeat customers with automatic post-payment redirect.

## Step 6 — Test before trusting it live

Since Payment Pages don't have a separate test-mode toggle the same way Payment Links do, the safest check is: open each published page URL yourself, confirm the amount and title are correct, and (optionally) do one real small test transaction on one page to confirm the redirect lands on the correct `deliver-*.html` page, blurred behind the consent pop-up — then confirm that same page can still accept a second payment afterwards (unlike the old Payment Links, it should).

---

### What this does NOT do (know this going in)
- No webhook, no server — if a customer closes the tab right after paying before the redirect finishes, they won't see the delivery page, but they will still get Razorpay's own email receipt; you'll want to manually send them the right `deliver-*.html` link if they write in. (Flag this to the support agent once it's built — it should know to do this.)
- Refund handling is manual — initiate it from the Razorpay Dashboard → Payments tab, there's no automation for this yet.
- If you ever need to change the price or redirect URL, edit the same Payment Page from Razorpay Dashboard → Payment Pages (don't create a new one — that would give you a new URL and break the link already wired into `index.html`).
