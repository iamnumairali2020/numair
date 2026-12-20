/* =====================================================================
   EDIT THIS FILE. This is the whole site, top to bottom.

   Links inside any text:  [link text](https://example.com)

   SECTIONS are shown in the order they appear.
     Reorder  — move a block up or down
     Remove   — delete the block
     Add      — copy a block of the same type and change the text

   Types:
     "points"   intro + a titled list. Optional link and note.
     "articles" intro + titled links. Optional "more" link.
     "grid"     intro + 2-column cards
     "text"     one or more paragraphs. Optional link.
     "contact"  a note, an email, and a row of links

   Colors, fonts, and spacing: css/styles.css (the DESIGN block).
   Browser tab title and search blurb: the <title> and meta description
   in index.html.
   ===================================================================== */

const SITE = {
  name: "Numair Ali",
  tagline: "Founder of [Tezuro](https://tezuro.com/) · Data systems and analytics",
  statement: "Enterprise-grade data infrastructure shouldn’t belong only to enterprises.",
  footer: "© 2026 Numair Ali"
};

const SECTIONS = [

  {
    type: "text",
    id: "tezuro",
    heading: "Tezuro",
    paragraphs: [
      "Tezuro is the data platform I started in August 2025. You upload a file, and it profiles the data, cleans it, models it into tables you can query, and writes up what it finds, so a business gets enterprise-grade data work without needing a data team. I built it end to end: the lakehouse, the SQL engine and the web app."
    ],
    link: { label: "Visit tezuro.com", url: "https://tezuro.com/" }
  },

  {
    type: "text",
    id: "about",
    heading: "About",
    paragraphs: [
      "I’m studying Computer Science at McMaster University in the Faculty of Engineering. Before Tezuro, I built and ran a digital media business that grew to 120,000 monthly impressions.",
      "I like the parts of data work where the details matter: how a query gets planned, how a column gets its meaning, and why a number can be trusted."
    ]
  },

  {
    type: "articles",
    id: "writing",
    heading: "Writing",
    intro: "I write about the ideas behind Tezuro: how data should be organized, and what it takes to make it useful.",
    items: [
      {
        title: "Beyond Bronze, Silver, and Gold",
        url: "https://medium.com/@numairali",
        text: "Where the medallion architecture falls short, and what comes next."
      },
      {
        title: "Going Beyond Lineage",
        url: "https://medium.com/@numairali",
        text: "Why knowing where data came from isn’t the same as knowing what it means."
      }
    ],
    more: { label: "More on Medium", url: "https://medium.com/@numairali" }
  },

  {
    type: "grid",
    id: "expertise",
    heading: "What I work on",
    intro: "Most of my work sits where storage, query engines and analytics meet.",
    items: [
      { title: "Query engines", text: "How a SQL statement becomes an executable plan: parsing, binding, type resolution and logical planning. I built Tezuro’s engine on Spark." },
      { title: "Lakehouse architecture", text: "Open table formats, layered storage and the metadata that keeps data trustworthy. Tezuro runs on Apache Iceberg and S3." },
      { title: "Lineage and semantics", text: "Dependency graphs that know how tables join and filter, and classification that works out what each column means." },
      { title: "Statistical insight", text: "Trend, anomaly, forecast and correlation analysis, with ranking and multiple-testing control so a few real signals rise above the noise." },
      { title: "Analytics for decisions", text: "Experiments, web analytics and dashboards that turn data into a business decision." }
    ]
  },

  {
    type: "contact",
    id: "contact",
    heading: "Contact",
    text: "For conversations about Tezuro, partnerships, or data.",
    email: "numairali@tezuro.com",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/alinumair" },
      { label: "Medium", url: "https://medium.com/@numairali" },
      { label: "Tezuro", url: "https://tezuro.com/" }
    ]
  }

];
