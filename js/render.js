/* Renders SITE and SECTIONS from content.js. No need to edit this file. */

const $ = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
};

const safe = (url) => /^(https?:|mailto:|#)/.test(url) ? url : "#";

const isExternal = (url) => /^https?:/i.test(url);

const link = (label, url) => {
  const href = safe(url);
  const a = $("a", "", label);
  a.href = href;
  if (isExternal(href)) {
    a.className = "external";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const hint = $("span", "sr-only", " (opens in a new tab)");
    a.append(hint);
  }
  return a;
};

function rich(text) {
  const fragment = document.createDocumentFragment();
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let index = 0;
  let match;
  while ((match = pattern.exec(text))) {
    fragment.append(text.slice(index, match.index), link(match[1], match[2]));
    index = pattern.lastIndex;
  }
  fragment.append(text.slice(index));
  return fragment;
}

const para = (text, cls) => {
  const p = $("p", cls);
  p.append(rich(text));
  return p;
};

const RENDER = {
  points(section, el) {
    if (section.intro) el.append(para(section.intro));
    const list = $("ul", "points");
    (section.items || []).forEach((item) => {
      const li = $("li");
      li.append($("b", "", item.title), $("span", "", item.text));
      list.append(li);
    });
    el.append(list);
    if (section.link) {
      const p = $("p");
      p.append(link(section.link.label, section.link.url));
      el.append(p);
    }
    if (section.note) el.append(para(section.note, "fine"));
  },

  articles(section, el) {
    if (section.intro) el.append(para(section.intro));
    const list = $("ul", "pieces");
    (section.items || []).forEach((item) => {
      const li = $("li");
      li.append(link(item.title, item.url));
      if (item.text) li.append($("p", "", item.text));
      list.append(li);
    });
    el.append(list);
    if (section.more) {
      const p = $("p", "fine");
      p.append(link(section.more.label, section.more.url));
      el.append(p);
    }
  },

  grid(section, el) {
    if (section.intro) el.append(para(section.intro));
    const grid = $("div", "grid");
    (section.items || []).forEach((item) => {
      const cell = $("div", "cell");
      cell.append($("b", "", item.title), $("span", "", item.text));
      grid.append(cell);
    });
    el.append(grid);
  },

  text(section, el) {
    (section.paragraphs || []).forEach((text) => el.append(para(text)));
    if (section.link) {
      const p = $("p");
      p.append(link(section.link.label, section.link.url));
      el.append(p);
    }
  },

  contact(section, el) {
    if (section.text) el.append(para(section.text));
    const mail = $("p", "mail");
    mail.append(link(section.email, "mailto:" + section.email));
    el.append(mail);
    const row = $("div", "elsewhere");
    (section.links || []).forEach((item) => row.append(link(item.label, item.url)));
    el.append(row);
  }
};

const app = document.getElementById("app");
app.replaceChildren();
app.append(
  $("h1", "", SITE.name),
  para(SITE.tagline, "title"),
  para(SITE.statement, "statement")
);

SECTIONS.forEach((section) => {
  const block = $("section");
  if (section.id) block.id = section.id;
  if (section.heading) block.append($("h2", "", section.heading));
  const draw = RENDER[section.type];
  if (draw) draw(section, block);
  app.append(block);
});

app.append($("footer", "", SITE.footer));
