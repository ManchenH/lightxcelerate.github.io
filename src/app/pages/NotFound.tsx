import { Container, ButtonLink } from "../site/ui";

export default function NotFound() {
  return (
    <Container className="pb-28 pt-40">
      <h1 className="text-4xl font-semibold tracking-[-0.02em] text-ink">This page doesn't exist</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-steel">The link may be out of date. Start from the home page or use the menu above.</p>
      <div className="mt-8">
        <ButtonLink to="/">Go to the home page</ButtonLink>
      </div>
    </Container>
  );
}
