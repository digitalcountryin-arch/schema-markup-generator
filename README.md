# schema-markup-generator

[![Tests](https://github.com/digitalcountryin-arch/schema-markup-generator/actions/workflows/tests.yml/badge.svg)](https://github.com/digitalcountryin-arch/schema-markup-generator/actions/workflows/tests.yml)

Generate JSON-LD for Organization, LocalBusiness, Product, Service and Article.

## Status
Early experimental prototype by Digital Country.

## Usage
Import generateSchema from schema.mjs. Basic required-field validation only; not a full schema validator.

## Tests
Run `node test.mjs` from the repository root.

## Contributing
Submit reproducible issues and tested pull requests. Never include client data or secrets.

## License
See LICENSE.

## Browser preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open http://127.0.0.1:8000. Supports nine types, including FAQPage, BreadcrumbList, Event and Course. Basic validation does not establish rich-result eligibility.
