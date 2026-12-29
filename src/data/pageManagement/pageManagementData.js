// Data for Page Management

export const PRIVACY_POLICY_HTML = `
<p>Learn what information we collect when you create an account and how we use it.</p>
<h3><strong>1. Information we collect</strong></h3>
<ul>
  <li>Account details such as your name, phone number and email address.</li>
  <li>Prospect details and follow-up notes you add to your account.</li>
</ul>
<h3><strong>2. How we use your information</strong></h3>
<p>We use these details to verify your account, display your saved prospects and send reminders you request.</p>
<h3><strong>3. Your choices</strong></h3>
<p>You can update your profile and manage notifications in the app.</p>
`;

export const INITIAL_PAGES = [
  {
    id: "page-1",
    title: "About Us",
    slug: "about-us",
    preview: "Dnetwrokgrow helps you manage prospects, follow-ups and business goals...",
    status: "Active",
    content: "<p>Dnetwrokgrow helps you manage prospects, follow-ups and business goals.</p>",
  },
  {
    id: "page-2",
    title: "Privacy Policy",
    slug: "privacy-policy",
    preview: "Learn what information we collect when you create an account and how we use it...",
    status: "Active",
    content: PRIVACY_POLICY_HTML,
  },
  {
    id: "page-3",
    title: "Terms & Conditions",
    slug: "terms-conditions",
    preview: "These terms explain how you can use the app and manage your subscription...",
    status: "Active",
    content: "<p>These terms explain how you can use the app and manage your subscription.</p>",
  },
  {
    id: "page-4",
    title: "Refund Policy",
    slug: "refund-policy",
    preview: "Find out how to submit a refund request for a subscription payment...",
    status: "Active",
    content: "<p>Find out how to submit a refund request for a subscription payment.</p>",
  },
  {
    id: "page-5",
    title: "Cancellation Policy",
    slug: "cancellation-policy",
    preview: "Learn how to cancel a subscription and check your remaining access...",
    status: "Active",
    content: "<p>Learn how to cancel a subscription and check your remaining access.</p>",
  },
  {
    id: "page-6",
    title: "Disclaimer",
    slug: "disclaimer",
    preview: "The examples and figures shown in the app are for illustration only...",
    status: "Active",
    content: "<p>The examples and figures shown in the app are for illustration only.</p>",
  },
  {
    id: "page-7",
    title: "Contact Us",
    slug: "contact-us",
    preview: "Contact our team for questions about your account or subscription...",
    status: "Active",
    content: "<p>Contact our team for questions about your account or subscription.</p>",
  },
  {
    id: "page-8",
    title: "Help & Support",
    slug: "help-support",
    preview: "Get help with signing in, managing leads and updating your profile...",
    status: "Active",
    content: "<p>Get help with signing in, managing leads and updating your profile.</p>",
  },
];

export const PAGE_STATUS_OPTIONS = ["Active", "Inactive"];
