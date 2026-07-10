#!/usr/bin/env bash
#
# run_tests.sh — Install dependencies, clean old reports, run the Mocha suite,
#                and print the path to the generated Mochawesome HTML report.
#
set -euo pipefail

# Resolve the project root so this script works from any working directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

cd "${PROJECT_ROOT}"

echo "==> Installing dependencies..."
npm install

echo "==> Cleaning previous test reports..."
rm -rf mochawesome-report

echo "==> Running test suite..."
npm test

echo ""
echo "========================================="
echo "  All tests passed successfully!"
echo "  HTML report: mochawesome-report/mochawesome.html"
echo "========================================="
