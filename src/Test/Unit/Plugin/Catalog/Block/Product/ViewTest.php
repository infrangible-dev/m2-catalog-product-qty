<?php

declare(strict_types=1);

/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

namespace Infrangible\CatalogProductQty\Test\Unit\Plugin\Catalog\Block\Product;

use FeWeDev\Base\Json;
use Infrangible\CatalogProductQty\Plugin\Catalog\Block\Product\View;
use Infrangible\Core\Helper\Stores;
use Magento\Catalog\Block\Product\View as Subject;
use PHPUnit\Framework\TestCase;

/**
 * Tests the setting in the configuration of the price box.
 */
class ViewTest extends TestCase
{
    /**
     * The setting is added to the configuration, which stays unchanged otherwise.
     *
     * @return void
     */
    public function testSetting(): void
    {
        $this->assertSame('{"productId":7,"showUnitPriceHint":true}', $this->getJsonConfig(true));
        $this->assertSame('{"productId":7,"showUnitPriceHint":false}', $this->getJsonConfig(false));
    }

    /**
     * Returns the configuration with the setting.
     *
     * @param bool $isHintShown
     *
     * @return string
     */
    private function getJsonConfig(bool $isHintShown): string
    {
        $storeHelper = $this->createStub(Stores::class);
        $storeHelper->method('getStoreConfigFlag')->willReturn($isHintShown);

        $plugin = new View(new Json(), $storeHelper);

        return $plugin->afterGetJsonConfig($this->createStub(Subject::class), '{"productId":7}');
    }
}
