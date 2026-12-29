import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { accountResults } from "@/lib/content/account-results";

export function AccountResults() {
  return (
    <section data-testid="account-results" className="bg-surface">
      <Container className="py-10 lg:py-12">
        <Reveal className="text-center">
          <Eyebrow>Client Results</Eyebrow>
          <RevealText className="mt-4 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-ink sm:text-[2.375rem] lg:text-[2.625rem]">
            Results From Real Accounts
          </RevealText>
        </Reveal>

        <Reveal delay={120}>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {accountResults.map((result) => (
              <li
                key={result.account}
                className="card-lift flex h-full flex-col rounded-lg border border-line bg-white p-7 shadow-card"
              >
                <h3 className="text-[0.9375rem] font-bold text-ink">
                  {result.account}
                </h3>
                <p className="mt-1 text-[0.8125rem] text-subtle">
                  {result.period}
                </p>
                <p className="mt-6 text-[2.5rem] leading-none font-bold tracking-[-0.02em] text-teal-600">
                  {result.change}
                </p>
                <p className="mt-2 text-[0.875rem] font-medium text-ink">
                  {result.metric}
                </p>
                <p className="mt-5 border-t border-line pt-5 text-[0.9375rem] leading-[1.65] text-muted">
                  {result.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-[72ch] text-center text-[0.8125rem] leading-[1.6] text-subtle">
            Each result is from one account, with the brand name withheld.
            Seasonality and other factors also play a part, and your results
            will differ.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
