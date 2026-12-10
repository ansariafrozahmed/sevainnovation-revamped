const TIMELINE_DATA = [
  { id: 1, date: "21 Sep", title: "Official launch", color: "#1A365D" },
  { id: 2, date: "21 Sep – 30 Oct", title: "Application window", color: "#3182CE" },
  { id: 3, date: "21 Sep – 30 Oct", title: "Partner activation and mobilisation", color: "#2C5282" },
  { id: 4, date: "30 Oct, 11:59 PM", title: "Application closure", color: "#DD6B20" },
  { id: 5, date: "31 Oct", title: "Eligibility screening", color: "#805AD5" },
  { id: 6, date: "1 – 5 Nov", title: "Assessment consolidation and verification", color: "#E53E3E" },
  { id: 7, date: "6 – 10 Nov", title: "Selected applicant communication and due diligence", color: "#D69E2E" },
  { id: 8, date: "11 – 13 Nov", title: "Applicant orientation", color: "#38A169" },
  { id: 9, date: "14 – 15 Nov", title: "Jury onboarding and calibration", color: "#667EEA" },
  { id: 10, date: "16 – 25 Nov", title: "Online presentations of selected applications", color: "#319795" },
  { id: 11, date: "26 – 27 Nov", title: "Score consolidation and moderation", color: "#2B6CB0" },
  { id: 12, date: "28 Nov", title: "Shortlisting of semifinalists", color: "#2D3748" },
  { id: 13, date: "29 Nov – 3 Dec", title: "Final programme preparation", color: "#ED8936" },
  { id: 14, date: "9 Dec @Nagpur", title: "Final programme and presentations", color: "#9F7AEA" }
];

function renderSevaFirstTimeline(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = `<div class="sf-timeline-wrapper">`;
  html += `<div class="sf-timeline-grid">`;

  // Right Connector (Row 1 to 2)
  html += `
    <div class="sf-connector sf-connector-right">
      <div class="sf-curve-icon">📋</div>
    </div>
  `;

  // Left Connector (Row 2 to 3)
  html += `
    <div class="sf-connector sf-connector-left">
      <div class="sf-curve-icon">👥</div>
    </div>
  `;

  TIMELINE_DATA.forEach((item, index) => {
    let row = Math.floor(index / 5) + 1; // 1, 2, or 3
    let col = (index % 5) + 1;           // 1 to 5

    let direction = (row === 2) ? "left" : "right";
    let actualCol = (row === 2) ? (7 - col) : (col + 1); // Grid cols are 2 to 6

    let isFirstInRow = (col === 1);
    let isLastInRow = (col === 5);

    let shapeClass = `sf-dir-${direction}`;
    if (isFirstInRow) shapeClass += ` sf-pos-first`;
    if (isLastInRow) shapeClass += ` sf-pos-last`;

    html += `
      <div class="sf-item ${shapeClass}" style="grid-row: ${row}; grid-column: ${actualCol}; --item-color: ${item.color};">
        <div class="sf-arrow">
          <span class="sf-date">${item.date}</span>
        </div>
        <div class="sf-title">${item.title}</div>
      </div>
    `;
  });

  html += `</div></div>`;
  container.innerHTML = html;
}

// Auto-initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  renderSevaFirstTimeline("timeline-flowchart-container");
});
