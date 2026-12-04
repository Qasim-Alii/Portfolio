import { Container } from "@/components/site/Container";
import { RollButton } from "@/components/site/RollButton";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80svh] flex-col justify-center pt-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-signal">404 — not found</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
        No vectors <span className="font-serif font-normal italic text-signal">matched</span>.
      </h1>
      <p className="mt-6 max-w-md text-lg text-paper-dim">
        The page you&apos;re looking for doesn&apos;t exist — or it moved.
      </p>
      <div className="mt-10">
        <RollButton href="/">Back home</RollButton>
      </div>
    </Container>
  );
}
