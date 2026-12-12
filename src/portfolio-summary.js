import {esc} from './view-helpers.js?v=editorial-20261004';
import {diagnosticCaseStudy} from './assessment-case-study.js?v=editorial-20261004';

// The added Home introduction follows the existing animated portfolio opening.
export function portfolioSummary(content) {
 const p=content.profile;
 const assessment=diagnosticCaseStudy(content);
 return `<section id="portfolio-summary" class="portfolio-summary" aria-labelledby="summary-title">
  <div class="summary-paper">
   <p class="summary-byline">${esc(p.name)} · History &amp; Social Science</p>
   <h2 id="summary-title">Teaching history.<br><em>Starting with questions.</em></h2>
   <p class="summary-description"><strong>${assessment?'Assessment informed my next lesson.':'From preparation into classroom practice.'}</strong> ${assessment?esc(assessment.shortSummary):'My teaching record connects lesson planning, classroom experience and reflection.'}<span class="summary-study">${assessment?esc(assessment.shortLimitation):'Explore my teaching and academic record below.'}</span></p>
   ${p.availability?`<p class="summary-availability"><span aria-hidden="true"></span>Available from ${esc(p.availability)}</p>`:''}
   <a class="summary-scroll" href="#teaching-evidence">See selected teaching evidence <span aria-hidden="true">↓</span></a>
  </div>
 </section>`;
}
