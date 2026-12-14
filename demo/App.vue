<template>
    <div class="demo">
        <header class="demo-header">
            <h1 class="demo-header__title">zero-tooltip playground</h1>
            <p class="demo-header__intro">Manual test cases for the <code>v-tooltip</code> directive. Each card says what to try and what to check.</p>

            <nav class="demo-toc">
                <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" class="demo-toc__link">
                    {{ section.title }}
                </a>
            </nav>
        </header>

        <main class="demo-main">
            <!-- 1. Arrow color -->
            <section id="arrow-color" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">01</span> Arrow color</h2>
                <p class="demo-card__lead">Always-on tooltips. The first uses the default <code>#495057</code>. The others pass any CSS color through <code>arrowColor</code>.</p>

                <div class="demo-stage demo-stage--arrows">
                    <button class="demo-btn" v-tooltip="{
                        content: 'Default',
                        defaultPosition: 'top',
                        alwaysOn: true,
                    }">Default</button>

                    <button class="demo-btn" v-tooltip="{
                        content: 'left',
                        arrowColor: '#e11d48',
                        defaultPosition: 'left',
                        alwaysOn: true,
                    }">left</button>

                    <button class="demo-btn" v-tooltip="{
                        content: 'top',
                        arrowColor: 'rgb(37, 99, 235)',
                        defaultPosition: 'top',
                        alwaysOn: true,
                    }">top</button>

                    <button class="demo-btn" v-tooltip="{
                        content: 'right',
                        arrowColor: 'green',
                        defaultPosition: 'right',
                        alwaysOn: true,
                    }">right</button>

                    <button class="demo-btn" v-tooltip="{
                        content: 'bottom',
                        arrowColor: 'var(--demo-arrow)',
                        defaultPosition: 'bottom',
                        alwaysOn: true,
                    }">bottom</button>
                </div>
            </section>

            <!-- 2. Viewport edges -->
            <section id="viewport-edges" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">02</span> Viewport edges</h2>
                <p class="demo-card__lead">The four buttons pinned to the corners of the window ask for a side that has no room.</p>

                <ul class="demo-checks">
                    <li>Hover each corner button: the tooltip must flip to the side named in its text.</li>
                    <li><b>Trying top</b> (top-left) → bottom right · <b>Trying right</b> (top-right) → bottom left</li>
                    <li><b>Trying left</b> (bottom-left) → top right · <b>Trying bottom</b> (bottom-right) → top left</li>
                </ul>
            </section>

            <!-- 3. Show / hide delay -->
            <section id="delays" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">03</span> Show / hide delay</h2>
                <p class="demo-card__lead"><code>hideDelay: 1000</code> keeps the first tooltip open for a second; <code>showDelay: 500</code> holds the second one back.</p>

                <ul class="demo-checks">
                    <li>Move quickly from one button to the other: both tooltips can be visible at once.</li>
                    <li>Move into the hide-delay tooltip and select its text: it must stay open.</li>
                </ul>

                <div class="demo-stage demo-row">
                    <button class="demo-btn" v-tooltip="{
                        content: 'First tooltip',
                        hideDelay: 1000,
                    }">Hide delay</button>

                    <button class="demo-btn" v-tooltip="{
                        content: 'Second tooltip',
                        showDelay: 500,
                    }">Show delay</button>
                </div>
            </section>

            <!-- 4. Always on -->
            <section id="always-on" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">04</span> Always on</h2>
                <p class="demo-card__lead">Tooltips that stay open without hover, plus ones whose <code>alwaysOn</code> flips on a timer.</p>

                <ul class="demo-checks">
                    <li>Several always-on tooltips are shown at once and follow their buttons when the window is resized.</li>
                    <li>Scroll the page down and sideways, then toggle the block: the tooltips must mount at the right spot.</li>
                    <li>Hover still works on the timed buttons as described on each one.</li>
                </ul>

                <button class="demo-btn demo-btn--ghost" @click="showAlwaysOnBlock = !showAlwaysOnBlock">
                    {{ showAlwaysOnBlock ? 'Hide' : 'Show' }} block
                </button>

                <div v-if="showAlwaysOnBlock" class="demo-stage demo-stack">
                    <div>
                        <button class="demo-btn" v-tooltip="{
                            content: 'I am always visible 1',
                            defaultPosition: 'left',
                            alwaysOn: true,
                        }">Always on (asks for left)</button>
                    </div>

                    <!-- 2000px wide on purpose: makes the page scroll sideways for the scroll-offset-X case -->
                    <div class="demo-wide-track">
                        <span class="demo-wide-track__label">2000px wide track, scroll the page sideways →</span>

                        <button class="demo-btn" v-tooltip="{
                            content: 'I am always visible 2',
                            defaultPosition: 'left',
                            alwaysOn: true,
                        }">Always on</button>
                    </div>

                    <div class="demo-row demo-row--spaced">
                        <button class="demo-btn" v-tooltip="{
                            content: 'I am sometimes visible 3',
                            alwaysOn: everyThreeSeconds,
                        }">Every 3 s · no hover while hidden</button>

                        <button class="demo-btn" v-tooltip="{
                            show: true,
                            content: 'I am sometimes visible 4',
                            alwaysOn: everyThreeSeconds,
                        }">Every 3 s · hover works while hidden</button>

                        <button class="demo-btn" v-tooltip="{
                            content: 'I am sometimes visible 5',
                            alwaysOn: erratic,
                        }">Erratic toggling</button>
                    </div>
                </div>
            </section>

            <!-- 5. Inside an overlay -->
            <section id="overlay" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">05</span> Inside an overlay (z-index)</h2>
                <p class="demo-card__lead">Tooltips on buttons inside a PrimeVue Popover, which animates in. Both use <code>zIndex: 1002</code>.</p>

                <ul class="demo-checks">
                    <li>Hover the green button: the tooltip appears above the overlay, positioned after the enter animation.</li>
                    <li>The always-on tooltip shows as soon as the overlay opens.</li>
                </ul>

                <div class="demo-stage">
                    <button type="button" class="demo-btn demo-btn--primary" @click="togglePopover">
                        Open overlay
                    </button>
                </div>

                <Popover ref="popover">
                    <div class="demo-row">
                        <button class="demo-btn demo-btn--accent" v-tooltip="{
                            content: 'Default tooltip config',
                            zIndex: 1002,
                        }">Default tooltip behavior</button>

                        <button class="demo-btn" v-tooltip="{
                            content: 'I am always visible',
                            defaultPosition: 'right',
                            alwaysOn: true,
                            zIndex: 1002,
                        }">Always on</button>
                    </div>
                </Popover>
            </section>

            <!-- 6. Hide on scroll -->
            <section id="hide-on-scroll" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">06</span> Hide on scroll</h2>
                <p class="demo-card__lead">Hover a button, then scroll the page with the wheel.</p>

                <ul class="demo-checks">
                    <li>The tooltip hides as soon as the page scrolls, also during a show delay or a hide delay.</li>
                </ul>

                <div class="demo-stage demo-scroll-area">
                    <div class="demo-row">
                        <button class="demo-btn" v-tooltip="{
                            content: 'Hide on scroll',
                        }">Plain</button>

                        <button class="demo-btn" v-tooltip="{
                            content: 'Hide on scroll',
                            showDelay: 500,
                        }">With show delay</button>

                        <button class="demo-btn" v-tooltip="{
                            content: 'Hide on scroll',
                            hideDelay: 1000,
                        }">With hide delay</button>
                    </div>
                </div>
            </section>

            <!-- 7. Empty content -->
            <section id="empty-content" class="demo-card">
                <h2 class="demo-card__title"><span class="demo-card__index">07</span> Empty content</h2>
                <p class="demo-card__lead">Starts with <code>content: undefined</code> and <code>show: true</code>; real text arrives after 2 seconds.</p>

                <ul class="demo-checks">
                    <li>Before the text arrives the console warns "Tooltip text is empty" and no empty tooltip shows.</li>
                    <li>After 2 s, hovering shows "New tooltip text".</li>
                </ul>

                <div class="demo-stage">
                    <button class="demo-btn" v-tooltip="emptyContentConfig">
                        Empty at first (warns until text arrives)
                    </button>
                </div>
            </section>
        </main>

        <!-- Fixed corner buttons used by section 02 -->
        <button class="demo-btn demo-corner demo-corner--top-left" v-tooltip="{
            content: 'Bottom right',
            defaultPosition: 'top',
        }">Trying top</button>

        <button class="demo-btn demo-corner demo-corner--top-right" v-tooltip="{
            content: 'Bottom left',
            defaultPosition: 'right',
        }">Trying right</button>

        <button class="demo-btn demo-corner demo-corner--bottom-left" v-tooltip="{
            content: 'Top right',
            defaultPosition: 'left',
        }">Trying left</button>

        <button class="demo-btn demo-corner demo-corner--bottom-right" v-tooltip="{
            content: 'Top left',
            defaultPosition: 'bottom',
        }">Trying bottom</button>
    </div>
