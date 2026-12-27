<?php

declare(strict_types=1);

/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

namespace Infrangible\CatalogProductQty\Plugin\Catalog\Pricing\Render;

use Infrangible\CatalogProductQty\Block\Catalog\Pricing\Render\UnitPriceBox;
use Infrangible\Core\Helper\Block;
use Infrangible\Core\Helper\Stores;
use Magento\Catalog\Model\Product;
use Magento\Catalog\Pricing\Render\FinalPriceBox as Subject;
use Magento\Framework\Exception\LocalizedException;

/**
 * Shows the unit price next to the price on the product page.
 */
class FinalPriceBox
{
    /**
     * @param Stores $storeHelper
     * @param Block $blockHelper
     */
    public function __construct(protected Stores $storeHelper, protected Block $blockHelper)
    {
    }

    /**
     * Adds the unit price behind the price.
     *
     * @param Subject $subject
     * @param string $html
     *
     * @return string
     * @throws LocalizedException
     */
    public function afterToHtml(Subject $subject, string $html): string
    {
        $product = $subject->getSaleableItem();

        // grouped products have a quantity for each of their products, bundles show the price range of one piece
        if ($html === '' || $subject->getData('zone') !== 'item_view' ||
            $subject->getData('price_type_code') !== 'final_price' ||
            ($product instanceof Product && in_array($product->getTypeId(), ['bundle', 'grouped'], true)) ||
            ! $this->storeHelper->getStoreConfigFlag('infrangible_catalogproductqty/product_view/show_unit_price')) {
            return $html;
        }

        return $html . $this->blockHelper->renderLayoutTemplateExtendedBlock(
            $subject->getLayout(),
            UnitPriceBox::class,
            'Infrangible_CatalogProductQty::product/price/unit_price.phtml',
            [],
            [
                'rendererPool' => $subject->getRendererPool(),
                'price'        => $product->getPriceInfo()->getPrice('final_price'),
                'saleableItem' => $product
            ]
        );
    }
}
