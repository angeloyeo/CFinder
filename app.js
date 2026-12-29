const form = document.querySelector("#filters");
const query = document.querySelector("#query");
const results = document.querySelector("#results");
const count = document.querySelector("#count");

const filters = [
  ["university", course => [course.university]],
  ["topic", course => [course.topic]],
  ["product", course => course.products],
  ["source", course => [course.source]]
].map(([id, values]) => {
  const select = document.querySelector("#" + id);
  const options = [...new Set(courses.flatMap(values))].sort((first, second) => first.localeCompare(second, "en"));
  options.forEach(value => select.add(new Option(value, value)));
  return { select, values };
});

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function courseRow(course) {
  const article = element("article", "", "course");
  const title = element("a", course.title);
  title.href = course.url;
  const heading = element("h3", "");
  heading.append(title);
  const original = element("p", course.originalTitle, "original");
  if (/[가-힣]/.test(course.originalTitle)) original.lang = "ko";
  const tags = element("div", "", "tags");
  tags.append(...[...course.products, course.source].map(tag => element("span", tag)));
  article.append(
    element("p", [course.university, course.topic, course.year].filter(Boolean).join(" · "), "meta"),
    heading,
    original,
    element("p", course.evidence, "evidence"),
    tags
  );
  return article;
}

function render() {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = courses.filter(course => {
    const termsInCourse = [course.title, course.originalTitle, course.university, course.topic,
      course.year, course.evidence, course.source, ...course.products,
      course.products.includes("MATLAB") ? "매트랩" : "",
      course.products.includes("Simulink") ? "시뮬링크" : ""
    ].join(" ").toLowerCase();
    return filters.every(({ select, values }) => !select.value || values(course).includes(select.value)) &&
      terms.every(term => termsInCourse.includes(term));
  });
  count.textContent = matches.length
    ? `${matches.length} of ${courses.length} resources`
    : "No resources match. Try another search or reset the filters.";
  results.replaceChildren(...matches.map(courseRow));
}

document.querySelector("#total").textContent = courses.length;
document.querySelector("#institutions").textContent = new Set(courses.map(course => course.university)).size;
form.addEventListener("input", render);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => queueMicrotask(render));
render();
