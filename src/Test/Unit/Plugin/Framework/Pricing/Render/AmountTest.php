<?php

declare(strict_types=1);

/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

namespace Infrangible\CatalogProductQty\Test\Unit\Plugin\Framework\Pricing\Render;

use FeWeDev\Base\Variables;
use Infrangible\CatalogProductQty\Plugin\Framework\Pricing\Render\Amount;
use Magento\Framework\Escaper;
use Magento\Framework\Pricing\Render\Amount as Subject;
use PHPUnit\Framework\TestCase;

/**
 * Tests the caption of prices.
 */
class AmountTest extends TestCase
{
    /**
     * The caption is added behind the price.
     *
     * @return void
     */
    public function testCaption(): void
    {
        $subject = $this->createSubject('per item');

        $this->assertTrue($this->createPlugin()->afterHasAdjustmentsHtml($subject, false));
        $this->assertSame(
            'tax<span class="price-caption">per item</span>',
            $this->createPlugin()->afterGetAdjustmentsHtml($subject, 'tax')
        );
    }

    /**
     * Prices without a caption stay unchanged.
     *
     * @return void
     */
    public function testNoCaption(): void
    {
        $subject = $this->createSubject(null);

        $this->assertFalse($this->createPlugin()->afterHasAdjustmentsHtml($subject, false));
        $this->assertTrue($this->createPlugin()->afterHasAdjustmentsHtml($subject, true));
        $this->assertSame('tax', $this->createPlugin()->afterGetAdjustmentsHtml($subject, 'tax'));
    }

    /**
     * Creates the plugin.
     *
     * @return Amount
     */
    private function createPlugin(): Amount
    {
        $escaper = $this->createStub(Escaper::class);
        $escaper->method('escapeHtml')->willReturnArgument(0);

        return new Amount(new Variables(), $escaper);
    }

    /**
     * Creates a price with a caption.
     *
     * @param string|null $caption
     *
     * @return Subject
     */
    private function createSubject(?string $caption): Subject
    {
        $subject = $this->createStub(Subject::class);
        $subject->method('getData')->willReturn($caption);

        return $subject;
    }
}
