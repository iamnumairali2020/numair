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
  tagline: "Founder, Tezuro · CS @ McMaster · Building data systems: Query engines, lakehouse, analytics",
  statement: "I believe that enterprise-grade data infrastructure shouldn't belong only to enterprises.",
  footer: "© 2026 Numair Ali"
};

const SECTIONS = [

  {
    type: "text",
    id: "tezuro",
    heading: "Tezuro",
    paragraphs: [
      "Most people and companies today struggle to turn their raw, messy data into something insightful without having to hire a data team. Tezuro completely automates that entire pipeline. You connect your data sources, describe what you need in plain language, and Tezuro completely builds a secure medallion architecture all the way from raw ingestion to finished gold tables. From there, you can ask questions directly from your data, build dashboards and scheduled reports inside Tezuro, or even connect your ready data straight to your favorite BI tool. Tezuro comes with full traceability for every change, ensuring no data is lost in the process."
    ],
    link: { label: "Visit tezuro.com", url: "https://tezuro.com/" }
  },

  {
    type: "text",
    id: "about",
    heading: "About",
    paragraphs: [
      "I’m currently studying Computer Science at McMaster University. I enjoy researching and learning the details of how data systems and query engines work, what the data means, and how we can build systems where results can be trusted.",
      "I’m currently open to data and software engineering co-op roles. If you’re someone who works with messy business data, I’d love to connect!"
    ]
  },

  {
    type: "articles",
    id: "writing",
    heading: "Writing",
    intro: "I write technical articles exploring data architecture, how data should be organized, and what it takes to make messy data useful and reliable.",
    items: [
      {
        title: "Beyond Bronze, Silver, and Gold",
        url: "https://numairali.medium.com/beyond-bronze-silver-and-gold-reinventing-the-medallion-architecture-for-ai-powered-analytics-bd2596269b3a?sharedUserId=numairali",
        text: "Where the medallion architecture falls short, and what comes next."
      },
      {
        title: "Going Beyond Lineage",
        url: "https://numairali.medium.com/going-beyond-lineage-transformational-metadata-answers-why-54b4714ddc03?sharedUserId=numairali",
        text: "Why knowing where data came from isn’t the same as knowing what it means."
      }
    ],
    more: { label: "More on Medium", url: "https://medium.com/@numairali" }
  },

  {
    type: "grid",
    id: "expertise",
    heading: "What I work on",
    intro: "I enjoy working across the entire data-stack, this includes database internals and distributed platforms to statistical analysis and building Tezuro.",
    items: [
      {
        title: "Database systems & query engines",
        text: "How SQL turns into execution: relational algebra, parsing, binding, logical/physical planning, optimization, indexing, concurrency control, and columnar vectorized execution."
      },
      {
        title: "Modern data engineering",
        text: "Distributed platforms built on PostgreSQL, Spark, Kafka, Airflow, dbt, Parquet, Apache Iceberg, and AWS (S3, IAM) and knowing when and why each tool fits."
      },
      {
        title: "Analytics & statistics",
        text: "Descriptive and inferential statistics, hypothesis testing, A/B experimentation, causal inference, cohort analysis, and dimensional modeling to deeply understand signals in data separately from noise."
      },
      {
        title: "Product & leadership",
        text: "Product strategy, market research, pricing, financial literacy, customer development, and technical communication—turning engineering work into a viable business."
      }
    ]
  },

  {
    type: "contact",
    id: "contact",
    heading: "Contact",
    text: "I'm open to partnerships, providing early access to Tezuro, or even a coffee-chat about where data is going!",
    email: "numairali@tezuro.com",
    links: [
      { label: "Medium", url: "https://medium.com/@numairali" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/alinumair" },
      { label: "GitLab", url: "https://gitlab.com/iamnumairali2020/" },
      { label: "GitHub", url: "https://github.com/iamnumairali2020" },
      { label: "Tezuro", url: "https://tezuro.com/" }
    ]
  }

];
