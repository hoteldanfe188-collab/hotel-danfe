"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="hero small"><div className="hero-in">
      <h1>Something <em>went wrong</em></h1>
      <p className="hero-text">The page could not load. Please try again in a moment.</p>
      <p className="actions"><button className="button bright" onClick={reset}>Try again</button></p>
    </div></section>
  );
}
