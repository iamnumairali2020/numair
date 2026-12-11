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
  tagline: "Founder & Lead Data Engineer @ [Tezuro Data Company](https://tezuro.com/) | AWS, Apache Spark, Git",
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
        title: "Beyond Bronze, Silver, and Gold: Reinventing the Medallion Architecture for AI-Powered Analytics",
        url: "https://numairali.medium.com/beyond-bronze-silver-and-gold-reinventing-the-medallion-architecture-for-ai-powered-analytics-bd2596269b3a?sharedUserId=numairali",
        text: "The Medallion Architecture: What Happens when AI Is the Consumer | Why the traditional medallion architecture needs contextual metadata."
      },
      {
        title: "Going Beyond Lineage: Transformational Metadata Answers The Why.",
        url: "https://numairali.medium.com/going-beyond-lineage-transformational-metadata-answers-why-54b4714ddc03?sharedUserId=numairali",
        text: "Bridging the Gap: Contextual Data Intelligence | A breakdown of why schema-only DAGs limit agents and how contextual metadata solves it."
      }
    ],
    more: { label: "More on Medium", url: "https://medium.com/@numairali" }
  },

  {
    type: "text",
    id: "about",
    heading: "About",
    paragraphs: [
      "As the Founder and Lead Data Engineer at Tezuro Data Company, I focus on creating robust data infrastructures for small and medium-sized businesses, leveraging my expertise in Amazon Web Services (AWS), Apache Spark, and Git. This role allows me to combine technical skills with entrepreneurial vision to deliver impactful solutions. \n Currently pursuing a Bachelor of Science in Computer Science at McMaster University, expected to graduate in 2026, I am driven by a passion for innovating data engineering practices. My academic foundation, coupled with practical experience, positions me to contribute meaningfully to advancing data-centric technologies."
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
      { label: "Tezuro", url: "https://tezuro.com/" },
      { label: "GitLab", url: "https://gitlab.com/iamnumairali2020/" },
      { label: "GitHub", url: "https://github.com/iamnumairali2020" },
      { label: "Wellfound", url: "https://wellfound.com/u/numairali" },
      { label: "Crunchbase", url: "https://www.crunchbase.com/person/numair-ali" },
    ]
  }

];
