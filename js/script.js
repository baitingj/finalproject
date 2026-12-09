/**
 * Pixel Exploration Island · Interactive Portfolio HTML Game Core Logic
 * Includes multi-image project gallery (Lightbox) and fallback placeholders.
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==================== 1. DOM References ====================
  const gameWorld = document.getElementById("game-world");
  const playerEl = document.getElementById("player");
  const playerSprite = document.getElementById("player-sprite");
  const interactBubble = document.getElementById("interact-bubble");
  const clickMarker = document.getElementById("click-marker");
  const statusHint = document.getElementById("status-hint");
  const progressCount = document.getElementById("progress-count");
  const progressFill = document.getElementById("progress-fill");
  const progressBar = document.querySelector(".progress-bar");

  const zoneNodes = Array.from(document.querySelectorAll(".zone-node"));
  const jumpButtons = Array.from(document.querySelectorAll(".quest-jump-btn"));
  const dpadButtons = Array.from(document.querySelectorAll(".dpad-btn"));
  const mobileEnterBtn = document.getElementById("mobile-enter-btn");
  const mobileEnterLabel = document.getElementById("mobile-enter-label");

  const modalOverlay = document.getElementById("modal-overlay");
  const modalTitle = document.getElementById("modal-title");
  const modalIcon = document.getElementById("modal-icon");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalSections = Array.from(document.querySelectorAll(".modal-section"));

  const lightboxOverlay = document.getElementById("work-lightbox");
  const lightboxBadge = document.getElementById("lightbox-badge");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
  const lightboxMainImg = document.getElementById("lightbox-main-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrevBtn = document.getElementById("lightbox-prev");
  const lightboxNextBtn = document.getElementById("lightbox-next");
  const lightboxThumbs = document.getElementById("lightbox-thumbs");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxTags = document.getElementById("lightbox-tags");

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");
  const contactForm = document.getElementById("contact-form");
  const toastEl = document.getElementById("toast");

  // ==================== 2. Game State & Portfolio Data ====================
  const ZONE_META = {
    "class-works": { title: "Coursework", icon: "🏫" },
    "personal-works": { title: "Personal Projects", icon: "🧪" },
    resume: { title: "Resume", icon: "📜" },
    contact: { title: "Contact", icon: "📮" }
  };

  /**
   * Multi-image portfolio data (add or replace images in each project's `images` array).
   * - `images[0]` is used as the card cover thumbnail.
   * - Projects with more than 1 image automatically display the photo count badge,
   *   prev/next arrows, and thumbnail strip.
   */
  const WORKS_DATA = {
    "class-works": [
      {
        title: "Logo Graphic Design",
        badge: "Visual Design",
        badgeClass: "work-badge",
        desc: "On-course project focusing on brand extension and visual design principles.",
        tags: ["Photoshop", "Figma", "Illustrator"],
        images: [
          { src: "images/plaite-logo-design-print-page-1.jpg", caption: "Main page of the logo design" },
          { src: "images/plaite-logo-design-print-page-2.jpg", caption: "Concept design and logo formation" },
          { src: "images/plaite-logo-design-print-page-3.jpg", caption: "Typeface Design of primary and secondary fonts" },
          { src: "images/plaite-logo-design-print-page-4.jpg", caption: "Logotype scalability with extended and stacked versions" },
          { src: "images/plaite-logo-design-print-page-5.jpg", caption: "Mandatory free space design" },
          { src: "images/plaite-logo-design-print-page-6.jpg", caption: "Color variants in different backgrounds" },
          { src: "images/plaite-logo-design-print-page-7.jpg", caption: "Photography assets of the brand storytelling" },
          { src: "images/plaite-logo-design-print-page-8.jpg", caption: "Brand extension and clothes design" }
        ]
      },
      {
        title: "MCP Workflow Visualizer",
        badge: "MCP Mechanism Popularization",
        badgeClass: "work-badge",
        desc: "Front-end implementation of an AI workflow visualized presentation tool.",
        tags: ["JavaScript", "Prototyping", "Agent-Based Modeling"],
        images: [
          { src: "images/MCPVisual_1.png", caption: "Before: Host, Client and Server stay silent" },
          { src: "images/MCPVisual_2.png", caption: "Process: Real-time simulation of workflow" },
          { src: "images/MCPVisual_3.png", caption: "End: Output transferred to Host successfully" }
        ]
      },
      {
        title: "Agent-Based User Research Visualization",
        badge: "AI & Data Research Design",
        badgeClass: "work-badge",
        desc: "A visual representation of user research findings and insights.",
        tags: ["User Research", "JavaScript"],
        images: [
          { src: "images/Userresearch_1.png", caption: "Problem Statement: Exploring the visibility gap in AI-driven software" },
          { src: "images/Userresearch_2.png", caption: "Methodology: Data collection and analysis" },
          { src: "images/Userresearch_3.png", caption: "Stakeholder Perspectives: Synthesizing perspectives from 8 interviewees" },
          { src: "images/Userresearch_4.png", caption: "User Testing: What researchers observe across browsing behaviors" },
          { src: "images/Userresearch_5.png", caption: "Affinity Wall: Navigate team's 4-tier synthesis" }
        ]
      }
    ],
    "personal-works": [
      {
        title: "“The Layers of Our Leaving” — Unreal Engine 5 Narrative Demo",
        badge: "Indie Game",
        badgeClass: "work-badge personal",
        desc: "A first-person linear narrative experience in Unreal Engine 5. Guided by her final words, the player returns to an abandoned ancestral home to piece together a great-grandmother's hidden story through interlinked environmental puzzles and reconstructed memories.",
        tags: ["Unreal Engine 5", "Narrative Design", "Level Design", "Blueprints"],
        images: [
          { src: "images/Project1_01.jpg", caption: "Cover: synopsis, What Remains of Edith Finch inspiration, and project overview" },
          { src: "images/Project1_02.jpg", caption: "Inspiration & storytelling design: four-beat narrative flow deconstructed from Edith Finch" },
          { src: "images/Project1_03.jpg", caption: "Level design & visual guidance: real-world site reference mapped into a seven-room floor plan" },
          { src: "images/Project1_04.jpg", caption: "Game flow: full progression map, five mini-games and the axe-gated door network" },
          { src: "images/Project1_05.jpg", caption: "Game process design: core camera-to-key-item loop, well and earthen-stove mini-games" },
          { src: "images/Project1_06.jpg", caption: "Mini-games 3–5 (mahjong, river laundry, wood-stain hide-and-seek) and Blueprint node diagrams" }
        ]
      },
      {
        title: "“Galactic Mines” — Board Game Prototype",
        badge: "Board Game",
        badgeClass: "work-badge personal",
        desc: "A two-player territory game about cosmic mining tycoons, inspired by Laser Chess and Othello. Players rotate mirror-coated emitters on a 24-toothed ratchet to bounce lasers across a triangular grid, activating their own mining claims while burning out their rivals'.",
        tags: ["Board Game Design", "Prototyping", "Game Balance"],
        images: [
          { src: "images/Project2_01.jpg", caption: "Cover: basic gameplay and the Laser Chess / Othello lineage" },
          { src: "images/Project2_02.jpg", caption: "Board design and the five piece types: occupation, reflection, black hole, inversion, self-destruct" },
          { src: "images/Project2_03.jpg", caption: "Game flow: first-move balance, turn phases, and the 10/20/30-point escalation" },
          { src: "images/Project2_04.jpg", caption: "Occupation resolution pipeline, ratchet-gear laser control and black hole mechanics" },
          { src: "images/Project2_05.jpg", caption: "Iteration log: rules friction found in playtests and the changes made between versions I and II" },
          { src: "images/Project2_06.jpg", caption: "Future expansion: folding board and 180-degree emitters for a four-player mode" }
        ]
      },
      {
        title: "“Wang Liang · Chang'an Rogue” — Unreal Engine 5 Roguelike Demo",
        badge: "Indie Game",
        badgeClass: "work-badge personal",
        desc: "An isometric third-person roguelike RPG set in a 3D recreation of war-torn Tang-dynasty Chang'an. Playing the assassin Kui, you weigh open blade combat against silent stealth kills, where every ending you unlock quietly raises the cost of the next one.",
        tags: ["Unreal Engine 5", "Roguelike Design", "C++", "Combat Design"],
        images: [
          { src: "images/Project3_01.jpg", caption: "Cover: synopsis and reference anchors — Phantom Blade, Diablo, Dishonored" },
          { src: "images/Project3_02.jpg", caption: "Historical inspiration from the An-Shi Rebellion, the protagonist Kui, and her five skills" },
          { src: "images/Project3_03.jpg", caption: "Plot, three boss characters, branching endings and four enemy archetypes" },
          { src: "images/Project3_04.jpg", caption: "Feedback loops and core mechanics: damage multipliers, stealth detection and stamina" },
          { src: "images/Project3_05.jpg", caption: "Level flow across Forbidden Park, Great Ming Palace and Tai Chi Palace" },
          { src: "images/Project3_06.jpg", caption: "Blueprint node architecture and in-game rendering of Chang'an at night" }
        ]
      },
      {
        title: "“Felix Temporum” — Unity Co-op Platformer",
        badge: "Indie Game",
        badgeClass: "work-badge personal",
        desc: "A two-player cooperative 2D action-adventure puzzle platformer built in Unity. Ember the black cat (flame) and Dew the white cat (water) traverse the same hand-drawn land across parallel timelines, where every puzzle hinges on how their opposing elements interact with plants, stone and each other.",
        tags: ["Unity", "C#", "Level Design", "Co-op Design"],
        images: [
          { src: "images/Project4_01.jpg", caption: "Cover: synopsis and reference anchors — Blasphemous, Hollow Knight, Split Fiction" },
          { src: "images/Project4_02.jpg", caption: "Plot, the two playable cats, and the core elemental interaction rule set" },
          { src: "images/Project4_03.jpg", caption: "Game flow with save points, two boss fights, a players' duel and three endings" },
          { src: "images/Project4_04.jpg", caption: "Parallel per-player level flow and the hand-built level design maps" },
          { src: "images/Project4_05.jpg", caption: "Sprite assets plus a ten-step breakdown explaining how one level teaches cooperation" },
          { src: "images/Project4_06.jpg", caption: "Unity interface and the C# gameplay scripts behind traps, pickups and the camera" },
          { src: "images/Project4_07.jpg", caption: "Outcome: in-game screenshots of the finished city and forest levels" }
        ]
      }
    ]
  };

  // Percentage coordinates (0 ~ 100) keep movement accurate across all screen sizes
  const player = {
    x: 50,
    y: 50,
    speed: 36 // Map percentage distance moved per second
  };

  let moveTarget = null; // Click-to-move target { x, y }
  let activeZoneId = null; // Currently approached zone ID
  let isModalOpen = false;
  let isLightboxOpen = false;
  let currentWork = null;
  let currentImageIndex = 0;
  let lastFocusedBeforeModal = null;
  let lastFocusedBeforeLightbox = null;

  const keysPressed = new Set(); // Currently held movement directions
  const visitedZones = new Set(); // Explored zone IDs

  // ==================== 3. Keyboard Controls (WASD + Arrows + Enter + Esc) ====================
  const KEY_TO_DIR = {
    w: "up",
    arrowup: "up",
    s: "down",
    arrowdown: "down",
    a: "left",
    arrowleft: "left",
    d: "right",
    arrowright: "right"
  };

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();

    // Prioritize Lightbox keyboard shortcuts (Esc closes Lightbox without closing the zone modal)
    if (isLightboxOpen) {
      if (key === "escape") {
        closeWorkLightbox();
      } else if (key === "arrowleft") {
        event.preventDefault();
        stepLightboxImage(-1);
      } else if (key === "arrowright") {
        event.preventDefault();
        stepLightboxImage(1);
      }
      return;
    }

    // Esc closes the zone modal
    if (key === "escape" && isModalOpen) {
      closeModal();
      return;
    }

    // Pause map controls while modal is open (preserves form typing)
    if (isModalOpen) return;

    // Enter opens the currently approached zone
    if (key === "enter") {
      if (activeZoneId) {
        event.preventDefault();
        openZoneModal(activeZoneId);
      } else {
        showToast("Move closer to any building first, then press Enter to open it!");
      }
      return;
    }

    // WASD / Arrow key movement
    if (KEY_TO_DIR[key]) {
      event.preventDefault();
      keysPressed.add(KEY_TO_DIR[key]);
      moveTarget = null; // Manual input cancels auto-walk target
    }
  });

  window.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase();
    if (KEY_TO_DIR[key]) {
      keysPressed.delete(KEY_TO_DIR[key]);
    }
  });

  // Reset pressed keys on window blur to prevent stuck movement
  window.addEventListener("blur", () => {
    keysPressed.clear();
  });

  // ==================== 4. Click-to-Move & Building Interaction ====================
  gameWorld.addEventListener("click", (event) => {
    if (isModalOpen || isLightboxOpen) return;

    // Clicking the overhead interaction bubble opens the active zone immediately
    if (event.target.closest("#interact-bubble")) {
      if (activeZoneId) openZoneModal(activeZoneId);
      return;
    }

    // Clicking a zone building
    const clickedZone = event.target.closest(".zone-node");
    if (clickedZone) {
      const zoneId = clickedZone.dataset.zone;
      if (activeZoneId === zoneId) {
        openZoneModal(zoneId);
        return;
      }
      walkToZone(clickedZone);
      return;
    }

    // Clicking open ground converts cursor position to map percentage coordinates
    const rect = gameWorld.getBoundingClientRect();
    const targetX = clamp(((event.clientX - rect.left) / rect.width) * 100, 5, 95);
    const targetY = clamp(((event.clientY - rect.top) / rect.height) * 100, 8, 92);

    setMoveTarget(targetX, targetY);
  });

  // Keyboard activation for the zone nodes (they carry role="button"),
  // mirroring what a mouse click does: walk there, or open if already in range.
  zoneNodes.forEach((node) => {
    node.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
      if (isModalOpen || isLightboxOpen) return;

      event.preventDefault();
      event.stopPropagation();

      const zoneId = node.dataset.zone;
      if (activeZoneId === zoneId) {
        openZoneModal(zoneId);
      } else {
        walkToZone(node);
        showToast(`Heading to ${node.dataset.title}. Press Enter once you arrive!`);
      }
    });
  });

  // Desktop sidebar quick-jump buttons
  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isLightboxOpen) closeWorkLightbox();
      if (isModalOpen) closeModal();
      const targetZone = zoneNodes.find((z) => z.dataset.zone === btn.dataset.jump);
      if (targetZone) {
        walkToZone(targetZone);
        showToast(`Heading to ${targetZone.dataset.title}. Press Enter once you arrive!`);
      }
    });
  });

  // ==================== 5. Mobile Virtual D-Pad & Enter Button ====================
  dpadButtons.forEach((btn) => {
    const dir = btn.dataset.dir;
    const startMove = (e) => {
      e.preventDefault();
      if (isModalOpen || isLightboxOpen) return;
      moveTarget = null;
      keysPressed.add(dir);
    };
    const stopMove = () => {
      keysPressed.delete(dir);
    };

    btn.addEventListener("pointerdown", startMove);
    btn.addEventListener("pointerup", stopMove);
    btn.addEventListener("pointerleave", stopMove);
    btn.addEventListener("pointercancel", stopMove);
  });

  mobileEnterBtn.addEventListener("click", () => {
    if (activeZoneId) {
      openZoneModal(activeZoneId);
    }
  });

  // ==================== 6. Main Game Loop (Movement & Zone Proximity) ====================
  let lastTime = performance.now();

  function gameLoop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!isModalOpen && !isLightboxOpen) {
      updatePlayerPosition(dt);
      detectZoneProximity();
    }

    requestAnimationFrame(gameLoop);
  }

  function updatePlayerPosition(dt) {
    let dx = 0;
    let dy = 0;

    if (keysPressed.size > 0) {
      if (keysPressed.has("up")) dy -= 1;
      if (keysPressed.has("down")) dy += 1;
      if (keysPressed.has("left")) dx -= 1;
      if (keysPressed.has("right")) dx += 1;

      if (dx !== 0 && dy !== 0) {
        const inv = 1 / Math.SQRT2;
        dx *= inv;
        dy *= inv;
      }

      player.x = clamp(player.x + dx * player.speed * dt, 5, 95);
      player.y = clamp(player.y + dy * player.speed * dt, 8, 92);
    } else if (moveTarget) {
      const diffX = moveTarget.x - player.x;
      const diffY = moveTarget.y - player.y;
      const dist = Math.hypot(diffX, diffY);

      if (dist < 0.8) {
        player.x = moveTarget.x;
        player.y = moveTarget.y;
        moveTarget = null;
      } else {
        dx = diffX / dist;
        dy = diffY / dist;
        const step = Math.min(player.speed * dt, dist);
        player.x = clamp(player.x + dx * step, 5, 95);
        player.y = clamp(player.y + dy * step, 8, 92);
      }
    }

    playerEl.style.left = `${player.x}%`;
    playerEl.style.top = `${player.y}%`;

    const isMoving = Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01;
    playerSprite.classList.toggle("is-walking", isMoving);

    if (dx < -0.05) {
      playerSprite.classList.add("facing-left");
    } else if (dx > 0.05) {
      playerSprite.classList.remove("facing-left");
    }
  }

  // Layout boxes are cached and only re-measured when the viewport or scroll
  // position changes, so the animation loop no longer forces a synchronous
  // layout on every frame.
  let layoutCache = null;

  function invalidateLayoutCache() {
    layoutCache = null;
  }

  function getLayoutCache() {
    if (!layoutCache) {
      layoutCache = {
        worldRect: gameWorld.getBoundingClientRect(),
        zones: zoneNodes.map((node) => ({ node, rect: node.getBoundingClientRect() }))
      };
    }
    return layoutCache;
  }

  window.addEventListener("resize", invalidateLayoutCache);
  window.addEventListener("scroll", invalidateLayoutCache, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(invalidateLayoutCache);
  }

  function detectZoneProximity() {
    const { worldRect, zones } = getLayoutCache();
    const playerPxX = worldRect.left + (player.x / 100) * worldRect.width;
    const playerPxY = worldRect.top + (player.y / 100) * worldRect.height;

    const triggerMargin = 22;
    let foundZone = null;

    for (const { node, rect } of zones) {
      const inRange =
        playerPxX >= rect.left - triggerMargin &&
        playerPxX <= rect.right + triggerMargin &&
        playerPxY >= rect.top - triggerMargin &&
        playerPxY <= rect.bottom + triggerMargin;

      if (inRange) {
        foundZone = node;
        break;
      }
    }

    const nextZoneId = foundZone ? foundZone.dataset.zone : null;
    if (nextZoneId !== activeZoneId) {
      activeZoneId = nextZoneId;
      updateZoneUI(foundZone);
    }
  }

  function updateZoneUI(activeNode) {
    zoneNodes.forEach((node) => {
      node.classList.toggle("is-active", node === activeNode);
    });

    if (activeNode) {
      const title = activeNode.dataset.title;
      interactBubble.textContent = `Enter · ${title}`;
      interactBubble.classList.add("visible");
      statusHint.textContent = `Arrived at [${title}]. Press Enter or click the bubble to open!`;
      mobileEnterBtn.disabled = false;
      mobileEnterLabel.textContent = `Open ${title}`;
    } else {
      interactBubble.classList.remove("visible");
      statusHint.textContent = "Click anywhere on the map or use WASD to move. Approach a building and press Enter to explore.";
      mobileEnterBtn.disabled = true;
      mobileEnterLabel.textContent = "Approach a building";
    }
  }

  // ==================== 7. Zone Modal & Exploration Progress ====================
  function openZoneModal(zoneId) {
    const meta = ZONE_META[zoneId];
    if (!meta) return;

    isModalOpen = true;
    keysPressed.clear();
    moveTarget = null;
    playerSprite.classList.remove("is-walking");
    lastFocusedBeforeModal = document.activeElement;

    modalTitle.textContent = meta.title;
    modalIcon.textContent = meta.icon;

    modalSections.forEach((sec) => {
      sec.classList.toggle("active", sec.id === `section-${zoneId}`);
    });

    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    focusAfterShow(modalOverlay, modalCloseBtn);

    markZoneVisited(zoneId);
  }

  function closeModal() {
    if (isLightboxOpen) closeWorkLightbox();
    isModalOpen = false;
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");

    const restoreTarget =
      lastFocusedBeforeModal &&
      lastFocusedBeforeModal !== document.body &&
      document.contains(lastFocusedBeforeModal)
        ? lastFocusedBeforeModal
        : gameWorld;
    restoreTarget.focus({ preventScroll: true });
    lastFocusedBeforeModal = null;
  }

  function markZoneVisited(zoneId) {
    if (visitedZones.has(zoneId)) return;
    visitedZones.add(zoneId);

    const node = zoneNodes.find((z) => z.dataset.zone === zoneId);
    if (node) node.classList.add("is-visited");

    const stateTag = document.querySelector(`[data-state-for="${zoneId}"]`);
    if (stateTag) {
      stateTag.textContent = "Explored";
      stateTag.classList.add("done");
    }

    const total = zoneNodes.length;
    const count = visitedZones.size;
    progressCount.textContent = `${count}/${total}`;
    progressFill.style.width = `${(count / total) * 100}%`;
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(count));

    if (count === total) {
      showToast("🎉 Full island explored! All 4 portfolio zones unlocked.");
    }
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  // ==================== 8. Portfolio Card Rendering & Multi-Image Lightbox ====================
  function renderWorkCards() {
    Object.entries(WORKS_DATA).forEach(([zoneId, works]) => {
      const grid = document.querySelector(`#section-${zoneId} .portfolio-grid`);
      if (!grid) return;

      grid.innerHTML = works
        .map((work, index) => {
          const cover = work.images[0];
          const countHtml =
            work.images.length > 1
              ? `<span class="work-count-badge">📷 ${work.images.length} Photos</span>`
              : "";

          const safeTitle = escapeHtml(work.title);
          const safeCover = escapeHtml(cover.src);

          return `
            <div
              class="work-card"
              data-zone="${zoneId}"
              data-work-index="${index}"
              role="button"
              tabindex="0"
              aria-label="View all ${work.images.length} images of ${safeTitle}"
            >
              <div class="work-thumb">
                <img
                  src="${safeCover}"
                  alt="${safeTitle}"
                  class="replaceable-img"
                  data-placeholder="${safeCover}"
                />
                <span class="${work.badgeClass}">${escapeHtml(work.badge)}</span>
                ${countHtml}
              </div>
              <div class="work-info">
                <h3>${safeTitle}</h3>
                <p>${escapeHtml(work.desc)}</p>
                <div class="tag-row">
                  ${work.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    });
  }

  function openWorkLightbox(zoneId, workIndex) {
    const work = WORKS_DATA[zoneId]?.[workIndex];
    if (!work || !work.images.length) return;

    currentWork = work;
    currentImageIndex = 0;
    isLightboxOpen = true;
    lastFocusedBeforeLightbox = document.activeElement;

    lightboxBadge.className = work.badgeClass;
    lightboxBadge.textContent = work.badge;
    lightboxTitle.textContent = work.title;
    lightboxDesc.textContent = work.desc;
    lightboxTags.innerHTML = work.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");

    const hasMulti = work.images.length > 1;
    lightboxPrevBtn.classList.toggle("hidden", !hasMulti);
    lightboxNextBtn.classList.toggle("hidden", !hasMulti);
    lightboxThumbs.classList.toggle("hidden", !hasMulti);

    lightboxThumbs.innerHTML = work.images
      .map((img, idx) => {
        const safeSrc = escapeHtml(img.src);
        const safeAlt = escapeHtml(img.caption || work.title);
        return `
          <button
            type="button"
            class="lightbox-thumb-btn ${idx === 0 ? "active" : ""}"
            data-img-index="${idx}"
            aria-label="View image ${idx + 1}"
          >
            <img
              src="${safeSrc}"
              alt="${safeAlt}"
              class="replaceable-img"
              data-placeholder="${safeSrc}"
            />
          </button>
        `;
      })
      .join("");
    setupImagePlaceholders(lightboxThumbs);

    updateLightboxSlide();
    lightboxOverlay.classList.add("open");
    lightboxOverlay.setAttribute("aria-hidden", "false");
    focusAfterShow(lightboxOverlay, lightboxCloseBtn);
  }

  function updateLightboxSlide() {
    if (!currentWork) return;
    const total = currentWork.images.length;
    const item = currentWork.images[currentImageIndex];

    // Reset fallback flag before switching slides so missing assets display the right path
    lightboxMainImg.dataset.fallbackApplied = "false";
    lightboxMainImg.dataset.placeholder = item.src;
    lightboxMainImg.alt = item.caption || currentWork.title;
    lightboxMainImg.src = item.src;

    lightboxCaption.textContent = item.caption || currentWork.title;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${total}`;

    lightboxThumbs.querySelectorAll(".lightbox-thumb-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === currentImageIndex);
    });
  }

  function stepLightboxImage(delta) {
    if (!currentWork || currentWork.images.length <= 1) return;
    const total = currentWork.images.length;
    currentImageIndex = (currentImageIndex + delta + total) % total;
    updateLightboxSlide();
  }

  function closeWorkLightbox() {
    isLightboxOpen = false;
    lightboxOverlay.classList.remove("open");
    lightboxOverlay.setAttribute("aria-hidden", "true");

    if (lastFocusedBeforeLightbox && document.contains(lastFocusedBeforeLightbox)) {
      lastFocusedBeforeLightbox.focus({ preventScroll: true });
    }
    lastFocusedBeforeLightbox = null;
  }

  // Open Lightbox on project card click
  modalOverlay.addEventListener("click", (event) => {
    if (isLightboxOpen) return;
    const card = event.target.closest(".work-card");
    if (!card) return;
    openWorkLightbox(card.dataset.zone, Number(card.dataset.workIndex));
  });

  // Open Lightbox when pressing Enter on a focused project card
  modalOverlay.addEventListener("keydown", (event) => {
    if (isLightboxOpen || event.key !== "Enter") return;
    const card = event.target.closest(".work-card");
    if (!card) return;
    event.preventDefault();
    openWorkLightbox(card.dataset.zone, Number(card.dataset.workIndex));
  });

  // Lightbox controls
  lightboxPrevBtn.addEventListener("click", () => stepLightboxImage(-1));
  lightboxNextBtn.addEventListener("click", () => stepLightboxImage(1));
  lightboxCloseBtn.addEventListener("click", closeWorkLightbox);
  lightboxOverlay.addEventListener("click", (event) => {
    if (event.target === lightboxOverlay) closeWorkLightbox();
  });
  lightboxThumbs.addEventListener("click", (event) => {
    const btn = event.target.closest(".lightbox-thumb-btn");
    if (!btn) return;
    currentImageIndex = Number(btn.dataset.imgIndex);
    updateLightboxSlide();
  });

  // Keep Tab focus inside whichever overlay is open
  modalOverlay.addEventListener("keydown", (event) => trapFocus(modalOverlay, event));
  lightboxOverlay.addEventListener("keydown", (event) => trapFocus(lightboxOverlay, event));

  // ==================== 9. Contact Interactions (Copy Email & Message Form) ====================
  copyEmailBtn.addEventListener("click", async () => {
    const email = emailText.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email copied: ${email}`);
    } catch {
      showToast(`Please copy email manually: ${email}`);
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const visitorName = String(formData.get("name") || "").trim();
    const visitorEmail = String(formData.get("email") || "").trim();
    const visitorMessage = String(formData.get("message") || "").trim();
    const inbox = emailText.textContent.trim();

    // Static site with no mail backend: hand the composed letter to the visitor's
    // mail client instead of claiming a message was sent. The form is intentionally
    // not reset, so their text survives if no mail client is configured.
    const subject = encodeURIComponent(`Portfolio message from ${visitorName}`);
    const body = encodeURIComponent(`${visitorMessage}\n\n— ${visitorName} (${visitorEmail})`);

    window.location.href = `mailto:${inbox}?subject=${subject}&body=${body}`;
    showToast(`✉️ Opening your email app — or write to ${inbox} directly.`);
  });

  // ==================== 10. Helpers & Missing-Image SVG Placeholder Fallback ====================
  // Escapes interpolated values before they are concatenated into innerHTML,
  // so a title/caption containing <, >, &, " or ' cannot break the markup.
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFocusable(container) {
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(container.querySelectorAll(selector)).filter(
      (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement
    );
  }

  // Keeps Tab / Shift+Tab cycling inside an open dialog instead of moving focus
  // to the page rendered behind the overlay.
  function trapFocus(container, event) {
    if (event.key !== "Tab") return;
    const items = getFocusable(container);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // The overlays animate out of `visibility: hidden`, and a hidden element cannot
  // receive focus. Retry for a few frames until the overlay is actually visible.
  function focusAfterShow(overlay, target) {
    void overlay.offsetHeight;
    let attempts = 0;

    const attempt = () => {
      if (!overlay.classList.contains("open")) return;
      target.focus({ preventScroll: true });
      if (document.activeElement === target) return;
      if (attempts++ < 12) setTimeout(attempt, 16);
    };

    attempt();
  }

  function setMoveTarget(x, y) {
    moveTarget = { x, y };
    clickMarker.style.left = `${x}%`;
    clickMarker.style.top = `${y}%`;
    clickMarker.classList.remove("show");
    void clickMarker.offsetWidth;
    clickMarker.classList.add("show");
  }

  function walkToZone(zoneEl) {
    const worldRect = gameWorld.getBoundingClientRect();
    const zoneRect = zoneEl.getBoundingClientRect();
    const centerX = ((zoneRect.left + zoneRect.width / 2 - worldRect.left) / worldRect.width) * 100;
    const centerY = ((zoneRect.top + zoneRect.height / 2 - worldRect.top) / worldRect.height) * 100;
    setMoveTarget(clamp(centerX, 6, 94), clamp(centerY, 10, 90));
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function createPlaceholderUri(filePath) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
        <rect width="600" height="380" fill="#1e293b"/>
        <rect x="18" y="18" width="564" height="344" rx="14" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="10 8"/>
        <text x="300" y="165" fill="#fbbf24" font-family="sans-serif" font-size="24" font-weight="bold" text-anchor="middle">Replaceable Asset Slot</text>
        <text x="300" y="210" fill="#e2e8f0" font-family="monospace" font-size="18" text-anchor="middle">${filePath}</text>
        <text x="300" y="248" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">Place your image at this path to replace automatically</text>
      </svg>
    `;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function bindImageFallback(img) {
    const applyFallback = () => {
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = createPlaceholderUri(img.dataset.placeholder || "images/sample.jpg");
    };
    img.addEventListener("error", applyFallback);
    const hasSource = img.getAttribute("src") || img.dataset.placeholder;
    if (hasSource && img.complete && img.naturalWidth === 0) {
      applyFallback();
    }
  }

  function setupImagePlaceholders(scope = document) {
    scope.querySelectorAll(".replaceable-img").forEach(bindImageFallback);
  }

  // Bootstrap: bind main image fallback -> render cards -> check placeholders -> start loop
  bindImageFallback(lightboxMainImg);
  renderWorkCards();
  setupImagePlaceholders();
  requestAnimationFrame(gameLoop);
});
