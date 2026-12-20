import type { APIRoute } from "astro";
import newsEntries from "@src/data/news.json";
import { AUTHOR_EMAIL, AUTHOR_SAME_AS, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@src/consts";

interface NewsEntry {
  date: string;
  title: string;
  description: string;
  url?: string;
}

function stripTags(value: string): string {
  return value.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

export const GET: APIRoute = () => {
  const recentNews = (newsEntries as NewsEntry[]).map((entry) => {
    const desc = stripTags(entry.description);
    const link = entry.url ? ` (${entry.url})` : "";
    return `- **${entry.date}** — ${entry.title}: ${desc}${link}`;
  });

  const body = [
    `# ${SITE_TITLE}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Official academic website of **Myung Won Lee** (also known as **Johnny Lee**, **Johnny Myung Won Lee**, Korean: **이명원**). Available in English (${SITE_URL}/) and Korean (${SITE_URL}/kr/).`,
    "",
    "## Current Affiliation",
    "- Incoming Postdoctoral Researcher, School of Mathematics, University of Edinburgh (working with Prof. Łukasz Szpruch on the AI² project — modelling and quantifying systemic AI risk in interconnected systems)",
    "- Maxwell Institute for Mathematical Sciences",
    "- Edinburgh Centre for Financial Innovation (ECFI)",
    `- Email: ${AUTHOR_EMAIL}`,
    "",
    "## Education",
    "- PhD in Statistics, University of Edinburgh, UK (2026) — Thesis: *Additive and Generative Modelling for Risk and Heavy Tails*",
    "- BSc (Hons) in Mathematics and Statistics, University of Edinburgh, UK (2022)",
    "",
    "## Research Interests",
    "- Extreme Value Theory",
    "- Bayesian Inference & Shrinkage Priors",
    "- Deep Learning & Generative Modelling",
    "- Systemic AI Risk Modelling & Quantification",
    "",
    "## Key Pages",
    `- [Home (EN)](${SITE_URL}/): Overview, research interests, education, and latest news`,
    `- [Home (KR)](${SITE_URL}/kr/): Korean homepage`,
    `- [Publications](${SITE_URL}/publication/): Papers, book chapters, preprints, BibTeX, and code`,
    `- [Conferences & Talks](${SITE_URL}/conference/): Invited talks, contributed talks, and posters`,
    `- [Teaching](${SITE_URL}/teaching/): Courses tutored, summer school lecturing, and MSc supervision`,
    `- [Other Activities](${SITE_URL}/about/): Visiting research positions, seminar organisation, and leadership`,
    `- [RSS Feed](${SITE_URL}/rss.xml): Feed for blog posts`,
    "",
    "## Selected Publications & Preprints",
    "- *Generative Modeling for Cascading Extremes via Autoregressive Transformer* (2026, submitted) — Miguel de Carvalho, Myung Won Lee, Jordan Richards, Sotirios Sabanis (https://arxiv.org/abs/2611.05728)",
    "- *Regression Models for Extreme Events* (2026, Book Chapter, Ch. 6 of *Handbook on Statistics of Extremes*, Chapman & Hall/CRC) — Miguel de Carvalho, Vianey Palacios Ramirez, Lígia Henriques-Rodrigues, Myung Won Lee",
    "- *Divide, Interact, Sample: The Two-System Paradigm* (2025, submitted) — James Chok, Myung Won Lee, Daniel Paulin, Geoffrey M. Vasil (https://arxiv.org/pdf/2509.09162)",
    "- *BLAST: A Bayesian Lasso Tail Index Regression Model with an Application to Extreme Wildfires* (2025, submitted) — code: https://github.com/johnnymdoubleu/BLAST",
    "- *Contribution to the discussion of 'Inference for extreme spatial temperature events in a changing climate with application to Ireland' by Healy et al.* (2025, *JRSS Series C*, 74(2), 307–309) (https://academic.oup.com/jrsssc/article/74/2/307/7923269)",
    "- *Bayesian Regularisation for Tail Index Regression* (2023, *IWSM Proceedings*, 37, 493–496)",
    "",
    "## Latest News",
    ...recentNews,
    "",
    "## External Profiles",
    ...AUTHOR_SAME_AS.map((url) => `- ${url}`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
