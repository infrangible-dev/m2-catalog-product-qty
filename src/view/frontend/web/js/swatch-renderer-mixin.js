/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

define([
    'jquery',
    'Infrangible_CatalogProductQty/js/qty'
], function ($, qtyHelper) {
    'use strict';

    return function (widget) {
        $.widget('mage.SwatchRenderer', widget, {
            /**
             * Uses the tier price of the selected variant on the product page.
             *
             * @return {Object}
             * @private
             */
            _getNewPrices: function () {
                const prices = this._super();

                return this.inProductList ? prices :
                    qtyHelper.applyTierPrice(prices, qtyHelper.getQty(this.options.qtyInfo));
            },

            /**
             * Updates the price and shows or hides the old price, which depends on the tier price.
             *
             * @private
             */
            _onQtyChanged: function () {
                if (this.inProductList) {
                    this._super();
                } else {
                    this._UpdatePrice();
                }
            }
        });

        return $.mage.SwatchRenderer;
    };
});
