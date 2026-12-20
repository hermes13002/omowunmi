export default function OmowunmiLogo({ showTagline = true }) {
  return (
    <span className="omowunmi-logo omowunmi-logo-editorial">
      <span className="omowunmi-logo-text">
        <span className="omowunmi-logo-name omowunmi-wordmark-lg">
          Omowunmi<span className="omowunmi-wordmark-dot">.</span>
        </span>
        {showTagline && (
          <span className="omowunmi-logo-tag omowunmi-tag-rule">
            <span className="omowunmi-rule" aria-hidden="true" />
            SICKLE MOM SANCTUARY
          </span>
        )}
      </span>
    </span>
  );
}
