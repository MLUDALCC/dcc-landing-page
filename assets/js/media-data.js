/* ============================================================================
   Media page data + rendering (media.html)

   Recordings are grouped by concert SEASON (a button for each season, like
   the News page; seasons run August 1 - July 31, e.g. "2026/27"). Within a
   season, each concert is a collapsed section ("accordion") that opens to
   show its videos, gathered under a sub-heading per choir. Standalone
   recordings that aren't part of a concert set appear under "More
   Recordings" at the end of their season.

   To add a recording, add an object to MEDIA_ITEMS with:
     group     id of the group it belongs to (see GROUPS)
     section   optional -- sub-heading within a concert (a key of that
               group's "sections"), e.g. "Training Choir"
     id        optional -- makes the recording linkable as
               media.html#<id> (the Performances page uses this); the page
               opens the right season and concert automatically
     videoId   the YouTube video id (the part after "embed/" or "watch?v=").
               An item left without a "videoId" renders as a "Recording
               coming soon" placeholder instead of a broken embed.
     title, meta, desc (desc is optional)

   To add a concert, add a group to GROUPS with an id, a "date"
   ("YYYY-MM-DD", which sets the season and the order), a title, a meta line
   and (optionally) "sections" -- choir name -> conductor/accompanist line.
   A group with  plain: true  and a "season" ("2026/27") is the
   "More Recordings" list for that season (not collapsible).
   ========================================================================= */
