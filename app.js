const query = document.querySelector("#query");
const university = document.querySelector("#university");
const topic = document.querySelector("#topic");
const results = document.querySelector("#results");
const count = document.querySelector("#count");

function addOptions(select, key) {
  const values = [...new Set(courses.map(course => course[key]))];
  values.sort((first, second) => first.localeCompare(second, "ko"));
  values.forEach(value => select.add(new Option(value, value)));
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function courseCard(course) {
  const card = element("article", "");
  const source = element("a", course.url ? (course.source ?? "원본 자료") : "KOCW 기록");
  source.href = course.url ?? ("https://www.kocw.net/home/cview.do?cid=" + encodeURIComponent(course.id));
  card.append(
    element("small", [course.university, course.year, course.topic].filter(Boolean).join(" · ")),
    element("h2", course.title),
    element("blockquote", course.evidence),
    source
  );
  return card;
}

function render() {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = courses.filter(course => {
    const text = [course.title, course.university, course.topic, course.year, course.evidence, "MATLAB 매트랩"].join(" ").toLowerCase();
    return (!university.value || course.university === university.value) &&
      (!topic.value || course.topic === topic.value) &&
      terms.every(term => text.includes(term));
  });
  matches.sort((first, second) => (second.year ?? 0) - (first.year ?? 0));
  count.textContent = matches.length ? `수업 ${matches.length}개` : "검색 조건에 맞는 수업이 없습니다.";
  results.replaceChildren(...matches.map(courseCard));
}

addOptions(university, "university");
addOptions(topic, "topic");
query.addEventListener("input", render);
university.addEventListener("change", render);
topic.addEventListener("change", render);
document.querySelector("form").addEventListener("submit", event => event.preventDefault());
render();
