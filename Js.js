const courses = [
  {
    title: "Python for Beginners",
    tag: "Programming",
    cat: "cs",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    bg: "#E6F1FB",
    tagColor: "#185FA5",
    badge: "Bestseller",
    badgeBg: "#FAEEDA",
    badgeCol: "#854F0B",
    lessons: 42,
    hours: 18,
    rating: 4.9,
    price: "$49",
    free: false,
  },
  {
    title: "UI/UX Design Fundamentals",
    tag: "Design",
    cat: "design",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    bg: "#FBEAF0",
    tagColor: "#993556",
    badge: "New",
    badgeBg: "#E1F5EE",
    badgeCol: "#0F6E56",
    lessons: 38,
    hours: 22,
    rating: 4.8,
    price: "Free",
    free: true,
  },
  {
    title: "Machine Learning A–Z",
    tag: "AI & ML",
    cat: "ml",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    bg: "#EEEDFE",
    tagColor: "#534AB7",
    badge: "Popular",
    badgeBg: "#EEEDFE",
    badgeCol: "#3C3489",
    lessons: 95,
    hours: 44,
    rating: 4.9,
    price: "$79",
    free: false,
  },
  {
    title: "SQL & Database Design",
    tag: "Databases",
    cat: "db",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    bg: "#EAF3DE",
    tagColor: "#3B6D11",
    badge: null,
    badgeBg: "",
    badgeCol: "",
    lessons: 51,
    hours: 16,
    rating: 4.7,
    price: "$39",
    free: false,
  },
  {
    title: "React & Next.js Mastery",
    tag: "Programming",
    cat: "cs",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    bg: "#E1F5EE",
    tagColor: "#0F6E56",
    badge: "Trending",
    badgeBg: "#FAECE7",
    badgeCol: "#993C1D",
    lessons: 68,
    hours: 30,
    rating: 4.8,
    price: "$69",
    free: false,
  },
  {
    title: "Data Visualization with Python",
    tag: "Data Science",
    cat: "data",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    bg: "#FAEEDA",
    tagColor: "#854F0B",
    badge: null,
    badgeBg: "",
    badgeCol: "",
    lessons: 34,
    hours: 14,
    rating: 4.6,
    price: "Free",
    free: true,
  },
  {
    title: "Ethical Hacking & Pen Testing",
    tag: "Cybersecurity",
    cat: "cyber",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    bg: "#FCEBEB",
    tagColor: "#A32D2D",
    badge: "Hot",
    badgeBg: "#FCEBEB",
    badgeCol: "#791F1F",
    lessons: 72,
    hours: 36,
    rating: 4.7,
    price: "$89",
    free: false,
  },
  {
    title: "Deep Learning with TensorFlow",
    tag: "AI & ML",
    cat: "ml",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    bg: "#EEEDFE",
    tagColor: "#534AB7",
    badge: null,
    badgeBg: "",
    badgeCol: "",
    lessons: 58,
    hours: 28,
    rating: 4.9,
    price: "$59",
    free: false,
  },
];

const instructors = [
  {
    name: "Roman Reigns",
    field: "Machine Learning",
    initials: "SC",
    bg: "#EEEDFE",
    col: "#3C3489",
    courses: 12,
    students: "8.2K",
  },
  {
    name: "Mostafa EL-Hosseny",
    field: "Web Development",
    initials: "JO",
    bg: "#E1F5EE",
    col: "#0F6E56",
    courses: 8,
    students: "6.5K",
  },
  {
    name: "Leon S.Kennedy",
    field: "UI/UX Design",
    initials: "LM",
    bg: "#FBEAF0",
    col: "#72243E",
    courses: 15,
    students: "11K",
  },
  {
    name: "Ali Hassan",
    field: "Cybersecurity",
    initials: "AH",
    bg: "#FCEBEB",
    col: "#791F1F",
    courses: 6,
    students: "4.1K",
  },
  {
    name: "Clementine",
    field: "Data Science",
    initials: "PN",
    bg: "#FAEEDA",
    col: "#633806",
    courses: 10,
    students: "7.8K",
  },
  {
    name: "Mr.Abdo",
    field: "Databases",
    initials: "CS",
    bg: "#EAF3DE",
    col: "#27500A",
    courses: 7,
    students: "3.9K",
  },
];

let currentCat = "all";

function renderCourses() {
  const grid = document.getElementById("courseGrid");
  const filtered =
    currentCat === "all"
      ? courses
      : courses.filter((c) => c.cat === currentCat);
  grid.innerHTML = filtered
    .map(
      (c) => `
    <div class="card">
      <div class="card-thumb" style="background:${c.bg}">
        <img src="${c.logo}" alt="${c.title}" class="course-logo">
        ${c.badge ? `<span class="card-badge" style="background:${c.badgeBg};color:${c.badgeCol}">${c.badge}</span>` : ""}
      </div>
      <div class="card-body">
        <div class="card-tag" style="color:${c.tagColor}">${c.tag}</div>
        <div class="card-title">${c.title}</div>
        <div class="card-meta">
          <span><i class="ti ti-book"></i> ${c.lessons} lessons</span>
          <span><i class="ti ti-clock"></i> ${c.hours}h</span>
        </div>
        <div class="card-footer">
          <div class="rating"><i class="ti ti-star-filled" style="font-size:13px"></i> ${c.rating}</div>
          <div class="price${c.free ? " free" : ""}">${c.price}</div>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

function renderInstructors() {
  document.getElementById("instructorGrid").innerHTML = instructors
    .map(
      (i) => `
    <div class="instructor-card">
      <div class="avatar" style="background:${i.bg};color:${i.col}">${i.initials}</div>
      <div class="instructor-name">${i.name}</div>
      <div class="instructor-field">${i.field}</div>
      <div class="instructor-stat"><i class="ti ti-book" style="font-size:13px"></i>${i.courses} courses &nbsp;·&nbsp; <i class="ti ti-users" style="font-size:13px"></i>${i.students}</div>
    </div>
  `,
    )
    .join("");
}

function filterCat(el, cat) {
  document
    .querySelectorAll(".cat-pill")
    .forEach((p) => p.classList.remove("active"));
  el.classList.add("active");
  currentCat = cat;
  renderCourses();
}

function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

renderCourses();
renderInstructors();
