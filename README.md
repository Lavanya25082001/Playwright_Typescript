**Project**: PlaywrightTS — Playwright tests for practice-test-login

- **Tests:**: contains positive and negative login tests using a page object.
- **Fixture data:**: [Data/loginData.json](Data/loginData.json)
- **Page object:**: [pages/LoginPage.ts](pages/LoginPage.ts)
- **Tests file:**: [tests/login.spec.ts](tests/login.spec.ts)
- **Fixtures:**: [fixtures/testFixtures.ts](fixtures/testFixtures.ts)
- **Utils:**: [utils/commonUtils.ts](utils/commonUtils.ts)
- **Config:**: [playwright.config.ts](playwright.config.ts)

**Requirements**:
- Node.js 16+ and npm
- Playwright devDependencies (installed via `npm install`)
- Java (JRE/JDK) only if you want to generate Allure HTML reports locally — see "Allure reports" below.

**Install**:

```bash
npm install
npx playwright install --with-deps
```

**Run tests**:

```bash
npx playwright test
# or headed
npx playwright test --headed
```

**Allure reports**:
- Test results are written to `allure-results` by the configured reporter.
- Generating the Allure HTML report requires Java on the host. To generate and open the report locally:

```bash
# generate (requires java)
npx allure generate allure-results --clean -o allure-report
# open
npx allure open allure-report
```

- If you don't want to install Java, generate reports via Docker instead:

```bash
docker run --rm -v %cd%/allure-results:/app/allure-results -v %cd%/allure-report:/app/allure-report frankescobar/allure-docker-service allure generate --clean -o /app/allure-report
```

**Notes & tips**:
- Test data is loaded from the `Data/loginData.json` fixture — update that file to change credentials.
- Utilities for common assertions live in `utils/commonUtils.ts`.
- If Windows blocks deleting `test-results`, close Explorer/OneDrive or pause OneDrive sync.
- Playwright will recreate `test-results` and `allure-results` on run.

If you want, I can run the tests and generate the Allure report here (I will install Java first if you approve). 
