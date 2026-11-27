import { existsSync } from "node:fs";
import { about, credentials, education, metrics, projects, roles, skills } from "./content.mjs";

function escape(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function list(values, className, label) {
  return `<ul class="${className}" aria-label="${escape(label)}">${values.map(value => `<li>${escape(value)}</li>`).join("")}</ul>`;
}

function section(id, title, legacyAnchor, body, intro = "") {
  return `<section class="portfolio-section ${id}-section" id="${id}" aria-labelledby="${legacyAnchor}">
    <div class="container">
      <header class="section-heading">
        <h2 id="${legacyAnchor}">${escape(title)}</h2>
        ${intro ? `<p class="section-intro">${escape(intro)}</p>` : ""}
      </header>
      ${body}
    </div>
  </section>`;
}

function imageLink(slug, image, className, label, sizes) {
  if (!existsSync(new URL(`../${image.file}`, import.meta.url))) return "";
  const fullSize = encodeURIComponent(image.file);
  return `<a class="${className}" href="/${fullSize}" aria-label="${escape(label)}">
    <img src="/media/${slug}-640.webp" srcset="/media/${slug}-320.webp 320w, /media/${slug}-640.webp 640w, /media/${slug}-1200.webp ${Math.min(image.width, 1200)}w"
      sizes="${sizes}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" alt="${escape(image.alt)}">
  </a>`;
}

const githubIcon = '<svg class="repo-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="7" r="2.5"/><circle cx="7" cy="18" r="2.5"/><path d="M7 8.5v7M17 9.5c0 4.5-3.5 5-10 5"/></svg>';

function projectCard(project, featured = false) {
  return `<article class="${featured ? "project-feature" : "project-card"}" id="${project.slug}" aria-labelledby="${project.slug}-name">
    ${imageLink(project.slug, project.image, `project-image image-${project.slug}`, `Open full-size ${project.name} project image`, project.image.height > project.image.width ? "(max-width: 740px) 155px, 223px" : "(min-width: 1000px) 515px, (min-width: 510px) 42vw, 85vw")}
    <div class="project-copy">
      <p class="project-type">${escape(project.category)}</p>
      <h3 id="${project.slug}-name">${escape(project.name)}</h3>
      <p class="project-description">${escape(project.description)}</p>
      ${list(project.tech, "tags", `${project.name} technologies`)}
      <div class="project-links">
        <a class="repo-link" href="${escape(project.repo)}" aria-label="View repository for ${escape(project.name)} on GitHub">${githubIcon} View repository</a>
        ${project.site ? `<a href="${escape(project.site)}" aria-label="Explore AuraLogic">Explore AuraLogic</a>` : ""}
        ${project.repoNote ? `<span class="repo-note">${escape(project.repoNote)}</span>` : ""}
      </div>
    </div>
  </article>`;
}

function projectsSection() {
  const [featured, ...otherProjects] = projects;
  return section("projects", "Selected work", "featured-projects",
    `${projectCard(featured, true)}
     <div class="project-grid">${otherProjects.map(project => projectCard(project)).join("")}</div>`,
    "Six projects across machine learning, natural language processing and mobile development.");
}

function aboutSection() {
  const figures = metrics.map(metric => `<a class="metric" href="${metric.href}">
    <strong class="metric-value">${escape(metric.value)}</strong>
    <span class="metric-label">${escape(metric.label)}</span>
  </a>`).join("");
  return section("about", "About me", "about-me", `<div class="about-layout">
    <div class="about-copy">${about.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join("")}
      <h3 class="core-title">Core technologies</h3>
      ${list(about.core, "tags", "Core technologies")}
    </div>
    <div class="metrics" id="at-a-glance" role="group" aria-label="At a glance">${figures}</div>
  </div>`);
}

function experienceSection() {
  const entries = roles.map(role => `<li class="role" id="${role.id}">
    <div class="role-meta"><p class="date">${escape(role.dates)}</p><p class="location">${escape(role.location)}</p></div>
    <div class="role-body">
      <p class="employer">${role.site ? `<a href="${escape(role.site)}">${escape(role.employer)}</a>` : escape(role.employer)}</p>
      <h3>${escape(role.title)}</h3>
      <p class="role-summary">${escape(role.summary)}</p>
      <details class="role-details"><summary>Technical details<span class="sr-only"> for ${escape(role.employer)}</span></summary>
        ${list(role.contributions, "contributions", "Responsibilities and results")}
        ${list(role.tech, "tags", `${role.employer} technologies`)}
      </details>
    </div>
  </li>`).join("");
  return section("experience", "Experience", "professional-experience", `<ol class="timeline">${entries}</ol>`);
}

function educationSection() {
  const entries = education.map(degree => `<article class="education-card">
    <p class="date">${escape(degree.dates)}</p>
    <h3>${escape(degree.title)}</h3>
    <p class="school">${escape(degree.school)}</p>
    <p class="location">${escape(degree.location)}</p>
    ${degree.distinction ? `<p class="distinction">${escape(degree.distinction)}</p>` : ""}
    <details class="module-details"><summary>Key modules<span class="sr-only"> at ${escape(degree.school)}</span></summary>
      ${list(degree.modules, "module-list", "Key modules")}
    </details>
    ${degree.image ? imageLink("degree", degree.image, "degree-image", "Open full-size First-Class Honours degree certificate", "(min-width: 800px) 480px, 90vw") : ""}
    ${degree.link ? `<a class="degree-link" href="${escape(degree.link)}">View degree on LinkedIn</a>` : ""}
  </article>`).join("");
  return section("education", "Education", "education-heading", `<div class="education-grid">${entries}</div>`);
}

function credentialsSection() {
  const groups = credentials.map(({ group, entries }) => `<div class="credential-group">
    <h3>${escape(group)}</h3>
    <ul class="credential-list">${entries.map(entry => `<li>
      ${entry.url ? `<a class="credential-name" href="${escape(entry.url)}" aria-label="Verify ${escape(entry.name)} certificate">${escape(entry.name)}</a>` : `<span class="credential-name">${escape(entry.name)}</span>`}
      ${entry.description ? `<p class="credential-description">${escape(entry.description)}</p>` : ""}
      <p class="credential-id">${entry.code ? "Certificate code" : "Credential ID"} <code>${escape(entry.code || entry.id)}</code></p>
    </li>`).join("")}</ul>
  </div>`).join("");
  return section("certificates", "Certifications", "certificates--achievements", `<div class="credential-groups">${groups}</div>`);
}

function skillsSection() {
  const groups = skills.map(skill => `<div class="skill-group">
    <h3>${escape(skill.group)}</h3>
    ${list(skill.items, "skill-list", skill.group)}
    <a class="skill-evidence" href="${skill.evidence.href}">${escape(skill.evidence.text)}</a>
  </div>`).join("");
  return section("skills", "Skills & technologies", "skills--technologies", `<div class="skills-grid">${groups}</div>`);
}

export function renderSections() {
  return [projectsSection(), aboutSection(), experienceSection(), educationSection(), credentialsSection(), skillsSection()].join("\n");
}
