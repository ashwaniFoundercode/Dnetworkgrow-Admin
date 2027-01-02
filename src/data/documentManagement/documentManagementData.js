// Data configuration for Document Management page (YouTube links)
export const DOCUMENT_STATS = [
  { id: "total-docs", label: "Total Links", value: 2, icon: "FileText", tone: "primary" },
  { id: "active-docs", label: "Active Links", value: 2, icon: "CheckCircle2", tone: "primary" },
  { id: "yt-docs", label: "YouTube Links", value: 2, icon: "Video", tone: "primary" },
  { id: "inactive-docs", label: "Inactive Links", value: 0, icon: "XCircle", tone: "warning" },
];

export const DOC_TYPE_OPTIONS = ["YouTube"];
export const DOC_STATUS_OPTIONS = ["Active", "Inactive"];

export const DOCUMENTS_LIST = [
  {
    id: "doc-1",
    type: "YouTube",
    name: "Getting Started Guide",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description: "Step-by-step onboarding video for new users.",
    order: 1,
    status: "Active",
  },
  {
    id: "doc-2",
    type: "YouTube",
    name: "Referral Program Explained",
    url: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    description: "How referral commissions work.",
    order: 2,
    status: "Active",
  },
];
