<?php

declare(strict_types=1);

/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

namespace Infrangible\CatalogProductQty\Plugin\Framework\Pricing\Render;

use FeWeDev\Base\Variables;
use Magento\Framework\Escaper;
use Magento\Framework\Pricing\Render\Amount as Subject;

/**
 * Shows a caption behind a price, for example "per item".
 */
class Amount
{
    /**
     * @param Variables $variables
     * @param Escaper $escaper
     */
    public function __construct(protected Variables $variables, protected Escaper $escaper)
    {
    }

    /**
     * Prices with a caption have a content behind the price.
     *
     * @param Subject $subject
     * @param bool $result
     *
     * @return bool
     */
    public function afterHasAdjustmentsHtml(Subject $subject, bool $result): bool
    {
        return $result || $this->getCaption($subject) !== '';
    }

    /**
     * Adds the caption behind the price.
     *
     * @param Subject $subject
     * @param string $result
     *
     * @return string
     */
    public function afterGetAdjustmentsHtml(Subject $subject, string $result): string
    {
        $caption = $this->getCaption($subject);

        return $caption === '' ? $result : sprintf('%s<span class="price-caption">%s</span>', $result, $caption);
    }

    /**
     * Returns the escaped caption, which is empty for all other prices.
     *
     * @param Subject $subject
     *
     * @return string
     */
    private function getCaption(Subject $subject): string
    {
        return $this->escaper->escapeHtml(
            $this->variables->stringValueOrDefault($subject->getData('display_caption'))
        );
    }
}
