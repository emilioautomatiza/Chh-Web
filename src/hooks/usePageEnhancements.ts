import { useEffect } from "react";

type Cleanup = (() => void) | null;

function initHeroGrid(): Cleanup {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return null;

  const grid = hero.querySelector<HTMLElement>(".hero-grid");
  if (!grid) return null;

  const columns = 40;
  const rows = 40;
  const fragment = document.createDocumentFragment();
  const cells: HTMLSpanElement[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const cell = document.createElement("span");
      cell.className = "hero-grid-cell";
      cell.dataset.row = String(row);
      cell.dataset.col = String(col);
      fragment.appendChild(cell);
      cells.push(cell);
    }
  }

  grid.appendChild(fragment);

  const activeTimeouts = new Map<HTMLSpanElement, number>();
  let lastPoint: { row: number; col: number } | null = null;

  const scheduleClear = (cell: HTMLSpanElement): void => {
    const existing = activeTimeouts.get(cell);
    if (existing) window.clearTimeout(existing);
    const timeout = window.setTimeout(() => {
      cell.classList.remove("is-active");
      activeTimeouts.delete(cell);
    }, 1200);
    activeTimeouts.set(cell, timeout);
  };

  const activateCell = (row: number, col: number): void => {
    if (row < 0 || row >= rows || col < 0 || col >= columns) return;
    const index = row * columns + col;
    const cell = cells[index];
    if (!cell) return;
    cell.classList.add("is-active");
    scheduleClear(cell);
  };

  const drawLine = (fromRow: number, fromCol: number, toRow: number, toCol: number): void => {
    const deltaRow = toRow - fromRow;
    const deltaCol = toCol - fromCol;
    const steps = Math.max(Math.abs(deltaRow), Math.abs(deltaCol));

    if (steps === 0) {
      activateCell(fromRow, fromCol);
      return;
    }

    for (let step = 0; step <= steps; step += 1) {
      const row = Math.round(fromRow + (deltaRow * step) / steps);
      const col = Math.round(fromCol + (deltaCol * step) / steps);
      activateCell(row, col);
    }
  };

  const handlePointer = (event: PointerEvent): void => {
    const rect = hero.getBoundingClientRect();
    const relativeX = event.clientX - rect.left;
    const relativeY = event.clientY - rect.top;
    const col = Math.floor((relativeX / rect.width) * columns);
    const row = Math.floor((relativeY / rect.height) * rows);

    if (row < 0 || row >= rows || col < 0 || col >= columns) return;
    if (lastPoint && lastPoint.row === row && lastPoint.col === col) return;

    if (lastPoint) {
      drawLine(lastPoint.row, lastPoint.col, row, col);
    } else {
      activateCell(row, col);
    }

    lastPoint = { row, col };
  };

  const handleLeave = (): void => {
    lastPoint = null;
  };

  hero.addEventListener("pointermove", handlePointer);
  hero.addEventListener("pointerdown", handlePointer);
  hero.addEventListener("pointerenter", handlePointer);
  hero.addEventListener("pointerleave", handleLeave);

  return () => {
    hero.removeEventListener("pointermove", handlePointer);
    hero.removeEventListener("pointerdown", handlePointer);
    hero.removeEventListener("pointerenter", handlePointer);
    hero.removeEventListener("pointerleave", handleLeave);
    activeTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
  };
}

