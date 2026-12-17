import Image from "next/image";
import Link from "next/link";
import { site } from "@/models/site.model";
import { AccountForm } from "@/views/components/AccountForm";
import { Headline } from "@/views/components/Headline";

const link = "font-semibold text-blue underline-offset-4 hover:underline";

const words = {
  login: { title: "Welcome back", other: "New here?", otherLink: "Sign up", otherHref: "/signup" },
  signup: { title: "Create your account", other: "Already have an account?", otherLink: "Log in", otherHref: "/login" },
};

/** Log in and sign up: the form on one side, a picture on the other. */
export function AccessView({ mode }: { mode: "login" | "signup" }) {
  const { title, other, otherLink, otherHref } = words[mode];
  return (
    <section className="p-2 pb-10 md:p-2.5 md:pb-12">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-mist md:min-h-[min(54rem,calc(100svh-1.25rem))] md:grid-cols-2">
        <div className="mx-auto flex w-full max-w-[30rem] flex-col justify-center px-5 pb-10 pt-28 sm:px-8">
          <Headline as="h1" size="item">
            {title}
          </Headline>
          <p className="mb-7 mt-2 text-left text-lg text-ink-soft">
            {other}{" "}
            <Link href={otherHref} className={link}>
              {otherLink}
            </Link>
          </p>
          <AccountForm key={mode} mode={mode} />
          <p className="mt-6 rounded-2xl bg-page px-4 py-3 text-left text-[0.9375rem] leading-snug">
            This is a demo account, kept only in this browser. Please do not use a password you use elsewhere. For courses
            you have bought,{" "}
            <a href={mode === "login" ? site.login : site.signUp} className={link}>
              {mode === "login" ? "log in" : "sign up"} on hasforall.com
            </a>
            .
          </p>
        </div>
        <div className="relative bg-[#ffdfd1] max-md:hidden">
          <Image src="/scenes/welcome.webp" alt="" fill priority sizes="50vw" className="object-cover object-[50%_80%]" />
        </div>
      </div>
    </section>
  );
}
