import Link from "next/link";
import { RichText } from "@/components/RichText";
import { PageHero } from "@/components/PageHero";
import { getSettings } from "@/lib/hotel";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/privacy");
export default async function Privacy() {
  const s = await getSettings();
  return (
    <>
      <PageHero title="Privacy" />
      <section className="band narrow">
      <h2>What we store</h2>
      <p>When you send an enquiry, we store what you type into the form: your name, phone number, email address, dates, number of guests and message. Hotel staff use it to reply to you and arrange your stay.</p>
      <p>To stop misuse of our forms, we keep a scrambled form of your internet address for about a day.</p>
      <h2>Cookies and visitor counts</h2>
      <p>This website has no advertising and no tracking cookies. We count how often each page is opened, without storing who opened it. Your browser remembers that you have seen the loading screen until you close the tab. The only cookie is for hotel staff who sign in.</p>
      <p>Pages with a map load it from Google when you scroll to it, and some photos are loaded from Unsplash. Their own privacy rules then apply.</p>
      <h2>Your information</h2>
      <p>To see, correct or delete what we hold about you, <Link href="/contact">contact the hotel</Link>.</p>
      {s.policy_privacy && <RichText text={s.policy_privacy} />}
      </section>
    </>
  );
}
