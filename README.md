
# CivilCalc India

A free, open-source civil engineering toolkit for students,
engineers, quantity surveyors and construction professionals.

## Live Application

https://civilcalclabs.github.io/civilcalc-india/

## Features

- Construction material estimation
- Concrete volume calculations
- Steel weight calculations
- Brickwork estimation
- Excavation calculations
- Construction cost estimation
- Engineering unit conversions
- Calculator search and category filters
- Dark mode
- Local calculation history
- CSV export
- Responsive web interface

## Language support

English is the default. Select తెలుగు (Telugu) using the language selector to translate calculator names, labels and instructions. The choice is saved in your browser when local storage is available. Search works with both English and Telugu calculator names. Formulas, result units and CSV data remain unchanged.

To verify translation coverage and language preferences, run `node tests/i18n.test.cjs` from the repository root.

## Getting Started

Open the live application in your web browser.
No installation or account is required.

Select a calculator, enter your measurements and
click Calculate.

## Technology

- HTML5
- CSS3
- JavaScript
- GitHub Pages

## Project Goals

CivilCalc India aims to make everyday engineering
calculations accessible, transparent and free.

## Contributing

Contributions are welcome from engineers, students,
developers and educators.

You can help by:

- Reporting bugs
- Verifying engineering formulas
- Improving documentation
- Adding calculators
- Improving accessibility
- Suggesting new features

## Roadmap

- Additional engineering calculators
- Automated calculation tests
- Multilingual support
- Improved calculation reports
- More engineering reference material

## Disclaimer

This software is intended for educational purposes
and preliminary quantity estimation.

Results must be independently verified before use
in actual construction projects.

## Maintainer

CivilCalc Labs

## Testing

The project includes 18 automated calculator tests.

To run the tests locally, install Node.js and execute:

    node tests/calculators.test.cjs

### Latest Test Results

- Total test cases: 18
- Passed: 18
- Failed: 0
- Environment: Windows, Node.js v26.15.0
- Test date: December 9, 2026

GitHub Actions execution is currently blocked by
an account billing restriction.

These tests verify sample calculation outputs,
not comprehensive engineering safety.

## License

This project is licensed under the MIT License.
