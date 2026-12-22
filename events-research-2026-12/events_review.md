# Events research — 2026-12-22 → 2027-06-30

## LOADED 2026-12-22 — what actually went into the live `events` table

The live load ran from **`events_load.sql`**, not `events_insert.sql`. `events_insert.sql` is the pre-decision review draft and was never executed. The load ran as one transaction through the Supabase Management API, and its in-transaction checks passed. The pre-load backup of row 144 and the 16 updated rows is in `backup_events_before_load_2026-12-22.json`.

| action | count | detail |
|---|---|---|
| Inserted | **88** | 90 reviewed rows minus the Brooks Soirée (your decision) and the duplicate "Special Olympics Florida Polar Plunge Orlando" (same event as "Orlando Polar Plunge 2027 (Special Olympics Florida)" — missed in round-1 dedupe). |
| Updated | **16** | ids 58, 61, 83, 137, 138, 139, 140, 141, 143, 154, 175, 176, 180, 186, 191, 196. Rows 58, 61 and 83 were converted to recurring. Rows 143 and 180 got corrected recurrence patterns. Row 196's title and description were cleaned. |
| Deleted | **1** | id 144, MOSH Family Sensory Night (venue demolished). It was the 17th item in the "updates" list. |
| Follow-up | 1 | id 196: `registration_url` changed from the Oct 2026 Zoom link to Loveland's Jan 21, 2027 event page (loads and shows that date). `website_url` changed from the dead Oct page (404) to https://lovelandcenter.org/. |

**Before loading, public text was cleaned.** Research notes, quoted source text and contact details were removed from descriptions and from a few cost fields. Notes moved to `verification_notes`. Phones and emails moved to `organizer_phone` and `organizer_email`. Every new row has `verification_status = 'needs-verification'`, which the site does not read or display.

**Live table after load:** 284 rows (197 + 88 − 1). 68 ongoing programs. No missing or duplicate slugs.

**Upcoming one-time events by month (live):** Dec 2026: 1 · Jan: 30 · Feb: 16 · Mar: 9 · Apr: 10 · May: 4 · Jun: 1.

**Not loaded (unchanged from below):** everything in the "Rejected or uncertain" and "no 2027 date yet" tables. **Not touched:** the duplicate pairs 146/180, 147/156, 80/97, 60/139, and the 17 UM-NSU CARD recurring rows.


## LOADED — round 3 + 3B (2026-12-22)

All 7 rows of `events_insert_round3.sql` were loaded in **one transaction** using `events_load_round3.sql`. That file holds the same 7 rows with the two BEGIN/COMMIT blocks merged into one, plus a check on the count and on duplicate slugs. It ran through the Supabase MCP. The table went from 284 to **291 rows**.

| id | event | first date | type |
|---|---|---|---|
| 294 | Sensory Storytime Class - Crestview Library | 2027-01-15 | recurring |
| 295 | Night to Shine 2027 - New Life Christian Church (Spring Hill) | 2027-02-12 | one-time |
| 296 | Walk and Roll Disability Awareness 5K & Family Fun Run (Brooksville) | 2027-02-27 | one-time |
| 297 | Key Training Center Run for the Money: Virtual & Community Run (Lecanto) | 2027-06-24 | one-time (kept per your decision) |
| 298 | Sensory Friendly Storytime - Highlands Regional (Jacksonville) | 2026-12-28 | recurring |
| 299 | Sensory Friendly Storytime - Mandarin Branch (Jacksonville) | 2026-12-30 | recurring |
| 300 | Sensory Friendly Storytime - Pablo Creek Regional (Jacksonville) | 2026-12-31 | recurring |

All 7 slugs are live, and each appears exactly once in the table. Left out per your decision: the 3 Spring Hill "Sensory Play and Stories" sessions and the 2 Hernando ESE Advisory Committee meetings.


## LOADED — round 5 (2026-12-22)

Loaded in **one transaction** using `events_load_round5.sql`, through the Supabase MCP. The table went from 291 to **299 rows**. Every new slug is unique.

**The 78 separate Night to Shine host rows in `events_insert_round4.sql` were NOT loaded.** One statewide row replaces them. The 6 live Night to Shine church rows (ids 241–245, 295) are unchanged.

| id | event | date | city | notes |
|---|---|---|---|---|
| 301 | Night to Shine 2027: Find a Florida Host Church | 2027-02-12 | Statewide | Lists 70 host cities by region and points to the official map. https://timtebowfoundation.org/nts-2027 loads (HTTP 200), states Feb 12, 2027 and shows the host map. Georgia and Alabama hosts are excluded. Category, ages and cost match the live Night to Shine rows. |
| 302 | Team Special Olympics Florida at Walt Disney World Marathon Weekend 2027 | 2027-01-06 to 01-10 | Orlando | Kept as separate from live id 208 (Team OAR, same weekend): it's a different charity team with its own organizer and registration. |
| 303 | Chips for Champions | 2027-03-12 | Orlando | Ticket price not published. |
| 304 | Special Olympics Florida State Tennis Championship | 2027-04-23 to 04-24 | Orlando | |
| 305 | Special Olympics Florida State Equestrian Championships | 2027-04-02 to 04-03 | Ocala | |
| 306 | Special Olympics Florida Family Connections Webinar | 2027-01-07 | Virtual | One recurring row. Published dates: Jan 7, Feb 4 and Mar 4. |
| 307 | Broward County Special Olympics Summer Games Exhibition | 2027-03-06 | Fort Lauderdale | Street address left blank, because the source's "4900 NE 47th" may be wrong. |
| 308 | Delray Beach Court of Dreams (Special Olympics Florida) | 2027-04-02 to 04-03 | Delray Beach | Fundraiser. Few details are published. |

**How the years were confirmed:** from the `<time datetime="... 2027">` attributes in the source of specialolympicsflorida.org/events.