function initMetricsCarousel(): { recompute: () => void; cleanup: () => void } | null {
  const carousel = document.querySelector<HTMLElement>(".metrics-carousel");
  if (!carousel) return null;

  const track = carousel.querySelector<HTMLElement>(".metrics-track");
  const prevBtn = carousel.querySelector<HTMLButtonElement>(".metrics-control--prev");
  const nextBtn = carousel.querySelector<HTMLButtonElement>(".metrics-control--next");

  if (!track || !prevBtn || !nextBtn) return null;

  const originalSlides = Array.from(track.querySelectorAll<HTMLElement>(".metric-card"));
  if (originalSlides.length <= 1) {
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return null;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TRANSITION_VALUE = "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)";

  const totalSlides = originalSlides.length;
  let cardWidth = 0;
  let gap = 0;
  let stepSize = 0;
  let cardsPerView = 1;
  let currentIndex = 0;
  let isTransitioning = false;
  let isManuallyPaused = false;
  let autoPlayId: number | null = null;
  let resizeObserver: ResizeObserver | null = null;

  const computeMeasurements = (): void => {
    const style = window.getComputedStyle(track);
    const gapValue = parseFloat(style.columnGap || style.gap || "0");
    gap = Number.isNaN(gapValue) ? 0 : gapValue;
    const referenceSlide = track.querySelector<HTMLElement>(".metric-card:not(.metric-card-clone)");
    cardWidth = referenceSlide ? referenceSlide.getBoundingClientRect().width : 0;
    stepSize = cardWidth > 0 ? cardWidth + gap : 0;
  };

  const getCardsPerView = (): number => {
    const computed = window.getComputedStyle(carousel).getPropertyValue("--cards-per-view");
    const parsed = parseFloat(computed);
    if (Number.isNaN(parsed) || parsed <= 0) return 1;
    return Math.min(totalSlides, Math.round(parsed));
  };

  const jumpToIndex = (index: number, immediate: boolean): void => {
    if (stepSize <= 0) computeMeasurements();
    if (stepSize <= 0) return;

    const translateValue = -index * stepSize;
    if (immediate) {
      track.style.transition = "none";
      track.style.transform = `translateX(${translateValue}px)`;
      void track.offsetWidth;
      track.style.transition = TRANSITION_VALUE;
    } else {
      track.style.transition = TRANSITION_VALUE;
      track.style.transform = `translateX(${translateValue}px)`;
    }
  };

  const stopAuto = (): void => {
    if (autoPlayId !== null) {
      window.clearInterval(autoPlayId);
      autoPlayId = null;
    }
  };

  const goToNext = (): void => {
    if (isTransitioning) return;
    if (stepSize <= 0) computeMeasurements();
    if (stepSize <= 0) return;

    isTransitioning = true;
    currentIndex += 1;
    jumpToIndex(currentIndex, false);
  };

  const goToPrev = (): void => {
    if (isTransitioning) return;
    if (stepSize <= 0) computeMeasurements();
    if (stepSize <= 0) return;

    isTransitioning = true;
    currentIndex -= 1;
    jumpToIndex(currentIndex, false);
  };

  const startAuto = (): void => {
    if (isManuallyPaused || prefersReducedMotion.matches || autoPlayId !== null) return;
    if (stepSize <= 0) computeMeasurements();
    if (stepSize <= 0 || totalSlides <= cardsPerView) return;

    autoPlayId = window.setInterval(() => {
      if (!isTransitioning) goToNext();
    }, 5200);
  };

  const rebuildCarousel = (): void => {
    const wasPaused = isManuallyPaused;
    stopAuto();
    cardsPerView = getCardsPerView();

    const disableControls = totalSlides <= cardsPerView;
    prevBtn.disabled = disableControls;
    nextBtn.disabled = disableControls;

    track.innerHTML = "";
    const fragment = document.createDocumentFragment();
    const clonesToRender = Math.min(cardsPerView, totalSlides);

    for (let i = clonesToRender; i > 0; i -= 1) {
      const sourceIndex = (totalSlides - i) % totalSlides;
      const clone = originalSlides[sourceIndex].cloneNode(true) as HTMLElement;
      clone.classList.add("metric-card-clone");
      clone.setAttribute("aria-hidden", "true");
      clone.removeAttribute("role");
      clone.removeAttribute("data-animate");
      clone.setAttribute("tabindex", "-1");
      fragment.appendChild(clone);
    }

    originalSlides.forEach((slide) => {
      slide.classList.remove("metric-card-clone");
      slide.removeAttribute("aria-hidden");
      slide.removeAttribute("tabindex");
      fragment.appendChild(slide);
    });

    for (let i = 0; i < clonesToRender; i += 1) {
      const clone = originalSlides[i % totalSlides].cloneNode(true) as HTMLElement;
      clone.classList.add("metric-card-clone");
      clone.setAttribute("aria-hidden", "true");
      clone.removeAttribute("role");
      clone.removeAttribute("data-animate");
      clone.setAttribute("tabindex", "-1");
      fragment.appendChild(clone);
    }

    track.appendChild(fragment);
    computeMeasurements();
    isTransitioning = false;
    currentIndex = cardsPerView;
    jumpToIndex(currentIndex, true);

    if (!wasPaused && !prefersReducedMotion.matches) startAuto();
  };

  const handleTransitionEnd = (event: TransitionEvent): void => {
    if (event.target !== track || event.propertyName !== "transform") return;

    const maxIndex = totalSlides + cardsPerView;
    if (currentIndex >= maxIndex) {
      currentIndex = cardsPerView;
      jumpToIndex(currentIndex, true);
    } else if (currentIndex < cardsPerView) {
      currentIndex = totalSlides + currentIndex;
      jumpToIndex(currentIndex, true);
    }

    isTransitioning = false;
  };

  const handlePrevClick = (): void => {
    if (isTransitioning) return;
    isManuallyPaused = true;
    stopAuto();
    goToPrev();
  };

  const handleNextClick = (): void => {
    if (isTransitioning) return;
    isManuallyPaused = true;
    stopAuto();
    goToNext();
  };

  const handleMotionChange = (event: MediaQueryListEvent): void => {
    if (event.matches) {
      stopAuto();
    } else if (!isManuallyPaused) {
      startAuto();
    }
  };

  track.addEventListener("transitionend", handleTransitionEnd);
  prevBtn.addEventListener("click", handlePrevClick);
  nextBtn.addEventListener("click", handleNextClick);

  if (typeof ResizeObserver === "function") {
    resizeObserver = new ResizeObserver(() => {
      rebuildCarousel();
    });
    resizeObserver.observe(carousel);
  }

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", handleMotionChange);
  }

  rebuildCarousel();

  return {
    recompute: rebuildCarousel,
    cleanup: () => {
      stopAuto();
      track.removeEventListener("transitionend", handleTransitionEnd);
      prevBtn.removeEventListener("click", handlePrevClick);
      nextBtn.removeEventListener("click", handleNextClick);
      resizeObserver?.disconnect();
      if (typeof prefersReducedMotion.removeEventListener === "function") {
        prefersReducedMotion.removeEventListener("change", handleMotionChange);
      }
    }
  };
}

