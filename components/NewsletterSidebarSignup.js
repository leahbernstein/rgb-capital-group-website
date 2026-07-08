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

export default function NewsletterSidebarSignup() {
  return (
    <div className="rounded-md border border-accent/30 bg-[#fdf3ea] p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">Subscribe</p>
      <h3 className="mt-3 font-serif text-xl text-[#2b2b2b]">Get RGB Perspectives every week</h3>
      <p className="mt-2 text-sm text-muted">
        Free. No spam. Delivered to your inbox every Monday.
      </p>

      <form
        action={MAILCHIMP_ACTION_URL}
        method="post"
        target="_blank"
        className="mt-4 flex flex-col gap-3"
      >
        <input
          type="email"
          name="EMAIL"
          id="mce-EMAIL"
          required
          placeholder="your@email.com"
          className="w-full rounded-md border border-line bg-brand px-4 py-3 text-sm
            text-white outline-none transition-shadow duration-200 placeholder:text-white/60
            focus:shadow-md"
        />

        {/* Mailchimp anti-bot field — must stay hidden and empty */}
        <div style={{ position: "absolute", left: "-5000px" }} aria-hidden="true">
          <input type="text" name={MAILCHIMP_BOT_FIELD_NAME} tabIndex="-1" defaultValue="" />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white
            transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-hover
            hover:shadow-lg hover:shadow-brand/30 active:translate-y-0"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}