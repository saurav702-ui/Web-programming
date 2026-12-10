(() => {
  const weekList = document.querySelector("#week-list");
  const searchInput = document.querySelector("#project-search");
  const resultCount = document.querySelector("#result-count");
  const emptyState = document.querySelector("#empty-state");
  const footerTotal = document.querySelector("#footer-total");

  const projects = [
    {
      code: "01",
      title: "Week 14.1 · GitHub Portfolio",
      files: [
        ["GitHub Portfolio", "github-portfolio.html"],
        ["Open GitHub Profile", "https://github.com/saurav702-ui"]
      ]
    },
    {
      code: "02",
      title: "Week 14.1 · Repository Explorer",
      files: [
        ["Repository Explorer", "repository-explorer.html"],
        ["Explore saurav702-ui", "https://github.com/saurav702-ui?tab=repositories"]
      ]
    },
    {
      code: "03",
      title: "Week 14.1 · Fetch API Exercises",
      files: [
        ["Four Fetch API Exercises", "fetch-api-exercises.html"]
      ]
    }
  ];

  function render(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = projects.map(project => ({
      ...project,
      files: project.files.filter(([label, href]) =>
        (project.title + " " + label + " " + href).toLowerCase().includes(q)
      )
    })).filter(project => project.title.toLowerCase().includes(q) || project.files.length);

    weekList.innerHTML = filtered.map(project => `
      <details class="week" open>
        <summary>
          <span class="week-number">${project.code}</span>
          <span class="week-title">${project.title}</span>
          <span class="week-count">${project.files.length} links</span>
          <span class="chevron" aria-hidden="true"></span>
        </summary>
        <div class="task-grid">
          ${project.files.map(([label, href]) => `
            <a class="task-link" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>
              <span>${label}</span>
            </a>
          `).join("")}
        </div>
      </details>
    `).join("");

    resultCount.textContent = `${filtered.reduce((n, p) => n + p.files.length, 0)} links`;
    emptyState.style.display = filtered.length ? "none" : "block";
    emptyState.textContent = "No Week 14.1 projects match your search.";
    footerTotal.textContent = `${projects.length} projects · Saurav Luitel`;
  }

  searchInput.addEventListener("input", event => render(event.target.value));
  render();
})();
