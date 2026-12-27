/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

const config = {
    config: {
        mixins: {
            'Magento_Catalog/js/price-box': {
                'Infrangible_CatalogProductQty/js/price-box-mixin': true
            },
            'Magento_ConfigurableProduct/js/configurable': {
                'Infrangible_CatalogProductQty/js/configurable-mixin': true
            },
            'Magento_Swatches/js/swatch-renderer': {
                'Infrangible_CatalogProductQty/js/swatch-renderer-mixin': true
            },
            'Amasty_Conf/js/swatch-renderer': {
                'Infrangible_CatalogProductQty/js/swatch-renderer-mixin': true
            }
        }
    }
};
