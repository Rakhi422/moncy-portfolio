import { useEffect } from "react";
import { useLoading } from "../context/LoadingProvider";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();

  useEffect(() => {
    if (percent < 100) return;

    const timer = window.setTimeout(() => {
      document.querySelector("main.main-body")?.classList.add("main-active");
      import("./utils/initialFX").then(({ initialFX }) => initialFX());
      setIsLoading(false);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [percent, setIsLoading]);

  return (
    <div className="portfolio-loader" role="status" aria-live="polite">
      <div className="loader-wordmark">
        <span className="site-logo-mark">A</span>
        <span>ABHISHEK KUMAR</span>
      </div>
      <div className="loader-message">
        <span>Senior Graphic Designer &amp; Video Editor</span>
        <strong>Preparing the portfolio</strong>
      </div>
      <div
        className="loader-progress-track"
        role="progressbar"
        aria-label="Portfolio loading"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.min(100, percent)}
      >
        <span style={{ width: `${Math.min(100, percent)}%` }} />
      </div>
      <span className="loader-percent">{Math.min(100, percent)}%</span>
    </div>
  );
};

export default Loading;
