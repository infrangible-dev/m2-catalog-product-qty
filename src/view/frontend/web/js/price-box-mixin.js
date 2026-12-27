/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

define([
    'jquery',
    'underscore',
    'Magento_Catalog/js/price-utils',
    'mage/template',
    'mage/translate',
    'Infrangible_CatalogProductQty/js/qty'
], function ($, _, priceUtils, mageTemplate, $t, qtyHelper) {
    'use strict';

    /**
     * The configuration of the price box.
     *
     * @typedef {Object} PriceBoxConfig
     * @property {Object} [priceFormat]
     * @property {Boolean} [showUnitPriceHint] set by the module, only for the price of the product page
     */

    return function (widget) {
        $.widget('mage.priceBox', widget, {
            /**
             * Shows the tier price of a preselected quantity.
             *
             * @private
             */
            _init: function () {
                this._super();

                if (this._getProductQty() > 1) {
                    this.updateProductTierPrice();
                }
            },

            /**
             * The box of the unit price only contains the unit price, which is calculated like the final price.
             *
             * @private
             */
            _setDefaultsFromDataSet: function () {
                const prices = this._super() || this.options.prices;

                if (prices.unitPrice && !prices.finalPrice) {
                    prices.finalPrice = { amount: prices.unitPrice.amount };
                    prices.basePrice = { amount: (prices.baseUnitPrice || prices.unitPrice).amount };
                }
            },

            /**
             * Magento calculates and shows the prices of one piece, this shows the total of the quantity.
             */
            reloadPrice: function () {
                const priceConfig = this._getPriceConfig(),
                    prices = this.cache.displayPrices || {},
                    qty = this._getProductQty();

                this._super();

                _.each(['finalPrice', 'basePrice', 'oldPrice', 'baseOldPrice'], function (code) {
                    if (prices[code] && prices[code].final !== undefined) {
                        const fixed = this._getFixedAmount(code);

                        this._showPrice(code, (prices[code].final - fixed) * qty + fixed);
                    }
                }, this);

                _.each({ unitPrice: 'finalPrice', baseUnitPrice: 'basePrice' }, function (code, unitCode) {
                    if (prices[code] && prices[code].final !== undefined) {
                        this._showPrice(unitCode, prices[code].final - this._getFixedAmount(code));
                    }
                }, this);

                if (priceConfig.showUnitPriceHint && prices.finalPrice &&
                    $('[data-price-type="finalPrice"]', this.element).length > 0) {
                    this._showUnitPriceHint(prices.finalPrice.final - this._getFixedAmount('finalPrice'), qty);
                }
            },

            /**
             * Returns the configuration of the price box, which is empty for prices of other products.
             *
             * @return {PriceBoxConfig}
             * @private
             */
            _getPriceConfig: function () {
                return this.options.priceConfig || {};
            },

            /**
             * Returns the quantity of the product; other products of the page, for example related ones, have none.
             *
             * @return {Number}
             * @private
             */
            _getProductQty: function () {
                const field = $(this.qtyInfo),
                    productId = field.closest('form').find('input[name="product"]').val();

                return String(productId) === String(this.options.productId) ? qtyHelper.getQty(field) : 1;
            },

            /**
             * Returns the sum of the options that do not depend on the quantity of the product. Options with a quantity
             * of their own have the price of one piece in "orgAmount".
             *
             * @param {String} code
             *
             * @return {Number}
             * @private
             */
            _getFixedAmount: function (code) {
                return _.reduce(this.cache.additionalPriceObject || {}, function (sum, prices, key) {
                    const price = prices && prices[code];

                    return key !== 'prices' && price && price.orgAmount ? sum + price.amount : sum;
                }, 0);
            },

            /**
             * Formats a price.
             *
             * @param {Number} amount
             *
             * @return {String}
             * @private
             */
            _formatPrice: function (amount) {
                return priceUtils.formatPriceLocale(amount, this._getPriceConfig().priceFormat || {}, undefined);
            },

            /**
             * Shows a price in the box.
             *
             * @param {String} code
             * @param {Number} amount
             * @private
             */
            _showPrice: function (code, amount) {
                $('[data-price-type="' + code + '"]', this.element).html(
                    mageTemplate(this.options.priceTemplate, {
                        data: {
                            amount: amount,
                            final: amount,
                            formatted: this._formatPrice(amount)
                        }
                    })
                );
            },

            /**
             * Shows the unit price next to the quantity field, if there is more than one piece.
             *
             * @param {Number} amount
             * @param {Number} qty
             * @private
             */
            _showUnitPriceHint: function (amount, qty) {
                const field = $(this.qtyInfo).closest('.field.qty'),
                    text = $t('%1 / item').replace('%1', this._formatPrice(amount)),
                    // the selected quantity of a drop-down that uses Select2
                    selected = field.find('.select2-selection__rendered');

                field.find('.unit-price-hint').remove();

                if (qty <= 1) {
                    return;
                }

                field.find('select')
                    .attr('data-unit-price-value', amount)
                    .attr('data-unit-price-formatted', this._formatPrice(amount));

                if (selected.length > 0) {
                    selected.text(selected.attr('title') + ' (' + text + ')');
                } else {
                    field.append($('<span>', {
                        class: 'unit-price-hint',
                        text: text
                    }));
                }
            }
        });

        return $.mage.priceBox;
    };
});