function initImpactNumbers(): Cleanup {
  const numberEls = document.querySelectorAll<HTMLElement>(".impact-number");
  if (!numberEls.length) return null;

  const digitSequence = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  let globalDigitIndex = 0;

  numberEls.forEach((numberEl) => {
    const baseValue = numberEl.dataset.number ?? numberEl.textContent?.trim() ?? "";
    const suffix = numberEl.dataset.suffix ?? "";
    const prefix = numberEl.dataset.prefix ?? "";

    numberEl.setAttribute("aria-label", `${prefix}${baseValue}${suffix}`);
    numberEl.setAttribute("role", "text");

    const digitsWrapper = document.createElement("span");
    digitsWrapper.className = "impact-number-digits";
    digitsWrapper.setAttribute("aria-hidden", "true");

    baseValue.split("").forEach((char) => {
      if (/\d/.test(char)) {
        const digitValue = Number.parseInt(char, 10);
        const column = document.createElement("span");
        column.className = "digit-column";
        column.setAttribute("aria-hidden", "true");

        const inner = document.createElement("span");
        inner.className = "digit-column-inner";

        const startIndex = digitValue === 0 ? 9 : 0;
        const endIndex = digitValue === 0 ? 10 : digitValue;
        const startOffset = -startIndex * 100;
        const columnDelay = globalDigitIndex * 0.08;

        inner.dataset.startIndex = String(startIndex);
        inner.dataset.endIndex = String(endIndex);
        inner.dataset.delay = columnDelay.toFixed(2);
        inner.style.transitionDelay = `${columnDelay}s`;
        inner.style.transform = `translate3d(0, ${startOffset}%, 0)`;

        digitSequence.forEach((digit) => {
          const digitSpan = document.createElement("span");
          digitSpan.textContent = digit;
          inner.appendChild(digitSpan);
        });

        column.appendChild(inner);
        digitsWrapper.appendChild(column);
        globalDigitIndex += 1;
      } else {
        const staticSpan = document.createElement("span");
        staticSpan.className = "impact-number-static";
        staticSpan.textContent = char;
        staticSpan.setAttribute("aria-hidden", "true");
        digitsWrapper.appendChild(staticSpan);
      }
    });

    numberEl.textContent = "";

    if (prefix) {
      const prefixSpan = document.createElement("span");
      prefixSpan.className = "impact-number-static impact-number-prefix";
      prefixSpan.textContent = prefix;
      prefixSpan.setAttribute("aria-hidden", "true");
      numberEl.appendChild(prefixSpan);
    }

    numberEl.appendChild(digitsWrapper);

    if (suffix) {
      const suffixSpan = document.createElement("span");
      suffixSpan.className = "impact-number-static impact-number-suffix";
      suffixSpan.textContent = suffix;
      suffixSpan.setAttribute("aria-hidden", "true");
      numberEl.appendChild(suffixSpan);
    }
  });

  const impactSection = document.querySelector<HTMLElement>(".impact");
  if (!impactSection) return null;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("impact-numbers-active");
        const columnInners = entry.target.querySelectorAll<HTMLElement>(".digit-column-inner");

        columnInners.forEach((inner) => {
          if (inner.dataset.animated === "true") return;
          const endIndex = Number(inner.dataset.endIndex || 0);
          if (Number.isNaN(endIndex)) return;

          const delay = inner.dataset.delay || "0";
          inner.style.transitionDelay = `${delay}s`;
          const finalOffset = -endIndex * 100;
          void inner.offsetHeight;
          requestAnimationFrame(() => {
            inner.style.transform = `translate3d(0, ${finalOffset}%, 0)`;
          });

          const handleTransitionEnd = (event: TransitionEvent): void => {
            if (event.propertyName !== "transform") return;
            inner.style.transitionDelay = "0s";
            inner.style.transform = `translate3d(0, ${finalOffset}%, 0)`;
            inner.dataset.animated = "true";
            inner.removeEventListener("transitionend", handleTransitionEnd);
          };

          inner.addEventListener("transitionend", handleTransitionEnd);
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(impactSection);
  return () => observer.disconnect();
}

function initScrollAnimations(): Cleanup {
  const animatedElements = document.querySelectorAll<HTMLElement>("[data-animate]");
  if (animatedElements.length === 0) return null;

  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach((element) => element.classList.add("is-visible"));
    return null;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
  );

  animatedElements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

export function usePageEnhancements(): void {
  useEffect(() => {
    const heroCleanup = initHeroGrid();
    const metricsApi = initMetricsCarousel();
    const impactCleanup = initImpactNumbers();
    const scrollCleanup = initScrollAnimations();

    const handleResize = (): void => {
      metricsApi?.recompute();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      heroCleanup?.();
      metricsApi?.cleanup();
      impactCleanup?.();
      scrollCleanup?.();
    };
  }, []);
}

