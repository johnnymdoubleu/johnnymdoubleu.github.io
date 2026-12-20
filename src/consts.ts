// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

// Website metadata
export const SITE_URL: string = "https://johnnymdoubleu.github.io";
export const SITE_TITLE: string = "Johnny Myung Won Lee";
export const SITE_DESCRIPTION: string =
	"Myung Won (Johnny) Lee is an incoming postdoctoral researcher in Statistics at the University of Edinburgh researching Extreme Value Theory, Bayesian inference, generative modelling, and systemic AI risk.";
export const SITE_DESCRIPTION_KR: string =
	"이명원(Myung Won Lee) — 에딘버러 대학교 수리과학부 박사후연구원. 극단값 이론, 베이지안 추론, 생성형 모델링 및 AI 리스크 모델링 연구.";
export const AUTHOR_EMAIL: string = "johnny.myungwon.lee@ed.ac.uk";
export const AUTHOR_SAME_AS: string[] = [
	"https://scholar.google.com/citations?user=Kl2BNmMAAAAJ&hl=en",
	"https://arxiv.org/search/?query=lee_m_4&searchtype=author_id&abstracts=show&order=-announced_date_first&size=50",
	"https://github.com/johnnymdoubleu",
	"https://www.linkedin.com/in/johnnymwlee/",
];

// SEO metadata
export const TWITTER_CREATOR: string = "@johnnymdoubleu";

// Navigation
type Page = {
	title: string;
	href: string;
	children?: Page[];
};

export const PAGES: Page[] = [
	{
		title: "home",
		href: "/",
	},
	{
		title: "publication",
		href: "/publication",
	},
	{
		title: "conference",
		href: "/conference",
	},
	{
		title: "teaching",
		href: "/teaching",
	},
	// {
	// 	title: "blog",
	// 	href: "/blog",
	// },
	{
		title: "Other Activities",
		href: "/about",
	},
];

// i18n
export const DEFAULT_LOCALE = "en";
export const LOCALES = {
	en: "en", // the `defaultLocale` value must present in `locales` keys
	kr: "kr",
	// it: "it",
};
