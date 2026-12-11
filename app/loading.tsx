import '@/components/Preloader.css';

export default function Loading() {
  return (
    <div className="preloader preloader--enter" role="status" aria-live="polite" aria-label="Loading your experience">
      <div className="preloader__columns" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="preloader__col" />
        ))}
      </div>
      <p className="preloader__phrase">
        <span className="preloader__word" style={{ animationDelay: '0ms' }}>
          loading
        </span>
        <span className="preloader__word" style={{ animationDelay: '140ms' }}>
          your
        </span>
        <span className="preloader__word" style={{ animationDelay: '280ms' }}>
          experience.
        </span>
      </p>
    </div>
  );
}
