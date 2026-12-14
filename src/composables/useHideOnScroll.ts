import type { ScrollContainers, ScrollContainer } from '@/types/scrollContainer'

export default function useHideOnScroll() {
    // Scroll listeners are kept per tooltip, so hiding one tooltip never removes another tooltip's listeners
    const scrollContainers: Record<string, ScrollContainers> = {}

    const handleHideOnScroll = (tooltipUuid: string, anchorElement: HTMLElement, hideOverlay: () => void) => {
        // Drop listeners from an earlier show of the same tooltip, so they are never registered twice
        removeHideOnScrollListeners(tooltipUuid)

        scrollContainers[tooltipUuid] = getScrollContainers(anchorElement)

        for (const scrollContainer of scrollContainers[tooltipUuid]) {
            scrollContainer.element.addEventListener(
                'scroll',
                () => {
                    hideOverlay()
                    removeHideOnScrollListeners(tooltipUuid)
                },
                { signal: scrollContainer.eventController.signal }
            )
        }
    }

    const getScrollContainers = (anchorElement: HTMLElement) => {
        const containers: ScrollContainers = []
        let currentElement: HTMLElement | null = anchorElement

        while (currentElement !== null && currentElement.tagName !== 'HTML') {
            if (currentElement.scrollHeight !== currentElement.clientHeight) {
                const computedStyle = window.getComputedStyle(currentElement)

                if (computedStyle.overflow === 'auto' || computedStyle.overflow === 'scroll') {
                    const scrollContainer: ScrollContainer = {
                        element: currentElement,
                        eventController: new AbortController()
                    }

                    containers.push(scrollContainer)
                }
            }

            currentElement = currentElement.parentElement
        }

        // Add window as a scroll container
        const scrollContainer: ScrollContainer = {
            element: window,
            eventController: new AbortController()
        }

        containers.push(scrollContainer)

        return containers
    }

    const removeHideOnScrollListeners = (tooltipUuid: string) => {
        for (const scrollContainer of scrollContainers[tooltipUuid] ?? []) {
            scrollContainer.eventController.abort()
        }

        delete scrollContainers[tooltipUuid]
    }

    return { handleHideOnScroll, removeHideOnScrollListeners }
}
