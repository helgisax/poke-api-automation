# PokeAPI Test Automation Framework

A professional, production-ready API test automation framework built with **Node.js**, **Mocha**, **Chai**, and **Axios**. This repository demonstrates robust automated testing practices, including API client encapsulation, chained integration workflows, and comprehensive assertion patterns, using the public [PokeAPI]([https://pokeapi.co/](https://pokeapi.co/)) as a target.

## 🚀 Features

- **Centralized HTTP Client:** Configured via Axios with baseline URL, custom headers, and explicit timeouts.

- **Chained Request Workflows:** Dynamically extracts data from a primary resource response (e.g., a Pokemon's type) to execute dependent downstream assertions.

- **Deep Assertion Verification:** Validates complex JSON schema components, nested object structures, array characteristics, and regex patterns using Chai's BDD `expect` syntax.

- **Rich HTML Reporting:** Automatically generates isolated, stylized test execution reports using Mochawesome.

- **Isolated Run Environments:** Bundled with a secure Bash runner script ensuring clean workspace setups and proper directory execution context.

---

## 📂 Project Structure

```text

poke-api-automation/

├── package.json                 # Project manifest and dependency management

├── .gitignore                   # Version control exclusions (node_modules, reports)

├── scripts/

│   └── run_[tests.sh](http://tests.sh)             # Bash execution wrapper for automated runs

└── src/

    ├── client/

    │   └── apiClient.js         # Configured Axios instance (HTTP layer)

    └── tests/

        └── pokemonIntegration.spec.js # Integration test suite