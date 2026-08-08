export const FG_OFFICE = {
  line1: "#107, 2nd Main, MLA Layout",
  line2: "RT Nagar, Bengaluru, Karnataka — 560032",
  full: "#107, 2nd Main, MLA Layout, RT Nagar, Bengaluru, Karnataka 560032",
  mapsQuery: "FG Media MLA Layout RT Nagar Bengaluru Karnataka 560032",
};

export const FG_CONTACT = {
  website: "https://www.fgco.in",
  websiteLabel: "www.fgco.in",
  email: "pro@fgco.in",
  awardsEmail: "hitawards@fgco.in",
  whatsappDisplay: "+91 73820 98888",
  whatsappLink: "https://wa.me/917382098888",
  phone: "+91 73820 98888",
};

export const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  FG_OFFICE.mapsQuery,
)}&output=embed`;

export const googleMapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  FG_OFFICE.full,
)}`;

export const inquiryTypes = [
  "General Inquiry",
  "InViGIL / Technology",
  "ViERA Platform",
  "Media Wing / Publications",
  "Automobile Wing",
  "AP MEDIA Foundation",
  "HIT ViERA Awards",
  "Videos & Content",
  "Advertising & Partnerships",
  "Press & Media",
] as const;