</template>

<script setup lang="ts">
    import { ref, onMounted, onBeforeUnmount } from 'vue';
    import Popover from 'primevue/popover';

    const sections = [
        { id: 'arrow-color', title: 'Arrow color' },
        { id: 'viewport-edges', title: 'Viewport edges' },
        { id: 'delays', title: 'Delays' },
        { id: 'always-on', title: 'Always on' },
        { id: 'overlay', title: 'Overlay' },
        { id: 'hide-on-scroll', title: 'Hide on scroll' },
        { id: 'empty-content', title: 'Empty content' },
    ];

    // 04 · Always on
    const showAlwaysOnBlock = ref(true);
    const everyThreeSeconds = ref(false);
    const erratic = ref(false);

    // 05 · Overlay
    const popover = ref<{ toggle: (event: Event) => void } | null>(null);
    const togglePopover = (event: Event) => popover.value?.toggle(event);

    // 07 · Empty content
    const emptyContentConfig = ref<{ content?: string, show: boolean }>({
        content: undefined,
        show: true,
    });

    const timers: number[] = [];

    onMounted(() => {
        timers.push(window.setInterval(() => everyThreeSeconds.value = !everyThreeSeconds.value, 3000));

        // Three clashing intervals on purpose: stress-tests fast, irregular toggling
        for (const ms of [1000, 400, 2000]) {
            timers.push(window.setInterval(() => erratic.value = !erratic.value, ms));
        }

        timers.push(window.setTimeout(() => emptyContentConfig.value.content = 'New tooltip text', 2000));
    });

    onBeforeUnmount(() => timers.forEach((id) => clearTimeout(id)));
