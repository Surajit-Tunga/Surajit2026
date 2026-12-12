import { useState } from "react";
import { publications } from "../content.js";
import WindowCard from "./WindowCard.js";

const PUBLICATION_TYPES = ["Article", "Patent"];

export default function Publications() {
  const [activeType, setActiveType] = useState(PUBLICATION_TYPES[0]);
  const filteredPublications = publications.filter(
    (item) => item.type === activeType,
  );

  return (
    <div className="publications-strip">
      <div className="section">
        <h2 className="section-header">Publications</h2>
        <div className="filter-bar">
          {PUBLICATION_TYPES.map((type) => (
            <button
              key={type}
              className={`filter-btn${activeType === type ? " active" : ""}`}
              onClick={() => setActiveType(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="timeline">
          {filteredPublications.map((item) => (
            <div key={item.id} className="timeline-item">
              <WindowCard title={item.publisher} className="timeline-card">
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-title">{item.title}</span>
                <p className="timeline-desc">{item.description}</p>
                {item.type === "Article" && item.cite && (
                  <p className="publication-citation">
                    <strong>Citation:</strong> {item.cite}
                  </p>
                )}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                    style={{ width: "fit-content" }}
                  >
                    See More ↗
                  </a>
                )}
              </WindowCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
