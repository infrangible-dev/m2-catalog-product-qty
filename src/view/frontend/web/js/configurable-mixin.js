/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

define([
    'jquery',
    'underscore',
    'Infrangible_CatalogProductQty/js/qty'
], function ($, _, qtyHelper) {
    'use strict';

    /**
     * The configuration of the configurable product.
     *
     * @typedef {Object} ConfigurableConfig
     * @property {Object} optionPrices the prices by the ID of the variant
     */

    /**
     * Returns the prices of the variants.
     *
     * @param {ConfigurableConfig} spConfig
     *
     * @return {Object}
     */
    function getOptionPrices(spConfig) {
        return spConfig.optionPrices;
    }

    return function (widget) {
        $.widget('mage.configurable', widget, {
            /**
             * Uses the tier price of the selected variant.
             *
             * @param {Object} config
             *
             * @return {Object}
             * @private
             */
            _calculatePrice: function (config) {
                const optionPrices = getOptionPrices(this.options.spConfig),
                    productId = _.first(config.allowedProducts || []),
                    prices = optionPrices[productId];

                let result;

                if (!prices) {
                    return this._super(config);
                }

                optionPrices[productId] = qtyHelper.applyTierPrice(prices, qtyHelper.getQty(this.options.qtyInfo));
                result = this._super(config);
                optionPrices[productId] = prices;

                return result;
            }
        });

        return $.mage.configurable;
    };
});
