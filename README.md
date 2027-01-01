# Infrangible Catalog Product Qty

Shows the price on the product page as the total for the entered quantity. The price of one piece can be shown as well.

## Features

- All prices of the product are multiplied: the price with its options, the old price of a special offer and the
  price without tax.
- Tier prices apply as soon as the quantity is reached, also for the variants of configurable products.
- An empty or invalid quantity counts as one piece.

## Configuration

Stores > Configuration > Infrangible Solutions > Catalog Product Qty > Product View. Both settings are off by default
and can be different for each website and store view:

- **Show Unit Price**: shows the price of one piece with the selected options next to the price. It is not shown
  for bundles, which already show the price range of one piece, and for grouped products.
- **Show Unit Price Hint**: shows the price of one piece at the quantity field, if there is more than one piece.

## Good to know

- The totals are only shown on the product page; the cart is calculated by Magento.
- The price range of a bundle refers to one piece, the price of the selected products is the total.
- The module is made for Luma and themes that are based on it. For the Hyvä theme:
  [Infrangible Catalog Product Qty Hyvä](https://www.infrangible.dev/modules/catalog-product-qty-hyva).
- For other modules: price changes of the price box that contain `orgAmount` do not depend on the quantity of the
  product and are added to the total once.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer

## Installation

```bash
composer require infrangible/m2-catalog-product-qty
bin/magento module:enable Infrangible_CatalogProductQty
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

## License

Infrangible Catalog Product Qty is licensed under the MIT License - see the LICENSE file for details.
