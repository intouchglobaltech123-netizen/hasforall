"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AccountModel } from "@/models/account.model";
import { site } from "@/models/site.model";
import { ButtonLink, buttonClass } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { useAccount } from "@/views/components/useAccount";

export function AccountView() {
  const account = useAccount();
  const router = useRouter();
  useEffect(() => {
    if (account === null) router.replace("/login");
  }, [account, router]);

  // The page keeps its height while the browser looks up the account.
  if (!account) return <div className="min-h-[70svh]" />;
  return (
    <section className="shell pb-24 pt-32 md:pt-44">
      <Headline as="h1" size="page">
        {`Hello, ${account.name.split(" ")[0]}`}
      </Headline>
      <p className="mt-3 text-left text-xl text-ink-soft wrap-anywhere">{account.email}</p>
      <div className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4">
        <div data-tilt className="flex flex-col items-start rounded-[1.75rem] bg-mist p-6 lg:p-8">
          <h2 className="text-2xl">Find a course</h2>
          <p className="mb-6 mt-2 text-left text-ink-soft">Search by subject, level, price or language.</p>
          <ButtonLink href="/courses" className="mt-auto">
            Browse courses
          </ButtonLink>
        </div>
        <div data-tilt className="flex flex-col items-start rounded-[1.75rem] bg-mist p-6 lg:p-8">
          <h2 className="text-2xl">Courses you have bought</h2>
          <p className="mb-6 mt-2 text-left text-ink-soft">These open on hasforall.com, with the account you have there.</p>
          <ButtonLink href={site.login} variant="outline" className="mt-auto">
            Open hasforall.com
          </ButtonLink>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" onClick={AccountModel.logOut} className={buttonClass("light")}>
          Log out
        </button>
        <button type="button" onClick={() => AccountModel.remove(account.email)} className="min-h-11 font-semibold text-ink-soft underline-offset-4 hover:text-red hover:underline">
          Delete this demo account
        </button>
      </div>
    </section>
  );
}
