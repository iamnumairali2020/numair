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
     "text"     one or more paragraphs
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
    type: "points",
    id: "tezuro",
    heading: "Tezuro",
    intro: "Tezuro makes enterprise-grade data feel invisible for your business. Upload a file and Tezuro builds the pipeline and writes the reports, without needing a team.",
    items: [
      { title: "It scores the data", text: "Every table is profiled for completeness, validity and anomalies, so you can see how trustworthy it is before anything else happens." },
      { title: "It fixes the columns", text: "Text that should be a date or a number is retyped, and every change is written down." },
      { title: "It builds the tables you use", text: "Your original file stays untouched. A clean table, a summary and a time series are built from it, with the lineage shown." },
      { title: "It writes the report", text: "Findings are written in plain language, so the next meeting starts from the answer." }
    ],
    link: { label: "Visit tezuro.com", url: "https://tezuro.com/" },
    note: "Founded August 2025."
  },

  {
    type: "points",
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
    type: "text",
    id: "about",
    heading: "About",
    paragraphs: [
      "I’m the founder of Tezuro and I work across the data stack, from storage and query engines to analytics. I’m studying Computer Science at McMaster University in the Faculty of Engineering. Before Tezuro, I built and ran a digital media business that grew to 120,000 monthly impressions."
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
