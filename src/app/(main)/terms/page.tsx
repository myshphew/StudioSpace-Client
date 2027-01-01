import { ContactLink, LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "The plain-language terms for using StudioSpace: accounts, listings, bookings, payments and conduct.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms &amp; Conditions."
      description="The agreement between you and StudioSpace when you browse, book or host. Written to be read, not to be survived."
      updated="January 1, 2027"
      sections={SECTIONS}
    />
  );
}

const SECTIONS: LegalSection[] = [
  {
    id: "about-these-terms",
    title: "About these terms",
    paragraphs: [
      "By using StudioSpace you accept these terms. They describe how the site works today, in plain words, and haven't been checked by a lawyer yet.",
      "StudioSpace is a peer-to-peer marketplace: hosts list creative production spaces, creators send booking requests, and a booking only exists once the host confirms it.",
      "We provide the platform, profiles, listings, request flow and records. We are not the owner, operator or manager of any listed studio, and we don't take part in any booking beyond operating the marketplace itself.",
    ],
  },
  {
    id: "your-account",
    title: "Your account",
    paragraphs: [
      "You need an account to book spaces or list your own. Give accurate details, keep your sign-in to yourself, and tell us if you think someone used your account without permission.",
      "You must be old enough to contract in your jurisdiction. You can host and book with the same account.",
    ],
  },
  {
    id: "listing-a-studio",
    title: "Listing a studio",
    paragraphs: [
      "If you list a space, describe it truthfully: real photos, real equipment, real amenities, real minimum hours. The weekly availability you publish is what creators see — keep it true.",
      "You decide booking rules for your space: opening hours, blocked dates, advance window, cancellation policy and any security deposit. Listings must be spaces you're entitled to offer. We may unpublish listings that mislead.",
    ],
  },
  {
    id: "booking-requests",
    title: "Booking requests",
    paragraphs: [
      "Every booking starts as a request and stays pending until the host confirms it. Nothing is held in the meantime: others can ask for the same time until one request is confirmed.",
      "Hosts confirm or decline as they see fit and don't have to explain why. Once a booking is confirmed, no other booking can be confirmed for the same studio and time.",
    ],
  },
  {
    id: "paying-for-sessions",
    title: "Fees, payments and deposits",
    paragraphs: [
      "Money never moves through StudioSpace. Session fees and any security deposit shown on a listing are arranged and settled directly between host and creator by whatever means both sides agree on.",
      "Both of you can download an invoice for a confirmed booking. It shows the agreed time and price, and isn't proof of payment. StudioSpace gives no refunds or payment protection, so get payment terms clear in writing before the session.",
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations",
    paragraphs: [
      "Creators can cancel a pending or confirmed booking in My Bookings until its start time. Hosts can decline pending requests. The studio's cancellation policy says what the host expects when a confirmed booking is cancelled.",
      "A cancelled booking frees the time for others.",
    ],
  },
  {
    id: "house-rules",
    title: "House rules",
    paragraphs: [
      "During a session, respect the space and the neighbourhood: use the studio as described, honor the host's rules (guests, noise, equipment, closing time) and leave it as you found it.",
      "Don't use a listed space — or StudioSpace itself — for anything unlawful or that would make a host regret giving you the keys.",
    ],
  },
  {
    id: "content-you-share",
    title: "Content you share",
    paragraphs: [
      "Your listings, messages and profile belong to you, but you let us display them on StudioSpace as needed to run it. Only share content you have the rights to.",
      "False, abusive or borrowed content may be removed, and the account that posted it can be limited.",
    ],
  },
  {
    id: "what-we-guarantee",
    title: "What we guarantee — and don't",
    paragraphs: [
      "We promise what the site really does. Two bookings for the same studio and time can't both be confirmed. Only people with an account can host or book. The host sees who is asking before confirming, and the exact address is shown only after that. The price, deposit and cancellation policy are visible before anyone books, and the contact form is always open.",
      "We don't insure sessions, people or equipment, and we don't check identities or inspect studios. A security deposit is agreed and paid between host and creator, so it's their protection, not ours.",
      "We work hard to keep the site available, correct and secure, but we can't guarantee that it always works, that a host will confirm every request, or that every listing is accurate. Hosts write their own.",
    ],
  },
  {
    id: "liability",
    title: "Liability",
    paragraphs: [
      "To the extent the law allows, StudioSpace isn't liable for real or claimed losses tied to a booked session — damage, injury, lost footage, missed deadlines, disputes over fees — or for anything hosts or creators do off the platform.",
      "Where liability can't be excluded outright, it's limited to the smallest amount the law permits.",
    ],
  },
  {
    id: "suspension-and-removal",
    title: "Suspension & removal",
    paragraphs: [
      "We can suspend or close accounts, unpublish listings and remove content for breach of these terms, illegal use, fraud or behavior that endangers the community.",
      <>
        To close your own account, write to us through the <ContactLink />. Records we must keep for
        legal reasons stay.
      </>,
    ],
  },
  {
    id: "changes-law-contact",
    title: "Changes, governing law & questions",
    paragraphs: [
      "These terms change as StudioSpace does. The date at the top shows when they last changed, and using StudioSpace after that means accepting them.",
      <>
        The law of Bangladesh applies. Ask us anything about these terms through the <ContactLink />
        .
      </>,
    ],
  },
];
