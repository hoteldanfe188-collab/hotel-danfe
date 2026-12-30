const shapes = ["M0 45C240 85 480 5 720 45S1200 10 1440 45V80H0Z", "M0 20C360 80 1080 10 1440 65V80H0Z", "M0 65C480 5 960 80 1440 15V80H0Z"];
/** The curved edge between two sections. "to" is the colour of the section below. */
export const Wave = ({ to, shape = 0 }: { to: string; shape?: 0 | 1 | 2 }) => (
  <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d={shapes[shape]} fill={`var(--${to})`} /></svg>
);
