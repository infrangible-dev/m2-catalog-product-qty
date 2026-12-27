/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

define([
    'jquery'
], function ($) {
    'use strict';

    return {
        /**
         * Returns the entered quantity, or 1 if there is no field or no valid quantity in it.
         *
         * @param {String} selector
         *
         * @return {Number}
         */
        getQty: function (selector) {
            const qty = parseFloat($(selector).val());

            return qty > 0 ? qty : 1;
        },

        /**
         * Returns the prices of a variant with its tier price for the quantity.
         *
         * @param {Object} prices
         * @param {Number} qty
         *
         * @return {Object}
         */
        applyTierPrice: function (prices, qty) {
            const amount = prices && prices.finalPrice ? prices.finalPrice.amount : 0,
                tierAmount = (prices && prices.tierPrices || []).reduce(function (lowest, tierPrice) {
                    return qty >= tierPrice.qty ? Math.min(lowest, tierPrice.price) : lowest;
                }, amount),
                result = $.extend(true, {}, prices);

            if (tierAmount === amount) {
                return prices;
            }

            result.finalPrice.amount = tierAmount;

            if (result.basePrice) {
                // the tier prices of variants only have one amount, with or without tax
                result.basePrice.amount = result.basePrice.amount * tierAmount / amount;
            }

            return result;
        }
    };
});
