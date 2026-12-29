const find = id => document.getElementById(id);
const form = find("filters");
const people = new Map();
const personKey = course => course.instructor ? [course.university, course.instructor.name].join(" · ") : "";
const linked = courses.filter(course => !course.historical);
for (const course of courses) {
  const key = personKey(course);
  if (!key) continue;
  if (!people.has(key)) people.set(key, { ...course.instructor, university: course.university, courses: [] });
  people.get(key).courses.push(course);
}

function options(id, values) {
  [...new Set(values)].sort((a, b) => a.localeCompare(b)).forEach(value => find(id).add(new Option(value, value)));
}
options("university", courses.map(course => course.university));
options("product", courses.flatMap(course => course.products));
options("instructor", people.keys());

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, url) {
  const node = element("a", text);
  node.href = url;
  return node;
}

function emailLink(email) {
  const address = link(email, "mailto:" + email);
  address.className = "instructor-email";
  return address;
}

function courseRow(course) {
  const row = element("article", "", "course");
  const preview = element("div", "");
  const headline = element("h3", "");
  headline.append(course.url && !course.historical ? link(course.title, course.url) : element("span", course.title));
  const tags = element("div", "", "tags");
  tags.append(...[...course.products, course.source].map(value => element("span", value)));
  const original = element("p", course.originalTitle, "original");
  if (/[가-힣]/.test(course.originalTitle)) original.lang = "ko";
  preview.append(headline, original, element("p", course.evidence, "evidence"), tags);

  const details = element("div", "", "details");
  details.append(element("strong", course.university), element("span", [course.topic, course.year].filter(Boolean).join(" · ")));
  if (course.instructor) {
    const person = course.instructor;
    const name = [person.name, person.original].filter(Boolean).join(" / ");
    if (person.profile) details.append(link(name, person.profile));
    else details.append(element("span", name));
    if (person.email) details.append(emailLink(person.email));
  }
  if (course.historical && course.url) details.append(link("Related open course ↗", course.url));
  row.append(preview, details);
  return row;
}

function render() {
  const scope = find("scope").value;
  const inScope = courses.filter(course => {
    if (scope === "archive") return course.historical;
    if (scope === "materials") return !course.historical && /materials/i.test(course.source);
    return !course.historical;
  });
  const terms = find("query").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = inScope.filter(course => {
    const searchableText = [course.title, course.originalTitle, course.university, course.topic,
      course.year, course.evidence, course.source, course.instructor?.name, course.instructor?.original,
      ...course.products, course.products.includes("MATLAB") ? "매트랩" : "",
      course.products.includes("Simulink") ? "시뮬링크" : ""
    ].join(" ").toLowerCase();
    return (!find("university").value || find("university").value === course.university) &&
      (!find("product").value || course.products.includes(find("product").value)) &&
      (!find("instructor").value || find("instructor").value === personKey(course)) &&
      terms.every(term => searchableText.includes(term));
  });
  find("count").textContent = `${matches.length} of ${inScope.length} ${scope === "archive" ? "records" : "resources"}`;
  find("archive-note").hidden = scope !== "archive";
  find("results").replaceChildren(...(matches.length ? matches.map(courseRow) :
    [element("p", "No matches. Try changing the view or resetting the filters.", "empty")]));
}

for (const [key, person] of [...people].sort(([, a], [, b]) => a.university.localeCompare(b.university))) {
  const card = element("article", "", "person");
  const name = [person.name, person.original].filter(Boolean).join(" / ");
  const heading = element("h3", "");
  heading.append(person.profile ? link(name, person.profile) : element("span", name));
  const actions = element("div", "", "person-actions");
  for (const [historical, scope, description] of [[false, "linked", "Linked"], [true, "archive", "Historical"]]) {
    const count = person.courses.filter(course => Boolean(course.historical) === historical).length;
    if (!count) continue;
    const action = link(`${description} (${count})`, "#catalog");
    action.addEventListener("click", () => {
      form.reset();
      find("scope").value = scope;
      find("instructor").value = key;
      render();
    });
    actions.append(action);
  }
  card.append(heading);
  if (person.email) card.append(emailLink(person.email));
  card.append(element("p", person.university), actions);
  find("people-list").append(card);
}

find("total").textContent = linked.length;
find("institutions").textContent = new Set(linked.map(course => course.university)).size;
find("historical-count").textContent = courses.length - linked.length;
form.addEventListener("input", render);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => queueMicrotask(render));
render();