**Left out:**
- **State Summer Games (May 14–15):** already live as id 270.
- **All 6 coaches trainings** (Orlando, Melbourne, Tampa, Marianna, Citra, Key Largo): by your decision.
- **SOFL retail campaigns** (Wawa, Publix, Jersey Mike's): not events.


## CLEANUP of existing rows (2026-12-22)

Ran as **one transaction** using `events_cleanup_2026-12-22.sql`, through the Supabase MCP. Every column of the 25 affected rows was backed up first to `backup_events_before_cleanup_2026-12-22.json`. The table went from 299 to **295 rows**.

**Duplicate pairs.** All four were confirmed on the organizer's own page as the same event. In each pair I kept the more accurate row, copied over the correct details only the other row had, and deleted the other.

| pair | kept | deleted | copied to the kept row |
|---|---|---|---|
| 146 / 180 | **180** Art Academy for Autism (was "...(Ages 5-9)") | 146 Art Academy for Autism at Pensacola Museum of Art | Title drops "(Ages 5-9)" because the program has Ages 5-9, 10-15 and 16+ groups. Ages set to children, teens and adults. Registration required: Yes. 146's "third Saturday" pattern and its "funded by Autism Pensacola" wording did not match the museum page. The slug still ends in `ages-5-9-pensacola`; I left it unchanged so existing links keep working. |
| 147 / 156 | **156** Walk It Out Wednesday - Tallahassee | 147 FSU CARD Walk It Out Wednesday | Nothing to copy. 147's "Free" and "no registration" are not on fsucard.com, which links a registration form. **Both rows were past-dated:** FSU CARD's latest posted dates are Sep–Oct 2026, with nothing for 2027. |
| 80 / 97 | **97** Cedar Bridge Foundation Autism Walk/Run & Family Fun Day | 80 (same title) | From 80 and the organizer page: title, time 9:00 AM–1:00 PM, venue name, the organizer's registration link (replaces Eventbrite), website and category walk-run. Description rewritten, because 97's had garbled characters. Cost set to the page's wording. 97 already had the correct date (Apr 25, 2026; 80 said Apr 18). No 2027 date is published. |
| 60 / 139 | **139** Art on the Spectrum at Tampa Museum of Art | 60 Art on the Spectrum (2099 placeholder) | Sensory accommodations (reworded to match the page now), specific accommodations published = true, ages all-ages, event type and website. 60's old details (10–11 am, 50-visitor cap) no longer match the museum page. |

**UM-NSU CARD rows (the 17 listed in round 1).** Checked against CARD's own site beyond the Spring 2027 calendar: newsletters (Dec 18, 2026), card.miami.edu program pages, events.miami.edu and the adult-programs Padlet.

- **Still running, schedule corrected, verified today:**
  - **163** Homework Hub Support Group: next date Feb 5, 2027. Fridays 9–10 am on Zoom (Feb 5, Mar 5, Apr 2, May 7). The registration link now points to the new Spring 2027 Eventbrite listing.
  - **169** Navegando Juntos (Miami Lakes): next date Feb 3, 2027, in person at Miami Lakes. Time and venue unchanged, because the listing doesn't restate them.
- **Ended or replaced:** none. No CARD page says any of these groups ended or was replaced, so nothing was deleted.
- **Missing, nothing says they ended. Left alone for you (15):** 161, 162, 166, 167, 168, 171, 177, 178, 179, 181, 185, 187, 188, 189, 195.
  - 166 Job Club, 177 Social GAAIN and 181 Adult Support Group still have standing pages on card.miami.edu, but no schedule.
  - 167 Just for Moms (Coral Gables): CARD's current PDF lists only the Broward moms group.
  - 171 Visual Village: the Fall 2026 series ended Dec 11.
  - 177 Social GAAIN: now split into Miami-Dade and Broward groups, on Fall 2026 flyers.
  - 195 Navegando Juntos (Miramar): the group alternates offices, so recheck in February.
  - 179 and 189: single past sessions.



## SCHEDULE UPDATE — rows with no 2027 dates (2026-12-22)

Ran as **one transaction** using `events_schedule_update_2026-12-22.sql`, through the Supabase MCP. The 16 rows were backed up first to `backup_events_before_schedule_update_2026-12-22.json`. The table total is unchanged at 295. The rows stay recurring, and no titles or slugs changed.

**On all 16 rows:**
- The old `recurrence_pattern` and `time` were added to the end of `verification_notes`. Existing notes were kept.
- `recurrence_pattern` is now "2027 dates not posted yet, contact CARD before going".
- `time` is NULL. The card, the Ongoing card and the event page only show a time line when `time` has a value, so it now disappears cleanly.

**Links:**
- Every row's `website_url` goes to a working CARD page: card.miami.edu, card.miami.edu/adult_services/groups-activities/ or fsucard.com. Each was checked and returns HTTP 200 in a browser.
- 8 registration links were for sessions that are over (Eventbrite says "This event has ended"), so they were cleared. Each cleared link is recorded in `verification_notes`.

| id | title | registration link cleared | description edited |
|---|---|---|---|
| 156 | Walk It Out Wednesday - Tallahassee | yes (FSU CARD 2026 series page) | no |
| 161 | Support Group for Parents & Family Members of Adults with High Support Needs | none on file | no |
| 162 | Grupo de Apoyo Para Madres | none on file | no |
| 166 | Job Club on Zoom | yes (Eventbrite, ended) | yes: removed the Sep/Oct/Nov topic months |
| 167 | Just for Moms Support Group (Coral Gables) | none on file | no |
| 168 | Family Support Group | yes (Eventbrite, ended) | no |
| 171 | Visual Village | yes (Eventbrite, ended) | no |
| 177 | Social GAAIN (Group for Adults with Autism to Interact and Network) | none on file | yes: removed the fall line-up sentence (Sep/Oct/Nov) |
| 178 | Support Group for Parents & Family Members of Teens with High Support Needs | yes (Eventbrite, ended) | no |
| 179 | Collaborations and Professional Practice | yes (Eventbrite, ended) | no |
| 181 | Adult Support Group | none on file | no |
| 185 | Body-Double Crew - A Time to Connect and Complete Tasks | yes (Eventbrite, ended) | no |
| 187 | Virtual Parents and Family Members of Adults Striving for Independence Support Group | none on file | no |
| 188 | Parents of Teens Striving for Independence | yes (Eventbrite, ended) | no |
| 189 | Grupo de Apoyo Virtual Para Madres | none on file | no |
| 195 | Navegando Juntos (Miramar) | none on file | no |

**Note on 179 and 189.** These two are one-time rows (`is_recurring = false`), and they stayed that way. The site only shows `recurrence_pattern` for recurring rows, so the new text is stored but not displayed. Both still appear as past single events (Sep 17 and Oct 2, 2026).


## Duplicate-check audit (2026-12-22)

**Why:** the round-3B duplicate check matched title + date without comparing city. It wrongly dropped Night to Shine at New Life Christian Church, Spring Hill, as a duplicate of the Center Point Night to Shine in Naples. That was caught, the check now also requires the same city, and the event loaded as id 295. Every duplicate drop from rounds 1 and 2 was then re-examined.

**Result: no false duplicates. `events_insert_round4.sql` has 0 inserts.** Round 1's dedupe was manual and named. Round 2's automatic check dropped nothing. All 8 duplicate drops were the same event, at the same venue and city:

| dropped copy | date | venue / city | kept as |
|---|---|---|---|
| CARD Florida Statewide Conference 2027 (Miami researcher) | 2027-01-14 | Florida Hotel & Conference Center, Orlando | Central copy, loaded |
| 34th Annual CARD Statewide Autism Conference (North researcher) | 2027-01-15 | Florida Hotel & Conference Center, Orlando | Central copy, loaded |
| 29th Annual Family Cafe (Miami researcher) | 2027-06-18 | Orlando | Central copy, loaded |
| Walt Disney World Marathon Weekend - Team OAR (Miami researcher) | 2027-01-06 | Walt Disney World | Central copy, loaded |
| Best Buddies Friendship Walk: Fort Lauderdale (Miami researcher) | 2027-04-24 | Nova Southeastern University, Davie | Southeast copy, loaded |
| Just for Moms - Broward Support Group (Miami researcher) | 2027-01-12 | Broward (location on RSVP) | Southeast copy, loaded |
| CARD Gala 2027 (Southeast researcher) | 2027-04-17 | InterContinental Miami, Miami | Miami copy, loaded |
| Just for Dads - Support Group (Southeast researcher) | 2027-01-19 | 5665 Ponce de Leon Blvd, Coral Gables | existing row 176, updated with the 2027 dates |
| Special Olympics Florida Polar Plunge Orlando (dropped at load) | 2027-02-20 | Aquatica, 5800 Water Play Way, Orlando | "Orlando Polar Plunge 2027", loaded |

The table has 9 rows: the 8 duplicate drops from rounds 1 and 2, plus the Polar Plunge duplicate removed at the round-1 load. Round 3 dropped nothing as a duplicate. In round 3B, the only duplicate drop was the false match above, which is now fixed.


---

Generated 2026-12-22. Before the load: `events_insert.sql` holds **90 INSERT rows**: round 1 = 63 one-time + 22 recurring (85), round 2 = 5 one-time + 0 recurring (5). Commented-out UPDATEs: 17 (round 1) + 0 (round 2). Round 2 is the section at the bottom of this file; the round-1 Coverage table covers round 1 only, see "Combined coverage".

## Decisions for you before running anything

1. **Prior-year rows vs. new rows.** 14 rows link to an existing id: two new monthly PALS judo sessions (121, 122) and twelve 2027 instances of annual events are written as NEW inserts and leave the 2025/2026 row as history: CARD conference (prior id 35), Team OAR Disney (34), Team OAR Miami (37), WonderWorks Orlando x2 (30), MAKE 'm SMILE (48), Family Cafe (52), Night to Shine Cape Coral (68), Family Initiative gala (75), CARD Gala (44), Walk4Friendship (65) and Uniquely Autism 5K (41). Each one's notes line gives the prior id. If you'd rather move the old row's date forward, drop the INSERT and update that id instead.
2. **The UPDATE block is commented out on purpose.** Each `-- UPDATE` line needs its `-- ` removed to run. Review them one by one, since several rewrite the venue or time.
3. **Row 144 (MOSH Family Sensory Night) is dead.** The building closed in 2025 and is being demolished. I didn't script a delete; that's your call.
4. **Existing duplicates I found but didn't touch:**
   - 146 and 180 (Art Academy for Autism)
   - 147 and 156 (FSU Walk It Out Wednesday)
   - 80 and 97 (Cedar Bridge walk; row 80's date looks wrong)
   - 60 (2099 placeholder) and 139 (Art on the Spectrum)
5. **17 UM-NSU CARD recurring rows** are missing from CARD's Spring 2027 calendar: 161, 162, 163, 166, 167, 168, 169, 171, 177, 178, 179, 181, 185, 187, 188, 189, 195. They may have ended. I can't confirm either way.
6. **Virtual rows use city = `Virtual`.** `events.city` is NOT NULL and no city is published for them, so this adds a "Virtual" option to the city filter. The alternative is the organizer's home city.
7. **Special Olympics Florida's 2027 calendar is all held as uncertain (13 rows).** Its events page prints no years. One email or phone call to SOFL would clear most of them.
8. **No `source` column exists.** The source URL went into both `source_references` and `verification_source`.
9. **Every insert is `verification_status = 'needs-verification'`.** Each one was confirmed on the organizer's page by the research pass, not by a human.
10. **RunSignup race pages are the only source for two 5Ks** (Brevard Autism Coalition, Uniquely Autism). For both, the race page is the organizer's own registration page. The Brevard URL slug says "5thAnnual" while the page title says 18th.

## New one-time events (63)

### 1. It's a Great IDEA: Module #6 - The Power of Parent Participation
- **Date:** 2026-12-23 (Wednesday) · **Time:** 12:00 PM - 1:00 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** No — https://www.facebook.com/ParentSupportNetworkFL
- **Accommodations:** —
- **Source:** https://fndusa.org/event/its-a-great-idea-module-6-the-power-of-parent-participation/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `its-a-great-idea-module-6-the-power-of-parent-participation-virtual-dec-2026`_

### 2. The Nuts and Bolts of Self-Determination Skill Building
- **Date:** 2027-01-05 (Tuesday) · **Time:** 12:00 PM - 1:00 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** No — https://www.facebook.com/ParentSupportNetworkFL/
- **Accommodations:** —
- **Source:** https://fndusa.org/event/the-nuts-and-bolts-of-self-determination-skill-building/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `the-nuts-and-bolts-of-self-determination-skill-building-virtual-jan-2027`_

### 3. Team OAR - 2027 Walt Disney World Marathon Weekend
- **Date:** 2027-01-06 (Wednesday) – 2027-01-10 · **Time:** —
- **Venue:** Walt Disney World · — · **City:** Orlando · **County:** Orange
- **Cost:** Charity entries: $550 (5K) to $2,200 (Dopey) fundraising minimum with guaranteed entry; $250 with own entry · **Registration:** Yes — https://support.researchautism.org/disney2027
- **Accommodations:** —
- **Source:** https://support.researchautism.org/disney2027/Static/event-info
- **Why:** Autism research fundraiser team at a Central Florida race.
- _Notes: Prior-year instance id 34. · prior-year row id 34 · no street address · slug `team-oar-2027-walt-disney-world-marathon-weekend-orlando-jan-2027`_

### 4. Supported Decision Making (SDM)
- **Date:** 2027-01-07 (Thursday) · **Time:** 7:00 PM - 8:00 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** No — https://www.facebook.com/ParentSupportNetworkFL/
- **Accommodations:** —
- **Source:** https://fndusa.org/event/supported-decision-making-sdm/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `supported-decision-making-sdm-virtual-jan-2027`_

### 5. A Guide to an IEP that Works! (Plantation)
- **Date:** 2027-01-09 (Saturday) · **Time:** 10:00 AM - 12:00 PM
- **Venue:** Broward Gold Coast Down Syndrome Organization · 7301 NW 4th St Ste 103 · **City:** Plantation · **County:** Broward
- **Cost:** Free · **Registration:** Yes 
- **Accommodations:** —
- **Source:** https://fndusa.org/event/a-guide-to-an-iep-that-works-5/
- **Why:** Free IEP workshop for parents of children with disabilities, listed by FND Parent Education Network.
- _Notes: Page says it is for "member parents and caregivers" of the organization. RSVP by email only. · Census match: 7301 NW 4TH ST, PLANTATION, FL, 33317 · slug `a-guide-to-an-iep-that-works-plantation-jan-2027`_

### 6. Sensory SEA at Mote Science Education Aquarium
- **Date:** 2027-01-09 (Saturday) · **Time:** 8:30 AM - 9:30 AM
- **Venue:** Mote Science Education Aquarium · 225 University Town Center Dr · **City:** Sarasota · **County:** Sarasota
- **Cost:** — · **Registration:** Yes — https://mote.org/event/sensory-sea/2027-01-09/
- **Accommodations:** Opens one hour early exclusively for sensory guests; softer lighting, reduced noise, minimized visual stimulation; timed entry; free sensory backpacks
- **Source:** https://mote.org/event/sensory-sea/2027-01-09/
- **Why:** Sensory-friendly aquarium hour for autistic visitors.
- _Notes: Part of the 'Sensory SEA' series but only Jan 9 2027 is published. Cost not shown. WebFetch got 403; confirmed by direct HTTP GET of the same URL. · no Census match · slug `sensory-sea-at-mote-science-education-aquarium-sarasota-jan-2027`_

### 7. PALS Family: Space Coast Renaissance Fair
- **Date:** 2027-01-10 (Sunday) · **Time:** 11:00 AM - 1:00 PM
- **Venue:** Space Coast Daily Park · 5775 Stadium Parkway · **City:** Melbourne · **County:** Brevard
- **Cost:** $5 parking at venue; admission not listed · **Registration:** Yes — https://fren11027.eventbrite.com
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-family-space-coast-renaissance-fair/
- **Why:** UCF CARD family outing for autistic individuals and families.
- _Notes: Header text says 'Sunday, January 10th 2026' but detail field says January 10, 2027; Jan 10, 2027 is a Sunday. · Census match: 5775 STADIUM PKWY, MELBOURNE, FL, 32940 · slug `pals-family-space-coast-renaissance-fair-melbourne-jan-2027`_

### 8. Spectrum Life Connections (Virtual social group, adults 35+)
- **Date:** 2027-01-12 (Tuesday) · **Time:** 6:30 PM - 8:00 PM
- **Venue:** Online (Zoom) · — · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://www.eventbrite.com/e/spectrum-life-connections-tickets-2004083707317
- **Accommodations:** —
- **Source:** https://flpals.org/events/40-support-group/40-support-group-3/
- **Why:** UCF CARD social group for autistic adults.
- _Notes: no street address · slug `spectrum-life-connections-virtual-social-group-adults-35-orlando-jan-2027`_

### 9. PALS No Limits (18+): Family Health & Culinary Skills Event - January
- **Date:** 2027-01-13 (Wednesday) · **Time:** 11:00 AM - 1:00 PM
- **Venue:** The Kitchen House · 26 East King Street · **City:** Orlando · **County:** Orange
- **Cost:** $10 per parent-adult pair (food included) · **Registration:** Yes — https://nhealth11327.eventbrite.com
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-no-limits-18-family-health-culinary-skills-event-3/
- **Why:** UCF CARD program for high-support autistic adults and parents.
- _Notes: Census match: 26 E KING ST, ORLANDO, FL, 32804 · slug `pals-no-limits-18-family-health-and-culinary-skills-event-january-orlando-jan-2027`_

### 10. 34th Annual Florida Statewide CARD Conference
- **Date:** 2027-01-14 (Thursday) – 2027-01-17 · **Time:** —
- **Venue:** The Florida Hotel & Conference Center · 1500 Sand Lake Rd · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://cardconference.info
- **Accommodations:** —
- **Source:** https://cardconference.info
- **Why:** Florida's statewide CARD autism conference for families and professionals.
- _Notes: Prior-year instance id 35. Street address taken from the PALS Meet & Greet page for the same hotel; conference page gives no hotel street address. · prior-year row id 35 · no Census match · slug `34th-annual-florida-statewide-card-conference-orlando-jan-2027`_

### 11. Pinellas County Schools ESE Career, College & Life Fair
- **Date:** 2027-01-14 (Thursday) · **Time:** 6:00 PM - 7:30 PM
- **Venue:** Pinellas Technical College Clearwater · 6100 154th Ave. North · **City:** Clearwater · **County:** Pinellas
- **Cost:** Free · **Registration:** — 
- **Accommodations:** —
- **Source:** https://fndusa.org/event/pinellas-county-schools-ese-career-college-life-fair/
- **Why:** ESE transition fair for students with disabilities.
- _Notes: Confirmed on FND event page; the PCSB ESE fair page returned 403 to WebFetch. · Census match: 6100 154TH AVE N, CLEARWATER, FL, 33760 · slug `pinellas-county-schools-ese-career-college-and-life-fair-clearwater-jan-2027`_

### 12. Post-secondary IEP & Moving Forward
- **Date:** 2027-01-14 (Thursday) · **Time:** 7:00 PM - 8:00 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** No — https://www.facebook.com/ParentSupportNetworkFL/
- **Accommodations:** —
- **Source:** https://fndusa.org/event/post-secondary-iep-moving-forward-4/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: Cost not stated on event page (FND events list shows all as free). | city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `post-secondary-iep-and-moving-forward-virtual-jan-2027`_

### 13. Starting Strong: The Move to Kindergarten
- **Date:** 2027-01-14 (Thursday) · **Time:** —
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** Yes — https://us06web.zoom.us/webinar/register/WN_a37t8IhwTzW3K2BdrfGtVA
- **Accommodations:** —
- **Source:** https://fndusa.org/event/starting-strong-the-move-to-kindergarten/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: Page lists time as '12:00 am - 1:00 pm' (likely noon-1 PM, not confirmed); venue field says Facebook Live but registration is via Zoom. | city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `starting-strong-the-move-to-kindergarten-virtual-jan-2027`_

### 14. PALS ASPIRE: CARD Conference Meet & Greet Party (Adults 18+)
- **Date:** 2027-01-16 (Saturday) · **Time:** 5:30 PM - 7:30 PM
- **Venue:** The Florida Hotel & Conference Center · 1500 Sand Lake Rd · **City:** Orlando · **County:** Orange
- **Cost:** Free · **Registration:** Yes — https://acon11627.eventbrite.com/
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-aspire-card-conference-meet-greet-party/
- **Why:** UCF CARD social event for autistic adults.
- _Notes: no Census match · slug `pals-aspire-card-conference-meet-and-greet-party-adults-18-orlando-jan-2027`_

### 15. PALS Family: Ice Skating with Gliding Stars
- **Date:** 2027-01-18 (Monday) · **Time:** 1:30 PM - 3:00 PM
- **Venue:** Ice Factory of Central Florida · 2221 Partin Settlement Rd · **City:** Kissimmee · **County:** Osceola
- **Cost:** $10 per person (45 min skating + skate rental) · **Registration:** Yes — https://fglide11827.eventbrite.com
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-family-ice-skating-with-gliding-stars/
- **Why:** UCF CARD family recreation outing.
- _Notes: Census match: 2221 PARTIN SETTLEMENT RD, KISSIMMEE, FL, 34744 · slug `pals-family-ice-skating-with-gliding-stars-kissimmee-jan-2027`_

### 16. Effective Parent Teacher Conference
- **Date:** 2027-01-19 (Tuesday) · **Time:** 12:00 PM - 1:00 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** No — https://www.facebook.com/ParentSupportNetworkFL/
- **Accommodations:** —
- **Source:** https://fndusa.org/event/effective-parent-teacher-conference/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `effective-parent-teacher-conference-virtual-jan-2027`_

### 17. The Autism Evaluation Roadmap: What to Expect and What the Results Mean (UF CARD webinar)
- **Date:** 2027-01-19 (Tuesday) · **Time:** 6:00 PM - 7:30 PM
- **Venue:** Online (Zoom webinar) · — · **City:** Gainesville · **County:** Alachua
- **Cost:** Free · **Registration:** Yes — https://ufl.zoom.us/webinar/register/WN_80UbiRm9TNq-JH3F3Qs3bA
- **Accommodations:** —
- **Source:** https://card.ufl.edu/events/20104/the-autism-evaluation-roadmap-what-to-expect-and-what-the-results-mean/1800399600
- **Why:** Free UF CARD parent/caregiver training aimed at Florida families.
- _Notes: Calendar entry lists cost Free; detail post (https://card.ufl.edu/2026/06/11/the-autism-evaluation-roadmap/) does not state cost. · no street address · slug `the-autism-evaluation-roadmap-what-to-expect-and-what-the-results-mean-gainesville-jan-2027`_

### 18. The Road to Graduation: Planning Beyond the Diploma
- **Date:** 2027-01-20 (Wednesday) · **Time:** 1:00 PM - 1:45 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** Yes — https://us06web.zoom.us/webinar/register/WN_b6YBnc4mTi6o-xCrNejZzg
- **Accommodations:** —
- **Source:** https://fndusa.org/event/the-road-to-graduation-4/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: Other series dates not shown. | city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `the-road-to-graduation-planning-beyond-the-diploma-virtual-jan-2027`_

### 19. PALS ASPIRE: New Year, New Me! Craft & Game Night (Adults 18+)
- **Date:** 2027-01-22 (Friday) · **Time:** 6:00 PM - 7:30 PM
- **Venue:** UCF Innovation Center · 3280 Progress Dr · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://www.eventbrite.com/e/pals-aspire-new-year-new-me-craft-game-night-tickets-2005096059289
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-aspire-new-year-new-me-craft-game-night/
- **Why:** UCF CARD social event for autistic adults.
- _Notes: Cost not stated. · Census match: 3280 PROGRESS DR, ORLANDO, FL, 32826 · slug `pals-aspire-new-year-new-me-craft-and-game-night-adults-18-orlando-jan-2027`_

### 20. CARD Family & Friends Day at the Park - Miami-Dade
- **Date:** 2027-01-23 (Saturday) · **Time:** 11:00 AM - 2:00 PM
- **Venue:** Tropical Park - Shelter 1 · 7900 SW 40th St · **City:** Miami · **County:** Miami-Dade
- **Cost:** No cost for CARD families (max 4 tickets per family) · **Registration:** Yes — https://www.eventbrite.com/e/card-family-friends-park-day-miami-dade-registration-2004085732374
- **Accommodations:** —
- **Source:** https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf
- **Why:** CARD-hosted family social for autistic individuals and their families.
- _Notes: Also confirmed on the Eventbrite registration page (organizer: CARD). Restricted to CARD-registered families. · Census match: 7900 SW 40TH ST, MIAMI, FL, 33165 · slug `card-family-and-friends-day-at-the-park-miami-dade-jan-2027`_

### 21. PALS U13 & Teen Time: Mini Golf
- **Date:** 2027-01-23 (Saturday) · **Time:** 2:00 PM - 3:30 PM
- **Venue:** Golf N Gator · 6355 N Atlantic Ave · **City:** Cape Canaveral · **County:** Brevard
- **Cost:** $14 · **Registration:** Yes — https://uttgolf12327.eventbrite.com/
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-u13-teen-time-mini-golf/
- **Why:** UCF CARD social outing for autistic tweens and teens.
- _Notes: Census match: 6355 N ATLANTIC AVE, CAPE CANAVERAL, FL, 32920 · slug `pals-u13-and-teen-time-mini-golf-cape-canaveral-jan-2027`_

### 22. Saturday's Social Club: Painting Class
- **Date:** 2027-01-23 (Saturday) · **Time:** 10:00 AM - 2:00 PM
- **Venue:** Sartory Senior Center in Mullins Park · 10150 NW 29th Street · **City:** Coral Springs · **County:** Broward
- **Cost:** Costs vary per activity · **Registration:** Yes 
- **Accommodations:** —
- **Source:** https://www.broward.org/parks/generalinfo/specialpopulation
- **Why:** Social recreation program for people with IDD.
- _Notes: Date from the Broward County Special Populations Fall 2026/Winter 2027 guide PDF (county compilation) - not on a Coral Springs page. · Census match: 10150 NW 29TH ST, CORAL SPRINGS, FL, 33065 · slug `saturdays-social-club-painting-class-coral-springs-jan-2027`_

### 23. PALS: AEIOU Park and Play (Mount Dora, ages 2-7)
- **Date:** 2027-01-24 (Sunday) · **Time:** 10:00 AM - 11:30 AM
- **Venue:** Gilbert Park · 310 S Tremain St · **City:** Mount Dora · **County:** Lake
- **Cost:** Free · **Registration:** Yes — https://aepark12427.eventbrite.com
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-aeiou-park-and-play/
- **Why:** UCF CARD early-childhood social playdate.
- _Notes: Census match: 310 S TREMAIN ST, MOUNT DORA, FL, 32757 · slug `pals-aeiou-park-and-play-mount-dora-ages-2-7-jan-2027`_

### 24. A Guide to an IEP That Works (with Early Steps Southernmost Coast)
- **Date:** 2027-01-26 (Tuesday) · **Time:** 12:30 PM - 1:30 PM
- **Venue:** Online · — · **City:** Virtual · **County:** —
- **Cost:** Free · **Registration:** Yes — https://us06web.zoom.us/webinar/register/WN_bdAIf_a4RsO6PEHnbEz8VA
- **Accommodations:** —
- **Source:** https://fndusa.org/event/a-guide-to-an-iep-that-works-4/
- **Why:** Free statewide training for Florida families of children with disabilities.
- _Notes: Early Steps Southernmost Coast serves Miami-Dade/Monroe; page lists South Florida region. | city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `a-guide-to-an-iep-that-works-with-early-steps-southernmost-coast-virtual-jan-2027`_

### 25. Martin County Schools Transition Fair
- **Date:** 2027-01-27 (Wednesday) · **Time:** 4:30 PM - 6:30 PM
- **Venue:** Martin County School District · 1939 SE Federal Highway · **City:** Stuart · **County:** Martin
- **Cost:** Free · **Registration:** — 
- **Accommodations:** —
- **Source:** https://fndusa.org/event/martin-county-schools-transition-fair/
- **Why:** School-district transition fair specifically for families of students with disabilities.
- _Notes: Event page is on fndusa.org (FND Parent Education Network calendar), organizer is the school district. · Census match: 1939 SE FEDERAL HWY, STUART, FL, 34994 · slug `martin-county-schools-transition-fair-stuart-jan-2027`_

### 26. Coffee Talk on Special Education (FND)
- **Date:** 2027-01-28 (Thursday) · **Time:** 9:00 AM - 10:00 AM
- **Venue:** Family Network on Disabilities · 311 S Missouri Ave · **City:** Clearwater · **County:** Pinellas
- **Cost:** Free · **Registration:** — 
- **Accommodations:** Staff speaking English, Haitian Creole and Spanish available
- **Source:** https://fndusa.org/event/coffee-talk-3/
- **Why:** Parent support/education session on special education.
- _Notes: Census match: 311 S MISSOURI AVE, CLEARWATER, FL, 33756 · slug `coffee-talk-on-special-education-fnd-clearwater-jan-2027`_

### 27. Marian Schembari: My Story (UF CARD webinar)
- **Date:** 2027-01-28 (Thursday) · **Time:** 6:00 PM - 7:30 PM
- **Venue:** Online (Zoom webinar) · — · **City:** Gainesville · **County:** Alachua
- **Cost:** Free · **Registration:** Yes — https://ufl.zoom.us/webinar/register/WN_yqnPe6bnQMGG3uVWsDBI8A
- **Accommodations:** —
- **Source:** https://card.ufl.edu/events/20104/marian-schembari-my-story/1801177200
- **Why:** Free UF CARD webinar for autistic adults, parents/caregivers and professionals.
- _Notes: Detail post: https://card.ufl.edu/2026/06/10/marian-schembari-my-story/ · no street address · slug `marian-schembari-my-story-uf-card-webinar-gainesville-jan-2027`_

### 28. Transition Talks: Measurable Post-Secondary Goals (CARD + Project 10)
- **Date:** 2027-01-28 (Thursday) · **Time:** 6:30 PM - 7:30 PM
- **Venue:** Virtual (Zoom) · — · **City:** Virtual · **County:** —
- **Cost:** — · **Registration:** Yes — https://www.eventbrite.com/e/transition-talks-2026-2027-registration-1998959576905
- **Accommodations:** —
- **Source:** https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf
- **Why:** Transition-planning session for families of students with autism/related disabilities.
- _Notes: Cost not stated on PDF or Eventbrite. Eventbrite lists sessions without years; series is 2026-2027 and Jan 28 2027 is a Thursday as stated. | city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `transition-talks-measurable-post-secondary-goals-card-project-10-virtual-jan-2027`_

### 29. CARD Family & Friends Day at the Park - Broward
- **Date:** 2027-01-30 (Saturday) · **Time:** 11:00 AM - 2:00 PM
- **Venue:** Markham Park - Corporate Shelter · 16001 West State Road 84 · **City:** Sunrise · **County:** Broward
- **Cost:** Complimentary tickets (max 4 per family); $3 parking fee at entrance · **Registration:** Yes — https://CARDParkDayBroward27.eventbrite.com
- **Accommodations:** —
- **Source:** https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf
- **Why:** CARD-hosted family social for autistic individuals and their families.
- _Notes: BROWARD event (outside my Miami-Dade/Keys area) found on the UM-NSU CARD 2027 master PDF; dedupe against the Broward researcher. Eventbrite short link taken from the PDF, not opened. · Census match: 16001 STATE HWY 84, SUNRISE, FL, 33325 · slug `card-family-and-friends-day-at-the-park-broward-sunrise-jan-2027`_

### 30. PALS U13 & Teen Time: Back-to-School Craft & Game Day
- **Date:** 2027-01-30 (Saturday) · **Time:** 2:00 PM - 3:30 PM
- **Venue:** Valencia College West Campus · 1800 S Kirkman Rd · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://utt13027.eventbrite.com/
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-u13-teen-time-back-to-school-craft-game-day/
- **Why:** UCF CARD social event for autistic tweens and teens.
- _Notes: Cost not listed. · Census match: 1800 S KIRKMAN RD, ORLANDO, FL, 32811 · slug `pals-u13-and-teen-time-back-to-school-craft-and-game-day-orlando-jan-2027`_

### 31. Life Time Miami Marathon and Half Marathon - Team OAR (RUN FOR AUTISM)
- **Date:** 2027-01-31 (Sunday) · **Time:** —
- **Venue:** — · — · **City:** Miami · **County:** Miami-Dade
- **Cost:** Fundraising minimums: $1,200 marathon entry, $800 half entry, $250 with own entry · **Registration:** Yes — https://support.researchautism.org/2027Miami
- **Accommodations:** —
- **Source:** https://support.researchautism.org/2027Miami/Static/event-info
- **Why:** Autism research fundraiser race team.
- _Notes: Prior-year instance id 37. Guaranteed-entry spots full. · prior-year row id 37 · no street address · slug `life-time-miami-marathon-and-half-marathon-team-oar-run-for-autism-jan-2027`_

### 32. 10th Annual STAR Gala (STARability Foundation)
- **Date:** 2027-02-06 (Saturday) · **Time:** —
- **Venue:** The Ritz-Carlton Naples, Tiburon · — · **City:** Naples · **County:** Collier
- **Cost:** — · **Registration:** — — https://secure.qgiv.com/event/2027stargala/
- **Accommodations:** —
- **Source:** https://starability.org/upcoming-events/
- **Why:** Fundraiser for autism/IDD nonprofit.
- _Notes: SOLD OUT; time, address and ticket price not listed. · no street address · slug `10th-annual-star-gala-starability-foundation-naples-feb-2027`_

### 33. Sensory Sunday: By Heart and By Hand
- **Date:** 2027-02-07 (Sunday) · **Time:** 12:00 PM - 4:00 PM
- **Venue:** Orange County Regional History Center · 65 E. Central Blvd. · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://www.thehistorycenter.org/event/sensory-sunday-by-heart-and-by-hand/
- **Accommodations:** Social narrative; lowered or muted exhibit audio; limited flashing/moving lights; noise-reducing earmuffs; fidget and sensory toys; quiet space.
- **Source:** https://www.thehistorycenter.org/event/sensory-sunday-by-heart-and-by-hand/
- **Why:** Museum sensory-friendly day designed for autistic guests.
- _Notes: Cost not on page (search snippets say Sensory Sundays have free admission via Orlando Health Arnold Palmer partnership - not confirmed on event page). · Census match: 65 E CENTRAL BLVD, ORLANDO, FL, 32801 · slug `sensory-sunday-by-heart-and-by-hand-orlando-feb-2027`_

### 34. WonderWorks Orlando Sensory Day
- **Date:** 2027-02-07 (Sunday) · **Time:** 9:00 AM - 12:00 PM
- **Venue:** WonderWorks Orlando · 9067 International Dr · **City:** Orlando · **County:** Orange
- **Cost:** $15 per person · **Registration:** — 
- **Accommodations:** Music lowered, loud exhibits not operational, inversion tunnel stopped; limited stimulation.
- **Source:** https://www.wonderworksonline.com/orlando/sensory-days/
- **Why:** Recurring sensory-friendly morning at an Orlando attraction.
- _Notes: Prior-year/prior instance id 30 (also id 17). Address from existing row; page did not restate it. · prior-year row id 30 · Census match: 9067 INTERNATIONAL DR, ORLANDO, FL, 32819 · slug `wonderworks-orlando-sensory-day-feb-2027`_

### 35. PALS No Limits (18+): Family Health & Culinary Skills Event - February
- **Date:** 2027-02-10 (Wednesday) · **Time:** 11:00 AM - 1:00 PM
- **Venue:** The Kitchen House · 26 East King Street · **City:** Orlando · **County:** Orange
- **Cost:** $10 per pair (food included) · **Registration:** Yes — https://nhealth21027.eventbrite.com
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-no-limits-18-family-health-culinary-skills-event-4/
- **Why:** UCF CARD program for high-support autistic adults and parents.
- _Notes: Census match: 26 E KING ST, ORLANDO, FL, 32804 · slug `pals-no-limits-18-family-health-and-culinary-skills-event-february-orlando-feb-2027`_

### 36. Night to Shine 2027 - Bethel International Ministries
- **Date:** 2027-02-12 (Friday) · **Time:** 5:30 PM - 9:30 PM
- **Venue:** Bethel International Ministries · 1225 W Main St · **City:** Immokalee · **County:** Collier
- **Cost:** Free for guests and their parents/caretakers · **Registration:** Yes — https://nighttoshineswfl.org/prom-guests-2/
- **Accommodations:** —
- **Source:** https://nighttoshineswfl.org/prom-guests-2/
- **Why:** Prom for people with special needs ages 14+.
- _Notes: Per site note dated 11/18: Center Point and Venture had few spots left; Bethel had 35. · Census match: 1225 W MAIN ST, IMMOKALEE, FL, 34142 · slug `night-to-shine-2027-bethel-international-ministries-immokalee-feb-2027`_

### 37. Night to Shine 2027 - Center Point Community Church
- **Date:** 2027-02-12 (Friday) · **Time:** 5:30 PM - 9:30 PM
- **Venue:** Center Point Community Church · 6590 Golden Gate Parkway · **City:** Naples · **County:** Collier
- **Cost:** Free for guests and their parents/caretakers · **Registration:** Yes — https://nighttoshineswfl.org/prom-guests-2/
- **Accommodations:** —
- **Source:** https://nighttoshineswfl.org/prom-guests-2/
- **Why:** Prom for people with special needs ages 14+.
- _Notes: Per site note dated 11/18: Center Point and Venture had few spots left; Bethel had 35. · Census match: 6590 GOLDEN GATE PKWY, NAPLES, FL, 34105 · slug `night-to-shine-2027-center-point-community-church-naples-feb-2027`_

### 38. Night to Shine 2027 - Grace Church Cape Coral
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Grace Church Cape Coral Campus · 13 SE 21st Place · **City:** Cape Coral · **County:** Lee
- **Cost:** — · **Registration:** Yes — https://egracechurch.com/nighttoshine/
- **Accommodations:** —
- **Source:** https://egracechurch.com/nighttoshine/
- **Why:** Prom for people with special needs ages 14+.
- _Notes: prior-year instance id 68. Time not listed on page; guest registration FULL. · prior-year row id 68 · Census match: 13 SE 21ST PL, CAPE CORAL, FL, 33990 · slug `night-to-shine-2027-grace-church-cape-coral-feb-2027`_

### 39. Night to Shine 2027 - Tomoka Christian Church (Ormond Campus)
- **Date:** 2027-02-12 (Friday) · **Time:** 6:00 PM - 9:00 PM
- **Venue:** Tomoka Christian Church - Ormond Beach Campus · 1450 Hand Ave · **City:** Ormond Beach · **County:** Volusia
- **Cost:** — · **Registration:** Yes — https://tomoka.churchcenter.com/registrations/events/3948738
- **Accommodations:** —
- **Source:** https://tomoka.churchcenter.com/registrations/events/3948738
- **Why:** Prom night for people with special needs.
- _Notes: Only volunteer registration is posted; honored-guest registration not found. Page also mentions 'Night to Shine 2026' in one spot. Age 14+ typical for NTS but not stated on page. · Census match: 1450 HAND AVE, ORMOND BEACH, FL, 32174 · slug `night-to-shine-2027-tomoka-christian-church-ormond-campus-ormond-beach-feb-2027`_

### 40. Night to Shine 2027 - Venture Church
- **Date:** 2027-02-12 (Friday) · **Time:** 5:30 PM - 9:30 PM
- **Venue:** Venture Church · 14601 Tamiami Trail E · **City:** Naples · **County:** Collier
- **Cost:** Free for guests and their parents/caretakers · **Registration:** Yes — https://nighttoshineswfl.org/prom-guests-2/
- **Accommodations:** —
- **Source:** https://nighttoshineswfl.org/prom-guests-2/
- **Why:** Prom for people with special needs ages 14+.
- _Notes: Per site note dated 11/18: Center Point and Venture had few spots left; Bethel had 35. · no Census match · slug `night-to-shine-2027-venture-church-naples-feb-2027`_

### 41. 18th Annual Brevard Autism Coalition 5K Run/Walk for Autism Awareness (Flutie 5K for Autism)
- **Date:** 2027-02-20 (Saturday) · **Time:** 8:00 AM
- **Venue:** Schechter Community Center · 1089 S Patrick Dr · **City:** Satellite Beach · **County:** Brevard
- **Cost:** $30 adults, $15 ages 0-17; virtual $35; prices rise after Jan 30, 2027 · **Registration:** Yes — https://runsignup.com/Race/FL/SatelliteBeach/5thAnnual5KRunWalkforAutismAwareness
- **Accommodations:** Chirichella Adaptive Division offered.
- **Source:** https://runsignup.com/Race/FL/SatelliteBeach/5thAnnual5KRunWalkforAutismAwareness
- **Why:** Autism awareness 5K benefiting Brevard autism families.
- _Notes: Source is the organizer's RunSignup race page (no separate organizer page opened). · Census match: 1089 S PATRICK DR, SATELLITE BEACH, FL, 32937 · slug `18th-annual-brevard-autism-coalition-5k-run-walk-for-autism-awareness-satellite-beach-feb-2027`_

### 42. Orlando Polar Plunge 2027 (Special Olympics Florida)
- **Date:** 2027-02-20 (Saturday) · **Time:** 8:30 AM
- **Venue:** Aquatica · 5800 Water Play Way · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://give.specialolympicsflorida.org/site/TR/Plunge/General?pg=entry&fr_id=2276
- **Accommodations:** —
- **Source:** https://www.soflpolarplunge.com/
- **Why:** Fundraiser for athletes with intellectual disabilities.
- _Notes: Time and street address from specialolympicsflorida.org/events listing; plunge site gives date and 'Aquatica Waterpark, Orlando' only. · no Census match · slug `orlando-polar-plunge-2027-special-olympics-florida-feb-2027`_

### 43. Special Olympics Florida Polar Plunge Orlando
- **Date:** 2027-02-20 (Saturday) · **Time:** 8:30 AM
- **Venue:** Aquatica · 5800 Water Play Way · **City:** Orlando · **County:** Orange
- **Cost:** — · **Registration:** Yes — https://www.soflpolarplunge.com/
- **Accommodations:** —
- **Source:** https://www.soflpolarplunge.com/
- **Why:** Fundraiser for Special Olympics Florida.
- _Notes: Held in Orlando - Central FL researcher may also find it. Fundraiser, not an athlete event; reviewer may drop. · no Census match · slug `special-olympics-florida-polar-plunge-orlando-feb-2027`_

### 44. Understanding and Reducing Challenges in a Mixed-Neurotype Relationship (UF CARD webinar)
- **Date:** 2027-02-23 (Tuesday) · **Time:** 6:00 PM - 7:30 PM
- **Venue:** Online (Zoom webinar) · — · **City:** Gainesville · **County:** Alachua
- **Cost:** Free · **Registration:** Yes — https://ufl.zoom.us/webinar/register/WN_VpfRhlvtRbirmi9zkAzi3w
- **Accommodations:** —
- **Source:** https://card.ufl.edu/events/20104/understanding-and-reducing-challenges-in-a-mixed-neurotype-relationship/1803423600
- **Why:** Free UF CARD webinar for autistic adults and their partners.
- _Notes: Detail post: https://card.ufl.edu/2026/06/09/understanding-and-reducing-challenges-in-a-mixed-neurotype-relationship/ · no street address · slug `understanding-and-reducing-challenges-in-a-mixed-neurotype-relationshi-gainesville-feb-2027`_

### 45. 7th Annual D.W. Smith Memorial Golf Tournament (The Arc of the Bay)
- **Date:** 2027-02-25 (Thursday) · **Time:** —
- **Venue:** Panama Country Club · 100 Country Club Drive · **City:** Lynn Haven · **County:** Bay
- **Cost:** — · **Registration:** Yes — https://www.bayarc.org/7th-annual-memorial-golf-tournament-individual-registration/
- **Accommodations:** —
- **Source:** https://www.bayarc.org/event/7th-annual-d-w-smith-golf-tournament/
- **Why:** Fundraiser for an IDD services nonprofit.
- _Notes: Team registration and sponsorship links also on page. Cost not published. · Census match: 100 COUNTRY CLUB DR, LYNN HAVEN, FL, 32444 · slug `7th-annual-d-w-smith-memorial-golf-tournament-the-arc-of-the-bay-lynn-haven-feb-2027`_

### 46. Boots & Pearls 2027 (Easterseals Florida)
- **Date:** 2027-02-26 (Friday) · **Time:** 5:30 PM - 9:30 PM
- **Venue:** The Delamater House · 1701 Tionia Road · **City:** New Smyrna Beach · **County:** Volusia
- **Cost:** Price varies · **Registration:** Yes — https://florida.easterseals.com/take-action/attend-an-event/boots-pearls-0
- **Accommodations:** —
- **Source:** https://florida.easterseals.com/take-action/attend-an-event/boots-pearls-0
- **Why:** Fundraiser for disability services (Easterseals runs Edgar's Farm / autism programs in Volusia).
- _Notes: Census match: 1701 TIONIA RD, NEW SMYRNA BEACH, FL, 32168 · slug `boots-and-pearls-2027-easterseals-florida-new-smyrna-beach-feb-2027`_

### 47. Transition Talks: Deferment Programs (CARD + Project 10)
- **Date:** 2027-03-04 (Thursday) · **Time:** 6:30 PM - 7:30 PM
- **Venue:** Virtual (Zoom) · — · **City:** Virtual · **County:** —
- **Cost:** — · **Registration:** Yes — https://www.eventbrite.com/e/transition-talks-2026-2027-registration-1998959576905
- **Accommodations:** —
- **Source:** https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf
- **Why:** Transition-planning session for families of students with autism/related disabilities.
- _Notes: Cost not stated. | city set to "Virtual" because events.city is NOT NULL and no city is published · no street address · slug `transition-talks-deferment-programs-card-project-10-virtual-mar-2027`_

### 48. A Pair to Remember Orlando (23rd Annual, Easterseals Florida)
- **Date:** 2027-03-05 (Friday) · **Time:** 10:30 AM - 2:00 PM
- **Venue:** The Mall at Millenia · 4200 Conroy Rd · **City:** Orlando · **County:** Orange
- **Cost:** Price varies · **Registration:** Yes — https://florida.easterseals.com/take-action/attend-an-event/pair-remembertm-orlando
- **Accommodations:** —
- **Source:** https://florida.easterseals.com/take-action/attend-an-event/pair-remembertm-orlando
- **Why:** Fundraiser for disability services.
- _Notes: no Census match · slug `a-pair-to-remember-orlando-23rd-annual-easterseals-florida-mar-2027`_

### 49. Walk4Friendship 2027
- **Date:** 2027-03-07 (Sunday) · **Time:** 5K check-in 7:30 AM; walk check-in 10:00 AM
- **Venue:** South County Regional Park (Sunset Cove Amphitheater) · 20405 Amphitheater Cir · **City:** Boca Raton · **County:** Palm Beach
- **Cost:** — · **Registration:** Yes — https://charity.pledgeit.org/walk4friendshipboca
- **Accommodations:** —
- **Source:** https://charity.pledgeit.org/walk4friendshipboca
- **Why:** Inclusive community walk benefiting people with special needs.
- _Notes: prior-year instance id 65. Address carried from existing row 65 (same park). Registration fee not listed. walk4friendshipboca.com redirects to this PledgeIt page. · prior-year row id 65 · Census match: 20405 AMPHITHEATER CIR, BOCA RATON, FL, 33498 · slug `walk4friendship-2027-boca-raton-mar-2027`_

### 50. WonderWorks Orlando Sensory Day
- **Date:** 2027-03-07 (Sunday) · **Time:** 9:00 AM - 12:00 PM
- **Venue:** WonderWorks Orlando · 9067 International Dr · **City:** Orlando · **County:** Orange
- **Cost:** $15 per person · **Registration:** — 
- **Accommodations:** Music lowered, loud exhibits not operational, inversion tunnel stopped; limited stimulation.
- **Source:** https://www.wonderworksonline.com/orlando/sensory-days/
- **Why:** Recurring sensory-friendly morning at an Orlando attraction.
- _Notes: Prior instance id 30. No April-June 2027 dates published yet. · prior-year row id 30 · Census match: 9067 INTERNATIONAL DR, ORLANDO, FL, 32819 · slug `wonderworks-orlando-sensory-day-mar-2027`_

### 51. STARabiliTEA Party: Runway of Possibilities
- **Date:** 2027-03-16 (Tuesday) · **Time:** 11:30 AM
- **Venue:** Artis-Naples · 5833 Pelican Bay Blvd · **City:** Naples · **County:** Collier
- **Cost:** — · **Registration:** — — https://secure.qgiv.com/event/starabiliteaparty/
- **Accommodations:** —
- **Source:** https://starability.org/upcoming-events/
- **Why:** Fundraiser featuring and benefiting adults with autism/IDD.
- _Notes: Cost not listed. · Census match: 5833 PELICAN BAY BLVD, NAPLES, FL, 34108 · slug `starabilitea-party-runway-of-possibilities-naples-mar-2027`_

### 52. Liezl's 16th Annual Tea Party (Els for Autism)
- **Date:** 2027-03-18 (Thursday) · **Time:** 10:30 AM - 2:00 PM
- **Venue:** The Els Residence, Seminole Landing · — · **City:** North Palm Beach · **County:** Palm Beach
- **Cost:** — · **Registration:** Yes — http://weblink.donorperfect.com/teaparty2027
- **Accommodations:** —
- **Source:** https://www.elsforautism.org/event/liezls-tea-party/
- **Why:** Annual fundraiser for a Palm Beach County autism nonprofit.
- _Notes: Ticket price not published (sponsorships/tables only). · no street address · slug `liezls-16th-annual-tea-party-els-for-autism-north-palm-beach-mar-2027`_

### 53. Uniquely Autism 5K Run/Walk & Kids Dash
- **Date:** 2027-04-03 (Saturday) · **Time:** 8:00 AM (Kids Dash 9:05 AM)
- **Venue:** SW Tradition Square · 10670 SW Tradition Square · **City:** Port St. Lucie · **County:** St. Lucie
- **Cost:** 5K $45; Old School (no shirt/medal) $30; Virtual $25; Kids Dash free (5K/Old School increase after Mar 21, 2027) · **Registration:** Yes — https://runsignup.com/Race/FL/PortSaintLucie/UniquelyAutism
- **Accommodations:** —
- **Source:** https://runsignup.com/Race/FL/PortSaintLucie/UniquelyAutism
- **Why:** Autism-benefit run in St. Lucie County.
- _Notes: prior-year instance id 41. Source is the organizer's RunSignup race page (no separate organizer website found). Hybrid because a virtual 5K is offered. · prior-year row id 41 · no Census match · slug `uniquely-autism-5k-run-walk-and-kids-dash-port-st-lucie-apr-2027`_

### 54. Best Buddies Friendship Walk: Gainesville
- **Date:** 2027-04-11 (Sunday) · **Time:** Check-in 10:00 AM; ceremonies 10:30 AM; walk 11:00 AM; until 1:00 PM
- **Venue:** Stephen O'Connell Center · 250 Gale Lemerand Dr · **City:** Gainesville · **County:** Alachua
- **Cost:** No registration fee listed; $50+ raised earns event T-shirt · **Registration:** Yes — https://www.bestbuddiesfriendshipwalk.org/gainesville/register/
- **Accommodations:** —
- **Source:** https://www.bestbuddiesfriendshipwalk.org/gainesville/
- **Why:** IDD inclusion walk.
- _Notes: Page also carries a thank-you note about 'this year's' walk; confirm with Jasmine Gray (JasmineGray@bestbuddies.org). · no Census match · slug `best-buddies-friendship-walk-gainesville-apr-2027`_

### 55. Best Buddies Friendship Walk: Orlando
- **Date:** 2027-04-17 (Saturday) · **Time:** Check-in 8:00 AM; walk 10:00 AM; until 12:00 PM
- **Venue:** Lake Eola Park · 512 East Washington Street · **City:** Orlando · **County:** Orange
- **Cost:** No fee listed; $50 raised earns T-shirt · **Registration:** Yes — https://www.bestbuddiesfriendshipwalk.org/orlando/register/
- **Accommodations:** —
- **Source:** https://www.bestbuddiesfriendshipwalk.org/orlando
- **Why:** IDD inclusion walk.
- _Notes: Held in Orlando (Central FL); dedupe with Orlando researcher. · Census match: 512 E WASHINGTON ST, ORLANDO, FL, 32801 · slug `best-buddies-friendship-walk-orlando-apr-2027`_

### 56. Best Buddies Friendship Walk: Palm Beach
- **Date:** 2027-04-17 (Saturday) · **Time:** Check-in 8:30 AM; ceremonies 9:00 AM; walk 9:30 AM; until 12:00 PM
- **Venue:** CACTI Park of The Palm Beaches · 5444 N Haverhill Rd · **City:** West Palm Beach · **County:** Palm Beach
- **Cost:** — · **Registration:** Yes — https://www.bestbuddiesfriendshipwalk.org/palmbeach/register
- **Accommodations:** —
- **Source:** https://www.bestbuddiesfriendshipwalk.org/palmbeach/register
- **Why:** Inclusion walk for the IDD community.
- _Notes: Registration fee not listed. · Census match: 5444 HAVERHILL RD, WEST PALM BEACH, FL, 33407 · slug `best-buddies-friendship-walk-palm-beach-west-palm-beach-apr-2027`_

### 57. The CARD Gala 2027 - Together, We Rise
- **Date:** 2027-04-17 (Saturday) · **Time:** —
- **Venue:** InterContinental Miami Hotel · — · **City:** Miami · **County:** Miami-Dade
- **Cost:** — · **Registration:** — 
- **Accommodations:** —
- **Source:** https://gala.card.miami.edu/
- **Why:** Fundraiser for the regional autism center serving Miami-Dade/Broward/Monroe.
- _Notes: Prior-year instance id 44 (2026-04-18, InterContinental Miami). Time, price and address not on gala page (Save the Date). · prior-year row id 44 · no street address · slug `the-card-gala-2027-together-we-rise-miami-apr-2027`_

### 58. Autism Acceptance Awards Gala 2027
- **Date:** 2027-04-24 (Saturday) · **Time:** 5:30 PM (registration & cocktail hour)
- **Venue:** Caloosa Sound Convention Center at the Luminary Hotel · 1375 Monroe St · **City:** Fort Myers · **County:** Lee
- **Cost:** — · **Registration:** — 
- **Accommodations:** —
- **Source:** https://fi-florida.org/autism-acceptance-awards/
- **Why:** Annual autism nonprofit gala.
- _Notes: prior-year instance id 75. Ticket price not listed. · prior-year row id 75 · Census match: 1375 MONROE ST, FORT MYERS, FL, 33901 · slug `autism-acceptance-awards-gala-2027-fort-myers-apr-2027`_

### 59. Best Buddies Friendship Walk: Fort Lauderdale
- **Date:** 2027-04-24 (Saturday) · **Time:** Check-in 8:00 AM; ceremonies 9:00 AM; walk 9:30 AM; until 12:00 PM
- **Venue:** Nova Southeastern University · 3301 Ray Ferraro Jr. Blvd. · **City:** Davie · **County:** Broward
- **Cost:** — · **Registration:** Yes — https://www.bestbuddiesfriendshipwalk.org/fortlauderdale/register/
- **Accommodations:** —
- **Source:** https://www.bestbuddiesfriendshipwalk.org/fortlauderdale/
- **Why:** Inclusion walk for the IDD community.
- _Notes: Registration fee not listed. · no Census match · slug `best-buddies-friendship-walk-fort-lauderdale-davie-apr-2027`_

### 60. MAKE 'm SMILE 2027 (Nathaniel's Hope)
- **Date:** 2027-05-01 (Saturday) · **Time:** 8:00 AM - 1:30 PM
- **Venue:** Lake Eola Park · — · **City:** Orlando · **County:** Orange
- **Cost:** Free for VIP kids and their families · **Registration:** — — https://nathanielshope.org/our-programs/make-m-smile/make-m-smile-orlando/
- **Accommodations:** —
- **Source:** https://nathanielshope.org/our-programs/make-m-smile/make-m-smile-volunteer/
- **Why:** Free celebration for children with special needs and families.
- _Notes: Prior-year instance id 48. Time from volunteer page (8 AM-1:30 PM); Orlando page just says 'Save the date... May 1, 2027'. · prior-year row id 48 · no street address · slug `make-m-smile-2027-nathaniels-hope-orlando-may-2027`_

### 61. 2027 CASP Conference (Council of Autism Service Providers)
- **Date:** 2027-05-02 (Sunday) – 2027-05-05 · **Time:** May 2 1:00 PM - May 5 5:30 PM EDT
- **Venue:** Hyatt Regency Jacksonville Riverfront · 225 East Coastline Drive · **City:** Jacksonville · **County:** Duval
- **Cost:** Fee table not readable (image); member discounts apply · **Registration:** Yes — https://behaviorlive.com/conferences/CASP/home
- **Accommodations:** —
- **Source:** https://www.casproviders.org/events/2027-casp-conference
- **Why:** Autism-sector professional conference held in Jacksonville.
- _Notes: Provider-industry conference, not family-facing; lead reviewer may skip. · Census match: 225 E COASTLINE DR, JACKSONVILLE, FL, 32202 · slug `2027-casp-conference-council-of-autism-service-providers-jacksonville-may-2027`_

### 62. Wine Quest 2027 (benefiting Quest, Inc.)
- **Date:** 2027-05-07 (Friday) – 2027-05-08 · **Time:** Fri: Grand Tasting Experience; Sat: Premier Dining Celebration
- **Venue:** Caribe Royale Orlando · — · **City:** Orlando · **County:** Orange
- **Cost:** Ticket prices not listed; Friday+Saturday combo saves $100; 21+ · **Registration:** Yes — https://questinc.org/wine-quest/
- **Accommodations:** —
- **Source:** https://questinc.org/wine-quest/
- **Why:** Major fundraiser for a Central Florida developmental-disability provider.
- _Notes: no street address · slug `wine-quest-2027-benefiting-quest-inc-orlando-may-2027`_

### 63. 29th Annual Family Cafe
- **Date:** 2027-06-18 (Friday) – 2027-06-20 · **Time:** —
- **Venue:** Hyatt Regency Orlando · — · **City:** Orlando · **County:** Orange
- **Cost:** No registration fee for individuals with disabilities and their families · **Registration:** Yes — https://familycafe.net/annual-family-cafe/
- **Accommodations:** —
- **Source:** https://familycafe.net/annual-family-cafe/
- **Why:** Florida's largest cross-disability family conference.
- _Notes: Prior-year instance id 52. · prior-year row id 52 · no street address · slug `29th-annual-family-cafe-orlando-jun-2027`_

## New recurring programs (22)

### 1. Adaptive Bowling (Miami Beach Special Abilities)
- **Schedule (source wording):** "Wednesdays, 10:00 - 11:30 AM; Thursdays, 6:15 - 7:30 PM"
- **First date on/after today:** 2026-12-23 (Wednesday) · **Pattern:** Weekly, Wednesdays 10:00-11:30 AM and Thursdays 6:15-7:30 PM
- **Venue:** Scott Rakow Youth Center · 2700 Sheridan Avenue · Miami Beach, Miami-Dade · **Cost:** Free for residents (Special Abilities program $78 non-residents)
- **Accommodations:** —
- **Source:** https://www.miamibeachfl.gov/city-hall/parks-and-recreation/park-programs-classes/special-abilities-program-inclusion/
- **Why:** Adaptive sports program for people with disabilities.
- _Notes: Holiday-week closures not stated; ages not stated. · Census match: 2700 SHERIDAN AVE, MIAMI BEACH, FL, 33140 · slug `adaptive-bowling-miami-beach-special-abilities-dec-2026`_

### 2. Exceptional Wednesdays at Golisano Children's Museum of Naples (CMON)
- **Schedule (source wording):** "Held weekly from 9:00 AM - 10:00 AM (Member Hour) 10:00 AM -1:00 PM"
- **First date on/after today:** 2026-12-23 (Wednesday) · **Pattern:** Weekly, Wednesdays, 10:00 AM-1:00 PM (member hour 9-10 AM)
- **Venue:** Golisano Children's Museum of Naples (CMON) · — · Naples, Collier · **Cost:** —
- **Accommodations:** Reduced lighting and sound, music off, lighter crowds, calm-down spaces, Calm & Comfort Kits on request
- **Source:** https://www.cmon.org/exceptionalwednesdays/
- **Why:** Weekly sensory-friendly museum hours.
- _Notes: Date = first Wednesday on/after 2026-12-22; holiday closures not checked. Admission cost and address not on page. · no street address · slug `exceptional-wednesdays-at-golisano-childrens-museum-of-naples-cmon-dec-2026`_

### 3. Adaptive Tennis (Miami Beach Special Abilities)
- **Schedule (source wording):** "Season: September 2026 - May 2027; Thursdays, 11:00 - 11:30 AM"
- **First date on/after today:** 2026-12-24 (Thursday) · **Pattern:** Weekly, Thursdays 11:00-11:30 AM, through May 2027
- **Venue:** Bayshore Park Tennis Center · 2500 Pine Tree Drive · Miami Beach, Miami-Dade · **Cost:** Free for residents; limited spots
- **Accommodations:** —
- **Source:** https://www.miamibeachfl.gov/city-hall/parks-and-recreation/park-programs-classes/special-abilities-program-inclusion/
- **Why:** Adaptive sports program for adults with disabilities.
- _Notes: First computed occurrence Dec 24 may be a holiday closure. · Census match: 2500 PINE TREE DR, MIAMI BEACH, FL, 33140 · slug `adaptive-tennis-miami-beach-special-abilities-dec-2026`_

### 4. Margaret M. Swett Social Club (Miami Beach Special Abilities)
- **Schedule (source wording):** "Saturdays, 1 PM - 3 PM; weekly theme parties, field trips, banquets, and dances"
- **First date on/after today:** 2026-12-26 (Saturday) · **Pattern:** Weekly, Saturdays 1:00-3:00 PM
- **Venue:** North Shore Park Youth Center · 501 72 Street · Miami Beach, Miami-Dade · **Cost:** Special Abilities program free for residents, $78 non-residents
- **Accommodations:** —
- **Source:** https://www.miamibeachfl.gov/city-hall/parks-and-recreation/park-programs-classes/special-abilities-program-inclusion/
- **Why:** Recurring social club for teens/adults with disabilities.
- _Notes: Members-only (registered); monthly PDF calendar not checked for holiday closures. · Census match: 501 72ND ST, MIAMI BEACH, FL, 33141 · slug `margaret-m-swett-social-club-miami-beach-special-abilities-dec-2026`_

### 5. Autism Collier Grandparent Support Group
- **Schedule (source wording):** "Multiple Dates (View all 11 dates)"
- **First date on/after today:** 2027-01-04 (Monday) · **Pattern:** Monthly, first Monday, 5:00-6:00 PM (listed: Jan 4, Feb 1, Mar 1, Apr 5 2027)
- **Venue:** Autism Collier Resource Center meeting site · 3073 Horseshoe Dr S · Naples, Collier · **Cost:** —
- **Accommodations:** —
- **Source:** https://www.autismcollier.org/event-details/grandparent-support-group-2027-01-04-17-00
- **Why:** Autism family support group.
- _Notes: No description on page; cost not listed. · Census match: 3073 HORSESHOE DR S, NAPLES, FL, 34104 · slug `autism-collier-grandparent-support-group-naples-jan-2027`_

### 6. FI Champs (sports & movement program)
- **Schedule (source wording):** "Cycle starting January 4th - 25th, 4:00pm-5:00pm"
- **First date on/after today:** 2027-01-04 (Monday) – ends 2027-01-25 · **Pattern:** Weekly, Mondays, 4:00-5:00 PM (Jan 4-25 2027 cycle)
- **Venue:** Family Initiative · 3301 Chiquita Blvd S · Cape Coral, Lee · **Cost:** $40 per cycle
- **Accommodations:** —
- **Source:** https://www.fi-florida.org/event/fi-champs-cycle-starting-january-4th-25th-400pm-500pm/2027-01-04/
- **Why:** Sports program run by an autism-family nonprofit.
- _Notes: Page does not explicitly say autism-specific; FI is an autism family-support nonprofit. Footer lists 3221 Chiquita Blvd S as org address. · Census match: 3301 S CHIQUITA BLVD, CAPE CORAL, FL, 33914 · slug `fi-champs-sports-and-movement-program-cape-coral-jan-2027`_

### 7. PALS: Adaptive Judo Kissimmee (Monday evenings, January 2027)
- **Schedule (source wording):** "offered on Monday evenings"
- **First date on/after today:** 2027-01-04 (Monday) – ends 2027-01-25 · **Pattern:** Weekly, Mondays, 6:00-7:00 PM, Jan 4-25, 2027
- **Venue:** Carlson Gracie Jiu Jitsu · 1046 Aeronautical Drive · Kissimmee, Osceola · **Cost:** —
- **Accommodations:** PALS facilitator provides extra one-on-one support (modeling, reinforcement, redirection, de-escalation).
- **Source:** https://flpals.org/events/pals-judo-kissimmee/
- **Why:** Adaptive sport for autistic participants run by UCF CARD's PALS program.
- _Notes: New monthly session of a program with a prior-session row (id 122); ages not stated on page. Cost not listed. · Census match: 1046 AERONAUTICAL DR, KISSIMMEE, FL, 34744 · slug `pals-adaptive-judo-kissimmee-monday-evenings-january-2027-jan-2027`_

### 8. Teen Talk Support Group (Virtual, UCF CARD)
- **Schedule (source wording):** "Join us once a month"
- **First date on/after today:** 2027-01-06 (Wednesday) · **Pattern:** Monthly, first Wednesday, 6:00-7:00 PM (listed Jan 6, Feb 3, Mar 3, Apr 7, May 5, 2027)
- **Venue:** Online · — · Orlando, Orange · **Cost:** —
- **Accommodations:** —
- **Source:** https://flpals.org/events/teen-talk-support-group/teen-talk-support-group-3/
- **Why:** UCF CARD parent support group.
- _Notes: no street address · slug `teen-talk-support-group-virtual-ucf-card-orlando-jan-2027`_

### 9. Boogie Down Dances (Special Needs)
- **Schedule (source wording):** "First Friday of the month. ... December 4, 2026; January 8, 2027; February 5, 2027; March 5, 2027. 6:30 p.m. to 8:30 p.m. Five dollars cash upon entry."
- **First date on/after today:** 2027-01-08 (Friday) · **Pattern:** Monthly, Friday (Jan 8, Feb 5, Mar 5 2027), 6:30-8:30 PM
- **Venue:** Sartory Senior Center in Mullins Park · 10150 NW 29th Street · Coral Springs, Broward · **Cost:** $5 cash upon entry
- **Accommodations:** —
- **Source:** https://www.broward.org/parks/generalinfo/specialpopulation
- **Why:** Social dance specifically for people with intellectual/developmental disabilities.
- _Notes: Dates come from Broward County Parks' 'Fall 2026 / Winter 2027 Recreation and Leisure Programs for Special Populations' guide (PDF linked from the source_url page: https://www.browardcdn.org/api/public/content/96fc3f9ae1924c489c94eca4064e15f2?v=ff07322f), a county compilation, not Coral Springs' own page; Coral Springs page confirms 'themed dances on select dates' and the Sartory Hall location but no dates. Jan 8 is the 2nd Friday (Jan 1 holiday). · Census match: 10150 NW 29TH ST, CORAL SPRINGS, FL, 33065 · slug `boogie-down-dances-special-needs-coral-springs-jan-2027`_

### 10. PALS CC: Adaptive Judo - January 2027 (Ocoee)
- **Schedule (source wording):** "Classes are every Saturday: January 9, 16, 23, and 30, 2027"
- **First date on/after today:** 2027-01-09 (Saturday) – ends 2027-01-30 · **Pattern:** Weekly, Saturdays, 9:30-11:30 AM, Jan 9-30, 2027
- **Venue:** Orlando Budokan Judo · 576 Maguire Rd · Ocoee, Orange · **Cost:** Free trial in enrollment month; memberships from $25/month after
- **Accommodations:** —
- **Source:** https://flpals.org/events/pals-cc-adaptive-judo-january-2027/
- **Why:** Adaptive sport program promoted by UCF CARD PALS.
- _Notes: New monthly session of program with prior-session row id 121; tagged Kids & Tweens, no age range stated. · Census match: 576 MAGUIRE RD, OCOEE, FL, 34761 · slug `pals-cc-adaptive-judo-january-2027-ocoee-jan-2027`_

### 11. Great Connections (sensory-friendly morning) at Great Explorations Children's Museum
- **Schedule (source wording):** "occurs the second Sunday of every month (greatex.org/great-connections/)"
- **First date on/after today:** 2027-01-10 (Sunday) · **Pattern:** Monthly, second Sunday, 9:00 AM-12:00 PM
- **Venue:** Great Explorations Children's Museum · — · St. Petersburg, Pinellas · **Cost:** —
- **Accommodations:** Fewer crowds, dimmed overhead lighting, soft calming music; cool-down room for breaks
- **Source:** https://greatex.org/
- **Why:** Monthly sensory-friendly session for families with special needs.
- _Notes: Only Jan 10 2027 confirmed on homepage; later dates follow the stated pattern but are not individually published. Street address and cost not on pages opened (believed 1925 4th St N - verify). · no street address · slug `great-connections-sensory-friendly-morning-at-great-explorations-child-st-petersburg-jan-2027`_

### 12. Swim PALS (Adaptive Swim Lessons & Drowning Prevention, ages 2-7)
- **Schedule (source wording):** "Children will participate in daily swim lessons, Monday through Thursday for a up to 8 weeks beginning on January 11th onward. Lessons will take place in between 8:00 AM and 10:30 AM."
- **First date on/after today:** 2027-01-11 (Monday) – ends 2027-03-08 · **Pattern:** Mon-Thu, 8:00-10:30 AM, Jan 11 - Mar 8, 2027
- **Venue:** Rosen Aquatic & Fitness Center · 8422 International Dr · Orlando, Orange · **Cost:** Self pay $100/week; state swim vouchers, Step Up funds and scholarships accepted
- **Accommodations:** —
- **Source:** https://flpals.org/events/swim-pals/
- **Why:** Autism-specific water safety program from UCF CARD.
- _Notes: Requires attendance at all 3 components; parent webinar (Dec 2) already past. · Census match: 8422 INTERNATIONAL DR, ORLANDO, FL, 32819 · slug `swim-pals-adaptive-swim-lessons-and-drowning-prevention-ages-2-7-orlando-jan-2027`_

### 13. Just for Dads! Support Group (Virtual, UCF CARD)
- **Schedule (source wording):** "—"
- **First date on/after today:** 2027-01-12 (Tuesday) · **Pattern:** Monthly, second Tuesday, 6:00-7:00 PM (listed Jan 12, Feb 9, Mar 9, Apr 13, May 11, 2027)
- **Venue:** Online · — · Orlando, Orange · **Cost:** —
- **Accommodations:** —
- **Source:** https://flpals.org/events/just-for-dads-support-group/just-for-dads-support-group-3/
- **Why:** UCF CARD support group for autism dads.
- _Notes: Page has no recurrence wording; pattern derived from the PALS calendar instances. · no street address · slug `just-for-dads-support-group-virtual-ucf-card-orlando-jan-2027`_

### 14. Just for Moms - Broward Support Group (CARD)
- **Schedule (source wording):** "Monthly gathering - Tue Jan 12, Thu Feb 11, Tue Mar 9, Thu Apr 15, Tue May 11, 2027, 6:00-8:00 PM"
- **First date on/after today:** 2027-01-12 (Tuesday) · **Pattern:** Monthly (dates vary Tue/Thu), 6:00-8:00 PM, Jan-May 2027
- **Venue:** — · — · Broward County, Broward · **Cost:** —
- **Accommodations:** —
- **Source:** https://events.miami.edu/event/copy-of-just-for-moms-broward-support-group-7055
- **Why:** CARD-run support group for mothers of autistic children/adults in Broward.
- _Notes: Venue/address not published (listed only as Broward County); likely NSU CARD Davie office but not stated. Restricted to registered CARD clients. | city set to "Broward County" because events.city is NOT NULL and no city is published · no street address · slug `just-for-moms-broward-support-group-card-broward-county-jan-2027`_

### 15. Autism Collier Parent Support Group
- **Schedule (source wording):** "Multiple Dates (View all 11 dates)"
- **First date on/after today:** 2027-01-13 (Wednesday) · **Pattern:** Monthly, second Wednesday, 6:00-7:00 PM (listed: Jan 13, Feb 10, Mar 10, Apr 14 2027)
- **Venue:** Autism Collier Charter School · Horseshoe Dr S · Naples, Collier · **Cost:** —
- **Accommodations:** Childcare available with separate registration (ACRC Parent Support Group Childcare Registration)
- **Source:** https://www.autismcollier.org/event-details/parent-support-group-2027-01-13-18-00
- **Why:** Autism parent support group.
- _Notes: Street number not given on page. Cost not listed. · no street address · slug `autism-collier-parent-support-group-naples-jan-2027`_

### 16. Just for Me Sensory-Friendly Mornings at Frost Science
- **Schedule (source wording):** "Just for Me hours will take place monthly on Saturdays* from 10:00 a.m. - 11:30 a.m. (*dates may change for Frost Science special event days)"
- **First date on/after today:** 2027-01-16 (Saturday) · **Pattern:** Monthly Saturday 10:00-11:30 AM: Jan 16, Feb 20, Mar 20, Apr 17, May 15, Jun 19 2027
- **Venue:** Phillip and Patricia Frost Museum of Science · — · Miami, Miami-Dade · **Cost:** Paid museum admission required; limited free tickets via request form
- **Accommodations:** Adjusted exhibition lighting and sound; tactile activation; noise-reducing headphones and sensory toys (child/adult sizes) at front kiosk; social narrative
- **Source:** https://www.frostscience.org/just-for-me
- **Why:** Recurring sensory-friendly hours at a major Miami museum.
- _Notes: Street address not shown on the Just for Me page, left null. · no street address · slug `just-for-me-sensory-friendly-mornings-at-frost-science-miami-jan-2027`_

### 17. Sensory-Friendly Saturday at Naples Botanical Garden
- **Schedule (source wording):** "Sensory-Friendly Saturday: RSVP Required (series page lists dated Saturdays)"
- **First date on/after today:** 2027-01-16 (Saturday) · **Pattern:** Select Saturdays, 4:00-6:00 PM (Jan 16 2:00-6:00 PM). Published dates: 2027-01-16, 2027-02-27, 2027-03-20, 2027-04-17, 2027-05-15
- **Venue:** Naples Botanical Garden · 4820 Bayshore Drive · Naples, Collier · **Cost:** Free (free admission applies 4-6 pm only)
- **Accommodations:** Disturbances minimized; air-conditioned take-a-break space; hands-on activities; visual schedule, parent guide and social story
- **Source:** https://www.naplesgarden.org/series/sensory-friendly-saturday/
- **Why:** Recurring free sensory-friendly garden access for autistic visitors.
- _Notes: WebFetch got 403; event and series pages confirmed by direct HTTP GET of the same URLs. · Census match: 4820 BAYSHORE DR, NAPLES, FL, 34112 · slug `sensory-friendly-saturday-at-naples-botanical-garden-jan-2027`_

### 18. Support Group for Parents of Young Children with ASD (Virtual, UCF CARD)
- **Schedule (source wording):** "This monthly support group meets via zoom."
- **First date on/after today:** 2027-01-19 (Tuesday) · **Pattern:** Monthly, third Tuesday, 6:30-8:00 PM (listed Jan 19, Feb 16, Mar 16, Apr 20, May 18, 2027)
- **Venue:** Online (Zoom) · — · Orlando, Orange · **Cost:** —
- **Accommodations:** —
- **Source:** https://flpals.org/events/support-group-for-parents-of-young-children-with-asd/support-group-for-parents-of-young-children-with-asd-4/
- **Why:** UCF CARD parent support group.
- _Notes: no street address · slug `support-group-for-parents-of-young-children-with-asd-virtual-ucf-card-orlando-jan-2027`_

### 19. FSU CARD Parents' Place: Spring Lunch & Learn Series (Online)
- **Schedule (source wording):** "Parents' Place: Spring Lunch & Learn Series (Online) - Wednesday, January 20, 2027; Wednesday, February 17, 2027; Wednesday, March 17, 2027; Wednesday, April 21, 2027; Wednesday, May 19, 2027"
- **First date on/after today:** 2027-01-20 (Wednesday) – ends 2027-05-19 · **Pattern:** Monthly, third Wednesday, 12:30-1:30 PM ET, Jan-May 2027
- **Venue:** Online (Zoom) · — · Tallahassee, Leon · **Cost:** —
- **Accommodations:** —
- **Source:** https://fsucard.com/resources/trainings-events/
- **Why:** CARD parent training series for North Florida families.
- _Notes: Time and Zoom link confirmed only on the Jan 20 event page (https://fsucard.com/events/parents-place-fall-lunch-and-learn-series-spring-2007/ - URL slug says 2007, page shows 2027). Cost not stated. · no street address · slug `fsu-card-parents-place-spring-lunch-and-learn-series-online-tallahassee-jan-2027`_

### 20. Sensory Friendly Hour at Manatee Lagoon
- **Schedule (source wording):** "Third Thursday of each month during manatee season, November 15 - March 31"
- **First date on/after today:** 2027-01-21 (Thursday) · **Pattern:** Monthly, third Thursday, Nov-Mar only, 4:30-5:30 PM
- **Venue:** Manatee Lagoon - An FPL Eco-Discovery Center · 6000 N. Flagler Drive · West Palm Beach, Palm Beach · **Cost:** Free
- **Accommodations:** Low lighting and reduced noise; sensory kits; social narratives; quiet spaces
- **Source:** https://visitmanateelagoon.com/sensory-friendly-hour/
- **Why:** Dedicated sensory-friendly session for autistic visitors and families.
- _Notes: Page publishes the rule, not individual dates; Jan 21, Feb 18, Mar 18 2027 computed from the rule. Page also links a separate holiday schedule. Third-party listings (Giggle Magazine, older pages) describe a third-SATURDAY 8-9 AM format; the official page says third Thursday 4:30-5:30 PM. · Census match: 6000 N FLAGLER DR, WEST PALM BEACH, FL, 33407 · slug `sensory-friendly-hour-at-manatee-lagoon-west-palm-beach-jan-2027`_

### 21. Miracle Sports Spring 2027 Baseball
- **Schedule (source wording):** "Thursday nights, January 28 to April 1, 2027. No game on March 18 for Spring Break. Youth 6:00-7:00 pm, Adults 7:00-8:00 pm."
- **First date on/after today:** 2027-01-28 (Thursday) – ends 2027-04-01 · **Pattern:** Weekly, Thursdays, 6:00-8:00 PM, Jan 28-Apr 1 2027 (skip Mar 18)
- **Venue:** Miracle Field at Messer Park (James Messer Sports Complex) · 2899 Jackson Bluff Road · Tallahassee, Leon · **Cost:** $30/year first athlete, $10/year each additional family member (2026-27 annual fee); scholarships available
- **Accommodations:** Barrier-free Miracle Field
- **Source:** https://www.sportsability.org/miracle-sports
- **Why:** Adaptive sports league for people with disabilities.
- _Notes: Same program as existing id 182 (fall kickball season) but a different season - lead reviewer may prefer updating 182. · Census match: 2899 JACKSON BLUFF RD, TALLAHASSEE, FL, 32304 · slug `miracle-sports-spring-2027-baseball-tallahassee-jan-2027`_

### 22. Saturday Night Dinner Club (Special Needs)
- **Schedule (source wording):** "Saturdays, October 10, 2026; November 14, 2026; February 13, 2027; and May 8, 2027. 6:30 p.m. to 9:00 p.m. $20 per person."
- **First date on/after today:** 2027-02-13 (Saturday) · **Pattern:** Select Saturdays (Feb 13, May 8 2027), 6:30-9:00 PM
- **Venue:** Sartory Senior Center in Mullins Park · 10150 NW 29th Street · Coral Springs, Broward · **Cost:** $20 per person
- **Accommodations:** —
- **Source:** https://www.broward.org/parks/generalinfo/specialpopulation
- **Why:** Peer social program for teens/adults with IDD.
- _Notes: Dates from the Broward County Special Populations Fall 2026/Winter 2027 guide PDF (county compilation). · Census match: 10150 NW 29TH ST, CORAL SPRINGS, FL, 33065 · slug `saturday-night-dinner-club-special-needs-coral-springs-feb-2027`_

## Updates to existing rows (17)

| id | existing title | what changed | source |
|---|---|---|---|
| 83 | ASD/Autism Support Group - United Way Central Florida | Convert to recurring (last Friday monthly, 10-11:30 AM, childcare provided); next date. Existing row is a single Jan 30, 2026 instance. | https://uwcf.org/support-groups/ |
| 139 | Art on the Spectrum at Tampa Museum of Art | Next occurrence 2026-12-27; full Dec 2026-Jun 2027 date list published. Existing id 60 (2099-12-31 placeholder 'Art on the Spectrum') duplicates this series. | https://tampamuseum.org/series/art-on-the-spectrum/ |
| 138 | Sunshine Sunday at Glazer Children's Museum | Next occurrence 2026-12-27; Dec 2026-Jun 2027 dates published on series page. | https://glazermuseum.org/series/sunshine-sunday/ |
| 137 | MOSI Sensory Saturday | 2027 dates published: Feb 6, Apr 10, Jun 12 (no Dec 2026/Jan 2027 date). Prior single instance id 27 (2025-12-06). | https://mosi.org/event/sensory-saturday/ |
| 58 | Autism Social Skills Playgroup | Now recurring (each Saturday); next 2027-01-02; venue Christ Community Church, 4050 Colonial Blvd, Fort Myers; $20 per group. | https://www.fi-florida.org/event/autism-social-skills-playgroup/2027-01-02/ |
| 61 | Free Autism Screenings | Replace 2099 placeholder with dated sessions: Cape Coral Jan 2 & Feb 6 2027; Naples Jan 16 & Mar 20 2027 (Naples source: https://www.fi-florida.org/event/naples-free-autism-screenings-by-appointment-3/2027-03-20/). | https://www.fi-florida.org/event/freeautismscreenings-2/2027-01-02/ |
| 196 | AdvoCan Series - Quarterly Caregiver Support Session (October) | Next session 2027-01-21 6:00 PM (topic TBA). | https://lovelandcenter.org/event/advocan-series-jan-2027/ |
| 176 | Just for Dads Support Group (Coral Gables) | Spring 2027 dates published: Jan 19, Feb 16, Mar 16, May 4 2027 (no April session). Jan 19 also on events.miami.edu. | https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf |
| 154 | Just for Dads Support Group at NSU | Spring 2027 dates: Jan 27, Feb 24, Mar 31, Apr 28, May 26. | https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf |
| 186 | Connect Four Support Group | Spring 2027 dates: Jan 25 (virtual), Feb 22 (in-person), Mar 29 (virtual), May 3 (in-person); new Eventbrite link. | https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf |
| 141 | Sensory Friendly Saturdays at Miami Children's Museum | Next confirmed date Jan 9, 2027, 9-11 AM (time now published). Later 2027 dates not yet posted. | https://www.miamichildrensmuseum.org/upcoming-events |
| 140 | Superblue Miami Sensory Friendly Sessions | 2027 dates published: Jan 16 and Apr 17 (then Jul 17, Oct 16); 9-10 AM; $5-$15. | https://www.superblue.com/miami/events |
| 180 | Art Academy for Autism (Ages 5-9) | 2027 session dates published: Jan 16, Feb 6, Mar 20, Apr 17, May 15 (no June). Also has 10-15 and 16+ groups. Existing id 146 (Art Academy for Autism at Pensacola Museum of Art) appears to be a duplicate of the same program. | https://pensacolamuseum.org/learn-engage/semesterprograms/ |
| 143 | MOCA Autism Creates | Renamed 'MOCA Everyone Creates (formerly Autism Creates)'; now aimed at children with disabilities broadly; 2027 dates Jan 9, Jan 16, Feb 13, Feb 20, Mar 13, Mar 20, Apr 10 (Saturdays, 11 AM-12 PM); ages 6+. Existing id 2 is the 2025 instance of the same program. | https://www.eventbrite.com/e/moca-everyone-creates-formerly-autism-creates-tickets-2005095217772 |
| 144 | MOSH Family Sensory Night | STALE: MOSH's Southbank building at 1025 Museum Cir closed in late summer 2025 and is being demolished; new Northbank museum not expected until 2028. themosh.org event/accessibility/calendar pages now 404 and the homepage lists no sensory nights. Recommend retiring/hiding row 144. | https://themosh.org/ |
| 175 | Sensory Day at WonderWorks Panama City Beach | Next published dates: Feb 7 and Mar 7, 2027 (no Jan or Apr-Jun dates listed). Cost $12/person. | https://www.wonderworksonline.com/panama-city-beach/sensory-nights/ |
| 191 | Sensory Saturdays at NSU Art Museum Fort Lauderdale | Next occurrence published: Saturday Jan 9, 2027, 9:30-10:30 AM (existing row date 2026-10-10). | https://nsuartmuseum.org/events/ |

## Annual events with no 2027 date yet (51)

| event | usual month | check back | note |
|---|---|---|---|
| ASGO Autism Walk and Family Fun Day | April | https://www.asgo.org/autism-walk | Page still shows Apr 4, 2026 at Orange County Convention Center West C; no 2027 date. |
| Promenade at Sunset Walk Autism Awareness Car & Truck Show | April | https://sunsetwalk.com | Only 2022-2026 editions found (existing id 96). Venue page not opened. |
| Sensory-friendly days at The Florida Aquarium (Day of Discovery / Sensory-Friendly YuleTides) | April | https://www.flaquarium.org/news-events/attend-an-event/calendar/ | Calendar shows no sensory events through Jan 2027; Dec 2025 YuleTides (id 29) not repeated in Dec 2026. |
| CoFABA Conference | April | https://faba.memberclicks.net/cofaba-2026 | No 2027 date found in search; page not opened. |
| Fiesta by the Bay (CARD-USF) | April | https://card-usf.fmhi.usf.edu/ | Annual CARD-USF fundraiser (Apr 18 2026 per USF news); no 2027 date found. |
| MARC Spring Soiree | April | https://marchouse.org/upcoming-events | Listed as April 2027, date TBD. |
| Cedar Bridge Foundation Autism Walk/Run & Family Fun Day | April | https://cedarbridgefoundation.org/autism-walk-run-family-fun-day/ | prior-year instance id 97. Existing ids 80 (dated 2026-04-18) and 97 (2026-04-25) appear to be duplicates of the same 2026 event; organizer page says Apr 25, so id 80's date looks wrong. |
| Autism Awareness and Acceptance Day (Parkland) | April | https://www.cityofparkland.org | Guide says 'Saturday, April 2027' - no day published. |
| Autism Swims (Sunrise) | April | https://www.sunrisefl.gov | Guide says 'Saturday, April 2027' - no day published. |
| Roots & Ruts Off-Road 5K Benefiting Els for Autism | April | https://runsignup.com/Race/FL/JUPITER/RootsRutsOffRoad5K | RunSignup page still shows the 2026 race; no 2027 date. |
| Art & Autism Expo (FAU CARD / Boynton Beach) | April | https://www.fau.edu/education/centersandprograms/card/art-autism-expo | No 2027 date on FAU page. |
| City of Longwood Walk for Autism Awareness & Inclusion | April (late-April Saturday) | https://www.mysanfordherald.com/article/2810,4th-annual-city-of-longwood-walk-for-autism-awareness-inclusion-at-reiter-park | Search found only 2023-2026 editions (existing id 108). City page not opened. |
| Ed Ansin Best Buddies Friendship Walk: Miami | April (page says 'Spring 2027') | https://www.bestbuddiesfriendshipwalk.org/miami/ | 2026 was April 4. No exact 2027 date yet. |
| Sensory-Friendly Sunday at The Dali | April / June (past pattern) | https://thedali.org/events/category/featured/ | Last instances Apr 26 and Jun 28 2026 (per search); calendar (Jan 2027 shown) has none. |
| Emerald Coast Autism Center ONE Run 5K | April-May | https://ecautismcenter.org/news-events/events | ECAC's other annual events (Hole in ONE golf, Fleets & Eats - existing ids 134/135) are Sep/Oct, outside window. |
| PALS Osceola County Family Day & Resource Fair | February | https://flpals.org/events/resource-fair/ | Calendar field shows Feb 1, 2027 8am-5pm but description says only 'February 2027. More information is coming soon.' No venue. Treated as placeholder. |
| Parent to Parent of Miami Family Engagement Picnic | February | https://ptopmiami.org/events/ | Page says held 'every year in February'; no 2027 date. |
| Night to Shine 2027 (Miami-Dade / Keys host churches) | February | https://timtebowfoundation.org/nts-2027 | Worldwide date is Fri Feb 12, 2027, but no Miami-Dade or Keys host church confirmed (location map not readable). A 'Faith Temple of Christ, 7601 Whitcomb St' lead appears to be outside Florida. |
| Night to Shine (Palm Beach / Broward / Treasure Coast host churches) | February | https://timtebowfoundation.org/nts-2027 | Global date (Feb 12, 2027) is published but no host church in Palm Beach, Broward or the Treasure Coast could be confirmed (location map is JS-only; searches found none). |
| Night to Shine 2027 (North Florida host churches) | February (Feb 12, 2027) | https://timtebowfoundation.org/nts-2027 | Undated leads for NW FL hosts: Shoreline Church (Destin), Upper Room Church (Gulf Breeze), Woodbine Church (Pace), Church on Bayshore (Niceville), a United Methodist in Pensacola; Immanuel Baptist (Tallahassee) jotform has no year. Need each church's own 2027 page. |
| Developmental Disabilities Awareness Day at the Capitol | February or March (legislative session) | https://www.fddc.org | 20th edition was Feb 10, 2026 (per APD Feb 2026 newsletter, seen in search results only); no 2027 date found. |
| BEST Teen Group (Becoming Empowered through Self-Determination for Teens) | February/March 2027 and April/May 2027 cohorts | https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf | Only 'February/March 2027' and 'April/May 2027' published; no start dates. |
| Adult Social - 'Winter Wonderland' Dance | January | https://www.broward.org/parks/generalinfo/specialpopulation | Guide says 'Friday, January 2027, from 7:00 p.m. to 9:00 p.m.' - no day of month published. |
| Surfers for Autism Gulf Coast (Fort Myers Beach) Surf Festival | July | https://surfersforautism.org | Usually July - outside window; no 2027 date found. Page not opened. |
| Surfers for Autism Cocoa Beach Surf Festival | June/July | https://www.visitspacecoast.com/event/surfers-for-autism-cocoa-beach-surf-festival/ | Only undated/conflicting listings (Visit Space Coast says June 20, Zeffy says July 20, no year). surfersforautism.org/events returned 404. Listing page not opened. |
| Brighter Days 5K/Walk For Autism | March | https://runsignup.com/Race/FL/TarponSprings/BrighterDaysRace | RunSignup page still shows the 2026-03-15 event (with 2027 registration deadlines - likely mid-rollover); no 2027 race date published. |
| Pucks for Autism Tampa game | March | https://www.pucksforautism.com/ | Upcoming list shows Belle Centre, Toledo and Los Angeles 2027 games; no Tampa date. |
| WSL Bombs for Autism | March | https://playwsl.com | Homepage shows no 2027 tournament. |
| Autism Speaks Miami Empower Walk & 5K | March | https://act.autismspeaks.org/empowermiami | 2026 held Mar 29 at Zoo Miami (Local10 news). Autism Speaks pages would not load; no 2027 date found. |
| Spectrum Fair (City of Miami District 4) | March | https://www.miami.gov | 5th annual was Sat Mar 14, 2026; no 2027 date. |
| Stomp the Swamp for Autism | March | https://card.ufl.edu/events/20104/ | prior-year instance id 87 |
| Teen and Young Adult Social - 'Go Green' Dance | March | https://www.broward.org/parks/generalinfo/specialpopulation | Guide says 'Friday, March 2027, from 6:30 p.m. to 8:30 p.m.' - no day of month published. |
| Lightning Adaptive Learn to Play (neurodiverse hockey) | March (spring session) | https://lightninghockeydevelopment.com/ice-hockey-programs/adaptivelearntoplay/ | Page still shows Spring '26 (Saturdays from Mar 7, Clearwater Ice Arena, 13940 Icot Blvd, $150, ages 4/5-16). No 2027 session posted. |
| Scott Center Evening of Hope | March/April | https://thescottcenter.org/evening-of-hope//sponsorships | Header image labeled 2027 but no date posted. 2026 edition was Apr 11 at Clemente Center (existing id 42). |
| PALS Autism Awareness Family Extravaganza (Orange County) | March/April (Spring 2027) | https://flpals.org/events/autism-awareness-family-extravaganza/ | Calendar field shows Mar 1, 2027 but description says 'Spring 2027. More information is coming soon.' No venue. Placeholder. |
| Autism OdysSea (Navarre Beach Marine Science Station) | May | https://nbmss.ticketbud.com | Details from search results; ticketbud page not opened. |
| JSA Ante Up for Autism Gala / JSA Golf Classic | May | https://jsakids.org/fundraisers/ante-up-for-autism/ | prior-year instance ids 49 (gala) and 50 (golf classic), both 2025. |
| Sensory Storytime - DeLand Regional Library | Monthly (Tuesdays) | https://volusialibrary.libcal.com/event/15506458 | Series listed May-Dec 1, 2026 (6:00-6:30 PM); no 2027 sessions published yet. |
| MOAS Sensory Sunday | Monthly (first Sunday) | https://www.moas.org/Sensory-Sunday-7-18501.html | First-Sunday monthly program (10-11:30 AM, RSVP required, 352 S. Nova Rd, Daytona Beach) but newest published listing found runs only to May 2026; no 2027 instances published. |
| Surfers for Autism 2027 Festival Schedule | Multiple FL stops through the year | https://surfersforautism.org/ | Site: 'Stay tuned as we announce our 2027 festival schedule in the coming months.' Existing rows 4, 9, 41, 115, 164 are prior instances. |
| Artis-Naples sensory-friendly family concert | October | https://artisnaples.org/events | 2026-27 sensory-friendly concert was Oct 10 2026 (per search); nothing in window. Page not opened. |
| Orlando Family Stage Sensory-Friendly Performances | Per season | https://orlandofamilystage.com/sensoryfriendly/ | Page says 'Check back here for future sensory-friendly dates!' |
| Cummer Museum Sensory-Friendly Sunday | Periodic (Mar, Jun, Aug in 2026) | https://www.cummermuseum.org/series/sensory-friendly-sunday-2/ | — |
| Crayola Experience Orlando Sensory Sundays | Select dates (2026: Feb, Apr, Aug, Oct, Dec) | https://www.crayolaexperience.com/orlando/things-to-do/sensory-sundays | Page lists only Dec 6, 2026; no 2027 dates yet. |
| Florida Museum of Natural History - Museum for Me (sensory-friendly morning) | Several times a year | https://www.floridamuseum.ufl.edu/calendar/ | — |
| Best Buddies Friendship Walk: Jacksonville | Spring (Mar-May) | https://www.bestbuddiesfriendshipwalk.org/jacksonville/ | — |
| Best Buddies Friendship Walk: Tallahassee | Spring (Mar-May) | https://www.bestbuddiesfriendshipwalk.org/tallahassee/ | — |
| Surfers for Autism festivals (Deerfield/Jupiter/Vero area) | Spring-Summer | https://surfersforautism.org/ | Site says 'Stay tuned as we announce our 2027 festival schedule in the coming months.' |
| Leon County Library Sensory Story Time / Sensory Stay and Play | Weekly | https://leoncountyfl.libcal.com/ | A search snippet claimed Stay and Play dates Jan 8-29, 2027 on a LibCal page, but every opened page showed 2026 dates only - not verified. |
| Lee County Library Special Needs Sensory Storytime | recurring (no 2027 dates posted) | https://www.leegov.com/library/storytime | Program described in search results (visual schedules, quieter room, max 10 children) but no 2027 sessions found. |
| Sarasota County Libraries Sensory Storytime | recurring (no 2027 dates posted) | https://scgovlibrary.librarymarket.com/ | Last found instance Selby Library Feb 2025; week of Jan 11 2027 calendar shows none. |

## Rejected or uncertain (64)

| item | date | reason | url |
|---|---|---|---|
| PALS ASPIRE: Dinner & Trivia at Intracoastal Brewing Co (Adults 18+) | 2027-01-04 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (structured date reads Jan 4 2028) / researcher note: Page text says 'Monday January 4th' but the structured date field reads January 4, 2028 (a Tuesday). Jan 4, 2027 is a Monday, so 2027 is likely; confirm with PALS. | https://flpals.org/events/pals-aspire-dinner-trivia-intracoastal-brewing-co/ |
| PALS: AEIOU Park and Play (Kissimmee, ages 2-7) | 2027-02-07 | LEAD REVIEW: UNCERTAIN - page text says Sunday Feb 11, structured date says Feb 7 2027 / researcher note: Date conflict on page: text says 'Sunday, February 11th', structured date is Feb 7, 2027 (a Sunday). End time shown as '12:30 AM' (typo). | https://flpals.org/events/pals-aeiou-park-and-play-2/ |
| Asian Lantern Festival: Sensory-Friendly Night | 2027-01-12 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date Zoo also shows a flood-closure notice with some festival dates cancelled / researcher note: Prior-year instance id 33. Page lists 'Sensory Nights Jan. 12, Feb. 3' with no year; 2027 inferred from current festival run. Zoo homepage says it is temporarily closed due to flooding and some festival dates were cancelled - confirm. Sensory-night hours/accommodations not described. | https://www.centralfloridazoo.org/lanterns/ |
| Asian Lantern Festival: Sensory-Friendly Night | 2027-02-03 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date Zoo also shows a flood-closure notice with some festival dates cancelled / researcher note: Same caveats as Jan 12 row (year inferred; zoo flood closure notice). | https://www.centralfloridazoo.org/lanterns/ |
| Orlando Shakes Sensory Friendly Performance: If You Give a Mouse a Cookie | 2027-04-17 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date / researcher note: Page says 'Saturday, April 17th at 10:30 AM' with no year; Apr 17 is a Saturday in 2027 (Friday in 2026), and the page's adjacent section is labeled 2026-27. Venue street address and price not on page; box office 407-447-1700. | https://www.orlandoshakes.org/visit-us/accessibility |
| Special Olympics Florida - Walt Disney World Marathon Weekend 2027 | 2027-01-06 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Same race weekend as Team OAR row; lead reviewer may prefer to keep only one. Events page gave no further detail. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida Coaches Training School - Orlando (Bocce, Athletics, Soccer, Basketball) | 2027-01-16 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events page omits year; Jan 16 is a Saturday in 2027 and listing sits among 2027 items. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida Coaches Training School - Cheerleading (Melbourne) | 2027-01-16 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Year inferred as above. | https://www.specialolympicsflorida.org/events |
| Chips for Champions (Special Olympics Florida) | 2027-03-12 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Event's own page blocked by browser check (not opened); details from SOFL events page, which omits year (Mar 12 is a Friday in 2027). A search snippet showed a Feb 4 Chips for Champions - possibly a different city/instance. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida State Tennis Championship | 2027-04-23 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Year not printed on events page; Apr 23-24 is Fri-Sat in 2027. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida State Summer Games | 2027-05-14 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events page lists 'May 14-15: State Summer Games' without year or address; Fri-Sat in 2027 matches mid-May pattern (2026 was May 15-16). City set to Kissimmee for ESPN complex (Bay Lake/Kissimmee area) - verify. | https://www.specialolympicsflorida.org/events |
| Success On The Spectrum Sanford events (Autism Prom Apr 10, speed dating, Autistic Voices, RBT workshop) | — | Provider (ABA clinic chain) events page; in-window items list no location or are Houston/virtual RBT staff study sessions. Apr 10 prom found is in Houston, TX. | https://successonthespectrum.com/autism-events/ |
| Bonnet Springs Park sensory-friendly nights (Dec 21 & 28, 2026) | — | Seen only in a third-party aggregator snippet; could not confirm on park's own page (only 2023 edition found). | https://bonnetspringspark.com |
| ASGO Mother's Day (Orlando Improv) / Father's Day (BJ's) / Magic & Solar Bears nights | — | Listed on ASGO events page with no dates. | https://www.asgo.org/events-3 |
| Brevard Zoo sensory events | — | Zoo calendar (Dec 22-Feb 13) has no sensory-specific events; Sensory Boo/Earth Day are fall/April and not yet posted for 2027. | https://brevardzoo.org/events/list/ |
| Kennedy Space Center / Dr. Phillips Center / Orlando Science Center sensory days | — | No dated 2027 sensory events published; ongoing accommodations only. | https://www.osc.org/visit/accessibility/ |
| Night to Shine 2027 - other Central FL hosts (Family Church Windermere, Vital Church Oviedo, First Baptist Windermere) | — | No 2027 host page found; Vital Church registrations page shows no events. | https://vitalorlando.churchcenter.com/registrations |
| Night to Shine 2027 - Idlewild Baptist Church | 2027-02-12 | LEAD REVIEW: UNCERTAIN - only the volunteer page found, no guest page or address (city is required) / researcher note: Page opened is the VOLUNTEER registration page; no guest page or street address found. Idlewild main campus believed to be in Lutz (Hillsborough) - verify city/county/address before publishing. | https://events.idlewild.org/event-details/2367 |
| 7th Annual Keeping Our Kids Safe | 2027-01-09 | LEAD REVIEW: general family safety workshop, not disability-specific / researcher note: Not exclusively disability-focused - general family safety workshop co-listed by FND; reviewer judgment. tampa.gov page returned 403 to WebFetch. | https://fndusa.org/event/7th-annual-keeping-our-kids-safe/ |
| Special Olympics Florida Coaches Training School - Equestrian (Tampa) | 2027-01-10 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events page omits years; 2027 inferred from page sequence (Jan-Dec list containing '2027 Walt Disney World Marathon Weekend'). Coach-facing, not family-facing. | https://specialolympicsflorida.org/events/ |
| Florida Autism Awareness Auto Show | 2027-02-06 | LEAD REVIEW: UNCERTAIN - confirmed only on Eventbrite, general car show with an awareness theme, no accommodations published / researcher note: Confirmed only on the organizer's Eventbrite page (lead via venunite.com). No accommodations mentioned; awareness-themed general car show. | https://www.eventbrite.com/e/florida-autism-awareness-auto-show-tickets-2006343593698 |
| Supportive Employment Seminar (Loveland Center) | 2027-01-13 | LEAD REVIEW: UNCERTAIN - no description, may be for Loveland residents only / researcher note: Page has no description; unclear whether open to the public or Loveland residents only - confirm before publishing. | https://lovelandcenter.org/event/supportive-employment-seminar/ |
| Pinellas County Schools Community Resource Expo | 2027-01-28 | General multilingual community resource expo; special education is one of many topics - not disability-specific. | https://fndusa.org/event/pinellas-county-schools-community-resource-expo/ |
| Chairs for Charity (Gulfshore Life HOME) | 2027-01-21 | Home-design charity event listed on STARability page; beneficiary relationship unconfirmed, not disability-focused programming. | https://starability.org/upcoming-events/ |
| Loveland Village Club House resident activities (cooking/baking clubs, bingo, coffee club, movies, etc.) | 2026-12-24 | ~25 activities at Loveland Village Club House appear to be internal programming for Loveland's residential community, not public events. | https://lovelandcenter.org/events/ |
| Asolo Rep ASL-interpreted performances | 2027-01-16 | ASL interpretation on general performances; no sensory-friendly/relaxed performance in window (last relaxed show Jul 26 2026). | https://asolorep.org/subscriptions-packages/asl-performances/ |
| Aut2Run for Autism | 2027-04-25 | Held in Camarillo, California - not Florida. | https://www.aut2run.org/ |
| Just for Moms - Broward Support Group | 2027-01-12 | LEAD REVIEW: duplicate of the same event found by another regional researcher - kept that copy / researcher note: BROWARD (outside my area); exact venue not published. Also on events.miami.edu (https://events.miami.edu/event/copy-of-just-for-moms-broward-support-group-7055). Existing row 167 is the Coral Gables moms group - a different group. | https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf |
| Special Olympics Florida Coaches Training School - Key Largo | 2027-02-06 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Prior-year instance id 173 (2026-09-12). Events page lists 'Feb 6' without year; shown as upcoming on 2026-12-22 and Feb 6 2027 is a Saturday. | https://www.specialolympicsflorida.org/events |
| reMARCable Dance in the Garden (MARC) | 2027-05-01 | LEAD REVIEW: UNCERTAIN - no address or city published (city is required) / researcher note: Page gives only 'The studios' and 4 PM; no address/city. Low detail - reviewer may drop. | https://marchouse.org/upcoming-events |
| CARD Florida Statewide Conference 2027 | 2027-01-14 | LEAD REVIEW: duplicate of the same event found by another regional researcher - kept that copy / researcher note: Prior-year instance id 35. Held in Orlando (Central FL). Page does not mention HISPA; edition number not confirmed. | https://cardconference.info/ |
| 29th Annual Family Cafe | 2027-06-18 | LEAD REVIEW: duplicate of the same event found by another regional researcher - kept that copy / researcher note: Prior-year instance id 52 (Hyatt Regency Orlando). 2027 venue not named on page. | https://familycafe.net/ |
| Walt Disney World Marathon Weekend - Team OAR (RUN FOR AUTISM) | 2027-01-06 | LEAD REVIEW: duplicate of the same event found by another regional researcher - kept that copy / researcher note: Prior-year instance id 34. Special Olympics Florida also lists a 2027 WDW Marathon Weekend fundraising team (same dates). | https://support.researchautism.org/disney2027 |
| Special Olympics Florida State Equestrian Championships | 2027-04-02 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events page lists month/day without year; shown as upcoming on 2026-12-22 and weekdays match 2027. Held in Ocala. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida State Tennis Championship | 2027-04-23 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events page lists month/day without year; shown as upcoming on 2026-12-22 and weekdays match 2027. Held in Orlando. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida State Summer Games | 2027-05-14 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events page lists month/day without year; shown as upcoming on 2026-12-22 and weekdays match 2027. No address/city on listing (Orlando area). | https://www.specialolympicsflorida.org/events |
| Best Buddies Friendship Walk: Fort Lauderdale | 2027-04-24 | LEAD REVIEW: duplicate of the same event found by another regional researcher - kept that copy / researcher note: Held in Davie (Broward); dedupe with Broward researcher. Page also shows a 'thank you for this year's walk' message - some details may be from prior cycle. | https://www.bestbuddiesfriendshipwalk.org/fortlauderdale/ |
| Paradox Museum Miami Sensory Friendly Saturdays | — | Second-Saturday sensory sessions appear only on third-party listings (Miami Mom Collective, Fever, sensorysafe.events); the museum's own page does not mention them. Unconfirmed. | https://paradoxmuseum.com/miami/ |
| MARC CATURDAYS at Sloppy Joe's (Feb 6/13/20/27 2027) | — | Bar fundraiser benefiting MARC; not an event for or accommodating people with disabilities/families. | https://marchouse.org/upcoming-events |
| Mary Ellen's Vibrator Races / Pour It Forward / Jump Up with Coconut Castaways (Mar 2027) | — | Adult bar fundraisers benefiting several local charities including MARC; not disability-family events. | https://marchouse.org/upcoming-events |
| MARC Plant Store Yard Sales (Jan 30, Feb 27 2027) | — | Yard sale fundraiser, not a disability event. | https://marchouse.org/upcoming-events |
| Step Up For Students Navigating New Horizons - Game Changers Conference (Jun 14-15 2027, Orlando) | — | Educator/school-leader conference; page makes no mention of special needs or FES-UA. | https://conference.sufs.org/ |
| Special Olympics Florida retail campaigns (Wawa Jan 4-Feb 28, Publix Torch Icon Jan 8-15, Jersey Mike's March) | — | In-store donation campaigns, not attendable events. | https://www.specialolympicsflorida.org/events |
| UM-NSU CARD research recruitment (FACT, PAIR, Project Independence) and NSU Online Physical Activity & Wellness Training | — | Research enrollment / undated program flyers, no event dates. | https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf |
| City of Miami Therapeutic Recreation programs (ADT, G.E.T. F.I.T., VIP S.T.A.R.S., Camp Shriver) | — | Ongoing services/programs with no locations or 2027 dates (Camp Shriver summer dates not published). Day-program services, not events. | https://miami.gov/My-Government/Departments/Parks-and-Recreation/Therapeutic-Recreation-and-Inclusion-Division |
| 34th Annual CARD Statewide Autism Conference | 2027-01-15 | LEAD REVIEW: duplicate of the same event found by another regional researcher - kept that copy / researcher note: prior-year instance id 35. Venue is Orlando (Central FL), outside this region; found via UF CARD calendar. Likely also found by the Central researcher - dedupe. Cost not on UF CARD page; cardconference.info not opened. is_free set false on assumption it is a paid conference - verify. | https://card.ufl.edu/events/20104/34th-annual-statewide-autism-conference/1799989200 |
| Special Olympics Florida Coaches Training School - Tennis, Cycling, Basketball & Soccer (Marianna) | 2027-01-16 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events list page omits years; 2027 inferred from list order and confirmed on another SOFL detail page showing 'Jan 04, 2027'. Detail page for this event not opened. Audience is coaches/volunteers, not families - lead reviewer may skip. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida Coaches Training School - Equestrian (Citra) | 2027-01-17 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events list page omits years; 2027 inferred (see Marianna row). Audience is coaches/volunteers. | https://www.specialolympicsflorida.org/events |
| Special Olympics Florida State Equestrian Championships | 2027-04-02 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (Special Olympics Florida events page omits years) / researcher note: Events list page omits years; 2027 inferred from list order (Apr 2-3 between Jan-Mar 2027 items and May 14-15 State Summer Games). Detail page not opened. | https://www.specialolympicsflorida.org/events |
| Chuck E. Cheese Sensory Sensitive Sundays - Tallahassee | 2027-01-03 | LEAD REVIEW: UNCERTAIN - chain page publishes dates only through Dec 2026, Jan 3 2027 computed from the first-Sunday rule / researcher note: National program page lists dates only through Dec 6, 2026; Jan 3, 2027 is computed from the first-Sunday rule and matches the fun4tallykids listing (lead). Corporate chain; location participation 'may change'. | https://www.chuckecheese.com/sensory-sensitive-sundays/participating-locations/ |
| Chuck E. Cheese Sensory Sensitive Sundays - Jacksonville (Avenues) | 2027-01-03 | LEAD REVIEW: UNCERTAIN - chain page publishes dates only through Dec 2026, Jan 3 2027 computed from the first-Sunday rule / researcher note: Dates published only through Dec 2026; Jan 3, 2027 computed from first-Sunday rule. Call store to confirm. | https://www.chuckecheese.com/sensory-sensitive-sundays/participating-locations/ |
| Chuck E. Cheese Sensory Sensitive Sundays - Jacksonville (Orange Park) | 2027-01-03 | LEAD REVIEW: UNCERTAIN - chain page publishes dates only through Dec 2026, Jan 3 2027 computed from the first-Sunday rule / researcher note: Dates published only through Dec 2026; Jan 3, 2027 computed from first-Sunday rule. Call store to confirm. | https://www.chuckecheese.com/sensory-sensitive-sundays/participating-locations/ |
| Chuck E. Cheese Sensory Sensitive Sundays - Pensacola | 2027-01-03 | LEAD REVIEW: UNCERTAIN - chain page publishes dates only through Dec 2026, Jan 3 2027 computed from the first-Sunday rule / researcher note: Dates published only through Dec 2026; Jan 3, 2027 computed from first-Sunday rule. Call store to confirm. | https://www.chuckecheese.com/sensory-sensitive-sundays/participating-locations/ |
| Chuck E. Cheese Sensory Sensitive Sundays - Ocala | 2027-01-03 | LEAD REVIEW: UNCERTAIN - chain page publishes dates only through Dec 2026, Jan 3 2027 computed from the first-Sunday rule / researcher note: Dates published only through Dec 2026; Jan 3, 2027 computed from first-Sunday rule. Call store to confirm. | https://www.chuckecheese.com/sensory-sensitive-sundays/participating-locations/ |
| 3rd Annual EDEN - Northwest Florida Expo for Disabilities and Exceptional Needs (+ Race to Eden 5K) | 2027-02-27 | UNCONFIRMED: only third-party listings (happeningnext, findarace) show the 2027 date; missionalpha.org loaded without event content. Venue inconsistent within the listing. Worth a manual check of Mission Alpha's site/Facebook. | https://happeningnext.com/event/3rd-annual-eden-eid3a0e9hctmc |
| Jacksonville Symphony sensory-friendly Young People's Concerts / Percussion Ensemble | — | School field-trip program only (booked per school/homeschool group), not open to the public; opened page shows 'Multiple Dates Available' with no specific dates. Search snippet mentioned Feb 23-24, 2027 but not visible on fetched page. | https://www.jaxsymphony.org/field-trips/ |
| Emerald Coast Learning Center Open House Tours (ECAC) | — | School enrollment tour (marketing), no dates published. | https://ecautismcenter.org/ |
| Sensory Friendly Browsing Hour - Main Library | 2027-01-03 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (library page shows month/day only, year taken from the page update stamp) / researcher note: Listing on the library's Disability & Neurodiversity page shows month/day without year; year inferred from the page's 'Last updated 2026/12/17'. Cost not stated (library programs are typically free) - is_free set true on that basis; verify. | https://pbclibrary.org/special-needs |
| Sensory Friendly Browsing Hour - Jupiter, Gardens, Belle Glade, Pahokee & South Bay Branches | 2026-12-26 | LEAD REVIEW: UNCERTAIN - the source page does not print the year (or prints a conflicting one), 2027 was inferred from weekday/page order. Your rule needs a published 2027 date (library page shows month/day only, year taken from the page update stamp) / researcher note: Same caveat as Main Library row: year inferred from page update date. Lead reviewer may prefer one row per branch. | https://pbclibrary.org/special-needs |
| 2nd Annual Autism Awareness Day in the Park | 2027-04-10 | LEAD REVIEW: UNCERTAIN - Apr 10 2027 date is published but venue, city and time are "Coming Soon". Revisit, prior-year row 92 / researcher note: prior-year instance id 92 (2026 was at Barrier Free Park, Boynton Beach). 2027 venue/time not yet published - do not carry the 2026 venue forward. | https://www.strongparentsstrongvoices.org/events |
| Best Buddies Palm Beach Retreat (golf) | 2027-01-21 | Four-day donor golf retreat; venue and cost not published, no participation by people with IDD described. Not a community event for families. | https://www.bestbuddies.org/golf |
| CARD Gala 2027 (UM-NSU CARD) | 2027-04-17 | Out of region (Miami-Dade) - pass to the Miami-Dade researcher; prior-year existing id 44. | https://gala.card.miami.edu/ |
| Just for Dads - Support Group (CARD) | 2027-01-19 | 2027 sessions (Jan 19, Feb 16, Mar 16, May 4) are listed only at Coral Gables, not the Davie/NSU location of existing id 154. Out of region; pass to Miami-Dade. | https://events.miami.edu/event/copy-of-just-for-dads-support-group-4385 |
| Exceptional Vacations supervised trips | — | Commercial supervised travel packages (Keys, cruises, Disney) listed in the Broward guide; sales offering, not a local event. | https://www.broward.org/parks/generalinfo/specialpopulation |

## Coverage (round 1 only — see Combined coverage at the bottom)

**By month (first date):**

| month | one-time | recurring (first date) | total |
|---|---|---|---|
| 2026-12 | 1 | 4 | 5 |
| 2027-01 | 30 | 17 | 47 |
| 2027-02 | 15 | 1 | 16 |
| 2027-03 | 6 | 0 | 6 |
| 2027-04 | 7 | 0 | 7 |
| 2027-05 | 3 | 0 | 3 |
| 2027-06 | 1 | 0 | 1 |
| **total** | 63 | 22 | 85 |

**By region:**

| region | new rows |
|---|---|
| Orlando/Central | 24 |
| Sarasota/Fort Myers/Naples | 13 |
| Virtual | 10 |
| Miami-Dade | 8 |
| Broward | 6 |
| Daytona/Space Coast | 5 |
| Gainesville/Ocala | 4 |
| Palm Beach | 4 |
| Tampa Bay | 3 |
| Treasure Coast | 2 |
| Statewide | 2 |
| Tallahassee | 2 |
| Panhandle | 1 |
| Jacksonville/Northeast | 1 |

**Sources that could not be opened:**

- https://attend.ocls.org/event/15796519 — Orange County Library System calendar returned 403 - sensory storytime 2027 dates unchecked. (Central (Orlando/Central + Daytona/Space Coast))
- https://give.specialolympicsflorida.org/chipsforchampions — Browser-verification wall; details taken from SOFL events page. (Central (Orlando/Central + Daytona/Space Coast))
- https://www.surfersforautism.org/events — 404. (Central (Orlando/Central + Daytona/Space Coast))
- https://www.moas.org/calendar.aspx — 404; MOAS 2027 Sensory Sunday listings not found. (Central (Orlando/Central + Daytona/Space Coast))
- https://www.orlando.gov/Events/Downtown-for-the-Holidays-Sensory-Night — 404. (Central (Orlando/Central + Daytona/Space Coast))
- https://www.eustis.org/Residents/Events/Sparkle-and-Shine-2026 — 404; Eustis 'Sparkle and Shine' special-needs prom (April) 2027 date unknown. (Central (Orlando/Central + Daytona/Space Coast))
- https://www.fit.edu/alumni-and-giving/giving/event-sponsorships/evening-of-hope/ — 404 (redirect page opened instead). (Central (Orlando/Central + Daytona/Space Coast))
- https://www.autismspeaks.org/events — Returned empty content. (Central (Orlando/Central + Daytona/Space Coast))
- https://www.centralfloridazoo.org (schedule PDF) — Lantern festival schedule PDF unreadable; zoo shows flood-closure notice. (Central (Orlando/Central + Daytona/Space Coast))
- https://card-usf.fmhi.usf.edu/events/ — 404. CARD-USF calendar.html lists no events (newsletter/social only). (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.strazcenter.org/your-visit/accessibility/ — Empty content via WebFetch and curl; no sensory-friendly 2027 dates found. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.thearctampabay.org/ — Connection failed; not reached. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.thearcnaturecoast.org/ — Connection failed; Network for Good pages only show 2026 events per search. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.tampa.gov/keeping-our-kids-safe — 403 to WebFetch (event confirmed on FND page instead). (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.pcsb.org/departments/student-support/exceptional-student-education-ese/ese-events/ese-fair — 403 to WebFetch (event confirmed on FND page). (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.autismspeaks.org/florida-area-events — Rendered empty to WebFetch. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://mote.org/event/sensory-sea/2027-01-09/ — 403 to WebFetch; confirmed via direct HTTP GET of same URL. Series page lists only Jan 2027. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://www.naplesgarden.org/series/sensory-friendly-saturday/ — 403 to WebFetch; confirmed via direct HTTP GET of same URL. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- Butterfly Effects 'Sensory-Friendly Winter Fest' Tampa 2027-01-12 (Eventbrite lead) — Not opened - shared search budget exhausted; ABA provider event, possibly marketing. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- Sense Ability Play Cafe, New Port Richey - monthly Autism Circle (fun4naturecoastkids lead) — Not opened - shared search budget exhausted. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- ZooTampa / Clearwater Marine Aquarium / Imagine Museum / IMAG / Naples Zoo / Van Wezel / Sarasota Ballet — Opened or searched: no dated sensory/autism events Dec 2026-Jun 2027 published. (Gulf Coast (Tampa Bay; Sarasota/Fort Myers/Naples))
- https://autismspeaks.org/events/miami-walk — Returned empty content (Miami-Dade & Keys + Statewide/Virtual)
- https://www.autismspeaks.org/events/palm-beach-empower-walk-5k-run — Returned empty content (2027 Palm Beach walk Feb 21 2027 seen only on Idealist - lead for Palm Beach researcher) (Miami-Dade & Keys + Statewide/Virtual)
- https://act.autismspeaks.org/empowermiami — Redirect loop with session tokens (Miami-Dade & Keys + Statewide/Virtual)
- https://www.miamidade.gov/parks/accessibility.asp — HTTP 403 (Miami-Dade & Keys + Statewide/Virtual)
- https://www.arcsf.org/ — DNS failure; Arc of South Florida site not found (Miami-Dade & Keys + Statewide/Virtual)
- https://CARDParkDayBroward27.eventbrite.com — Taken from CARD PDF, not opened (Miami-Dade & Keys + Statewide/Virtual)
- https://Connect4Spring2027.eventbrite.com — Taken from CARD PDF, not opened (Miami-Dade & Keys + Statewide/Virtual)
- https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf — Too large for WebFetch (12.6 MB); downloaded with curl and text-extracted with pdftotext instead (Miami-Dade & Keys + Statewide/Virtual)
- https://www.themosh.org/events/ — 404 - MOSH Southbank closed 2025; also /visit/accessibility/moshhhh-family-sensory-night and /calendar-events 404 (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://infinitespectrumfoundation.org/events/ — Page returned empty content (JS); Tallahassee Infinite Spectrum support group/playdates unverified for 2027 (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://jaxpubliclibrary.libnet.info/events?term=sensory — JS calendar, no content returned; JPL Sensory-Sensitive Storytime (monthly) unverified for 2027 (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://attend.aclib.us/event/16912300 — 403 Forbidden; Alachua County Library sensory story time unverified for 2027 (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://www.missionalpha.org/ — Loaded without event content; EDEN 2027 unconfirmed (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://com-jax-main.sites.medinfo.ufl.edu/events/13/ — UF COM-Jacksonville calendar redirect not followed; UF Jax CARD (Jacksonville) has no 2027 events on card.ufl.edu (region filter shows only Orlando) (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://www.arcjacksonville.org/events — Opened; 0 upcoming events (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://autismpensacola.org/ — Opened; no events listed - events appear to be posted on Facebook only (North: Panhandle/Tallahassee/Jacksonville/Gainesville-Ocala)
- https://www.card.miami.edu/_assets/pdf/link-tree/master_events.pdf — Exceeded 10MB fetch limit; could not read CARD master events PDF (source of existing NSU/Davie recurring rows 154,162,171,186,195). (southeast)
- https://events.miami.edu/department/center_for_autism_related_disabilities/calendar?start_date=2027-01-21&end_date=2027-06-30 — HTTP 429; CARD UM calendar beyond Jan 21 2027 not read. (southeast)
- https://www.fau.edu/education/centersandprograms/card/trainingcalendar/index.php — 404. (southeast)
- https://calendar.fau.edu/department/card — Loaded but 0 upcoming events (FAU CARD has posted nothing for 2027). (southeast)
- https://surfersforautism.org/events/ — 404; homepage says 2027 schedule TBA. (southeast)
- https://www.coxsciencecenter.org/events — 404; /sensory-saturdays and /eventview/2027-01 loaded but list no 2027 Sensory Saturday dates. (southeast)
- https://www.zeffy.com/en-US/organizations/the-arc-of-indian-river-county — 403. (southeast)
- https://arctreasurecoast.org/current-events — Loaded with no readable event content (image-only 'Save the Date'). (southeast)
- https://causematch.com/fcpb2027 — iWalk4Friendship (Parkland, existing id 86) redirects here; page shows only org name, no 2027 date. (southeast)
- https://www.kravis.org/performance-calendar/ — Kravis event calendar is JS ('Loading events...'); no 2027 sensory-inclusive dates readable. (southeast)
- https://www.palmbeachzoo.org/zoo-events — No sensory/accessibility events found. (southeast)
- https://www.broward.org/parks/Events — JS-filtered list; only 9 of 1,454 events readable. (southeast)


---

# ROUND 2 — targeted gap pass (2026-12-22)

Scope: Special Olympics Florida county pages, Pasco/Hernando/Citrus, Panhandle libraries, second pass on Jacksonville/Northeast and the Keys. Same rules as round 1. Deduped against the events table and the 85 round-1 rows. SQL is in BLOCK 4-6 of `events_insert.sql`.

**Round 2 stopped early: the session's web-search limit was hit again** (after about 13 searches on the Special Olympics/Nature Coast pass and about 25 on the Jacksonville/Keys pass).

### Round 2 decisions for you
1. **State Summer Games (May 14–15, 2027) moved from uncertain to confirmed.** A Pasco County Schools registration form prints the year. The two round-1 copies are still in the round-1 "Rejected or uncertain" table as held; this round-2 row replaces them.
2. **All four Special Olympics rows come from the same Pasco County Schools form** (`ryu.pasco.k12.fl.us`). The district runs the Pasco program, so I treated the form as the organizer's page, but it isn't specialolympicsflorida.org. The other held Special Olympics items (State Equestrian, State Tennis, Chips for Champions, coaches trainings) are still held. No printed year was found for them.
3. **The Brooks Rehabilitation Soirée is a borderline fit.** It's a donor gala that funds Brooks' free adaptive sports program, not a family event. Drop it if you only want family-facing events.

### Still not searched (round 2 ran out of searches)
- **Hernando and Citrus counties:** Special Olympics county games, Arc of Hernando-Pasco, Arc Nature Coast (Spring Lake Classic organizer page), library sensory storytimes, parks & rec adaptive programs, school-district transition fairs, Night to Shine hosts, Weeki Wachee and Homosassa sensory days. Also the Sense Ability Play Cafe monthly group (no organizer site found).
- **Jacksonville/Northeast:** Hope Haven, Jacksonville Speech & Hearing, Autism Society of NE FL, Jacksonville Symphony and FSCJ, Flagler, Nassau, Putnam and Baker libraries and parks, and the Duval, St. Johns and Clay Special Olympics calendars. The Jacksonville Public Library calendar returned 403. The Arc of the St. Johns events page returned 404.
- **Panhandle libraries:** none reached (West Florida, Santa Rosa, Okaloosa, Northwest Regional/Bay, Walton).
- **Keys:** none reached (MARC recheck, Keys Special Olympics, Monroe libraries, the school district, Key West theaters, Dolphin Research Center and Theater of the Sea, Night to Shine).

## Round 2 — new one-time events (5)

### R2-1. Special Olympics Pasco County Area Games 2027
- **Date:** 2027-03-06 (Saturday) – 2027-03-07 · **Time:** —
- **Venue:** Cypress Creek High School and area Wesley Chapel schools · — · **City:** Wesley Chapel · **County:** Pasco
- **Cost:** — · **Registration:** Yes — https://ryu.pasco.k12.fl.us/ssps-mform/view.php?id=777866
- **Accommodations:** —
- **Source:** https://ryu.pasco.k12.fl.us/ssps-mform/view.php?id=777866
- **Why:** Local Special Olympics competition for athletes with intellectual disabilities.
- _Notes: Registration required for athletes only; spectators presumably open but not stated. Street address not published on the source (school name only). Source says 'subject to change'. · no street address · slug `special-olympics-pasco-county-area-games-2027-wesley-chapel-mar-2027`_

### R2-2. Special Olympics Florida West Coast Region Tennis 2027
- **Date:** 2027-03-20 (Saturday) · **Time:** —
- **Venue:** St. Pete Tennis Center · — · **City:** St. Petersburg · **County:** Pinellas
- **Cost:** — · **Registration:** — 
- **Accommodations:** —
- **Source:** https://ryu.pasco.k12.fl.us/ssps-mform/view.php?id=777866
- **Why:** Regional Special Olympics competition for athletes with intellectual disabilities.
- _Notes: Street address not published on source; dates 'subject to change'. Reviewer may drop as low public-attendance value. · no street address · slug `special-olympics-florida-west-coast-region-tennis-2027-st-petersburg-mar-2027`_

### R2-3. Special Olympics Florida West Coast Region Games 2027
- **Date:** 2027-04-02 (Friday) – 2027-04-03 · **Time:** —
- **Venue:** Cypress Creek High School / Middle School and Wesley Chapel locations · — · **City:** Wesley Chapel · **County:** Pasco
- **Cost:** — · **Registration:** — 
- **Accommodations:** —
- **Source:** https://ryu.pasco.k12.fl.us/ssps-mform/view.php?id=777866
- **Why:** Regional Special Olympics competition for athletes with intellectual disabilities.
- _Notes: Only source is the Pasco County Schools registration form; dates 'subject to change'. Street address not published. · no street address · slug `special-olympics-florida-west-coast-region-games-2027-wesley-chapel-apr-2027`_

### R2-4. The Soirée 2027 (Brooks Rehabilitation, benefiting Adaptive Sports & Recreation)
- **Date:** 2027-04-24 (Saturday) · **Time:** —
- **Venue:** Tringali Barn · — · **City:** St. Augustine · **County:** St. Johns
- **Cost:** — · **Registration:** — 
- **Accommodations:** —
- **Source:** https://brooksrehab.org/brooks-foundation/soiree
- **Why:** Fundraiser whose proceeds fund a free adaptive sports program for people with disabilities in NE Florida.
- _Notes: Borderline fit: a donor gala, not an event for families. Cost listed as sponsorships only, so is_free=false is inferred from the sponsorship packet, not a published ticket price. Street address not on page. · no street address · slug `the-soir-e-2027-brooks-rehabilitation-benefiting-adaptive-sports-and-r-st-augustine-apr-2027`_

### R2-5. Special Olympics Florida State Summer Games 2027
- **Date:** 2027-05-14 (Friday) – 2027-05-15 · **Time:** —
- **Venue:** ESPN Wide World of Sports Complex and USTA National Campus · — · **City:** Orlando · **County:** —
- **Cost:** — · **Registration:** — 
- **Accommodations:** —
- **Source:** https://ryu.pasco.k12.fl.us/ssps-mform/view.php?id=777866
- **Why:** Statewide competition for athletes with intellectual disabilities; spectators welcome.
- _Notes: Confirms previously held item (State Summer Games May 14-15, held as UNCERTAIN because specialolympicsflorida.org/events omits the year). Confirming page is the Pasco County Schools SSPS registration form (school district hosting the county SOFL program), which prints 2027. ESPN WWoS is physically in Osceola County (Kissimmee/Lake Buena Vista area) though the source says Orlando - county left null; reviewer may merge with the held merged.json row. No times published. · no street address · slug `special-olympics-florida-state-summer-games-2027-orlando-may-2027`_

## Round 2 — new recurring programs (0)

## Round 2 — updates to existing rows (0)

| id | existing title | what changed | source |
|---|---|---|---|

## Round 2 — annual events with no 2027 date yet (3)

| event | usual month | check back | note |
|---|---|---|---|
| Vincent's Clubhouse Autism Awareness Festival & Resource Fair (Palm Coast) | April | https://www.zeffy.com/en-US/ticketing/4th-annual-autism-awareness-festival | Details from search snippets only; organizer pages (somo.social, zeffy) NOT opened before the search budget ran out. No 2027 date found. |
| SJCSD ESE Transition Information Fair | Likely Jan-Feb (2025 flyer uploaded Jan 2025; 23-24 guide uploaded Feb 2024) | https://www.stjohns.k12.fl.us/ese/events/ | Venue/timing from search snippets of the 2025 flyer, not opened. ESE events page opened: only a CARD/FLDRS satellite clinic flyer listed. |
| Spring Lake Memorial Classic 2 Mile / 5K / 10K (benefits The Arc Nature Coast) | May | https://runsignup.com/Race/FL/Brooksville/2020SpringLakeMemorialClassic2Mile5K10K | Seen only in search results (third-party race listings say 'May 2027 TBD'); no organizer page opened, no 2027 date published. Check runsignup before May. |

## Round 2 — rejected or uncertain (7)

| item | date | reason | url |
|---|---|---|---|
| Florida Theatre TheatreWorks sensory-friendly ASD shows (with DCPS) | — | Last instance March 2-3, 2026 and it was a school-group performance for DCPS students, not public. No 2027 date found. | https://www.floridatheatre.com/events/detail/the-rainbow-thief |
| David Egan - Living With Purpose (The Arc of the St. Johns) | 2026-02-28 | Past: Saturday Feb 28, 2026 (weekday matches 2026, not 2027); sales ended. | https://www.eventbrite.com/e/david-egan-living-with-purpose-tickets-1978295622461 |
| City of Jacksonville Disability and Adaptive Recreation Expo 2026 | 2026-07-24 | Past (July 24, 2026) and July is outside the window; no 2027 date. COJ Disabled Services events page and calendar show no events Dec 2026-Jan 2027. | https://www.jacksonville.gov/departments/parks-and-recreation/disabled-services/events/disability-and-adaptive-recreation-expo-2026 |
| 10th Annual Connecting the Dots Conference (Family Care Council Area 4) | 2026-10-16 | Past (Oct 16, 2026, The Schultz Center); annual in October, so outside the window. Lead for fall 2027. | https://www.stjohns.k12.fl.us/ese/wp-content/uploads/sites/26/2026/09/10th-Annual-Connecting-the-Dots-Conference.pdf |
| CARD/FLDRS Satellite Clinic (Arc of the St. Johns TLC) | — | By-appointment service flyer, not a dated event. | https://www.stjohns.k12.fl.us/ese/events/ |
| The Arc Jacksonville Mission Series tours | — | Donor/community tour (marketing-style), and only a 2026 date (Mar 5) is in text. Arc Jacksonville special-events page lists nothing Dec 2026-Jun 2027. | https://arcjacksonville.org/missionseries/ |
| Special Olympics Pasco County Area Tennis 2027 | 2027-02-27 | Date printed with year but no venue or city published - can't be listed until a venue is announced. | https://ryu.pasco.k12.fl.us/ssps-mform/view.php?id=777866 |

## Combined coverage (round 1 + round 2)

| month | one-time | recurring | total | of which round 2 |
|---|---|---|---|---|
| 2026-12 | 1 | 4 | 5 | 0 |
| 2027-01 | 30 | 17 | 47 | 0 |
| 2027-02 | 15 | 1 | 16 | 0 |
| 2027-03 | 8 | 0 | 8 | 2 |
| 2027-04 | 9 | 0 | 9 | 2 |
| 2027-05 | 4 | 0 | 4 | 1 |
| 2027-06 | 1 | 0 | 1 | 0 |
| **total** | 68 | 22 | 90 | 5 |

| region | total new rows | of which round 2 |
|---|---|---|
| Orlando/Central | 24 | 0 |
| Sarasota/Fort Myers/Naples | 13 | 0 |
| Virtual | 10 | 0 |
| Miami-Dade | 8 | 0 |
| Tampa Bay | 6 | 3 |
| Broward | 6 | 0 |
| Daytona/Space Coast | 5 | 0 |
| Gainesville/Ocala | 4 | 0 |
| Palm Beach | 4 | 0 |
| Statewide | 3 | 1 |
| Tallahassee | 2 | 0 |
| Jacksonville/Northeast | 2 | 1 |
| Treasure Coast | 2 | 0 |
| Panhandle | 1 | 0 |

**Round 2 sources not reached / could not open:**

- https://jaxpubliclibrary.libnet.info/events?n=60&r=days&term=sensory — Jacksonville Public Library calendar is JS-rendered; event pages and the data endpoint return 403. The library's accessibility page says sensory storytime runs at select branches, but no dated 2027 sessions could be confirmed.
- https://www.arcsj.org/events/ — 404. The Arc of the St. Johns homepage lists no Dec 2026-Jun 2027 events.
- https://jacksonville.gov/getmedia/05a1021c-d7f8-4f7f-8692-fd3db044affc/ASRP-Fun-Fitness-Friendship-and-Calendar.aspx — 404. Brooks ASRP calendar.
- https://www.jacksonville.gov/disabilityexpo — 404
- https://somo.social/e/4th-annual-autism-awareness-418 — Not opened (search budget exhausted). Vincent's Clubhouse festival lead.
- _Researcher notes (r2_north_keys.json):_ STOPPED EARLY: the session-wide WebSearch cap was hit after about 25 searches in this pass. REACHED (NE FL only): Brooks ASRP/Soiree, Arc of the St. Johns, Arc Jacksonville, COJ Disabled Services events + calendar, JPL (blocked), SJC library (no upcoming sensory events), Clay library (KultureCity sensory services page only, no storytime listing), Florida Theatre, Jacksonville Zoo (only Oct 2026 Spooktacular Sensory Night, no 2027 sensory date), Palm Coast festival, SJCSD/DCPS/Clay ESE (no 2027 ESE events published), Night to Shine 2027 (Feb 12; no NE FL host confirmed, already annual_no_date in merged.json), Special Olympics NE FL (no area dates found), fun4firstcoastkids Jan/Feb 2027 special-needs calendar (only VOLT Quiet Jump Time, which is existing row 142; the lead site also shows Tuesday 4:30-6:00 PM sessions in addition to Sunday 10:00-11:30 AM, unconfirmed on VOLT's own page). NOT REACHED: Autism Society of NE FL, Hope Haven, JSHC, Brooks event calendar for 2027 program dates, Jacksonville Symphony/FSCJ Artist Series, Flagler/Nassau/Putnam/Baker libraries and parks, St. Johns County parks adaptive rec, Special Olympics Duval/St. Johns/Clay county calendars, ALL Panhandle libraries (West Florida PL, Santa Rosa, Okaloosa, NW Regional/Bay, Walton), and ALL Keys sources (MARC, Keys Area Special Olympics, Monroe libraries, Monroe ESE, Tennessee Williams Theatre, Waterfront Playhouse, Dolphin Research Center, Theater of the Sea, Keys Night to Shine, FND/CARD Keys).
- https://give.specialolympicsflorida.org/chipsforchampions — Cloudflare browser check - could not confirm Chips for Champions year; Mar 12 item stays held
- https://app.smartsheet.com/b/publish?EQBCT=4fe7d81048584c2ba782b054e7eafddb — State Tennis Championship link requires Smartsheet login - Apr 23-24 stays held
- https://www.specialolympicsflorida.org/courtofdreams — Loaded, but no event date printed (2027 sponsorship packet only) - Delray Court of Dreams Apr 2-3 unconfirmed
- https://thearc-naturecoast.networkforgood.com/events — 404; root page is donation-only with no events
- https://card-usf.fmhi.usf.edu/calendar.html — Loaded; calendar empty ('follow us on social media')
- https://adventureisland.com/events/polar-plunge — Loaded; Tampa Polar Plunge 'March 15' with no year - soflpolarplunge.com lists only Orlando Feb 20, 2027, so Tampa 2027 unannounced
- _Researcher notes (r2_sofl_nature.json):_ WebSearch session budget (200, shared) ran out after 13 searches; stopped per instructions. CONFIRMED: State Summer Games May 14-15, 2027 via Pasco County Schools SSPS form (prints 2027). STILL HELD (no printed year found): State Equestrian Apr 2-3, State Tennis Apr 23-24, Chips for Champions Mar 12, all Coaches Training Schools, Delray Court of Dreams Apr 2-3, Family Connections webinars Jan 7/Feb 4/Mar 4. SOFL West Coast page has no county sub-pages and no dated events for Citrus/Hernando/Pasco (only seasons + contacts; Citrus/Hernando register via smartsheet form 5c351740396441e7b51c07892d26d189, not opened). NOT REACHED (budget): Hernando and Citrus SOFL area games dates; Arc of Hernando-Pasco / Pasco Arc programs; Sense Ability Play Cafe (9324 Little Rd, New Port Richey) - no organizer website or monthly group schedule found in 2 searches, needs its Facebook page checked; Pasco Libraries sensory storytime (1 search, no sensory program found; pascolibraries.libnet.info calendar not browsed); Hernando County Public Library and Citrus County Library sensory storytimes; Pasco/Hernando/Citrus parks & rec adaptive programs; Pasco/Hernando/Citrus school district ESE/transition fairs; Night to Shine host churches in Pasco/Hernando/Citrus; Weeki Wachee Springs and Ellie Schiller Homosassa Springs sensory days; USF CARD Pasco-specific events beyond the empty calendar page.

---

# ROUND 3 — Panhandle libraries and the Keys (2026-12-22)

**LOADED 2026-12-22 as id 294** (see "LOADED — round 3 + 3B" at the top). SQL is in `events_insert_round3.sql`: 1 INSERT rows (0 one-time + 1 recurring), plus 0 commented-out UPDATEs. Deduped against the live table as it stood after the 2026-12-22 load. Descriptions are family-facing; research notes are in each row's notes line and go to `verification_notes`.

## Round 3 — new one-time events (0)

## Round 3 — new recurring programs (1)

### R3-R1. Sensory Storytime Class - Crestview Library
- **Schedule (source wording):** "Friday, January 15, 2027, 12:00pm - 12:45pm; also occurs 02/19/27, 03/19/27, 04/16/27"
- **First date on/after today:** 2027-01-15 (Friday) · **Pattern:** Monthly, third Friday, 12:00-12:45 PM (Jan 15, Feb 19, Mar 19, Apr 16, 2027)
- **Venue:** Crestview Library (Story Room) · 1445 Commerce Dr · Crestview, Okaloosa · **Cost:** —
- **Description (public):** A storytime with a short story, music, movement and sensory stay-and-play time, offered with Early Steps and open to all children and all abilities. Designed for ages 0-3, with older children welcome. Caregivers stay and take part with their child; class size is limited to the first 15 children, with preference to Early Steps families.
- **Accommodations:** Sensory stay-and-play time; small group (first 15 children per class)
- **Source:** https://okaloosa.librarycalendar.com/event/sensory-storytime-class-90051
- **Why:** Library sensory storytime run with Early Steps (Florida's early intervention program) for children of all abilities.
- _Notes (verification_notes): Confirmed on event page 90051 (series dates listed there; sibling pages 90052-90054 appear in the calendar keyword search). Registration encouraged but not required (closes 11:45am day-of). Cost not listed (library program, likely free - left null). Page has an ambiguous 'age 0-2 to 16' registrant field. Not in live table or merged.json. · Census match: 1445 COMMERCE DR, CRESTVIEW, FL, 32539 · slug `sensory-storytime-class-crestview-library-jan-2027`_

## Round 3 — updates to existing rows (0)

| id | existing title | what changed | source |
|---|---|---|---|

## Round 3 — annual events with no 2027 date yet (4)

| event | usual month | check back | note |
|---|---|---|---|
| Special Olympics Florida - Monroe County Summer Games | March | https://www.specialolympicsflorida.org/monroe | 2026 edition was Sat Mar 7, 2026 at Marathon High School (Keys Weekly / keysschools.com search snippets). Monroe page (opened) shows no 2027 date; SOFL /events Monroe filter shows nothing. Not in live table. |
| Law Enforcement Torch Run for Special Olympics Florida - Lower Keys / Key West | April | https://www.keysschools.com/o/pes/article/2791325 | 2026 run was Fri Apr 24, 2026 starting at College of the Florida Keys, Stock Island (search snippet only; article not opened). No 2027 date found. |
| Autism Society of the Keys - Light It Up Blue Golf Tournament | April | https://www.autismsocietyofthekeys.com | Only past (c.2022) coverage found; ASK website fails TLS (homestead cert mismatch) so could not check for 2027. Low priority; fundraiser golf. City not published in sources seen. |
| Sensory Saturdays - West Florida Public Libraries (Bellview, Molino, Tryon) | Monthly (when offered) | https://mywfpl.com/events | WFPL 2025 Annual Plan of Service lists Sensory Saturdays monthly at Bellview, Molino and Tryon; June 2025 calendar described a quiet sensory-friendly space for neurodivergent patrons. Pulled the full WFPL events feed (/api/mywfplevents, 167 events through 2027-06-28; Dec 2026 + Jan 2027 fully populated): no Sensory Saturdays or any sensory/autism/special-needs event scheduled. Program appears discontinued or not yet posted for 2027. |

## Round 3 — rejected or uncertain (6)

| item | date | reason | url |
|---|---|---|---|
| reMARCable Dance in the Garden (MARC) - recheck | 2027-05-01 | Rechecked 2026-12-22 per task: marchouse.org/upcoming-events still gives only 'May 1, 4 pm @ The studios' under a 'MAY 2027' header; no address or city. 2026 instance was at The Studios of Key West, 533 Eaton St, Key West (visitfloridakeys snippet; that page now 404s) but that is inference for 2027. Still held. May 1 2027 is a Saturday. | https://marchouse.org/upcoming-events |
| Florida Keys PBA Dolphin Tournament (benefits Autism Society of the Keys) | — | Offshore fishing tournament fundraiser (2026: Jun 26-28) benefiting ASK; not an event for/accommodating people with disabilities; no 2027 date. Page not opened. | https://visitfloridakeys.com/plan-your-trip/plan-book/events/florida-keys-pba-dolphin-tournament-2 |
| Friends of the Key West Library Speaker Series - Jen Golbeck | 2027-03-01 | Surfaced by 'special needs' keyword only because the speaker rescues dogs with special medical needs; not disability-related. | https://monroecountypl.librarycalendar.com/event/friends-key-west-library-speaker-series-11108 |
| MARC Tour de Keys 2027 / Grand Tasting at Key West Theater 2027 | — | Nov 20, 2027 and Aug 14, 2027 - outside the 2027-06-30 window; also general-public fundraisers. | https://marchouse.org/upcoming-events |
| Play-doh Club (Ages 2-5) - Corinne Costin Gibson Memorial Public Library | 2027-01-08 | Only NWRLS hit for 'sensory' (Jan 8 and Feb 5, 2027): general preschool fine-motor/sensory play, not aimed at autistic or disabled children. NWRLS chess clubs say 'all ages and abilities welcome' - generic, rejected too. | https://www.nwrls.com/event/play-doh-club-ages-2-5-2/ |
| Movement and Music - Coastal Branch Library (Walton County) | — | Weekly Thursday 10AM toddler music program 'followed by sensory playtime for toddlers' - general toddler program, not disability-specific. No sensory/autism/special-needs programs in Walton's embedded event data through Dec 2027. | https://waltonlibraries.com/events/ |

## Round 3 coverage

| month | new rows |
|---|---|
| 2027-01 | 1 |
| **total** | 1 |

| region | new rows |
|---|---|
| Panhandle | 1 |

**Sources not reached / could not open:**

- https://www.marckeys.org/ — DNS failure (guessed domain from search; real site is marchouse.org, which loaded)
- https://www.autismsocietyofthekeys.com/ — TLS cert mismatch (homestead.com); could not check ASK events
- https://www.keysschools.com/Page/475 — 404 (Monroe schools ESE page)
- https://keyslibraries.org/category/kids/ — 404
- https://visitfloridakeys.com/plan-your-trip/plan-book/events/remarcable-dance-project — 404
- https://visitfloridakeys.com/plan-your-trip/plan-book/events/remarcable-spring-soiree-fashion-food-art-for-a-cause — Redirects to generic events listing (expired 2026 listing); no 2027 date
- _Researcher notes (r3_keys.json):_ Keys yield is ZERO new events with a published 2027 date + city. Checked: marchouse.org/upcoming-events (no new disability-family events; Spring Soiree still 'date to come' April 2027 Key Largo - already annual_no_date in merged; Dance in the Garden still no address/city), SOFL /monroe and /events (only the Feb 6 Key Largo Coaches Training School, still no year printed - already rejected in merged), Monroe County Public Library calendar (monroecountypl.librarycalendar.com; keywords sensory/autism/inclusive/resource fair/special needs return nothing relevant; NOTE monroecounty.librarycalendar.com is Monroe County MICHIGAN, do not use), keysschools.com ESE (no 2027 events), Keys Weekly annual calendar (nothing relevant), Night to Shine (no Keys host church found for Feb 12 2027), Dolphin Research Center / Theater of the Sea / Keys Aquarium Encounters / Island Dolphin Care (no sensory dates), Tennessee Williams Theatre / Waterfront Playhouse / Red Barn (no sensory performances found), Key West Parks & Rec and adaptive surf/sail/fishing (none), Early Steps Southernmost Coast / UM-NSU CARD Keys outreach (none local; Early Steps virtual IEP Jan 26 already in merged). Not reached / thin: Florida Keys Children's Museum own site not opened; Keys-specific FND events not separately searched (FND virtual events already in merged). Best follow-up is a phone call to SOFL Monroe (Ruth Coleman) for 2027 County Games date.
- https://www.wcplfl.com/events/ — Washington County Public Library (Chipley): page says 'no upcoming events'; last events July 2026.
- https://jacksoncountyfl.gov/?p=1788 — Jackson County Public Library (Marianna, Panhandle Public Library Cooperative System): no online events calendar found via search; not opened.
- (none found) — Holmes County Public Library (Bonifay): no website/calendar found; only directory listings. Liberty/Calhoun branches (Bristol, Hosford, Blountstown) covered via NWRLS feed only where included.
- https://okaloosa.librarycalendar.com/event/early-steps-storytime-class-60578 — 404 (old 2026 instance).
- _Researcher notes (r3_panhandle_libs.json):_ Checked full calendars programmatically: WFPL /api/mywfplevents (Dec 2026-Jun 2027, Jan fully posted) - none; Santa Rosa CivicPlus calendar CID=30 Dec-Jun - none (keyword grep sensory/autism/special needs/adaptive/inclusive/disabilit); Okaloosa LibraryMarket keyword searches - only Crestview Sensory Storytime Class (4 dates Jan-Apr 2027); NWRLS tribe REST search (Bay/Gulf/Liberty/Calhoun) - none qualifying; Walton embedded event JSON - none qualifying. Library calendars beyond Jan/Feb 2027 are sparsely posted (WFPL, NWRLS), so a re-check in Feb/Mar 2027 for April Autism Acceptance programs is worthwhile.

---

# ROUND 3B — Hernando/Citrus and remaining Jacksonville/Northeast sources (2026-12-22)

**LOADED 2026-12-22 as ids 295–300** (see "LOADED — round 3 + 3B" at the top). SQL is appended to `events_insert_round3.sql` as the ROUND 3B block: 6 INSERT rows (3 one-time + 3 recurring), plus 0 commented-out UPDATEs. **`events_insert_round3.sql` now holds 7 INSERT rows in total** (round 3: 1, round 3B: 6). Deduped against the live table and the rows already queued in round 3. Descriptions are family-facing; research notes are in each row's notes line and go to `verification_notes`.

## Round 3B — new one-time events (3)

### R3B-1. Night to Shine 2027 - New Life Christian Church (Spring Hill)
- **Date:** 2027-02-12 (Friday) · **Time:** 6:00 PM - 9:00 PM
- **Venue:** New Life Christian Church - Spring Hill Campus · 275 Della Ct · **City:** Spring Hill · **County:** Hernando
- **Cost:** Free · **Registration:** Yes — https://newlife-christian.churchcenter.com/registrations/events/4011533
- **Description (public):** A free prom night for people with special needs ages 14 and up, part of the Tim Tebow Foundation's worldwide Night to Shine. Honored guests are welcomed on a red carpet and celebrated with a night of faith, hope and love alongside trained volunteer buddies. A parent or guardian registers each guest; caregivers can take photos at the red carpet and then wait in a separate respite area on campus.
- **Accommodations:** Respite area on campus for parents and caregivers; only background-checked volunteers inside the prom; buddies paired with guests
- **Source:** https://newlife-christian.churchcenter.com/registrations/events/4011533
- **Why:** Prom for teens and adults with special needs; host church's own registration page confirms the 2027 date.
- _Notes (verification_notes): Honored guest registration open with 11 spots remaining as of 2026-12-22. Volunteer registration is a separate page (events/4011537); mandatory volunteer trainings Jan 17 and Jan 19, 2027 at the same campus. No Citrus County (Inverness/Crystal River/Lecanto/Homosassa) or Brooksville host found; Tebow host map is not in fetchable page text. · Census match: 275 DELLA CT, SPRING HILL, FL, 34606 · slug `night-to-shine-2027-new-life-christian-church-spring-hill-feb-2027`_

### R3B-2. Walk and Roll Disability Awareness 5K & Family Fun Run
- **Date:** 2027-02-27 (Saturday) · **Time:** 8:00 AM - 11:00 AM
- **Venue:** — · 14325 Ken Austin Pkwy · **City:** Brooksville · **County:** Hernando
- **Cost:** Adult 5K $25; Hernando County Student 5K $12; Hernando County Student 1 Mile Fun Run $12; 1 Mile Family Fun Run $20 · **Registration:** Yes — https://runsignup.com/Race/FL/Brooksville/WalkandRollDisabilityAwareness5kandFamilyFunRun
- **Description (public):** An accessible 5K and 1-mile family fun run that raises awareness of disabilities. Proceeds fund summer camp scholarships for Hernando County students with IEPs. The course is fully paved and highly accessible.
- **Accommodations:** Course is 100% paved roads and highly accessible
- **Source:** https://runsignup.com/Race/FL/Brooksville/WalkandRollDisabilityAwareness5kandFamilyFunRun
- **Why:** Disability-awareness run benefiting Hernando students with IEPs; accessible course.
- _Notes (verification_notes): Registration opens Dec 29, 2026 4:07 PM EST. RunSignup page has blank race contact; organizer attribution from 2026 Network for Good / school-district calendar listings (search snippets), not re-opened for 2027. 2026 venue was West Hernando Middle School; address 14325 Ken Austin Pkwy is presumably that campus but venue name not printed on the 2027 page, so venue_name left null. Prior-year instance (Feb 28, 2026) not in live table. · Census match: 14325 KEN AUSTIN PKWY, BROOKSVILLE, FL, 34613 · slug `walk-and-roll-disability-awareness-5k-and-family-fun-run-brooksville-feb-2027`_

### R3B-3. Key Training Center Run for the Money: Virtual & Community Run
- **Date:** 2027-06-24 (Thursday) – 2027-07-24 · **Time:** —
- **Venue:** Virtual / anywhere in Citrus County · — · **City:** Lecanto · **County:** Citrus
- **Cost:** — · **Registration:** — 
- **Description (public):** Run, walk or bike anytime, anywhere during this month-long virtual and community run supporting people with intellectual and developmental disabilities served by Key Training Center. Community participants log miles across Citrus County leading up to the Runners Celebration in Lecanto.
- **Accommodations:** —
- **Source:** https://keytrainingcenter.org/kcf/rftm/
- **Why:** Fundraiser for Citrus County's main IDD service provider; open to families anywhere.
- _Notes (verification_notes): Year comes from the page's '2027 Event Lineup' heading; individual dates ('June 24 - July 24') print no year. Only the start falls inside the window; the rest of the 2027 lineup (Reach for the Stars Jul 16, Walk a Mile Jul 24, Runners Celebration Jul 24, live podcast Jul 25) is after Jun 30 and excluded. Cost/registration link not yet posted ('Follow Updates' links to givesmart KeyWalk26, a 2026 page). Separate /walkamile/ page still shows 2026 info. Weak fit - reviewer may drop. · no street address · slug `key-training-center-run-for-the-money-virtual-and-community-run-lecanto-jun-2027`_

## Round 3B — new recurring programs (3)

### R3B-R1. Sensory Friendly Storytime - Highlands Regional
- **Schedule (source wording):** "Mondays 10:15-10:45 AM and 11:15-11:45 AM (posted dates: Dec 28, 2026; Jan 4, 11, 25, 2027)"
- **First date on/after today:** 2026-12-28 (Monday) · **Pattern:** Weekly, Mondays, two sessions 10:15-10:45 AM and 11:15-11:45 AM
- **Venue:** Highlands Regional Library · 1826 Dunn Avenue · Jacksonville, Duval · **Cost:** Free
- **Description (public):** A small-group storytime for children ages 2-5 with sensory sensitivities, combining stories, music and movement with supportive elements in a welcoming setting. Attendance is limited, so families register ahead with a library card and add each child's name; check-in opens 30 minutes before the program.
- **Accommodations:** Program designed for children with sensory sensitivities; limited attendance (10 registrants per session); ADA accommodations available on request (allow 1-2 business days).
- **Source:** https://jaxpubliclibrary.libnet.info/event/17712577
- **Why:** Library storytime designed specifically for young children with sensory sensitivities.
- _Notes (verification_notes): JPL libnet event pages 403 to WebFetch; opened with curl (200) and confirmed via schema.org JSON (name, startDate, branch address). Schedule pulled from the library's own calendar data feed (eeventcaldata, 2026-12-22..2027-06-29): posted dates run only through late Jan 2027, so later dates are not yet published. Registration cost 0 in feed; registration opens ~1 week before each session; library card required. Not a dup of any live row (no JPL rows live). No session posted Jan 18, 2027 (MLK Day). Two separate 30-min sessions each day (event ids 17712577 / 17712521; Jan series 18191173 / 18191153). · Census match: 1826 DUNN AVE, JACKSONVILLE, FL, 32218 · slug `sensory-friendly-storytime-highlands-regional-jacksonville-dec-2026`_

### R3B-R2. Sensory Friendly Storytime - Mandarin Branch
- **Schedule (source wording):** "Wednesdays 10:15-10:45 AM and 11:15-11:45 AM (posted dates: Dec 30, 2026; Jan 6, 13, 20, 27, 2027)"
- **First date on/after today:** 2026-12-30 (Wednesday) · **Pattern:** Weekly, Wednesdays, two sessions 10:15-10:45 AM and 11:15-11:45 AM
- **Venue:** Mandarin Branch Library · 3330 Kori Road · Jacksonville, Duval · **Cost:** Free
- **Description (public):** A small-group storytime for children ages 2-5 with sensory sensitivities, combining stories, music and movement with supportive elements in a welcoming setting. Attendance is limited, so families register ahead with a library card and add each child's name; check-in opens 30 minutes before the program.
- **Accommodations:** Program designed for children with sensory sensitivities; limited attendance (10 registrants per session); ADA accommodations available on request (allow 1-2 business days).
- **Source:** https://jaxpubliclibrary.libnet.info/event/17715097
- **Why:** Library storytime designed specifically for young children with sensory sensitivities.
- _Notes (verification_notes): JPL libnet event pages 403 to WebFetch; opened with curl (200) and confirmed via schema.org JSON (name, startDate, branch address). Schedule pulled from the library's own calendar data feed (eeventcaldata, 2026-12-22..2027-06-29): posted dates run only through late Jan 2027, so later dates are not yet published. Registration cost 0 in feed; registration opens ~1 week before each session; library card required. Not a dup of any live row (no JPL rows live). Second daily session event id 17715004; Jan series ids 18201772 / 18201693. · Census match: 3330 KORI RD, JACKSONVILLE, FL, 32257 · slug `sensory-friendly-storytime-mandarin-branch-jacksonville-dec-2026`_

### R3B-R3. Sensory Friendly Storytime - Pablo Creek Regional
- **Schedule (source wording):** "Thursdays 10:15-10:45 AM and 11:15-11:45 AM (posted dates: Dec 31, 2026; Jan 7, 14, 21, 28, 2027)"
- **First date on/after today:** 2026-12-31 (Thursday) · **Pattern:** Weekly, Thursdays, two sessions 10:15-10:45 AM and 11:15-11:45 AM
- **Venue:** Pablo Creek Regional Library · 13295 Beach Blvd · Jacksonville, Duval · **Cost:** Free
- **Description (public):** A small-group storytime for children ages 2-5 with sensory sensitivities, combining stories, music and movement with supportive elements in a welcoming setting. Attendance is limited, so families register ahead with a library card and add each child's name; check-in opens 30 minutes before the program.
- **Accommodations:** Program designed for children with sensory sensitivities; limited attendance (10 registrants per session); ADA accommodations available on request (allow 1-2 business days).
- **Source:** https://jaxpubliclibrary.libnet.info/event/17716775
- **Why:** Library storytime designed specifically for young children with sensory sensitivities.
- _Notes (verification_notes): JPL libnet event pages 403 to WebFetch; opened with curl (200) and confirmed via schema.org JSON (name, startDate, branch address). Schedule pulled from the library's own calendar data feed (eeventcaldata, 2026-12-22..2027-06-29): posted dates run only through late Jan 2027, so later dates are not yet published. Registration cost 0 in feed; registration opens ~1 week before each session; library card required. Not a dup of any live row (no JPL rows live). Second daily session event id 17716765; Jan series ids 18204524 / 18204513. Dec 31 is New Year's Eve but the session is posted. · Census match: 13295 BEACH BLVD, JACKSONVILLE, FL, 32246 · slug `sensory-friendly-storytime-pablo-creek-regional-jacksonville-dec-2026`_

## Round 3B — updates to existing rows (0)

| id | existing title | what changed | source |
|---|---|---|---|

## Round 3B — annual events with no 2027 date yet (4)

| event | usual month | check back | note |
|---|---|---|---|
| Key Training Center Hat's Off Fashion Show 2027 | February | https://keytrainingcenter.org/annual-fashion-show | Page prints CONFLICTING 2027 dates: 'Sunday, February 28, 2027' under Event Date and 'Sunday, February 21, 2027 - 2:00-4:00 PM' in the closing section. Both are Sundays. Ticket details 'coming soon'. Hold until the date is reconciled; recheck mid-January. |
| Spring Lake Memorial Classic 2 Mile / 5K / 10K (benefits The Arc Nature Coast) | May | https://runsignup.com/Race/FL/Brooksville/2020SpringLakeMemorialClassic2Mile5K10K | Rechecked (held in r2_sofl_nature.json as annual_no_date): still no published 2027 date. RunGuides says 'May 2027 (TBD)'; RunSignup still shows May 23, 2026. Arc Nature Coast Network for Good pages show only 2025/2026 events; thearcnaturecoast.org does not resolve. |
| Vincent's Clubhouse Autism Awareness Festival & Resource Fair (Palm Coast) | April (Saturday mid-April) | https://www.zeffy.com/en-US/ticketing/4th-annual-autism-awareness-festival | Still annual_no_date (held in r2_north_keys). somo.social lead returns 403. Search shows the '4th Annual' was Sat Apr 18, 2026, 11 AM-2 PM, European Village, 101 Palm Harbor Pkwy (zeffy ticketing page '4th-annual-autism-awareness-festival'), i.e. past. No 2027 (5th annual) date found. Organizer's own site not located before search budget ran out. |
| SJCSD ESE Transition Information Fair | Jan-Feb | https://www.stjohns.k12.fl.us/ese/events/ | Still annual_no_date. ESE events page re-opened 2026-12-22: only the CARD/FLDRS Satellite Clinic flyer is posted; no 2027 transition fair date. |

## Round 3B — rejected or uncertain (14)

| item | date | reason | url |
|---|---|---|---|
| Sensory Play and Stories (Ages 3-5) - Spring Hill Branch Library | 2027-01-14 | LEAD REVIEW: general preschool sensory-play storytime, not specifically for children with disabilities or autism (same call as the round-3 Panhandle toddler programs) / researcher note: Registration opens Dec 31, 2026 at 4:00 PM (by phone; no online link shown). Cost not listed (library program). BORDERLINE scope: program is sensory-play focused but not explicitly labeled for autism/disabilities; earlier 'Sensory Storytime @ Spring Hill Branch' listings were the same program line. Found via calendar keyword search 'sensory'; keywords autism/adaptive/special needs/inclusive returned nothing relevant. | https://hernandocounty.librarycalendar.com/event/sensory-play-and-stories-spring-hill-branch-62835 |
| Sensory Play and Stories (Ages 3-5) - Spring Hill Branch Library | 2027-02-17 | LEAD REVIEW: general preschool sensory-play storytime, not specifically for children with disabilities or autism (same call as the round-3 Panhandle toddler programs) / researcher note: Registration opens Feb 4, 2027 at 5:30 PM. Same borderline-scope note as Jan 14 row. Separate one-time listings, not a stated recurrence. | https://hernandocounty.librarycalendar.com/event/sensory-play-and-stories-spring-hill-branch-63813 |
| Sensory Play and Stories (Ages 3-5) - Spring Hill Branch Library | 2027-03-31 | LEAD REVIEW: general preschool sensory-play storytime, not specifically for children with disabilities or autism (same call as the round-3 Panhandle toddler programs) / researcher note: Registration opens Mar 17, 2027 at 3:00 PM. Same borderline-scope note as Jan 14 row. | https://hernandocounty.librarycalendar.com/event/sensory-play-and-stories-spring-hill-branch-64973 |
| Hernando County Schools ESE District Advisory Committee Meeting | 2027-02-01 | LEAD REVIEW: district committee meeting, page does not say the public may attend, and no city (events.city is required) / researcher note: Teams link printed only for the Oct 26, 2026 meeting; none yet for this date. Page doesn't explicitly say the public may attend - reviewer call whether a committee meeting fits the calendar. Cost not stated (presumed free; is_free left null). | https://hernandoschools.org/ese-advisory-committee-meetings |
| Hernando County Schools ESE District Advisory Committee Meeting | 2027-04-19 | LEAD REVIEW: district committee meeting, page does not say the public may attend, and no city (events.city is required) / researcher note: Same notes as Feb 1, 2027 row. | https://hernandoschools.org/ese-advisory-committee-meetings |
| Citrus Libraries Memory Cafe (Coastal Region Library) | — | Dementia/Alzheimer's caregiver program (Jan 27, Feb 24, Mar 31, 2027) - not autism/IDD. Citrus Communico feed searched for sensory/autism/adaptive/special needs/inclusive/neurodiverse/disabilit/calm over 2026-12-22 + 190 days: no other hits. | https://attend.citruslibraries.org/ |
| UF CARD Parent Support Group - Citrus/Hernando (Online) | — | Page publishes no dates or schedule ('Meetings are currently online via Zoom'); requires UF CARD registration. Cannot set a first occurrence. Contact card-info@ufl.edu / (352) 265-2230. | https://card.ufl.edu/support-social-groups/parent-support-group-citrus-hernando-online/ |
| Special Olympics Florida - Hernando and Citrus County spring sports seasons | — | West Coast Region page lists Hernando (athletics, basketball, bocce, cycling) and Citrus (adds cheerleading) seasons Jan-May but no dated county games/competitions in the window. | https://www.specialolympicsflorida.org/westcoast |
| Hernando County Project Connect Transition Interagency Council | — | Only 2025-26 dates published (Nov 17 2025, Feb 23 2026, May 4 2026); no 2026-27 dates found. | https://hernandoschools.org/departments/exceptional-student-education/project-connect |
| Key Training Center Reach for the Stars / Walk a Mile in My Shoes / Runners Celebration 2027 | — | Jul 16 / Jul 24 / Jul 24, 2027 - outside the window (ends Jun 30). | https://keytrainingcenter.org/kcf/rftm/ |
| Hope Haven CEU lunch-and-learns / career camps | — | Hope Haven (4600 Beach Blvd) events page opened: latest listing is Nov 24, 2026 CEU; nothing dated Dec 22, 2026-Jun 30, 2027. Past items were professional CEUs and VR-referral career camps (ages 14-21, IEP/504). Note hopehaven.org is an unrelated Iowa/SD org. | https://hopehaven.squarespace.com/upcoming-events |
| Jacksonville Symphony sensory-friendly Young People's Concerts / Percussion Ensemble | — | Already rejected in merged.json; re-checked: school field trips only (grades 3-5 YPC Feb 23-24, 2027 per search snippet; percussion ensemble 'multiple dates' grades 6-12, $50/school). Family concerts page lists no sensory-friendly performance. | https://www.jaxsymphony.org/field-trips/ |
| Jacksonville Public Library Messy Play Morning (Maxville) | — | General sensory-play program for infants/preschoolers (Dec 31, 2026, Maxville Branch), not designed for or accommodating disabilities. | — |
| Putnam County Library 'Sensory Bin' (Bostwick) | — | Only sensory-titled item in the Putnam library Google calendar (343 events through 2027); general children's sensory play, not disability-focused. No other relevant Putnam library programs. | https://youseemore.com/putnam/calendar.asp?cal=46 |

## Round 3B coverage

| month | new rows |
|---|---|
| 2026-12 | 3 |
| 2027-02 | 2 |
| 2027-06 | 1 |
| **total** | 6 |

| region | new rows |
|---|---|
| Jacksonville/Northeast | 3 |
| Tampa Bay | 3 |

**Sources not reached / could not open:**

- https://ffra.com — Families & Friends Reaching for Abilities (Citrus IDD adults nonprofit) - TLS cert mismatch, could not load. Runs Skelebration (Oct) and possibly other events; worth a manual check.
- https://www.thearcnaturecoast.org/ — DNS does not resolve; Arc Nature Coast checked only via networkforgood event pages (2025/2026 only).
- https://thearc-naturecoast.networkforgood.com/events — 404
- https://timtebowfoundation.org/nts-2027 — Host location map not in fetchable text; no Citrus County or Brooksville 2027 host could be confirmed.
- _Researcher notes (r3b_nature_coast.json):_ Checked: Hernando library (librarycalendar.com keyword search: sensory/autism/adaptive/special needs/inclusive/neurodivergent/calm/quiet), Citrus library Communico feed (8 keywords), Key Training Center events, Arc Nature Coast, Special Olympics West Coast Region, Hernando & Citrus Schools ESE, FND events (12 events Dec 23-Jan 27; none in these counties), Hernando & Citrus parks & rec (no adaptive programs found), Weeki Wachee / Homosassa Springs state parks (no sensory/accessibility days), Night to Shine hosts, Spring Hill/Brooksville support groups, sensory play cafes (none in either county), Walk and Roll 5K. No dedupe hits: no Hernando/Citrus rows in live_events_r3.tsv or events_insert_round3.sql. Not reached: Citrus County Schools ESE page directly (search only), Hernando parks & rec calendar page directly, Citrus County Night to Shine via individual church sites, FND events page 2+.
- https://somo.social/e/4th-annual-autism-awareness-418 — 403 Forbidden
- https://www.jshc.org/ — Site renders only PHP warnings; /events/ same. JSHC not reached.
- https://jaxpubliclibrary.libnet.info/event/* — 403 to WebFetch; worked via curl and the libnet calendar data feed.
- https://www.nassaureads.com/ — Guessed homepage did not resolve; Nassau County Public Library calendar not found before search budget ran out.
- _Researcher notes (r3b_northeast.json):_ Session WebSearch budget exhausted after ~17 searches in this pass. NOT REACHED: Nassau County Public Library calendar; Baker County (Emily Taber) library; Nassau/Putnam/Baker parks & rec adaptive programs; Special Olympics Duval/St. Johns/Clay county-program pages (state /events calendar opened: no NE-region events Dec 2026-Jun 2027, only statewide items already handled elsewhere); Vincent's Clubhouse own website; Autism Society NE Florida (no chapter found in one search). Checked with nothing qualifying: Hope Haven, Jacksonville Symphony, FSCJ Artist Series (2026-27 season has no sensory-friendly performances listed), Flagler County Public Library (tribe REST search for sensory/autism/adaptive/inclusive/abilit/neuro returned 0 of 340 events), Putnam County Library System (Google calendar ICS scanned), Palm Coast/Flagler parks (no adaptive program found; Brooks Adaptive Sports runs monthly bike rides at Ralph Carter Park, Palm Coast, but no dated page reached), SJCSD ESE events page. Found: JPL Sensory Friendly Storytime at 3 branches, weekly, posted through Jan 2027 (feed covers to Jun 29, 2027 but these series are posted only through January).

---

# ROUND 4 — Night to Shine 2027 Florida hosts, Duval/St. Johns/Clay Special Olympics, Nassau/Baker (2026-12-22)

**NOT LOADED — by your decision (2026-12-22), the 78 separate host rows were replaced by one statewide row, id 301 (see "LOADED — round 5" at the top). Do not run `events_insert_round4.sql`.** SQL is in `events_insert_round4.sql` (after the duplicate-audit header): 78 INSERT rows (78 one-time + 0 recurring), plus 0 commented-out UPDATEs. **`events_insert_round4.sql` holds 78 INSERT rows.** Deduped against the live table (291 rows) on title + date AND same city or venue. Descriptions are family-facing; research notes are in each row's notes line and go to `verification_notes`.


### Round 4 decisions for you
1. **Night to Shine source.** The 78 hosts come from the Tim Tebow Foundation's official 2027 host map, the data loaded by timtebowfoundation.org/nts-2027, which is the page for February 12, 2027. The map has no year field per host, so a few 2026 hosts that were never removed could be in the list. Each row says "confirmed on foundation host map" in `verification_notes`. No church pages were opened, except Idlewild's.
2. **Every Night to Shine row has no time and no registration link.** The map doesn't publish either. With the Events.tsx change, these cards show a "View Details" button to the event page. Cost is "Free for honored guests", which the foundation page supports.
3. **Jacksonville and Gainesville have no venue or address.** Each is a collaboration of several churches, and the 2027 venue isn't published (Jacksonville's 2026 event was at the Prime Osborn Convention Center). The description names the host churches, which the map confirms. The city is filled in.
4. **City First Church (Cape Coral) is held.** The map lists it "in collaboration with Grace Community Church", so it may be the same event as live row 243.
5. **Idlewild Baptist (Lutz) is now included.** Round 1 held it because no address was published. The foundation map now gives the address.
6. **The duplicate check was tightened again.** Two different churches in the same city were wrongly matched: Lift Church vs CoastLife Church (Venice), and VOUS Church vs One Step Church (Miami). Rows with different street addresses can no longer be matched as duplicates. All 78 were rechecked: none matches the 6 live 2027 hosts, and every slug is unique.
7. **Out of scope, flagged for later.** The Special Olympics Florida events page prints years in its HTML source. That could confirm the Special Olympics items held since round 1 (coaches trainings, Disney Marathon team, Chips for Champions, State Equestrian, State Tennis). It also shows a monthly virtual Family Connections Webinar (Jan 7, Feb 4, Mar 4, 2027), the Broward County Summer Games Exhibition (Mar 6, 2027) and the Delray Beach Court of Dreams (Apr 2–3, 2027). None of these were added this round.

**Searches used:** 4 for Night to Shine, 17 for the Northeast. The limit was not hit. The Northeast found no new events:
- Special Olympics Florida has no Duval, St. Johns or Clay county pages.
- Nassau and Baker libraries have no sensory or inclusive programs.
- Not reached: the Fernandina Beach registration catalog, the Baker Council on Aging calendar, and the Clay and St. Johns school special-education calendars.

## Round 4 — new one-time events (78)

### R4-1. Night to Shine 2027 - Bayside Community Church (Bradenton)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Bayside Community Church · 15800 FL-64 · **City:** Bradenton · **County:** Manatee
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 15800 E STATE RD 64, BRADENTON, FL, 34212 · slug `night-to-shine-2027-bayside-community-church-bradenton-feb-2027`_

### R4-2. Night to Shine 2027 - Callahan First Baptist Church (Callahan)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Callahan First Baptist Church · 45090 Green Ave · **City:** Callahan · **County:** Nassau
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 45090 GREEN, CALLAHAN, FL, 32011 · slug `night-to-shine-2027-callahan-first-baptist-church-callahan-feb-2027`_

### R4-3. Night to Shine 2027 - Calvary Chapel Ft. Lauderdale (Fort Lauderdale)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Calvary Chapel Ft. Lauderdale · 2401 W Cypress Creek Rd · **City:** Fort Lauderdale · **County:** Broward
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-calvary-chapel-ft-lauderdale-fort-lauderdale-feb-2027`_

### R4-4. Night to Shine 2027 - Calvary Missionary Baptist Church (Palatka)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Calvary Missionary Baptist Church · 1414 Bronson Street · **City:** Palatka · **County:** Putnam
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Two map entries merged into one event: 'Calvary Missionary Baptist Church (Collaborating with First Baptist Church of Palatka)' and 'First Baptist Church of Palatka (Collaborating with and hosting at Calvary Missionary Baptist Church)'. Venue is Calvary Missionary per the foundation entry. · Census match: 1414 BRONSON ST, PALATKA, FL, 32177 · slug `night-to-shine-2027-calvary-missionary-baptist-church-palatka-feb-2027`_

### R4-5. Night to Shine 2027 - Canvas Church (Alachua)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Canvas Church · 15551 NW US Hwy 441 · **City:** Alachua · **County:** Alachua
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Foundation address reads '15551 NW US Hwy 441 Apt 1'; unit dropped. · Census match: 15551 US HWY 441, ALACHUA, FL, 32615 · slug `night-to-shine-2027-canvas-church-alachua-feb-2027`_

### R4-6. Night to Shine 2027 - Central Baptist Church (Sanford)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Central Baptist Church · 3101 FL-46 · **City:** Sanford · **County:** Seminole
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 3101 E STATE HWY 46, SANFORD, FL, 32771 · slug `night-to-shine-2027-central-baptist-church-sanford-feb-2027`_

### R4-7. Night to Shine 2027 - Central Christian Church (St. Petersburg)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Central Christian Church · 6161 22nd Ave N · **City:** St. Petersburg · **County:** Pinellas
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 6161 22ND AVE N, ST PETERSBURG, FL, 33710 · slug `night-to-shine-2027-central-christian-church-st-petersburg-feb-2027`_

### R4-8. Night to Shine 2027 - Christ United Methodist Church (Neptune Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Christ United Methodist Church · 400 Penman Road · **City:** Neptune Beach · **County:** Duval
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 400 PENMAN RD, NEPTUNE BEACH, FL, 32266 · slug `night-to-shine-2027-christ-united-methodist-church-neptune-beach-feb-2027`_

### R4-9. Night to Shine 2027 - Church of Hope (Ocala)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Church of Hope · 3233 SE Maricamp Road, Suite 300 · **City:** Ocala · **County:** Marion
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-church-of-hope-ocala-feb-2027`_

### R4-10. Night to Shine 2027 - Church of the Redeemer (Sarasota)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Church of the Redeemer · 222 S. Palm Ave · **City:** Sarasota · **County:** Sarasota
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 222 S PALM AVE, SARASOTA, FL, 34236 · slug `night-to-shine-2027-church-of-the-redeemer-sarasota-feb-2027`_

### R4-11. Night to Shine 2027 - Church on Bayshore (Niceville)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Church on Bayshore · 622 Bayshore Drive · **City:** Niceville · **County:** Okaloosa
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 622 BAYSHORE DR, NICEVILLE, FL, 32578 · slug `night-to-shine-2027-church-on-bayshore-niceville-feb-2027`_

### R4-12. Night to Shine 2027 - City Church Space Coast (Palm Bay)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** City Church Space Coast · 344 Emerson Drive NW · **City:** Palm Bay · **County:** Brevard
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 344 EMERSON DR NW, PALM BAY, FL, 32907 · slug `night-to-shine-2027-city-church-space-coast-palm-bay-feb-2027`_

### R4-13. Night to Shine 2027 - CoastLife Church (Venice)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** CoastLife Church · 1100 US 41 Bypass South · **City:** Venice · **County:** Sarasota
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-coastlife-church-venice-feb-2027`_

### R4-14. Night to Shine 2027 - Coastal Christian Church (Dunedin)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Coastal Christian Church · 2686 Bayshore Blvd · **City:** Dunedin · **County:** Pinellas
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 2686 BAYSHORE BLVD, DUNEDIN, FL, 34698 · slug `night-to-shine-2027-coastal-christian-church-dunedin-feb-2027`_

### R4-15. Night to Shine 2027 - Coastline Community Church (Indian Harbour Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Coastline Community Church · 409 E Eau Gallie Blvd · **City:** Indian Harbour Beach · **County:** Brevard
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-coastline-community-church-indian-harbour-beach-feb-2027`_

### R4-16. Night to Shine 2027 - Colonial Church (St. Augustine)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Colonial Church · 550 State Road 207 · **City:** St. Augustine · **County:** St. Johns
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 550 STATE HWY 207, ST AUGUSTINE, FL, 32084 · slug `night-to-shine-2027-colonial-church-st-augustine-feb-2027`_

### R4-17. Night to Shine 2027 - Community Christian Church (Tamarac)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Community Christian Church · 10001 W Commercial Blvd · **City:** Tamarac · **County:** Broward
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 10001 W COMMERCIAL BLVD, TAMARAC, FL, 33351 · slug `night-to-shine-2027-community-christian-church-tamarac-feb-2027`_

### R4-18. Night to Shine 2027 - Community Life Church (Gulf Breeze)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Community Life Church · 4115 Soundside Drive · **City:** Gulf Breeze · **County:** Santa Rosa
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 4115 SOUNDSIDE DR, GULF BREEZE, FL, 32563 · slug `night-to-shine-2027-community-life-church-gulf-breeze-feb-2027`_

### R4-19. Night to Shine 2027 - Comunidade das Nações Orlando (Orlando)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Comunidade das Nações Orlando · 403 South Kirkman Road · **City:** Orlando · **County:** Orange
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 403 S KIRKMAN RD, ORLANDO, FL, 32811 · slug `night-to-shine-2027-comunidade-das-nacoes-orlando-orlando-feb-2027`_

### R4-20. Night to Shine 2027 - Cornerstone Baptist Church (Inverness)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Cornerstone Baptist Church · 1100 W Highland Blvd · **City:** Inverness · **County:** Citrus
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 1100 HIGHLAND AVE, INVERNESS, FL, 34452 · slug `night-to-shine-2027-cornerstone-baptist-church-inverness-feb-2027`_

### R4-21. Night to Shine 2027 - CrossLife Church (Oviedo)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** CrossLife Church · 45 W Broadway St · **City:** Oviedo · **County:** Seminole
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 45 W BROADWAY ST, OVIEDO, FL, 32765 · slug `night-to-shine-2027-crosslife-church-oviedo-feb-2027`_

### R4-22. Night to Shine 2027 - Crosspoint Christian Church (Cape Coral)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Crosspoint Christian Church · 204 SW 11th Pl · **City:** Cape Coral · **County:** Lee
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 204 SW 11TH PL, CAPE CORAL, FL, 33991 · slug `night-to-shine-2027-crosspoint-christian-church-cape-coral-feb-2027`_

### R4-23. Night to Shine 2027 - Crossroads Community Church of God (Titusville)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Crossroads Community Church of God · 2115 Knox McRae Dr. · **City:** Titusville · **County:** Brevard
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 2115 KNOX MCRAE DR, TITUSVILLE, FL, 32780 · slug `night-to-shine-2027-crossroads-community-church-of-god-titusville-feb-2027`_

### R4-24. Night to Shine 2027 - East Coast Church (Merritt Island)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** East Coast Church · 680 N Courtenay Pkwy · **City:** Merritt Island · **County:** Brevard
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 680 N COURTENAY PKWY, MERRITT ISLAND, FL, 32953 · slug `night-to-shine-2027-east-coast-church-merritt-island-feb-2027`_

### R4-25. Night to Shine 2027 - Elevation Church (Palm Bay)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Elevation Church · 2351 Malabar Road · **City:** Palm Bay · **County:** Brevard
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 2351 MALABAR RD NW, PALM BAY, FL, 32907 · slug `night-to-shine-2027-elevation-church-palm-bay-feb-2027`_

### R4-26. Night to Shine 2027 - Family Church (Windermere)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Family Church · 300 Main Street · **City:** Windermere · **County:** Orange
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 300 MAIN ST, WINDERMERE, FL, 34786 · slug `night-to-shine-2027-family-church-windermere-feb-2027`_

### R4-27. Night to Shine 2027 - First Baptist Church Lake Wales (Lake Wales)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First Baptist Church Lake Wales · 305 E. Tillman Avenue · **City:** Lake Wales · **County:** Polk
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 305 E TILLMAN AVE, LAKE WALES, FL, 33853 · slug `night-to-shine-2027-first-baptist-church-lake-wales-lake-wales-feb-2027`_

### R4-28. Night to Shine 2027 - First Baptist Church Okeechobee (Okeechobee)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First Baptist Church Okeechobee · 401 SW 4th St · **City:** Okeechobee · **County:** Okeechobee
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 401 SW 4TH ST, OKEECHOBEE, FL, 34974 · slug `night-to-shine-2027-first-baptist-church-okeechobee-okeechobee-feb-2027`_

### R4-29. Night to Shine 2027 - First Baptist Church of Plant City (Plant City)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First Baptist Church of Plant City · 3309 James L. Redman Pkwy. · **City:** Plant City · **County:** Hillsborough
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 3309 JAMES L REDMAN PKWY, PLANT CITY, FL, 33566 · slug `night-to-shine-2027-first-baptist-church-of-plant-city-plant-city-feb-2027`_

### R4-30. Night to Shine 2027 - First Methodist Church DeFuniak Springs (DeFuniak Springs)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First Methodist Church DeFuniak Springs · 88 Circle Drive · **City:** DeFuniak Springs · **County:** Walton
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 88 CIRCLE DR, DEFUNIAK SPRINGS, FL, 32435 · slug `night-to-shine-2027-first-methodist-church-defuniak-springs-defuniak-s-feb-2027`_

### R4-31. Night to Shine 2027 - First Methodist Church of Clewiston (Clewiston)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First Methodist Church of Clewiston · 331 W Osceola Avenue · **City:** Clewiston · **County:** Hendry
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 331 W OSCEOLA AVE, CLEWISTON, FL, 33440 · slug `night-to-shine-2027-first-methodist-church-of-clewiston-clewiston-feb-2027`_

### R4-32. Night to Shine 2027 - First Presbyterian Church Lakeland (Lakeland)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First Presbyterian Church Lakeland · 175 Lake Hollingsworth Drive · **City:** Lakeland · **County:** Polk
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 175 LAKE HOLLINGSWORTH DR, LAKELAND, FL, 33801 · slug `night-to-shine-2027-first-presbyterian-church-lakeland-lakeland-feb-2027`_

### R4-33. Night to Shine 2027 - First United Methodist Church Pensacola (Pensacola)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** First United Methodist Church Pensacola · 6 E Wright Street · **City:** Pensacola · **County:** Escambia
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 6 W WRIGHT ST, PENSACOLA, FL, 32501 · slug `night-to-shine-2027-first-united-methodist-church-pensacola-pensacola-feb-2027`_

### R4-34. Night to Shine 2027 - Generation Church (Jupiter)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Generation Church · 430 Center Street · **City:** Jupiter · **County:** Palm Beach
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 430 CENTER ST, JUPITER, FL, 33458 · slug `night-to-shine-2027-generation-church-jupiter-feb-2027`_

### R4-35. Night to Shine 2027 - Genesis Church (Tallahassee)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Genesis Church · 4070 Mission Road · **City:** Tallahassee · **County:** —
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. County left null: foundation lists ZIP 32333 (a Gadsden County ZIP) with a Tallahassee mailing city; verify. · Census match: 4070 N MISSION RD, TALLAHASSEE, FL, 32303 · slug `night-to-shine-2027-genesis-church-tallahassee-feb-2027`_

### R4-36. Night to Shine 2027 - Genesis Community Church (Port St. Lucie)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Genesis Community Church · 6666 US Highway 1 · **City:** Port St. Lucie · **County:** St. Lucie
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 6666 US HWY 1, PORT ST LUCIE, FL, 34952 · slug `night-to-shine-2027-genesis-community-church-port-st-lucie-feb-2027`_

### R4-37. Night to Shine 2027 - Global Church (Miami Gardens)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Global Church · 17701 NW 57th Ave · **City:** Miami Gardens · **County:** Miami-Dade
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-global-church-miami-gardens-feb-2027`_

### R4-38. Night to Shine 2027 - Grace City Church (Sorrento)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Grace City Church · 32441 County Road 437 · **City:** Sorrento · **County:** Lake
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 32441 CO RD 437, SORRENTO, FL, 32776 · slug `night-to-shine-2027-grace-city-church-sorrento-feb-2027`_

### R4-39. Night to Shine 2027 - Grace Community Church (Lakewood Ranch)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Grace Community Church · 4080 Lakewood Ranch Blvd N · **City:** Lakewood Ranch · **County:** Sarasota
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. County from ZIP 34240 (Sarasota County side of Lakewood Ranch). · Census match: 4080 LAKEWOOD RANCH BLVD N, LAKEWOOD RANCH, FL, 34240 · slug `night-to-shine-2027-grace-community-church-lakewood-ranch-feb-2027`_

### R4-40. Night to Shine 2027 - Hiland Park Baptist Church (Panama City)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Hiland Park Baptist Church · 2611 Highway 231 · **City:** Panama City · **County:** Bay
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 2611 US HWY 231, PANAMA CITY, FL, 32405 · slug `night-to-shine-2027-hiland-park-baptist-church-panama-city-feb-2027`_

### R4-41. Night to Shine 2027 - Hillcrest Church (Pensacola)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Hillcrest Church · 800 E Nine Mile Road · **City:** Pensacola · **County:** Escambia
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 800 E NINE MILE RD, PENSACOLA, FL, 32514 · slug `night-to-shine-2027-hillcrest-church-pensacola-feb-2027`_

### R4-42. Night to Shine 2027 - Idlewild Baptist Church (Lutz)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Idlewild Baptist Church · 18333 Exciting Idlewild Blvd · **City:** Lutz · **County:** Hillsborough
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://events.idlewild.org/event-details/2367
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. PREVIOUSLY HELD - now included as new: foundation map lists it with address in Lutz. Church's own page (https://events.idlewild.org/event-details/2367) also confirms 'On February 12, 2027, Idlewild will host Night to Shine' but is the VOLUNTEER registration page (listing 5:00 PM, likely volunteer call time - not used as event time); no honored-guest registration link published yet. · Census match: 18333 EXCITING IDLEWILD BLVD, LUTZ, FL, 33548 · slug `night-to-shine-2027-idlewild-baptist-church-lutz-feb-2027`_

### R4-43. Night to Shine 2027 - Illuminate Church (Kissimmee)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Illuminate Church · 7899 Sinclair Road · **City:** Kissimmee · **County:** Osceola
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 7899 SINCLAIR RD, KISSIMMEE, FL, 34747 · slug `night-to-shine-2027-illuminate-church-kissimmee-feb-2027`_

### R4-44. Night to Shine 2027 - Immanuel Baptist Church (Tallahassee)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Immanuel Baptist Church · 2351 Mahan Dr · **City:** Tallahassee · **County:** Leon
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 2351 MAHAN DR, TALLAHASSEE, FL, 32308 · slug `night-to-shine-2027-immanuel-baptist-church-tallahassee-feb-2027`_

### R4-45. Night to Shine 2027 - Journey Community Church (Lake Worth Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Journey Community Church · 6201 S Military Trl · **City:** Lake Worth Beach · **County:** Palm Beach
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 6201 S MILITARY TRL, LAKE WORTH, FL, 33463 · slug `night-to-shine-2027-journey-community-church-lake-worth-beach-feb-2027`_

### R4-46. Night to Shine 2027 - Lakes Church (Lakeland)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Lakes Church · 1010 E. Memorial Blvd. · **City:** Lakeland · **County:** Polk
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 1010 E MEMORIAL BLVD, LAKELAND, FL, 33801 · slug `night-to-shine-2027-lakes-church-lakeland-feb-2027`_

### R4-47. Night to Shine 2027 - Lakeside Fellowship Church (Vero Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Lakeside Fellowship Church · 8000 66th Avenue · **City:** Vero Beach · **County:** Indian River
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 8000 66TH AVE, VERO BEACH, FL, 32967 · slug `night-to-shine-2027-lakeside-fellowship-church-vero-beach-feb-2027`_

### R4-48. Night to Shine 2027 - LifePointe Church (Eustis)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** LifePointe Church · 3551 E Orange Ave · **City:** Eustis · **County:** Lake
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 3551 E ORANGE AVE, EUSTIS, FL, 32736 · slug `night-to-shine-2027-lifepointe-church-eustis-feb-2027`_

### R4-49. Night to Shine 2027 - Lift Church (Venice)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Lift Church · 695 Center Rd. · **City:** Venice · **County:** Sarasota
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 695 CENTER RD, VENICE, FL, 34285 · slug `night-to-shine-2027-lift-church-venice-feb-2027`_

### R4-50. Night to Shine 2027 - New Covenant United Methodist Church (The Villages)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** New Covenant United Methodist Church · 3470 Woodridge Dr · **City:** The Villages · **County:** Sumter
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 3470 WOODRIDGE DR, THE VILLAGES, FL, 32162 · slug `night-to-shine-2027-new-covenant-united-methodist-church-the-villages-feb-2027`_

### R4-51. Night to Shine 2027 - New Hope Ministries (Naples)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** New Hope Ministries · 7675 Davis Blvd · **City:** Naples · **County:** Collier
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 7675 DAVIS BLVD, NAPLES, FL, 34104 · slug `night-to-shine-2027-new-hope-ministries-naples-feb-2027`_

### R4-52. Night to Shine 2027 - Night to Shine Jax (Jacksonville)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** — · — · **City:** Jacksonville · **County:** Duval
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies. In Jacksonville it is hosted by First Baptist Church of Jacksonville, Eleven22 and Lake Asbury together with other Jacksonville-area churches.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Three map entries all marked 'in collaboration with other Jacksonville area churches': First Baptist Church of Jacksonville (124 W Ashley St, 32202), The Church of Eleven22 (14286 Beach Blvd Suite 2, 32250) and Lake Asbury Baptist Church (2674 Henley Rd, Green Cove Springs 32043). Treated as ONE combined event. The Feb 2026 Jacksonville event was held at the Prime F. Osborn III Convention Center (per a third-party listing), so the 2027 venue is NOT confirmed; address shown is the FBC Jacksonville entry only. Reviewer: verify venue before publishing. | LEAD REVIEW: venue_name, address, zip and coordinates cleared - the host-map address (First Baptist Church of Jacksonville) is one of three partner churches, the 2027 event venue is not published (2026 was at the Prime Osborn Convention Center). Do not send families to a guessed building. · no street address · slug `night-to-shine-2027-night-to-shine-jax-jacksonville-feb-2027`_

### R4-53. Night to Shine 2027 - One Life Fellowship (Ocala)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** One Life Fellowship · 3740 E. Silver Springs Blvd · **City:** Ocala · **County:** Marion
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-one-life-fellowship-ocala-feb-2027`_

### R4-54. Night to Shine 2027 - One Step Church (Miami)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** One Step Church · 15735 SW 144th Street · **City:** Miami · **County:** Miami-Dade
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 15735 SW 144TH ST, MIAMI, FL, 33196 · slug `night-to-shine-2027-one-step-church-miami-feb-2027`_

### R4-55. Night to Shine 2027 - Parkview Church (Palm Coast)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Parkview Church · 5435 Belle Terre Pkwy · **City:** Palm Coast · **County:** Flagler
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 5435 BELLE TERRE PKWY, PALM COAST, FL, 32137 · slug `night-to-shine-2027-parkview-church-palm-coast-feb-2027`_

### R4-56. Night to Shine 2027 - Pine Grove Baptist Church (Trenton)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Pine Grove Baptist Church · 16655 NW County Rd 339 · **City:** Trenton · **County:** Gilchrist
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 16655 NW CO RD 339, TRENTON, FL, 32693 · slug `night-to-shine-2027-pine-grove-baptist-church-trenton-feb-2027`_

### R4-57. Night to Shine 2027 - Port Charlotte Global Methodist Church (Port Charlotte)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Port Charlotte Global Methodist Church · 21075 Quesada Ave · **City:** Port Charlotte · **County:** Charlotte
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 21075 QUESADA AVE, PORT CHARLOTTE, FL, 33952 · slug `night-to-shine-2027-port-charlotte-global-methodist-church-port-charlo-feb-2027`_

### R4-58. Night to Shine 2027 - Redeemer Church (Ponte Vedra Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Redeemer Church · 190 South Roscoe Boulevard · **City:** Ponte Vedra Beach · **County:** St. Johns
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** Listed as 'Sensory Friendly' on the foundation host map
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Foundation map entry is tagged 'Sensory Friendly'. · Census match: 190 ROSCOE BLVD S, PONTE VEDRA BEACH, FL, 32082 · slug `night-to-shine-2027-redeemer-church-ponte-vedra-beach-feb-2027`_

### R4-59. Night to Shine 2027 - Redemption City Church (Daytona Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Redemption City Church (Parkview Church, Inc.) · 921 Tournament Drive · **City:** Daytona Beach · **County:** Volusia
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Listed as 'Parkview Church, Inc dba Redemption City Church' - separate map pin/address from Parkview Church Palm Coast. · no Census match · slug `night-to-shine-2027-redemption-city-church-daytona-beach-feb-2027`_

### R4-60. Night to Shine 2027 - River Run Church (Chuluota)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** River Run Church · 141 River Run Point · **City:** Chuluota · **County:** Seminole
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 141 RIVER RUN PT, CHULUOTA, FL, 32766 · slug `night-to-shine-2027-river-run-church-chuluota-feb-2027`_

### R4-61. Night to Shine 2027 - Shalom Christian Center (Davenport)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Shalom Christian Center · 800 North Blvd W · **City:** Davenport · **County:** Polk
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 800 NORTH BLVD W, DAVENPORT, FL, 33837 · slug `night-to-shine-2027-shalom-christian-center-davenport-feb-2027`_

### R4-62. Night to Shine 2027 - Shoreline Church (Destin)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Shoreline Church · 140 Palmetto St · **City:** Destin · **County:** Okaloosa
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 140 PALMETTO ST, DESTIN, FL, 32541 · slug `night-to-shine-2027-shoreline-church-destin-feb-2027`_

### R4-63. Night to Shine 2027 - St. Bonaventure Catholic Church (Davie)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** St. Bonaventure Catholic Church · 1301 SW 136th Avenue · **City:** Davie · **County:** Broward
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 1301 SW 136TH AVE, DAVIE, FL, 33325 · slug `night-to-shine-2027-st-bonaventure-catholic-church-davie-feb-2027`_

### R4-64. Night to Shine 2027 - St. Luke Catholic Church (Middleburg)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** St. Luke Catholic Church · 1606 Blanding Blvd. · **City:** Middleburg · **County:** Clay
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 1606 BLANDING BLVD, MIDDLEBURG, FL, 32068 · slug `night-to-shine-2027-st-luke-catholic-church-middleburg-feb-2027`_

### R4-65. Night to Shine 2027 - St. Paul Lutheran Church (Boca Raton)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** St. Paul Lutheran Church · 701 W. Palmetto Park Rd. · **City:** Boca Raton · **County:** Palm Beach
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-st-paul-lutheran-church-boca-raton-feb-2027`_

### R4-66. Night to Shine 2027 - Stetson Baptist Church (DeLand)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Stetson Baptist Church · 1025 W. Minnesota Ave. · **City:** DeLand · **County:** Volusia
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 1025 W MINNESOTA AVE, DELAND, FL, 32720 · slug `night-to-shine-2027-stetson-baptist-church-deland-feb-2027`_

### R4-67. Night to Shine 2027 - Switzerland Community Church (Switzerland)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Switzerland Community Church · 2179 State Road 13 · **City:** Switzerland · **County:** St. Johns
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 2179 STATE HWY 13, SWITZERLAND, FL, 32259 · slug `night-to-shine-2027-switzerland-community-church-switzerland-feb-2027`_

### R4-68. Night to Shine 2027 - The Church @ 434 (Winter Springs)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** The Church @ 434 · 817 East State Road 434 · **City:** Winter Springs · **County:** Seminole
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 817 STATE HWY 434, WINTER SPRINGS, FL, 32708 · slug `night-to-shine-2027-the-church-434-winter-springs-feb-2027`_

### R4-69. Night to Shine 2027 - The Pointe Church (Cocoa Beach)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** The Pointe Church · 82 N Atlantic Ave · **City:** Cocoa Beach · **County:** Brevard
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 82 N ATLANTIC AVE, COCOA BEACH, FL, 32931 · slug `night-to-shine-2027-the-pointe-church-cocoa-beach-feb-2027`_

### R4-70. Night to Shine 2027 - The Well (Tarpon Springs)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** The Well · 550 East Tarpon Avenue · **City:** Tarpon Springs · **County:** Pinellas
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 550 E TARPON AVE, TARPON SPRINGS, FL, 34689 · slug `night-to-shine-2027-the-well-tarpon-springs-feb-2027`_

### R4-71. Night to Shine 2027 - Trinity New Life Church (Odessa)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Trinity New Life Church · 11134 Challenger Ave · **City:** Odessa · **County:** —
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. County left null: ZIP 33556 spans Pasco and Hillsborough. · Census match: 11134 CHALLENGER AVE, ODESSA, FL, 33556 · slug `night-to-shine-2027-trinity-new-life-church-odessa-feb-2027`_

### R4-72. Night to Shine 2027 - Turning Point Baptist Church (Miami)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Turning Point Baptist Church · 3350 SW 144th Ave · **City:** Miami · **County:** Miami-Dade
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 3350 SW 144TH AVE, MIAMI, FL, 33175 · slug `night-to-shine-2027-turning-point-baptist-church-miami-feb-2027`_

### R4-73. Night to Shine 2027 - Upper Room Church (Gulf Breeze)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Upper Room Church · 301 Nightingale Ln · **City:** Gulf Breeze · **County:** Santa Rosa
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · no Census match · slug `night-to-shine-2027-upper-room-church-gulf-breeze-feb-2027`_

### R4-74. Night to Shine 2027 - VOUS Church (Miami)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** VOUS Church · 17801 NW 2nd Ave · **City:** Miami · **County:** Miami-Dade
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 17801 NW 2ND AVE, MIAMI, FL, 33169 · slug `night-to-shine-2027-vous-church-miami-feb-2027`_

### R4-75. Night to Shine 2027 - Victory Church (Boca Raton)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Victory Church · 3499 NW 2nd Ave · **City:** Boca Raton · **County:** Palm Beach
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 3499 NW 2ND AVE, BOCA RATON, FL, 33431 · slug `night-to-shine-2027-victory-church-boca-raton-feb-2027`_

### R4-76. Night to Shine 2027 - Vital Church (Oviedo)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Vital Church · 281 N Division St · **City:** Oviedo · **County:** Seminole
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 281 N DIVISION ST, OVIEDO, FL, 32765 · slug `night-to-shine-2027-vital-church-oviedo-feb-2027`_

### R4-77. Night to Shine 2027 - Westside Baptist Church & Grace at Fort Clarke (Gainesville)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** — · — · **City:** Gainesville · **County:** Alachua
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies. In Gainesville it is hosted by Westside Baptist Church in collaboration with Grace at Fort Clarke.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Two map entries merged: 'Westside Baptist Church (Collaborating with Grace at Fort Clarke Church)' at 10000 W Newberry Rd and 'Grace at Fort Clarke Church (in collaboration with Westside Baptist Church)' at 9325 W Newberry Rd. Neither entry says which hosts; venue set to Westside because WUFT reported the Feb 2026 event at Westside Baptist. Reviewer: confirm venue. | LEAD REVIEW: venue_name, address, zip and coordinates cleared - two partner churches are listed with different addresses and the 2027 event venue is not published (Westside hosted in 2026). · no street address · slug `night-to-shine-2027-westside-baptist-church-and-grace-at-fort-clarke-g-gainesville-feb-2027`_

### R4-78. Night to Shine 2027 - Woodbine Church (Pace)
- **Date:** 2027-02-12 (Friday) · **Time:** —
- **Venue:** Woodbine Church · 5200 Woodbine Road · **City:** Pace · **County:** Santa Rosa
- **Cost:** Free for honored guests · **Registration:** — 
- **Description (public):** Night to Shine is a free prom night for people with special needs ages 14 and older, part of the Tim Tebow Foundation's worldwide event. Honored guests are celebrated with a red carpet entrance and an evening of dancing, food and fun alongside volunteer buddies.
- **Accommodations:** —
- **Source:** https://timtebowfoundation.org/nts-2027
- **Why:** Free prom for people with disabilities ages 14+, hosted locally as part of Tim Tebow Foundation's Night to Shine.
- _Notes (verification_notes): Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. · Census match: 5200 WOODBINE RD, PACE, FL, 32571 · slug `night-to-shine-2027-woodbine-church-pace-feb-2027`_

## Round 4 — new recurring programs (0)

## Round 4 — updates to existing rows (0)

| id | existing title | what changed | source |
|---|---|---|---|

## Round 4 — annual events with no 2027 date yet (1)

| event | usual month | check back | note |
|---|---|---|---|
| Special Olympics Florida Area 4 Summer Games (Northeast Florida) | March | https://www.specialolympicsflorida.org/events | Prior editions: Mar 9, 2024 (news4jax) and Mar 25, 2023 at Atlantic Coast HS (search snippet); an undated listing also cites First Coast HS. SOF /events page (opened via curl 2026-12-22, all 70 <event> entries parsed) has NO Northeast-region (region 3) or Area 4 entries Dec 2026-Jun 2027. Northeast region page lists only season windows. Area 4 Smartsheet registration form is JS-rendered, no text readable. No 2027 date published anywhere found. Sports contact phone is Jared Rubin (Duval/Clay/Nassau sports) from the Northeast region page. |

## Round 4 — rejected or uncertain (12)

| item | date | reason | url |
|---|---|---|---|
| Special Olympics Florida county sports seasons - Duval, Clay, St. Johns, Nassau, Baker | — | Northeast region page (opened via curl) lists season windows only, e.g. Duval: Tennis Jan-Apr; Athletics, Basketball, Bocce, Soccer Jan-May; Clay and St. Johns: Athletics, Basketball, Bocce, Soccer Jan-May; Nassau: Athletics, Basketball, Cycling Jan-May; Baker: Bocce Jan-May. No dated games, practices or family events for any of the five counties. County contacts: Duval/Clay/Nassau sports Jared Rubin 352-988-7998; St. Johns sports Ashlyn MacDonald 217-273-7651; Baker sports Lauren Tingley 352-910-6832; Area 4 community engagement Kayla Castleman 352-978-1433. Area 4 office: 8301 Cypress Plaza Dr, Bldg 1, Suite 103, Jacksonville 32256. Specialolympicsflorida.org/duval/ redirects to the homepage; no separate county pages exist. | https://www.specialolympicsflorida.org/northeast |
| Mt. Herman Exceptional Student Center Special Olympics celebration/parade | — | School-internal event (2026 edition Mar 11 and 13, 2026 per search snippet; page not opened). Not open to the public; no 2027 date found. | https://www.duvalschools.org/o/hesc/article/2764612 |
| Special Olympics Florida Polar Plunge - Northeast Florida (St. Johns County) | — | St. Johns plunge was held at Beachwalk Club in 2024 (news4jax). The SOFL plunge site (opened 2026-12-22) lists only Orlando, Feb 20, 2027 (already live as id 247). No Northeast plunge in 2027. | https://www.soflpolarplunge.com/ |
| Nassau County Public Library System - sensory/inclusive programs | — | Pulled the full nassaureads.com Tribe Events REST feed for 2026-12-22 to 2027-06-30 (170 events across Fernandina Beach, Yulee, Callahan, Hilliard, Bryceville). Keyword checks on titles and descriptions for sensory/autism/disability/special needs/inclusive/adaptive/neurodiverse returned zero. Only general Storytime, book clubs, crafts, gaming. | https://nassaureads.com/events/ |
| Emily Taber Public Library (Macclenny) - sensory/inclusive programs | — | New River Public Library Cooperative calendar (newriverlibrary.org events link points to live-newriverplc.pantheonsite.io) opened 2026-12-22: Emily Taber upcoming events are only the monthly Adult Book Club and holiday closings. No sensory or inclusive programs. | https://live-newriverplc.pantheonsite.io/events/list |
| City of Fernandina Beach Parks & Recreation - adaptive programs | — | Only disability-related offering found is free beach wheelchair loans (4 chairs) reserved at the Atlantic Recreation Center, 2500 Atlantic Ave, 904-310-3350 (Oct 3, 2025 column). An equipment service, not an event. No adaptive/therapeutic recreation program found. CivicRec catalog not reachable via search. | https://floridanewsline.com/nassau/nnl-sports/fun-games-fernandina-beach-parks-recreation-department/ |
| Nassau County and Baker County parks & recreation - adaptive programs | — | Searches found no adaptive/therapeutic recreation programs run by Nassau County or Baker County parks & rec. Nassau has only a 2021 Parks Master Plan; Baker County site lists ballfields and parks only. | — |
| Night to Shine 2027 - City First Church (Cape Coral) | 2027-02-12 | LEAD REVIEW: UNCERTAIN - the host map lists it 'in collaboration with Grace Community Church', so it may be the same event as live row 243 (Night to Shine 2027 - Grace Church Cape Coral). Confirm with either church before adding. / researcher note: Confirmed: listed on the Tim Tebow Foundation's official host map (Elfsight map data loaded by timtebowfoundation.org/nts-2027, the page headlined for Night to Shine on February 12, 2027). Church page not opened; time and guest registration not published on the foundation list. Map entry reads 'City First Church (in collaboration with Grace Community Church)'. POSSIBLE OVERLAP with the already-live Grace Church Cape Coral row (a race page says proceeds support 'BOTH Cape Coral Night to Shine events at Grace Church'); the venue may actually be Grace Church. Reviewer: confirm before inserting. | https://timtebowfoundation.org/nts-2027 |
| Night to Shine 2027 - Southwest Baptist Church (Bainbridge, GA) | — | Out of state (Georgia); listed twice on the foundation map, caught by Florida-border coordinate filter. | https://timtebowfoundation.org/nts-2027 |
| Night to Shine 2027 - First Baptist Church (Valdosta, GA) | — | Out of state (Georgia); listed twice on the map. | https://timtebowfoundation.org/nts-2027 |
| Night to Shine 2027 - First Baptist Church of Kingsland (Kingsland, GA) | — | Out of state (Georgia). | https://timtebowfoundation.org/nts-2027 |
| Night to Shine 2027 - Church at the Shores (Gulf Shores, AL) | — | Out of state (Alabama). | https://timtebowfoundation.org/nts-2027 |

## Round 4 coverage

| month | new rows |
|---|---|
| 2027-02 | 78 |
| **total** | 78 |

| region | new rows |
|---|---|
| Broward | 3 |
| Daytona/Space Coast | 9 |
| Gainesville/Ocala | 7 |
| Jacksonville/Northeast | 8 |
| Miami-Dade | 4 |
| Orlando/Central | 14 |
| Palm Beach | 4 |
| Panhandle | 9 |
| Sarasota/Fort Myers/Naples | 9 |
| Tallahassee | 2 |
| Tampa Bay | 6 |
| Treasure Coast | 3 |

**Sources not reached / could not open:**

- https://app.smartsheet.com/b/form/01962645a95c741f996c1720475e3d7e — Area 4 Sport Registration form - JS-rendered, no readable content via WebFetch or curl.
- https://www.duvalschools.org/o/hesc/article/2764612 — Not opened; school-internal event per snippet.
- https://specialolympicsflorida.org/duval/ — Redirects to SOF homepage; no county page exists. County info is on /northeast.
- _Researcher notes (r4_northeast.json):_ No dated Jan-Jun 2027 events found in scope; 0 new rows, 1 annual_no_date, 7 rejected. IMPORTANT for lead reviewer (outside my scope): the SOF statewide /events page DOES print the year in its HTML source, in <time datetime="Jan 16 2027 "> attributes (visible only in source, not rendered text). That confirms 2027 for items merged.json held as UNCERTAIN/rejected: Coaches Training Schools (Jan 10 Tampa; Jan 16 Orlando, Marianna, Melbourne; Jan 17 Citra; Feb 6 Key Largo), Walt Disney World Marathon Weekend Jan 6-10 2027, Chips for Champions Mar 12 2027, State Equestrian Apr 2-3 2027 (World Equestrian Center, Ocala), State Tennis Apr 23-24 2027. Also unlisted anywhere: (a) Family Connections Webinar, monthly virtual series for Special Olympics families, 6:00 PM on Jan 7, Feb 4, Mar 4 2027 (first Thursday) via Zoom, registration https://sofl-org.zoom.us/webinar/register/WN_ZAvGrjr6ROqVvADuK0LLoQ; (b) Broward County Summer Games Exhibition Mar 6 2027, 8 AM-3 PM, Cardinal Gibbons HS, 4900 NE 47th St, Fort Lauderdale; (c) Delray Beach Court of Dreams Apr 2-3 2027, Delray Beach Tennis Center. Local copy of the parsed page: dl_r4ne/ev.html in the scratchpad.
- _Researcher notes (r4_nts.json):_ Source: timtebowfoundation.org/nts-2027 embeds an Elfsight Google Maps widget (elfsight-app-497f8d4e-4a11-4b6e-9620-a14f80dce0e4); its data is loaded by Elfsight's platform.js from core.service.elfsight.com/p/boot/?w=<widget id> (1,494 worldwide markers). The same widget is on /nts-2026, /night-to-shine and /host-night-to-shine, all of which now show Feb 12, 2027; the map has no year field, so it is the foundation's current (2027) host map but may still carry hosts not yet removed from 2026 - nothing in the data distinguishes them. 89 Florida map entries -> 85 host events after merging Palatka (2 entries -> 1), Gainesville Westside/Grace at Fort Clarke (2 -> 1) and Jacksonville collaboration (3 -> 1). Minus 6 already live = 79 new rows (includes Idlewild, now confirmed with a Lutz address). Map gives only name + address: no times, no guest-registration links, no phone. Church pages were NOT opened (except Idlewild) to save budget - time/registration_url are null throughout. Flags for reviewer: City First Church Cape Coral may be the same event as live Grace Church Cape Coral; Jacksonville 2027 venue unconfirmed; Gainesville venue assumed Westside. Foundation page states Night to Shine is 'complimentary' and 'open to anyone living with disabilities, ages 14 and older'.
