# ShopDemo Test Automation Framework

## Overview

This project is a UI test automation framework for a sample e-commerce application (**SauceDemo**) covering functional, responsive, and negative testing scenarios.

The goal is to demonstrate:

* Test strategy design
* Automation architecture
* Cross-device testing approach
* CI/CD integration
* Reporting & debugging capabilities

---

## Tech Stack

* JavaScript
* Playwright
* Allure
* GitHub Actions (CI/CD)

---

## Test Coverage

### Functional Tests

* Login flow
* Product listing
* Add to cart
* Cart validation

### UI / Responsive Tests

* 360px (Android)
* 414px (iPhone)
* 768px (Tablet)

### Negative Tests

* Network offline simulation

---

## How to Run

### Install dependencies

```bash id="run1"
npm install
```

### Run tests

```bash id="run2"
npx playwright test
```

### Generate report

```bash id="run3"
npx allure generate ./allure-results --clean
npx allure open
```

---

## Reporting

* Screenshots on failure enabled
* Trace enabled on failure
* Allure HTML report used for visualization

---

## Test Environment

* Browser: Chromium
* Execution: Headless (CI) / Headed (local)
* Mobile simulation via viewport

---

## Notes

* Real devices not required (viewport-based mobile testing)
* API layer excluded intentionally for scope reduction
* Focus is on core user journey coverage

---