// How patients reach the practice by text or phone. One place to change when the
// text line moves.
//
// "pre-port": texting runs on its own line (855) and calls go to the main line.
// "post-port": texting moves to the main line, so one number does both. At that
// point also update the 855 links in content/contact.json, content/virtual-care.json
// and components/layout/Footer.tsx.
export const CONTACT_PHASE = "post-port" as "pre-port" | "post-port";

export const CALL_LINE = { display: "(772) 569-3212", tel: "+17725693212" };

const PRE_PORT_TEXT_LINE = { display: "(855) 430-8172", tel: "+18554308172" };

export const TEXT_LINE = CONTACT_PHASE === "pre-port" ? PRE_PORT_TEXT_LINE : CALL_LINE;

// Pop-up hours: the nurse line covers lunch, so the 12 to 1 closure is not listed here.
export const HOURS = "Monday to Friday, 8 am to 5 pm.";

// Shareable contact card patients can save to their phone. Static file in public/.
export const CONTACT_CARD = {
  href: "/vero-beach-pediatrics-and-adult-medicine.vcf",
  label: "Save us to your contacts",
};

// Online booking (Yosi). One place to change the URL. Every "Book online" button
// and the /contact/ "open in a new tab" link use it, and BookOnlineTracking
// matches clicks on it by href.
export const BOOK_ONLINE = {
  href: "https://schedule.yosicare.com/2ce5dea52d9c2339d2eb678d5eb3f7b8?utm_source=verobeachadultmedicine&utm_medium=website&utm_campaign=book-online",
  label: "Book online",
};
