# CFinder

CFinder catalogs MATLAB and Simulink courses and teaching materials from universities in South Korea. Open `index.html` locally or visit [CFinder on GitHub Pages](https://angeloyeo.github.io/CFinder/).

## Where to look

- University syllabi and course catalogs. Search for both the product and the subject, for example `site:ac.kr MATLAB syllabus`, `site:ac.kr MATLAB 수치해석 강의계획서`, and `site:ac.kr Simulink 제어 실습`.
- Department boards and lab teaching pages. Try `강의자료`, `실습자료`, `assignments`, and `lecture notes` with a subject such as image processing or signals and systems.
- University open learning portals and [K-MOOC](https://www.kmooc.kr/view/search/MATLAB). Search lesson titles as well as course names. MATLAB may appear in a single lab in a course with a different title. When several editions exist, choose a source that exposes the relevant syllabus and note whether auditing is offered.
- Public course repositories. Confirm the course attribution and label third-party sources.

## Adding resources

Add entries to `courses.js`. Provide a public source URL, a source type, and a brief English description of the evidence. Keep the original title for searching. Include the course year or material posting year when the source states it. A public listing may require sign-in for enrollment or downloads.

Course titles without an official English equivalent are translated for display. A software license page alone does not establish course use. Consolidate equivalent editions of the same resource.

GitHub Pages serves the root of the `main` branch.

## Catalog coverage

The catalog defaults to linked resources. Teaching materials shows entries whose source lists lecture or lab files. Historical records preserves selected KOCW listings with their recorded instructor, university and year. For an archived entry, a link is included only when a separate live source has been verified.

The [official K-MOOC API](https://www.data.go.kr/data/15042355/openapi.do) provides K-MOOC course metadata and requires a service key. Institution syllabi and lab pages need separate collection to establish MATLAB or Simulink use.
