import Link from "next/link";
import InfoCard from "../components/InfoCard";

export default function Home() {
  return (
    <div>
      <h2>Welcome to Study Smart</h2>
      <p>
        This website helps students build better study habits with simple,
        practical tips.
      </p>
      <div className="grid">
        <InfoCard
          icon="📅"
          title="Stay Consistent"
          description="Short daily sessions beat last-minute cramming."
        />
        <InfoCard
          icon="📵"
          title="Reduce Distractions"
          description="Put your phone away while studying."
        />
      </div>
      <Link href="/tips" className="button">
        See all tips →
      </Link>
    </div>
  );
}