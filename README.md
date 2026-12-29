# CFinder

CFinder catalogs MATLAB and Simulink courses and teaching materials from universities in South Korea. Open `index.html` locally or visit [CFinder on GitHub Pages](https://angeloyeo.github.io/CFinder/).

## Where to look

- University syllabi and course catalogs. Search for both the product and the subject, for example `site:ac.kr MATLAB syllabus`, `site:ac.kr MATLAB 수치해석 강의계획서`, and `site:ac.kr Simulink 제어 실습`.
- Department boards and lab teaching pages. Try `강의자료`, `실습자료`, `assignments`, and `lecture notes` with a subject such as image processing or signals and systems.
- University open learning portals and [K-MOOC](https://www.kmooc.kr/view/search/MATLAB). Search lesson titles as well as course names. MATLAB may appear in a single lab in a course with a different title. When several editions exist, choose a source that exposes the relevant syllabus and note whether auditing is offered.
- Public course repositories. Confirm the course attribution and label third-party sources.

## Adding resources

Add entries to `courses.js`. Provide a public source URL, a source type, and a brief English description of the evidence. Keep the original title for searching. Include the course year or material posting year when the source states it. A public listing may require sign-in for enrollment or downloads.

Course titles without an official English equivalent are translated for display. A software license page or a reference-book title alone does not establish course use. Consolidate repeated offerings of the same course and identify the semester and section when teaching differs. Use public instructor profiles or syllabi for professional email addresses.

For a file, video series or code package that readers can open, add an item to the course's `materials` array with `label`, `url`, `format` and `types`. Check the original resource and inspect the contents of archives before assigning types. A ZIP containing scripts and a Simulink model has both types and counts as one material. Link to the publisher or project author. Identify student repositories as such.

GitHub Pages serves the root of the `main` branch.

The default sort uses the latest verified course or material date. Use `date` for a known ISO date or month and `year` for year-only evidence. For verified Korean spring and fall terms, use March and September respectively as the sorting month. Undated entries appear last in both date orders. Set `addedAt` to the timestamp when an entry first joins the catalog so it can be sorted by recently added.

## Catalog coverage

The catalog defaults to linked resources. [Has public materials](https://angeloyeo.github.io/CFinder/?view=materials#catalog) opens the courses with verified material links. Filter by MATLAB code, Simulink model, assignment, lecture notes, lab handout, dataset or video. The summary counts distinct material URLs across all courses. Syllabus listings can be useful evidence of software use even when the instructor keeps the exercises in an LMS. Historical records preserves eight KOCW listings separately.

### 2025–2026 portal survey

- At [Seoul National University](https://sugang.snu.ac.kr/sugang/co/co010.action), the catalog search for MATLAB returned 22, 13, 21 and 13 sections in the four regular semesters from spring 2025 to fall 2026. We checked the syllabus tab for each of these 69 results. Seven distinct courses had explicit evidence in their objectives, lab activities or weekly plans. Each entry links to its LikeSNU course page and gives the semester and section for the original syllabus.
- At [Pusan National University](https://onestop.pusan.ac.kr/page?menuCD=000000000000335), we searched four semesters by title, including 자동제어 and 신호및시스템, and checked selected Korean syllabus PDFs for those subjects and 수치해석. Six additional course codes had explicit evidence. The portal generates reports on demand. Search by the Korean title and use the code, term and section shown in CFinder to open the same report.
- At [Yonsei University](https://underwood1.yonsei.ac.kr/com/lgin/SsoCtr/initExtPageWork.do?link=handbStdntBusns), we could open the handbook but could not verify a matching section through its public search. The [HEART Lab lecture page](https://heartlab.yonsei.ac.kr/bbs/board.php?bo_table=sub5_1&wr_id=3) independently identifies a 15-topic MATLAB series and links its videos and companion code.

These findings describe the public sources checked. They do not measure how many Korean university courses use the software. Lab tutorials, student projects and catalog entries are labeled by source. A linked syllabus confirms the specified offering, while access to other semesters and teaching files can vary.

The [official K-MOOC API](https://www.data.go.kr/data/15042355/openapi.do) provides K-MOOC course metadata and requires a service key. Institution syllabi and lab pages need separate collection to establish MATLAB or Simulink use.
