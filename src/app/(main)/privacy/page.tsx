import { ContactLink, LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata = {
  title: "Privacy Policy",
  description: "What StudioSpace saves about you, why, who can see it and how to have it removed.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy."
      description="What we save, what we use it for, and who can see it. No ads, no tracking, no selling your data."
      updated="January 1, 2027"
      sections={SECTIONS}
    />
  );
}

const SECTIONS: LegalSection[] = [
  {
    id: "what-we-save",
    title: "What we save",
    paragraphs: [
      "Only what StudioSpace needs to work. You can look around without an account.",
      "Your account: name, email address and password. The password is stored scrambled, so nobody can read it. You can add a photo, a location and a short bio. If you log in with Google, we get your name, email address and photo from Google, never your Google password.",
      "What you do here: the studios you list, your booking requests and their messages, and the studios you save.",
      "Messages you send through the contact form, and your email address if you ask for news.",
      "Each login, with the network address and browser it came from. To stop misuse, we also count requests by network address, for a day at most.",
    ],
  },
  {
    id: "how-we-use-it",
    title: "What we use it for",
    paragraphs: [
      "To run StudioSpace: log you in, show your studios, pass requests between creators and hosts, and keep two bookings from taking the same time.",
      "We don't show ads, and we don't use your data for anything else.",
    ],
  },
  {
    id: "who-can-see-it",
    title: "Who can see it",
    paragraphs: [
      "Everyone can see the studios you publish, with your name, photo and bio. Your email address and a studio's exact address stay off public pages.",
      "When you ask to book, the host sees your name, your email address and your message. Once they confirm, you see theirs, and the exact address. Both of you can download an invoice with these details.",
      "We never sell your data.",
    ],
  },
  {
    id: "companies-that-help",
    title: "Companies that help us",
    paragraphs: [
      "These companies handle data for us, and may store it outside your country.",
      "Vercel or Render run the site. MongoDB Atlas stores the data. imgbb stores the photos people upload, and anyone with a photo's link can open it. Google handles Google login, if you use it.",
      "Profile photos load straight from the website they are stored on, so that website sees your network address, as with any picture online.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    paragraphs: [
      "Only the cookies that keep you logged in. There are none for ads or statistics.",
      "Your browser also remembers whether you chose the light or dark theme. That never leaves your device.",
    ],
  },
  {
    id: "how-long",
    title: "How long we keep it",
    paragraphs: [
      "Your account, studios and bookings stay until you have them removed.",
      <>
        To close your account, write to us through the <ContactLink />. We then delete your account,
        your studios and your saved list. Past bookings stay for the other person, because the
        record is theirs too.
      </>,
      "You can delete a studio yourself in My Studio Listings.",
    ],
  },
  {
    id: "security",
    title: "How we protect it",
    paragraphs: [
      "The connection to StudioSpace is encrypted, passwords are stored scrambled, and the server checks on every request what you may see or change.",
      <>
        No system is perfect. If you notice a problem, please tell us through the <ContactLink />.
      </>,
    ],
  },
  {
    id: "your-choices",
    title: "Your choices",
    paragraphs: [
      "You can see and change your details in My Profile at any time.",
      <>
        To get a copy of your data, correct it, have it deleted or leave the newsletter, use the{" "}
        <ContactLink />. You can also complain to the data protection authority where you live.
      </>,
    ],
  },
  {
    id: "children",
    title: "Children",
    paragraphs: [
      "StudioSpace is for adults. If we learn that a child has an account, we close it and delete the data.",
    ],
  },
  {
    id: "changes",
    title: "Changes",
    paragraphs: ["When this policy changes, the date at the top changes too."],
  },
];
