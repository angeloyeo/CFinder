const find = id => document.getElementById(id);
const form = find("filters");
const people = new Map();
const instructorsOf = course => course.instructors ?? (course.instructor ? [course.instructor] : []);
const personKey = (course, person) => [course.university, person.name].join(" · ");
const linked = courses.filter(course => !course.historical);
const publicMaterials = linked.flatMap(course => course.materials ?? []);
const universityNames = {
  "Chosun University": "조선대학교 조선대",
  "Gyeongsang National University": "경상국립대학교 경상국립대 경상대",
  "Hankyong National University": "한경국립대학교 한경대",
  "Korea National University of Transportation": "한국교통대학교 교통대",
  "Kunsan National University": "국립군산대학교 군산대",
  "Kyungpook National University": "경북대학교 경북대",
  "Mokpo National Maritime University": "목포해양대학교 목포해양대",
  "Pukyong National University": "국립부경대학교 부경대",
  "Sogang University": "서강대학교 서강대",
  "Sungkyunkwan University": "성균관대학교 성균관대",
  "Seoil University": "서일대학교 서일대",
  "Anyang University": "안양대학교",
  "Chung-Ang University": "중앙대학교",
  "Chungnam National University": "충남대학교",
  "Daegu University": "대구대학교",
  "DGIST": "대구경북과학기술원 디지스트",
  "Hanbat National University": "국립한밭대학교",
  "Hanyang University": "한양대학교",
  "Hongik University": "홍익대학교",
  "Incheon National University": "인천대학교",
  "Inha University": "인하대학교",
  "Jeonbuk National University": "전북대학교",
  "Jeonju University": "전주대학교",
  "KAIST": "한국과학기술원 카이스트",
  "Konkuk University": "건국대학교",
  "Kookmin University": "국민대학교",
  "Korea Aerospace University": "한국항공대학교",
  "Korea University": "고려대학교",
  "KOREATECH": "한국기술교육대학교 한기대 코리아텍",
  "Kumoh National Institute of Technology": "국립금오공과대학교 금오공대",
  "Kyung Hee University": "경희대학교",
  "Mokpo National University": "국립목포대학교",
  "Myongji University": "명지대학교",
  "POSTECH": "포항공과대학교 포항공대 포스텍",
  "Pusan National University": "부산대학교",
  "Sangmyung University": "상명대학교",
  "Sejong University": "세종대학교",
  "Seoul National University": "서울대학교",
  "SeoulTech": "서울과학기술대학교 서울과기대",
  "Sun Moon University": "선문대학교",
  "The Catholic University of Korea": "가톨릭대학교",
  "UNIST": "울산과학기술원 유니스트",
  "University of Seoul": "서울시립대학교 시립대",
  "Yeungnam University": "영남대학교",
  "Yonsei University": "연세대학교"
};
for (const course of courses) {
  for (const person of instructorsOf(course)) {
    const key = personKey(course, person);
    if (!people.has(key)) people.set(key, { ...person, university: course.university, courses: [] });
    people.get(key).courses.push(course);
  }
}

function options(id, values) {
  [...new Set(values)].sort((a, b) => a.localeCompare(b)).forEach(value => find(id).add(new Option(value, value)));
}
options("university", courses.map(course => course.university));
options("product", courses.flatMap(course => course.products));
options("instructor", people.keys());
options("material-type", publicMaterials.flatMap(material => material.types));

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

