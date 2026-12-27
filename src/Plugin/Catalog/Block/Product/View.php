<?php

declare(strict_types=1);

/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

namespace Infrangible\CatalogProductQty\Plugin\Catalog\Block\Product;

use FeWeDev\Base\Json;
use Infrangible\Core\Helper\Stores;
use Magento\Catalog\Block\Product\View as Subject;

/**
 * Tells the price box of the product page if the hint with the unit price is shown.
 */
class View
{
    /**
     * @param Json $json
     * @param Stores $storeHelper
     */
    public function __construct(protected Json $json, protected Stores $storeHelper)
    {
    }

    /**
     * Adds the setting to the configuration of the price box.
     *
     * @param Subject $subject
     * @param string $result
     *
     * @return string
     * @noinspection PhpUnusedParameterInspection
     */
    public function afterGetJsonConfig(Subject $subject, string $result): string
    {
        $config = $this->json->decode($result);

        if (! is_array($config)) {
            return $result;
        }

        $config['showUnitPriceHint'] = $this->storeHelper->getStoreConfigFlag(
            'infrangible_catalogproductqty/product_view/show_unit_price_hint'
        );

        return $this->json->encode($config) ?? $result;
    }
}
