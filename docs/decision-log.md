# Decision log

## 1. Shared privacy policy — settled

1. **Context:** The owner requested a privacy page for this website and future app store submissions.
2. **Considerations:** A shared policy has one maintainable URL, but still needs accurate descriptions of each applicable data practice. Separate sections per app offer greater specificity but require more maintenance. Website-only coverage does not meet the requested app scope.
3. **Options:** A shared website and app policy without individual app names; a shared policy with separate app sections; a website-only policy with app policies added later.
4. **Recommendation:** Initially recommend separate app sections for specificity. A shared policy can cover the requested scope when its statements accurately cover the relevant services.
5. **Decision:** The owner selected one shared policy, explicitly asked to omit individual app names, and supplied Sylvan Loves and info@sylvanloves.nl as controller and contact. Status: **settled**.

## 2. Research and implementation plan — settled

1. **Context:** The policy must fit the existing website and describe actual processing rather than presumed app behavior.
2. **Considerations:** The website source establishes some processing, but not hosting configuration, retention practices or app behavior. Store requirements also need checking against current official sources.
3. **Options:** Investigate the existing project and current requirements, clarify missing facts, then implement and verify; write generic content immediately, at the risk of inaccurate statements.
4. **Recommendation:** Investigate and clarify before finalizing policy content.
5. **Decision:** The owner explicitly approved the research, clarification, implementation, linking and verification plan. Status: **settled**.

## 3. Processing details — open

1. **Context:** Research found a Formspree contact integration and next-themes local preference storage. No analytics or advertising integration was found in the inspected website source.
2. **Considerations:** Source code does not establish production hosting, provider regions, retention periods, or app data practices. Google Play requires the listed developer or app name in the policy; the owner requested omission of app names.
3. **Options:** Obtain the missing operational facts from the owner; inspect additional app repositories if identified and authorized. Treating unknown practices as absent would not be supported by evidence.
4. **Recommendation:** Ask for app processing, providers, hosting, retention, deletion procedures and confirmation of the store developer name before writing those statements.
5. **Decision:** Questions sent to the owner; awaiting answers. Status: **open**.

## 4. Current processing and retention — settled; supersedes decision 3

1. **Context:** The policy could not describe app behavior, production hosting or retention based only on the website source.
2. **Considerations:** The owner states that the apps are in phase one, have no accounts or login, and keep data and photos on the user's phone without currently collecting personal information. The website is hosted on Vercel. The website contact form separately processes personal information via Formspree; local photos can themselves contain personal information. Exact hosting log retention, email provider and transfer arrangements were not supplied and are not represented as independently verified.
3. **Options:** For correspondence, retain for up to twelve months after handling (clear limit but requires operational deletion), up to three months (less storage but less follow-up history), or only as long as needed for handling (flexible but determined by the enquiry and necessary follow-up). For app scope, describe the current phase rather than speculate about unfinished features.
4. **Recommendation:** Initially recommend a twelve-month correspondence limit for specificity. Describe actual current app behavior, distinguish website contact processing, and explain local deletion and possible operating-system backups.
5. **Decision:** The owner selected retention for as long as needed for handling and confirmed Vercel hosting and Sylvan Loves as the store developer name. Implement the shared policy for the stated current phase using existing English site copy conventions and components. Status: **settled**.

## 5. Push privacy policy to GitHub — settled

1. **Context:** The owner explicitly requested pushing the completed work to GitHub.
2. **Considerations:** The repository uses a main-only flow. After fetching origin, local main and origin/main have zero commits of divergence. Project instructions require a feature branch and review before integration into main. README already documents the user-visible addition. Production build, TypeScript, ESLint and HTTP checks passed; visual browser inspection was unavailable.
3. **Options:** Push the change on a feature branch for review, following the established instructions; directly push main, which would skip the required branch workflow.
4. **Recommendation:** Commit the four changed files on feature/privacy-policy and push that branch to origin.
5. **Decision:** The owner's current-turn push instruction authorizes the GitHub push; use the required feature branch workflow. Status: **settled**.
