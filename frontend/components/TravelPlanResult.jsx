function formatLabel(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function formatNumber(value, label, currency = false) {
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value);

  return currency || /cost|price|budget/i.test(label)
    ? `₹${formatted}`
    : formatted;
}

function JsonValue({ value, label = "", currency = false }) {
  if (value === null || value === undefined) {
    return <span className="travel-plan-empty">Not provided</span>;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span className="travel-plan-empty">None listed</span>;
    }

    if (value.every(isObject)) {
      return (
        <div className="travel-plan-nested-list">
          {value.map((item, index) => (
            <article
              className="travel-plan-nested-card"
              key={`${label}-${index}`}
            >
              <JsonValue value={item} currency={currency} />
            </article>
          ))}
        </div>
      );
    }

    const isTagList = label === "places" || label === "food";
    return (
      <ul className={isTagList ? "travel-plan-tags" : "travel-plan-list"}>
        {value.map((item, index) => (
          <li key={`${label}-${index}`}>
            <JsonValue value={item} label={label} currency={currency} />
          </li>
        ))}
      </ul>
    );
  }

  if (isObject(value)) {
    return (
      <dl className="travel-plan-data-grid">
        {Object.entries(value).map(([key, child]) => (
          <div className="travel-plan-data-field" key={key}>
            <dt>{formatLabel(key)}</dt>
            <dd>
              <JsonValue
                value={child}
                label={key}
                currency={currency || key === "budgetBreakdown"}
              />
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  if (typeof value === "number") {
    return <span>{formatNumber(value, label, currency)}</span>;
  }

  if (typeof value === "boolean") {
    return <span>{value ? "Yes" : "No"}</span>;
  }

  return <span>{String(value)}</span>;
}

function DayCard({ day, index }) {
  if (!isObject(day)) {
    return (
      <article className="travel-plan-day-card">
        <JsonValue value={day} label="day" />
      </article>
    );
  }

  const details = Object.entries(day).filter(
    ([key]) => key !== "day" && key !== "title",
  );

  return (
    <article className="travel-plan-day-card">
      <div className="travel-plan-day-heading">
        <span className="travel-plan-day-number">
          Day {day.day ?? index + 1}
        </span>
        <h4>{day.title || `Itinerary item ${index + 1}`}</h4>
      </div>
      {details.length > 0 && (
        <div className="travel-plan-day-details">
          {details.map(([key, value]) => (
            <div className="travel-plan-day-detail" key={key}>
              <h5>{formatLabel(key)}</h5>
              <JsonValue value={value} label={key} />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function PlanSection({ title, description, children, className = "" }) {
  return (
    <section className={`travel-plan-section ${className}`}>
      <div className="travel-plan-section-heading">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}

function renderPlanField(key, value) {
  if (key === "summary") {
    return (
      <div className="travel-plan-summary" key={key}>
        <p className="travel-plan-summary-label">THE TRIP AT A GLANCE</p>
        <div className="travel-plan-summary-copy">
          <JsonValue value={value} label={key} />
        </div>
      </div>
    );
  }

  if (key === "dailyItinerary") {
    return (
      <PlanSection
        key={key}
        title="Your day-by-day itinerary"
        description="A flexible outline for making the most of each day."
        className="travel-plan-itinerary-section"
      >
        {Array.isArray(value) && value.length > 0 ? (
          <div
            className={`travel-plan-days${value.length % 2 ? " has-odd-days" : ""}`}
          >
            {value.map((day, index) => (
              <DayCard day={day} index={index} key={`day-${index}`} />
            ))}
          </div>
        ) : (
          <JsonValue value={value} label={key} />
        )}
      </PlanSection>
    );
  }

  if (key === "travelSuggestions") {
    return (
      <PlanSection
        key={key}
        title="Travel suggestions"
        className="travel-plan-suggestions-section"
      >
        {Array.isArray(value) && value.length > 0 ? (
          <ol className="travel-plan-suggestions">
            {value.map((suggestion, index) => (
              <li key={`suggestion-${index}`}>
                <span className="travel-plan-suggestion-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <JsonValue value={suggestion} label={key} />
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <JsonValue value={value} label={key} />
        )}
      </PlanSection>
    );
  }

  if (key === "budgetBreakdown" && isObject(value)) {
    return (
      <PlanSection
        key={key}
        title="Estimated budget breakdown"
        description="* Indicative costs in Indian rupees."
        className="travel-plan-budget-section"
      >
        <div className="travel-plan-budget-grid">
          {Object.entries(value).map(([category, amount]) => (
            <article className="travel-plan-budget-card" key={category}>
              <span>{formatLabel(category)}</span>
              <strong>
                <JsonValue value={amount} label={category} currency />
              </strong>
            </article>
          ))}
        </div>
      </PlanSection>
    );
  }

  return (
    <PlanSection
      key={key}
      title={formatLabel(key)}
      className="travel-plan-extra"
    >
      <JsonValue value={value} label={key} />
    </PlanSection>
  );
}

export default function TravelPlanResult({ data }) {
  if (data === undefined) return null;

  console.log("Rendering TravelPlanResult with data:", data.data);

  const fields = isObject(data.data)
    ? Object.entries(data.data)
    : [["plan", data.data]];

  return (
    <section
      className="travel-plan-result"
      id="generated-trip"
      aria-labelledby="generated-trip-title"
    >
      <header className="travel-plan-result-heading">
        <div className="travel-plan-heading-mark" aria-hidden="true">
          ✳
        </div>
        <div>
          <p className="section-eyebrow">MADE AROUND YOU</p>
          <h2 id="generated-trip-title">Your trip, thoughtfully planned.</h2>
        </div>
      </header>
      <div className="travel-plan-content">
        {fields.map(([key, value]) => renderPlanField(key, value))}
      </div>
    </section>
  );
}