(function () {
  "use strict";

  var GROUPS = [
    {
      id: "fall-2026",
      date: "2026-11-01",
      title: "DSCC Fall Concert",
      meta: "November 1, 2026 · Morton H. Meyerson Symphony Center",
      sections: {
        "Training Choir": "Brittany Haywood, conductor · Ellie Lin, piano",
        "Symphonic Voices": "Ellie Lin, conductor · Brittany Haywood, piano · Hyorim Han, violin · Nan Zhang, cello · Rob O’Brien, percussion",
        "Mixed Ensemble": "Victor C. Johnson, conductor · Cory Curvin, piano",
        "Combined Choirs": "Ellie Lin, conductor · Cory Curvin, piano · Hyorim Han, violin · Nan Zhang, cello · Rob O’Brien, percussion"
      }
    },
    { id: "more-2026-27", season: "2026/27", plain: true, title: "More Recordings" },
    { id: "more-2025-26", season: "2025/26", plain: true, title: "More Recordings" }
  ];

  var MEDIA_ITEMS = [
    /* ---- DSCC Fall Concert · Training Choir ---- */
    { group: "fall-2026", section: "Training Choir", id: "fall-2026-we-can-dream", videoId: "KncjKxDRhfo", title: "We Can Dream", meta: "PinkZebra" },
    { group: "fall-2026", section: "Training Choir", id: "fall-2026-little-bird", videoId: "4Gc8RqZYl-c", title: "Little Bird", meta: "Traditional, arr. Leo Wanenchak" },
    { group: "fall-2026", section: "Training Choir", id: "fall-2026-elijah-rock", videoId: "VqJx2Ug3etI", title: "Elijah Rock", meta: "Traditional, arr. Roger Emerson" },

    /* ---- DSCC Fall Concert · Symphonic Voices ---- */
    { group: "fall-2026", section: "Symphonic Voices", id: "fall-2026-by-night", videoId: "ljo4zcWKk3c", title: "By Night", meta: "Elaine Hagenberg" },
    { group: "fall-2026", section: "Symphonic Voices", id: "fall-2026-walking-in-the-air", videoId: "__ni7bDBSnU", title: "Walking in the Air (from The Snowman)", meta: "Howard Blake" },
    { group: "fall-2026", section: "Symphonic Voices", id: "fall-2026-take-me-home-country-roads", videoId: "KZoTDLKdinM", title: "Take Me Home, Country Roads", meta: "John Denver, Bill Danoff, and Taffy Nivert, arr. Hans Grim" },
    { group: "fall-2026", section: "Symphonic Voices", id: "fall-2026-america-the-beautiful", videoId: "vejGXs3a_yM", title: "America the Beautiful", meta: "Samuel Ward, arr. Jack Nobel White" },

    /* ---- DSCC Fall Concert · Mixed Ensemble ---- */
    { group: "fall-2026", section: "Mixed Ensemble", id: "fall-2026-plaudite", videoId: "0PswGoOeiKo", title: "Plaudite", meta: "Victor C. Johnson" },
    { group: "fall-2026", section: "Mixed Ensemble", id: "fall-2026-viva", videoId: "fZ_XveSLs_4", title: "Viva!", meta: "Wolfgang Amadeus Mozart, arr. Patrick M. Liebergen" },
    { group: "fall-2026", section: "Mixed Ensemble", id: "fall-2026-music-of-life", videoId: "ntZ3aYc0DTU", title: "Music of Life", meta: "B.E. Boykin" },
    { group: "fall-2026", section: "Mixed Ensemble", id: "fall-2026-fire-dance", videoId: "shE_LabO2c0", title: "Fire Dance", meta: "Daniel Brinsmead" },

    /* ---- DSCC Fall Concert · Combined Choirs ---- */
    { group: "fall-2026", section: "Combined Choirs", id: "fall-2026-one-voice", videoId: "gpWT6QZY4NM", title: "One Voice", meta: "Barry Manilow, arr. Mark Brymer" },

    /* ---- More recordings (standalone, not part of a concert set) ---- */
    {
      group: "more-2026-27",
      id: "one-voice",
      videoId: "NDfNJQ4Lrdc",
      title: "One Voice",
      meta: "Combined Choirs · Barry Manilow, arr. Mark Brymer",
      desc: "The combined choirs of the Dallas Symphony Children’s Chorus perform “One Voice” — the song on its own, from the DSCC Fall Concert at the Morton H. Meyerson Symphony Center."
    },
    {
      group: "more-2026-27",
      videoId: "7Aa4BVeEmuE",
      title: "Symphonic Voices with Foreigner",
      meta: "August 28, 2026 · Symphonic Voices",
      desc: "Symphonic Voices joined the rock band Foreigner on stage at Fair Park’s Dos Equis Pavilion, performing the band’s hit “I Want to Know What Love Is.”"
    },
    {
      group: "more-2025-26",
      videoId: "6vTrdFYh2fc",
      title: "United in Song",
      meta: "Combined Choruses · Victor C. Johnson",
      desc: "The combined choruses of the Dallas Symphony Children’s Chorus perform “United in Song” — young voices coming together to create something extraordinary."
    }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector(".media-groups");
    var seasonListEl = document.querySelector(".year-list");
    if (!root || !seasonListEl) return;

    function el(tag, className, text) {
      var e = document.createElement(tag);
      if (className) e.className = className;
      if (text !== undefined) e.textContent = text;
      return e;
    }
    function pad(x) { return (x < 10 ? "0" : "") + x; }

    /* Season label for a date: Aug 1 starts a new season ("2026/27"). */
    function seasonOfDate(dateStr) {
      var y = Number(dateStr.slice(0, 4));
      var m = Number(dateStr.slice(5, 7));
      var start = m >= 8 ? y : y - 1;
      return start + "/" + pad((start + 1) % 100);
    }
    function seasonOfGroup(g) { return g.season || seasonOfDate(g.date); }
    function itemsOf(g) { return MEDIA_ITEMS.filter(function (i) { return i.group === g.id; }); }
    function videoWord(n) { return n + (n === 1 ? " video" : " videos"); }

    var groupById = {}, itemById = {};
    GROUPS.forEach(function (g) { groupById[g.id] = g; });
    MEDIA_ITEMS.forEach(function (i) { if (i.id) itemById[i.id] = i; });

    /* ---- Video poster + pop-up player ------------------------------------
       Each recording shows its YouTube thumbnail with a play button. Clicking
       it opens the video in a large pop-up player (about 90% of the window on
       a computer; the full screen on a phone). Browsers without <dialog>
       support play the video in place instead. */
    var EMBED_ALLOW = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    function makeIframe(item, autoplay) {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(item.videoId) + "?rel=0" + (autoplay ? "&autoplay=1" : "");
      iframe.title = item.title;
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("allow", EMBED_ALLOW);
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      iframe.setAttribute("allowfullscreen", "");
      return iframe;
    }

    function poster(item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "video-poster";
      btn.setAttribute("aria-label", "Play video: " + item.title);

      var img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.width = 1280;
      img.height = 720;
      var base = "https://i.ytimg.com/vi/" + encodeURIComponent(item.videoId) + "/";
      img.src = base + "maxresdefault.jpg";
      /* YouTube serves a tiny placeholder when no HD thumbnail exists. */
      img.addEventListener("load", function () {
        if (img.naturalWidth < 200 && !img.getAttribute("data-fallback")) {
          img.setAttribute("data-fallback", "1");
          img.src = base + "hqdefault.jpg";
        }
      });
      btn.appendChild(img);

      var play = el("span", "video-poster__play");
      play.setAttribute("aria-hidden", "true");
      play.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
      btn.appendChild(play);

      btn.addEventListener("click", function () { openPlayer(item, btn); });
      return btn;
    }

    var lightbox = null, lbStage = null, lbTitle = null, lbTrigger = null, lbFullscreen = false;
    function isPhone() {
      return window.matchMedia("(max-width: 700px), (pointer: coarse) and (max-width: 1024px)").matches;
    }

    function ensureLightbox() {
      if (lightbox) return lightbox;
      lightbox = document.createElement("dialog");
      lightbox.className = "media-lightbox";
      lightbox.setAttribute("aria-label", "Video player");

      var close = el("button", "media-lightbox__close");
      close.type = "button";
      close.setAttribute("aria-label", "Close video");
      close.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
      close.addEventListener("click", function () { lightbox.close(); });

      lbStage = el("div", "media-lightbox__stage");
      lbTitle = el("p", "media-lightbox__title");
      lightbox.appendChild(close);
      lightbox.appendChild(lbStage);
      lightbox.appendChild(lbTitle);

      /* Click on the dark area around the video closes it. */
      lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
      lightbox.addEventListener("close", function () {
        lbStage.innerHTML = ""; /* removing the player stops the video */
        document.documentElement.classList.remove("has-lightbox");
        lbFullscreen = false;
        try {
          if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
          if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
        } catch (err) {}
        if (lbTrigger && lbTrigger.focus) lbTrigger.focus();
      });
      /* On a phone, leaving full screen also closes the player. */
      document.addEventListener("fullscreenchange", function () {
        if (!document.fullscreenElement && lbFullscreen && lightbox.open) lightbox.close();
      });
      document.body.appendChild(lightbox);
      return lightbox;
    }

    function openPlayer(item, trigger) {
      if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) {
        /* Fallback: play in place. */
        var holder = trigger.parentNode;
        holder.innerHTML = "";
        var inline = makeIframe(item, true);
        inline.style.cssText = "width:100%;height:100%;border:0;display:block";
        holder.appendChild(inline);
        return;
      }
      var d = ensureLightbox();
      lbTrigger = trigger;
      lbStage.innerHTML = "";
      var iframe = makeIframe(item, true);
      lbStage.appendChild(iframe);
      lbTitle.textContent = item.title;
      document.documentElement.classList.add("has-lightbox");
      d.showModal();

      if (isPhone()) {
        /* Ask for real full screen (Android and others). iPhones don't allow
           this for web pages, but YouTube's own player goes full screen there. */
        var req = iframe.requestFullscreen || iframe.webkitRequestFullscreen;
        if (req) {
          try {
            var r = req.call(iframe);
            lbFullscreen = true;
            if (r && r.then) {
              r.then(function () {
                try { screen.orientation.lock("landscape").catch(function () {}); } catch (err) {}
              }).catch(function () { lbFullscreen = false; });
            }
          } catch (err) { lbFullscreen = false; }
        }
      }
    }

    function template(item, sectioned) {
      var wrap = document.createElement("article");
      wrap.className = "media-item";
      if (item.id) wrap.id = item.id;

      if (item.videoId) {
        var embed = document.createElement("div");
        embed.className = "video-embed";
        embed.appendChild(poster(item));
        wrap.appendChild(embed);
      } else {
        var placeholder = document.createElement("div");
        placeholder.className = "media-item__placeholder";
        placeholder.innerHTML =
          '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3" stroke="currentColor" stroke-width="1.3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor"/></svg>' +
          '<span>Recording coming soon</span>';
        wrap.appendChild(placeholder);
      }

      var body = document.createElement("div");
      body.className = "media-item__body";
      if (item.meta) body.appendChild(el("span", "media-item__meta", item.meta));
      /* Inside a choir sub-section the piece title is a level-4 heading. */
      body.appendChild(el(sectioned ? "h4" : "h3", sectioned ? "h3" : "", item.title));
      if (item.desc) body.appendChild(el("p", "", item.desc));
      wrap.appendChild(body);

      return wrap;
    }

    /* Appends the items to a container, starting a new grid whenever the
       choir sub-section changes. */
    function fillItems(container, group, items) {
      var lastSection = null, grid = null;
      items.forEach(function (item) {
        var s = item.section || "";
        if (!grid || s !== lastSection) {
          if (s) {
            container.appendChild(el("h3", "media-choir", s));
            var leads = group.sections && group.sections[s];
            if (leads) container.appendChild(el("p", "media-choir__leads", leads));
          }
          grid = el("div", "media-grid");
          container.appendChild(grid);
          lastSection = s;
        }
        grid.appendChild(template(item, !!s));
      });
    }

    function concertTemplate(group, items) {
      var d = document.createElement("details");
      d.className = "media-concert";
      d.id = group.id;

      var sum = document.createElement("summary");
      var text = el("div", "media-concert__text");
      text.appendChild(el("h2", "media-concert__title", group.title));
      if (group.meta) text.appendChild(el("p", "media-concert__meta", group.meta));
      sum.appendChild(text);
      sum.appendChild(el("span", "media-concert__count", videoWord(items.length)));
      var chev = el("span", "media-concert__chev");
      chev.setAttribute("aria-hidden", "true");
      sum.appendChild(chev);
      d.appendChild(sum);

      var body = el("div", "media-concert__body");
      fillItems(body, group, items);
      d.appendChild(body);
      return d;
    }

    function moreTemplate(group, items) {
      var sec = el("section", "media-more");
      sec.id = group.id;
      sec.appendChild(el("h2", "media-more__title", group.title));
      fillItems(sec, group, items);
      return sec;
    }

    /* ---- Season buttons (same pattern as the News page) ---- */
    var seasons = [];
    GROUPS.forEach(function (g) {
      if (!itemsOf(g).length) return;
      var s = seasonOfGroup(g);
      if (seasons.indexOf(s) === -1) seasons.push(s);
    });
    seasons.sort(function (a, b) { return a < b ? 1 : -1; });
    if (!seasons.length) {
      root.innerHTML = '<p class="news-empty">No recordings have been posted yet.</p>';
      return;
    }

    seasons.forEach(function (season) {
      var count = MEDIA_ITEMS.filter(function (i) {
        var g = groupById[i.group];
        return g && seasonOfGroup(g) === season;
      }).length;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "year-list__btn";
      btn.setAttribute("data-season", season);
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = "<span>" + season + "</span><span class=\"year-list__count\">" + count + "</span>";
      btn.addEventListener("click", function () { selectSeason(season); });
      seasonListEl.appendChild(btn);
    });

    function selectSeason(season) {
      var buttons = seasonListEl.querySelectorAll(".year-list__btn");
      for (var i = 0; i < buttons.length; i++) {
        var isActive = buttons[i].getAttribute("data-season") === season;
        buttons[i].classList.toggle("is-active", isActive);
        buttons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
      }
      root.innerHTML = "";
      var inSeason = GROUPS.filter(function (g) { return seasonOfGroup(g) === season && itemsOf(g).length; });
      /* Concerts newest first, then "More Recordings". */
      inSeason
        .filter(function (g) { return !g.plain; })
        .sort(function (a, b) { return a.date < b.date ? 1 : -1; })
        .forEach(function (g) { root.appendChild(concertTemplate(g, itemsOf(g))); });
      inSeason
        .filter(function (g) { return g.plain; })
        .forEach(function (g) { root.appendChild(moreTemplate(g, itemsOf(g))); });
    }

    /* Deep links (media.html#fall-2026-little-bird, or #fall-2026 for the whole
       concert): show the right season, open the concert, outline the video. */
    function goToHash() {
      var id = decodeURIComponent((location.hash || "").slice(1));
      if (!id) return false;
      var item = itemById[id];
      var group = groupById[id] || (item && groupById[item.group]);
      if (!group) return false;
      selectSeason(seasonOfGroup(group));
      var target = document.getElementById(id);
      if (!target) return false;
      var d = target.tagName === "DETAILS" ? target : target.closest("details");
      if (d) d.open = true;
      if (item) target.classList.add("is-target");
      requestAnimationFrame(function () { target.scrollIntoView({ block: "start" }); });
      return true;
    }

    /* Some browsers leave a faint ghost of the videos' soft shadows on screen
       after a concert is collapsed. Nudging the list to repaint clears it. */
    root.addEventListener("toggle", function (e) {
      if (e.target.open) return;
      root.style.visibility = "hidden";
      void root.offsetHeight;
      requestAnimationFrame(function () { root.style.visibility = ""; });
    }, true);

    var today = new Date();
    var currentSeason = seasonOfDate(today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate()));
    if (!goToHash()) selectSeason(seasons.indexOf(currentSeason) !== -1 ? currentSeason : seasons[0]);
    window.addEventListener("hashchange", goToHash);
  });
})();
