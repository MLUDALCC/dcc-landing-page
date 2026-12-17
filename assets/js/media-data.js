/* ============================================================================
   Media page data + rendering (media.html)

   Recordings are organized into GROUPS (a concert or collection). Each group
   appears under its own heading; within a group, items that have a "section"
   (e.g. a choir) are gathered under a sub-heading in the order listed.

   To add a recording, add an object to MEDIA_ITEMS with:
     group     id of the group it belongs to (see GROUPS)
     section   optional -- sub-heading within the group (a key of that
               group's "sections"), e.g. "Training Choir"
     id        optional -- makes the recording linkable as
               media.html#<id> (the Performances page uses this)
     videoId   the YouTube video id (the part after "embed/" or "watch?v=").
               An item left without a "videoId" renders as a "Recording
               coming soon" placeholder instead of a broken embed.
     title, meta, desc (desc is optional)

   Items appear in the order listed. To add a new concert, add a group to
   GROUPS (newest first) and give its items that group id.
   ========================================================================= */
(function () {
  "use strict";

  var GROUPS = [
    {
      id: "fall-2026",
      title: "DSCC Fall Concert",
      meta: "November 1, 2026 · Morton H. Meyerson Symphony Center",
      sections: {
        "Training Choir": "Brittany Haywood, conductor · Ellie Lin, piano",
        "Symphonic Voices": "Ellie Lin, conductor · Brittany Haywood, piano · Hyorim Han, violin · Nan Zhang, cello · Rob O’Brien, percussion",
        "Mixed Ensemble": "Victor C. Johnson, conductor · Cory Curvin, piano",
        "Combined Choirs": "Ellie Lin, conductor · Cory Curvin, piano · Hyorim Han, violin · Nan Zhang, cello · Rob O’Brien, percussion"
      }
    },
    { id: "earlier", title: "More Recordings" }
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

    /* ---- More recordings (standalone, not part of the concert set) ---- */
    {
      group: "earlier",
      id: "one-voice",
      videoId: "NDfNJQ4Lrdc",
      title: "One Voice",
      meta: "Combined Choirs · Barry Manilow, arr. Mark Brymer",
      desc: "The combined choirs of the Dallas Symphony Children’s Chorus perform “One Voice” — the song on its own, from the DSCC Fall Concert at the Morton H. Meyerson Symphony Center."
    },
    {
      group: "earlier",
      videoId: "7Aa4BVeEmuE",
      title: "Symphonic Voices with Foreigner",
      meta: "August 28, 2026 · Symphonic Voices",
      desc: "Symphonic Voices joined the rock band Foreigner on stage at Fair Park’s Dos Equis Pavilion, performing the band’s hit “I Want to Know What Love Is.”"
    },
    {
      group: "earlier",
      videoId: "6vTrdFYh2fc",
      title: "United in Song",
      meta: "Combined Choruses · Victor C. Johnson",
      desc: "The combined choruses of the Dallas Symphony Children’s Chorus perform “United in Song” — young voices coming together to create something extraordinary."
    }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector(".media-groups");
    if (!root) return;

    function el(tag, className, text) {
      var e = document.createElement(tag);
      if (className) e.className = className;
      if (text !== undefined) e.textContent = text;
      return e;
    }

    function template(item, sectioned) {
      var wrap = document.createElement("article");
      wrap.className = "media-item";
      if (item.id) wrap.id = item.id;

      if (item.videoId) {
        var embed = document.createElement("div");
        embed.className = "video-embed";
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(item.videoId) + "?rel=0";
        iframe.title = item.title;
        iframe.loading = "lazy";
        iframe.setAttribute("frameborder", "0");
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        iframe.setAttribute("allowfullscreen", "");
        var frame = document.createElement("div");
        frame.className = "frame";
        frame.setAttribute("aria-hidden", "true");
        embed.appendChild(iframe);
        embed.appendChild(frame);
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

    GROUPS.forEach(function (group) {
      var items = MEDIA_ITEMS.filter(function (i) { return i.group === group.id; });
      if (!items.length) return;

      var sec = el("section", "media-group");
      sec.id = group.id;
      var head = el("div", "media-group__head");
      head.appendChild(el("h2", "", group.title));
      if (group.meta) head.appendChild(el("p", "media-group__meta", group.meta));
      sec.appendChild(head);

      /* Walk the items in order, starting a new grid whenever the section changes. */
      var lastSection = null, grid = null;
      items.forEach(function (item) {
        var s = item.section || "";
        if (!grid || s !== lastSection) {
          if (s) {
            sec.appendChild(el("h3", "media-choir", s));
            var leads = group.sections && group.sections[s];
            if (leads) sec.appendChild(el("p", "media-choir__leads", leads));
          }
          grid = el("div", "media-grid");
          sec.appendChild(grid);
          lastSection = s;
        }
        grid.appendChild(template(item, !!s));
      });

      root.appendChild(sec);
    });

    /* Deep links (media.html#fall-2026-little-bird): the content is built
       after the page loads, so scroll to the target once it exists. */
    function highlight() {
      var marked = root.querySelectorAll(".is-target");
      for (var i = 0; i < marked.length; i++) marked[i].classList.remove("is-target");
      var id = decodeURIComponent((location.hash || "").slice(1));
      if (!id) return;
      var target = document.getElementById(id);
      if (!target || !root.contains(target)) return;
      if (target.classList.contains("media-item")) target.classList.add("is-target");
      requestAnimationFrame(function () { target.scrollIntoView({ block: "start" }); });
    }
    highlight();
    window.addEventListener("hashchange", highlight);
  });
})();
