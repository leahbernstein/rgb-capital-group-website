/*
  MAILCHIMP SETUP
  ----------------
  1. In Mailchimp: Audience > Signup forms > Embedded forms.
  2. Copy the <form action="..."> URL below into MAILCHIMP_ACTION_URL.
  3. Find the hidden anti-bot input in that same embed code — it looks like
     <input type="text" name="b_XXXXXXXXXXXXXXXXXXXXXXXXX_YYYYYYYYYY" ...> —
     copy that full "name" value into MAILCHIMP_BOT_FIELD_NAME below.
  Leave everything else as-is; this submits as a real (non-JS) form post,
  which is what Mailchimp's embed expects.
*/
const MAILCHIMP_ACTION_URL =
  "https://YOUR-SUBDOMAIN.usXX.list-manage.com/subscribe/post?u=YOUR_U_PARAM&id=YOUR_LIST_ID";
const MAILCHIMP_BOT_FIELD_NAME = "b_YOUR_U_PARAM_YOUR_LIST_ID";

export default function NewsletterSignup() {
  return (
    <div className="rounded-md border border-line bg-[#EEEEEE] p-8 text-center md:p-10">
      <h3 className="font-serif text-2xl text-[#2b2b2b] md:text-3xl">
        Get notified of new posts
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted md:text-base">
        Sign up to receive our weekly market insight the moment it&apos;s published.
      </p>

      <form
        action={MAILCHIMP_ACTION_URL}
        method="post"
        target="_blank"
        className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          name="EMAIL"
          id="mce-EMAIL"
          required
          placeholder="you@email.com"
          className="w-full rounded-full border border-line bg-white px-5 py-3 text-sm
            text-[#2b2b2b] outline-none transition-shadow duration-200 placeholder:text-muted
            focus:border-accent focus:shadow-md"
        />

        {/* Mailchimp anti-bot field — must stay hidden and empty */}
        <div style={{ position: "absolute", left: "-5000px" }} aria-hidden="true">
          <input type="text" name={MAILCHIMP_BOT_FIELD_NAME} tabIndex="-1" defaultValue="" />
        </div>

        <button
          type="submit"
          className="whitespace-nowrap rounded-full bg-brand px-6 py-3 text-sm font-semibold
            text-white transition-all duration-200 ease-out hover:-translate-y-0.5
            hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/30 active:translate-y-0"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}