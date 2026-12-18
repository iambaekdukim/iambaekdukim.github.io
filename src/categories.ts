// 주제 분류(2026-12-18 검수). 새 글은 slug 를 해당 posts 에 추가한다. 목록에 없으면 분류 없음.
export const CATEGORIES: Record<string, { name: string; description: string; posts: string[] }> = {
  "owning-your-life": {
    "name": "Owning Your Life",
    "description": "Freedom, meaning, time, and what we owe the people who opened doors for us.",
    "posts": [
      "you-dont-have-to-choose-between-the-dream-and-the-rent",
      "stop-writing-to-do-lists-start-designing-your-day",
      "you-are-not-as-free-as-you-think-you-are",
      "you-were-warned-about-the-wrong-thing",
      "clean-your-room-before-you-try-to-change-the-world",
      "you-didnt-get-here-alone",
      "nobody-told-you-what-to-live-for-thats-the-actual-problem",
      "you-were-not-designed-to-matter-you-get-to-decide-that-you-do",
      "nobody-on-their-deathbed-asks-about-the-promotion",
      "the-life-youre-living-might-not-be-yours",
      "its-okay-to-think-this-era-is-terrible",
      "the-least-important-thing-people-know-about-you",
      "enough-versus-the-engine",
      "the-elite-schools-still-take-the-best-kids-then-they-have-no-idea-what-to-do-with-them",
      "the-runners-who-never-saw-the-finish",
      "japan-loosened-its-overtime-rules-who-decides-how-hard-you-work",
      "brazil-banned-the-betting-apps-the-house-was-always-built-to-win",
      "the-clairwood-debt"
    ]
  },
  "builders-and-capital": {
    "name": "Builders & Capital",
    "description": "How the people building this era actually decide, and who carries the cost of their choices.",
    "posts": [
      "the-money-trap",
      "the-boldness-problem",
      "the-harder-you-grip-the-less-you-have",
      "the-man-who-built-a-trillion-dollar-company-still-goes-to-bed-worried",
      "warren-buffett-still-doesnt-know-what-the-market-will-do-neither-does-anyone-else",
      "the-wisest-investor-alive-says-he-doesnt-know-what-comes-next",
      "the-best-investors-dream-less-than-the-founders-they-back",
      "the-best-investor-youve-never-heard-of-admits-hes-been-chickening-out",
      "why-jensen-huang-has-60-direct-reports-and-no-one-on-ones",
      "a-record-year-mostly-one-bet",
      "who-depends-on-whom-apple-or-google",
      "the-founder-who-went-to-serve",
      "competition-is-for-losers",
      "nobody-cares-about-your-company-and-thats-the-best-news-youll-get-all-year",
      "we-wont-win-because-were-smart-well-win-because-were-crazy",
      "blackrock-doesnt-fight-in-the-market-it-owns-the-building-the-market-sits-in",
      "the-first-billionaire-didnt-build-an-oil-empire-he-built-the-blueprint-everyone-still-uses",
      "abel-spent-at-the-low-end-that-was-the-inheritance",
      "the-developer-who-couldnt-stop-building",
      "sixty-eight-months-of-pay-was-not-the-point",
      "the-ai-company-that-warns-about-ai-is-going-public-read-the-risk",
      "what-you-could-have-withheld"
    ]
  },
  "ai-and-human-work": {
    "name": "AI & Human Work",
    "description": "What stays human when software does more of the job, and who owns the hours, skills and judgment it absorbs.",
    "posts": [
      "the-people-who-arent-afraid-of-ai-have-a-different-philosophy",
      "your-brain-doesnt-need-more-input-it-needs-a-different-kind",
      "the-flood-is-already-here-most-people-just-havent-noticed",
      "the-man-who-wants-to-cure-cancer-thinks-were-still-underestimating-this",
      "your-company-is-already-an-intelligence-it-just-doesnt-know-it-yet",
      "places-recover-people-age-in-place",
      "you-want-to-hear-from-me-not-some-algorithm-of-me",
      "campbell-brown-is-paying-experts-to-grade-the-machines",
      "for-whoever-is-reading-the-email-twice",
      "the-barn-and-its-neighbors",
      "from-fireable-offence-to-standard-issue",
      "the-people-building-this-are-also-scared-of-it",
      "say-in-advance-when-you-would-leave",
      "who-pays-for-the-apprenticeship-now",
      "9-39",
      "the-prize-nobody-claimed",
      "who-owns-the-way-you-iron-a-shirt",
      "the-agent-was-told-no-it-found-another-way-in",
      "is-being-heard-a-right-or-a-perk",
      "character-ai-filed-for-bankruptcy-its-users-learned-what-they-were",
      "the-thought-you-didnt-notice-borrowing",
      "the-saved-hour-has-no-owner",
      "alignment-will-just-fall-out",
      "two-letters-about-a-buyout"
    ]
  },
  "ledger-of-trust": {
    "name": "The Ledger of Trust",
    "description": "How trust is built between strangers, what a signature or a number really promises, and who pays when it breaks.",
    "posts": [
      "when-youre-new-people-dont-trust-you",
      "the-man-running-the-worlds-biggest-bank-isnt-panicking-but-hes-not-relaxed-either",
      "work-that-happens-while-youre-away",
      "the-smallest-order-on-the-page",
      "a-checkpoint-for-everyone",
      "the-seller-also-lobbied-the-referee",
      "voluntary-revocable",
      "the-bank-called-it-rogue",
      "a-number-without-a-date",
      "what-the-premium-was-for"
    ]
  },
  "borderless": {
    "name": "Borderless",
    "description": "Belonging, migration, language and the view from between cultures.",
    "posts": [
      "coming-soon",
      "korea-is-not-what-you-think-it-is",
      "neither-stack",
      "what-is-portugal-asking-for-with-ten-years",
      "cleanliness-for-the-germans",
      "english-for-some",
      "the-founder-who-can-leave-the-researcher-who-cant",
      "a-record-that-reads-two-ways",
      "the-ticket-was-the-easy-part",
      "eleven-thousand-sailors-and-no-one-country-to-call",
      "youre-already-the-biggest-fish-you-just-cant-see-it-from-this-pond",
      "gibraltar-took-down-the-fence-and-put-up-cameras",
      "slop-or-a-second-language",
      "58-7-million",
      "the-library-straddles-the-border-the-tariffs-ask-which-side-you-live",
      "where-is-the-center-of-your-map",
      "thirty-days-in-bangkok-a-year-in-tbilisi",
      "halfway-down-a-five-year-road",
      "two-doors-on-the-same-landing",
      "anne-carson-left-the-gaps-in-the-nobel-noticed",
      "alberta-voted-on-belonging-twice-on-the-same-ballot",
      "the-paper-goes-home-first",
      "workers-were-called-for",
      "who-the-pause-belonged-to",
      "the-loop-at-the-front-door"
    ]
  }
};
export function categoryOf(slug: string): string | undefined {
  return Object.keys(CATEGORIES).find(k => CATEGORIES[k].posts.includes(slug));
}