function courseRow(course, materialType) {
  const row = element("article", "", "course");
  const preview = element("div", "");
  const headline = element("h3", "");
  headline.append(course.url && !course.historical ? link(course.title, course.url) : element("span", course.title));
  const tags = element("div", "", "tags");
  tags.append(...[...course.products, course.source].map(value => element("span", value)));
  const original = element("p", course.originalTitle, "original");
  if (/[가-힣]/.test(course.originalTitle)) original.lang = "ko";
  preview.append(headline, original, element("p", course.evidence, "evidence"), tags);
  const materials = (course.materials ?? []).filter(item => !materialType || item.types.includes(materialType));
  if (materials.length) {
    const group = element("details", "", "materials");
    group.open = Boolean(materialType);
    const list = element("ul", "");
    for (const item of materials) {
      const entry = element("li", "");
      entry.append(link(item.label, item.url), element("small", [item.format, ...item.types].join(" · ")));
      list.append(entry);
    }
    group.append(element("summary", `Public materials (${materials.length})`), list);
    preview.append(group);
  }

  const details = element("div", "", "details");
  const dateLabel = course.date?.length === 10 ? course.date : course.year;
  details.append(element("strong", course.university), element("span", [course.topic, dateLabel].filter(Boolean).join(" · ")));
  if (course.syllabusLookup) details.append(link("Look up the term syllabus ↗", course.syllabusLookup));
  for (const person of instructorsOf(course)) {
    const name = [person.name, person.original].filter(Boolean).join(" / ");
    const label = person.section ? name + " · " + person.section : name;
    if (person.profile) details.append(link(label, person.profile));
    else details.append(element("span", label));
    if (person.email) details.append(emailLink(person.email));
  }
  if (course.historical && course.url) details.append(link("Related open course ↗", course.url));
  row.append(preview, details);
  return row;
}

function courseDate(course) {
  if (course.date) return course.date;
  return String(course.year ?? "").match(/\b\d{4}\b/g)?.sort().at(-1) ?? "";
}

function sortCourses(matches, order) {
  const byTitle = (a, b) => a.title.localeCompare(b.title, "en");
  if (order === "title") return matches.sort(byTitle);
  if (order === "seen_desc") {
    const addedTime = course => Date.parse(course.addedAt) || -Infinity;
    return matches.sort((a, b) => addedTime(b) - addedTime(a) || byTitle(a, b));
  }
  return matches.sort((a, b) => {
    const first = courseDate(a);
    const second = courseDate(b);
    if (!first || !second) return Number(Boolean(second)) - Number(Boolean(first)) || byTitle(a, b);
    return (order === "date_asc" ? first.localeCompare(second) : second.localeCompare(first)) || byTitle(a, b);
  });
}

function render() {
  const scope = find("scope").value;
  find("material-filter").hidden = scope === "archive";
  const materialType = scope === "archive" ? "" : find("material-type").value;
  const inScope = courses.filter(course => {
    if (scope === "archive") return course.historical;
    if (scope === "materials") return !course.historical && course.materials?.length;
    return !course.historical;
  });
  const terms = find("query").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = inScope.filter(course => {
    const searchableText = [course.title, course.originalTitle, course.university, universityNames[course.university], course.topic,
      course.date, course.year, course.evidence, course.source,
      ...instructorsOf(course).flatMap(person => [person.name, person.original, person.section]),
      ...(course.materials ?? []).flatMap(item => [item.label, item.format, ...item.types]),
      ...course.products, course.products.includes("MATLAB") ? "매트랩" : "",
      course.products.includes("Simulink") ? "시뮬링크" : ""
    ].join(" ").toLowerCase();
    return (!find("university").value || find("university").value === course.university) &&
      (!find("product").value || course.products.includes(find("product").value)) &&
      (!find("instructor").value || instructorsOf(course).some(person => find("instructor").value === personKey(course, person))) &&
      (!materialType || course.materials?.some(item => item.types.includes(materialType))) &&
      terms.every(term => searchableText.includes(term));
  });
  sortCourses(matches, find("sort").value);
  find("count").textContent = `${matches.length} of ${inScope.length} ${scope === "archive" ? "records" : "resources"}`;
  find("archive-note").hidden = scope !== "archive";
  find("results").replaceChildren(...(matches.length ? matches.map(course => courseRow(course, materialType)) :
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
find("material-count").textContent = new Set(publicMaterials.map(item => item.url)).size;
find("institutions").textContent = new Set(linked.map(course => course.university)).size;
find("historical-count").textContent = courses.length - linked.length;
form.addEventListener("input", render);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => setTimeout(render, 0));
const params = new URLSearchParams(location.search);
for (const [id, key] of [["scope", "view"], ["material-type", "type"], ["sort", "sort"]]) {
  const select = find(id);
  if ([...select.options].some(option => option.value === params.get(key))) select.value = params.get(key);
}
render();
