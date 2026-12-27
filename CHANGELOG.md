# Changelog

## 2.0.0

### Breaking changes

- Requires Magento 2.4.6 or newer and PHP 8.1 or newer. Older versions of Magento and PHP 7.1 to 8.0 are no longer
  supported; use version 1.x for these.
- Requires `infrangible/m2-foundation` 3.0 and `infrangible/m2-core` 5.0.
- The price box calculates the prices of one piece like in Magento, and only shows the totals. Scripts that read
  `unitPrice` or `unitAmount` from its prices have to use `finalPrice`, which is the price of one piece now.
- The plugin for the configuration of configurable products is removed.
- The text `QtyItem` is replaced by `%1 / item`, with the price as `%1`.
- The unit price is not shown for bundles and grouped products anymore.

### Fixed

- Without `infrangible/m2-select2`, which `composer.json` did not require, the prices of the product page did not react
  to the quantity, options and variants at all. The module is not needed anymore.
- The old price of a special offer was not multiplied, so it could be lower than the current price.
- The unit price did not contain the tier price and the selected options.
- The tier prices of the variants of configurable products were not used.
- An empty quantity showed a price of 0.
- The hint at the quantity field was missing for products without options.
- The tier price of a preselected quantity was not shown before the quantity was changed.
- The permission of the configuration was missing, so it could not be given to restricted administrators.
- `composer.json` did not require `fewedev/base`, `infrangible/m2-core` and the used Magento modules.

### Added

- Hints in the configuration.
- Translations into 24 languages and regions.
- Unit tests.