</script>

<style>
    :root {
        --demo-arrow: #7c3aed;
        --demo-bg: #f5f6f8;
        --demo-surface: #ffffff;
        --demo-border: #e5e7eb;
        --demo-text: #1f2937;
        --demo-muted: #6b7280;
        --demo-primary: #2563eb;
    }

    body {
        margin: 0;
        background: var(--demo-bg);
        color: var(--demo-text);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        line-height: 1.5;
    }

    /* Kept from the old demo: the tooltip text is a <p> and the library doesn't reset its margins */
    p {
        margin: 0;
        padding: 0;
    }

    code {
        padding: 0.1em 0.4em;
        border-radius: 4px;
        background: #eef0f3;
        font-size: 0.875em;
    }

    .demo {
        max-width: 960px;
        margin: 0 auto;
        padding: 56px 24px 96px;
    }

    /* Header */
    .demo-header {
        margin-bottom: 32px;
        text-align: center;
    }

    .demo-header__title {
        margin: 0 0 8px;
        font-size: 2rem;
        letter-spacing: -0.02em;
    }

    .demo-header__intro {
        margin: 0 0 20px;
        color: var(--demo-muted);
    }

    .demo-toc {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
    }

    .demo-toc__link {
        padding: 4px 12px;
        border: 1px solid var(--demo-border);
        border-radius: 999px;
        background: var(--demo-surface);
        color: var(--demo-text);
        font-size: 0.875rem;
        text-decoration: none;
    }

    .demo-toc__link:hover {
        border-color: var(--demo-primary);
        color: var(--demo-primary);
    }

    /* Cards */
    .demo-main {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    .demo-card {
        padding: 28px 32px;
        border: 1px solid var(--demo-border);
        border-radius: 12px;
        background: var(--demo-surface);
        box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
        scroll-margin-top: 24px;
    }

    .demo-card__title {
        display: flex;
        align-items: baseline;
        gap: 12px;
        margin: 0 0 6px;
        font-size: 1.25rem;
    }

    .demo-card__index {
        color: var(--demo-primary);
        font-size: 0.875rem;
        font-variant-numeric: tabular-nums;
    }

    .demo-card__lead {
        margin: 0 0 12px;
        color: var(--demo-muted);
    }

    .demo-checks {
        margin: 0 0 20px;
        padding-left: 20px;
        color: var(--demo-muted);
        font-size: 0.875rem;
    }

    .demo-checks li + li {
        margin-top: 2px;
    }

    /* Stages and layout helpers */
    .demo-stage {
        margin-top: 16px;
    }

    .demo-stage--arrows {
        display: flex;
        justify-content: center;
        gap: 88px;
        padding: 56px 0;
    }

    .demo-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
    }

    .demo-row--spaced {
        gap: 12px 24px;
        padding-top: 32px;
    }

    .demo-stack {
        display: flex;
        flex-direction: column;
        gap: 32px;
        padding-top: 32px;
    }

    .demo-wide-track {
        display: flex;
        align-items: center;
        gap: 24px;
        width: 2000px;
        padding: 40px 16px 16px 400px;
        border: 1px dashed #93c5fd;
        border-radius: 8px;
        background: #f8fbff;
        box-sizing: border-box;
    }

    .demo-wide-track__label {
        order: 2;
        color: var(--demo-muted);
        font-size: 0.75rem;
    }

    .demo-scroll-area {
        min-height: 420px;
        padding: 24px;
        border: 1px dashed #fca5a5;
        border-radius: 8px;
        background: #fffafa;
    }

    /* Buttons */
    .demo-btn {
        padding: 6px 14px;
        border: 1px solid #d1d5db;
        border-radius: 6px;
        background: var(--demo-surface);
        color: var(--demo-text);
        font: inherit;
        font-size: 0.875rem;
        cursor: pointer;
        transition: border-color 0.15s, background-color 0.15s;
    }

    .demo-btn:hover {
        border-color: #9ca3af;
        background: #f9fafb;
    }

    .demo-btn--primary {
        border-color: var(--demo-primary);
        background: var(--demo-primary);
        color: #ffffff;
    }

    .demo-btn--primary:hover {
        border-color: #1d4ed8;
        background: #1d4ed8;
    }

    .demo-btn--ghost {
        border-style: dashed;
    }

    .demo-btn--accent {
        padding: 10px 16px;
        border-color: #65a30d;
        background: #bef264;
    }

    .demo-btn--accent:hover {
        background: #a3e635;
    }

    /* Fixed corner buttons (section 02) */
    .demo-corner {
        position: fixed;
        z-index: 10;
    }

    .demo-corner--top-left { top: 0; left: 0; }
    .demo-corner--top-right { top: 0; right: 0; }
    .demo-corner--bottom-left { bottom: 0; left: 0; }
    .demo-corner--bottom-right { bottom: 0; right: 0; }
</style>
