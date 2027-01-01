/* ============================================================================
   News page data + rendering (news.html)

   To add a new announcement, add one object to NEWS_ITEMS below -- everything
   else (the season sidebar, counts, and card markup) is generated from this
   list automatically. Announcements are grouped by concert season (Aug 1 -
   Jul 31, the same as the Performances page) using their "sortDate"; add an
   optional season: "2026/27" to an item to place it in a different season.
   The old "year" field is no longer used. Newest-first isn’t required; items are
   sorted by date automatically as long as the "date" string is written so it
   sorts correctly, which is why each one also carries a plain ISO "sortDate".

   Replace these placeholder entries with the DCC’s real announcements.
   ========================================================================= */
(function () {
  "use strict";

  var NEWS_ITEMS = [
    {
      year: 2026,
      date: "December 2026",
      sortDate: "2026-12-31",
      title: "Symphonic Voices to Perform in The Lord of the Rings in Concert",
      blurb: "This spring, Symphonic Voices will join the FILMharmonique Orchestra and Choir for The Lord of the Rings: The Fellowship of the Ring – In Concert at the Music Hall at Fair Park. The film will be shown in high definition while Howard Shore’s Academy Award–winning score is performed live. The music, sung in English and in Tolkien’s invented languages, including Elvish, follows Frodo and the Fellowship on their quest across Middle-earth. Performances are on Friday, April 30, and Saturday, May 1, 2027, at 7:30pm, and tickets are on sale now.",
      ctas: [{ label: "Buy Tickets", href: "https://broadwaydallas.org/shows/the-lord-of-the-rings-the-fellowship-of-the-ring-in-concert/" }]
    },
    {
      year: 2026,
      date: "December 13, 2026",
      sortDate: "2026-12-13",
      title: "Training Choir Sings at Shiloh Missionary Baptist Church\u2019s Christmas Service",
      blurb: "Training Choir joined the 10am Christmas service at Shiloh Missionary Baptist Church in Plano on Sunday, December 13, where Victor Johnson serves as music director. The choir sang three selections in the church\u2019s \u201cBeyond the Manger\u201d Christmas program.",
      program: [
        {
          choir: "Training Choir",
          pieces: [
            ["The Baby of Bethlehem"],
            ["Christmastime Is Here"],
            ["O Come, All Ye Faithful"]
          ]
        }
      ]
    },
    {
      year: 2026,
      date: "December 12–20, 2026",
      sortDate: "2026-12-12",
      title: "Symphonic Voices Joins the DSO for Its Annual Holiday Concerts",
      blurb: "Symphonic Voices of the Dallas Symphony Children’s Chorus (DSCC) joined the Dallas Symphony Orchestra for its annual holiday concerts at the Morton H. Meyerson Symphony Center. For Holidays with the DSO, the choristers performed with the orchestra and the Dallas Symphony Chorus at the 2pm matinees on December 12, 13, 19, and 20. On the morning of December 12, they also took part in Family Holidays with the DSO, a kid-friendly, one-hour concert of holiday classics with a sing-along for all ages. Guest conductor Lawrence Loh led the concerts, which featured Dallas-native mezzo-soprano Josefina Maldonado."
    },
    {
      year: 2026,
      date: "November 1, 2026",
      sortDate: "2026-11-01",
      title: "DSCC Fall Concert Opens the 2026/27 Season at the Meyerson",
      blurb: "All three choruses \u2014 Training Choir, Symphonic Voices, and Mixed Ensemble \u2014 opened the 2026/27 season together at the Morton H. Meyerson Symphony Center on Sunday, November 1, marking the ensemble\u2019s fifth season of concerts. Each chorus performed its own set, and all three choirs joined together to sing Barry Manilow\u2019s \u201cOne Voice.\u201d",
      program: [
        {
          choir: "Training Choir",
          leads: "Brittany Haywood, conductor \u00b7 Ellie Lin, piano",
          pieces: [
            ["We Can Dream", "PinkZebra", "media.html#fall-2026-we-can-dream"],
            ["Little Bird", "Traditional, arr. Leo Wanenchak", "media.html#fall-2026-little-bird"],
            ["Elijah Rock", "Traditional, arr. Roger Emerson", "media.html#fall-2026-elijah-rock"]
          ]
        },
        {
          choir: "Symphonic Voices",
          leads: "Ellie Lin, conductor \u00b7 Brittany Haywood, piano \u00b7 Hyorim Han, violin \u00b7 Nan Zhang, cello \u00b7 Rob O\u2019Brien, percussion",
          pieces: [
            ["By Night", "Elaine Hagenberg", "media.html#fall-2026-by-night"],
            ["Walking in the Air (from The Snowman)", "Howard Blake", "media.html#fall-2026-walking-in-the-air"],
            ["Take Me Home, Country Roads", "John Denver, Bill Danoff, and Taffy Nivert, arr. Hans Grim", "media.html#fall-2026-take-me-home-country-roads"],
            ["America the Beautiful", "Samuel Ward, arr. Jack Nobel White", "media.html#fall-2026-america-the-beautiful"]
          ]
        },
        {
          choir: "Mixed Ensemble",
          leads: "Victor C. Johnson, conductor \u00b7 Cory Curvin, piano",
          pieces: [
            ["Plaudite", "Victor C. Johnson", "media.html#fall-2026-plaudite"],
            ["Viva!", "Wolfgang Amadeus Mozart, arr. Patrick M. Liebergen", "media.html#fall-2026-viva"],
            ["Music of Life", "B.E. Boykin", "media.html#fall-2026-music-of-life"],
            ["Fire Dance", "Daniel Brinsmead", "media.html#fall-2026-fire-dance"]
          ]
        },
        {
          choir: "Combined Chorus",
          leads: "Ellie Lin, conductor \u00b7 Cory Curvin, piano \u00b7 Hyorim Han, violin \u00b7 Nan Zhang, cello \u00b7 Rob O\u2019Brien, percussion",
          pieces: [
            ["One Voice", "Barry Manilow, arr. Mark Brymer", "media.html#fall-2026-one-voice"]
          ]
        }
      ],
      images: [
        { src: "assets/img/dscc-fall-concert-flyer-singers.jpg", alt: "Flyer for the Dallas Symphony Children\u2019s Chorus Fall Concert, Sunday, November 1 at 7:30pm at the Morton H. Meyerson Symphony Center, with a photo of choristers singing. Tickets at dallassymphony.org." },
        { src: "assets/img/dscc-fall-concert-flyer-meyerson.jpg", alt: "Flyer for the Dallas Symphony Children\u2019s Chorus Fall Concert, Sunday, November 1 at 7:30pm at the Morton H. Meyerson Symphony Center, with a photo of the chorus on the Meyerson stage. Tickets at dallassymphony.org." }
      ],
      ctas: [{ label: "Watch the Videos", href: "media.html#fall-2026", internal: true }]
    },
    {
      year: 2026,
      date: "October 2026",
      sortDate: "2026-10-01",
      title: "Fall and Spring Concert Tickets Now on Sale",
      blurb: "Tickets are now on sale for both of the Dallas Symphony Children’s Chorus’s Meyerson Symphony Center concerts this season. The DSCC Fall Concert takes place November 1, 2026, with all three choruses — Training Choir, Symphonic Voices, and Mixed Ensemble — opening the 2026/27 season together. The DSCC Spring Concert follows on May 2, 2027, when the same three choruses return to close out the season. Both concerts begin at 7:30pm at the Morton H. Meyerson Symphony Center. Tickets are $30 per seat and can be purchased directly through the Dallas Symphony Orchestra’s website using the links below.",
      images: [
        { src: "assets/img/dscc-fall-concert-flyer-singers.jpg", alt: "Flyer for the Dallas Symphony Children’s Chorus Fall Concert, Sunday, November 1 at 7:30pm at the Morton H. Meyerson Symphony Center, with a photo of choristers singing. Tickets at dallassymphony.org." },
        { src: "assets/img/dscc-fall-concert-flyer-meyerson.jpg", alt: "Flyer for the Dallas Symphony Children’s Chorus Fall Concert, Sunday, November 1 at 7:30pm at the Morton H. Meyerson Symphony Center, with a photo of the chorus on the Meyerson stage. Tickets at dallassymphony.org." }
      ],
      ctas: [
        { label: "Buy Fall Concert Tickets", href: "https://www.dallassymphony.org/productions/dscc-fall-concert-2026/" },
        { label: "Buy Spring Concert Tickets", href: "https://www.dallassymphony.org/productions/dscc-spring-concert-2027/" }
      ]
    },
    {
      year: 2026,
      date: "August 28, 2026",
      sortDate: "2026-08-28",
      title: "Choristers Join Foreigner at Fair Park",
      blurb: "Symphonic Voices took the stage with the rock band Foreigner at the Dos Equis Pavilion, performing the band’s hit “I Want to Know What Love Is” in front of a sold-out crowd.",
      videoId: "7Aa4BVeEmuE",
      ctas: [
        { label: "More Recordings", href: "media.html", internal: true }
      ]
    },
    {
      year: 2026,
      date: "May 15, 16 & 17, 2026",
      sortDate: "2026-05-15",
      title: "Symphonic Voices Performs Mahler’s Symphony No. 8 with the DSO",
      blurb: [
        "Symphonic Voices joined the Dallas Symphony Orchestra, the Dallas Symphony Chorus, and the Baltimore Choral Arts Society for three performances of Mahler’s Symphony No. 8, the “Symphony of a Thousand,” at the Morton H. Meyerson Symphony Center on May 15, 16, and 17, 2026. Music Director Fabio Luisi conducted, with Anthony Blake Clark as chorus director of the Dallas Symphony Chorus and eight vocal soloists (listed in the program below).",
        "Performed without intermission in about an hour, the symphony falls into two parts. The first sets the hymn “Come, Creative Spirit,” whose message of inspiration foreshadows what follows. The second is based on the final scene of Goethe’s Faust, in which Faust’s soul is carried to heaven and redeemed through love. The Dallas Symphony Orchestra calls it one of the greatest works in the concert repertoire.",
        "It is also one of the rarest, because of its enormous scale. Mahler asked for far more than a typical concert uses: a very large orchestra with an organ and extra brass players placed apart from the main stage, two full adult choruses, a children’s chorus, and eight vocal soloists. At its premiere in Munich in 1910, with Mahler himself conducting, roughly a thousand performers took part, which is how the nickname came about. Putting that many musicians on one stage takes a hall with enough room, several choruses prepared separately and brought together, extra rehearsal time, and a considerable budget, so few orchestras attempt it. Singing in it was a rare opportunity for our choristers to take part in a landmark of the repertoire alongside professional musicians."
      ],
      program: [
        {
          choir: "Part One",
          leads: "Fabio Luisi, conductor",
          pieces: [
            ["Hymn: \u201cCome, Creative Spirit\u201d", "Gustav Mahler, Symphony No. 8"]
          ]
        },
        {
          choir: "Part Two",
          leads: "Fabio Luisi, conductor",
          pieces: [
            ["Final scene of Goethe\u2019s Faust", "Gustav Mahler, Symphony No. 8"]
          ]
        },
        {
          choir: "Choruses",
          leads: "Performed without intermission, about 60 minutes",
          pieces: [
            ["Dallas Symphony Chorus", "Anthony Blake Clark, chorus director"],
            ["Symphonic Voices, Dallas Symphony Children\u2019s Chorus", "Ellie Lin, artistic director"],
            ["Baltimore Choral Arts Society"]
          ]
        },
        {
          choir: "Soloists",
          pieces: [
            ["Rachel Willis S\u00f8rensen", "soprano"],
            ["Meghan Kasanders", "soprano"],
            ["Deanna Breiwick", "soprano"],
            ["Olesya Petrova", "mezzo-soprano"],
            ["Ren\u00e9e Tatum", "mezzo-soprano"],
            ["Limmie Pulliam", "tenor"],
            ["Luke Sutliff", "baritone"],
            ["Insung Sim", "bass"]
          ]
        }
      ]
    },
    {
      year: 2026,
      date: "April 19, 2026",
      sortDate: "2026-04-19",
      title: "DSCC Spring Concert Caps a Milestone Season",
      blurb: "All three choruses closed out the 2025/26 season together at the Meyerson, marking the ensemble’s fourth season of concerts since its founding."
    },
    {
      year: 2026,
      date: "February 2026",
      sortDate: "2026-02-01",
      title: "Auditions Open for the 2026/27 Season",
      blurb: "Auditions for Training Choir, Symphonic Voices, and Mixed Ensemble opened for singers in grades 4–12, with no prior experience required for our entry-level choruses.",
      images: [
        { src: "assets/img/dscc-audition-flyer-2026-27.jpg", full: "assets/img/dscc-audition-flyer-2026-27-full.jpg", download: "DCC-2026-27-Audition-Flyer.jpg", alt: "Flyer reading “Join the Dallas Symphony Children’s Chorus: Make music and memories together. 2026–27 season auditions,” with a photo of the chorus and orchestra on the Meyerson stage and a portrait of artistic director Ellie Lin conducting. Auditions at Lovers Lane United Methodist Church, 9200 Inwood Road, Dallas. Students entering grades 4–8: April 20, 5–7pm; April 25, 9am–6pm; April 27, 5–7pm; May 4, 5–7pm. Students entering grades 9–12: April 20, 27, and May 4, 5–8pm. Scan the QR code to schedule an audition. Questions: Emma Jensen, 214-393-2898." }
      ]
    }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var yearListEl = document.querySelector(".year-list");
    var listEl = document.querySelector(".news-list");
    if (!yearListEl || !listEl) return;

    /* Season label for a date: Aug 1 starts a new season ("2026/27"). */
    function pad(x) { return (x < 10 ? "0" : "") + x; }
    function seasonOfDate(dateStr) {
      var y = Number(dateStr.slice(0, 4));
      var m = Number(dateStr.slice(5, 7));
      var start = m >= 8 ? y : y - 1;
      return start + "/" + pad((start + 1) % 100);
    }
    function seasonOf(item) { return item.season || seasonOfDate(item.sortDate); }

    var seasons = [];
    NEWS_ITEMS.forEach(function (item) {
      var s = seasonOf(item);
      if (seasons.indexOf(s) === -1) seasons.push(s);
    });
    seasons.sort(function (a, b) { return a < b ? 1 : -1; });

    if (!seasons.length) {
      listEl.innerHTML = '<p class="news-empty">No announcements have been posted yet.</p>';
      return;
    }

    var today = new Date();
    var currentSeason = seasonOfDate(today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate()));
    var defaultSeason = seasons.indexOf(currentSeason) !== -1 ? currentSeason : seasons[0];

    seasons.forEach(function (season) {
      var count = NEWS_ITEMS.filter(function (i) { return seasonOf(i) === season; }).length;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "year-list__btn";
      btn.setAttribute("data-season", season);
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = "<span>" + season + "</span><span class=\"year-list__count\">" + count + "</span>";
      btn.addEventListener("click", function () { selectSeason(season); });
      yearListEl.appendChild(btn);
    });

    /* Optional flyers/images ("images" = [{ src, alt }, ...]). Each opens in
       the page-wide flyer viewer in main.js; without JavaScript the link
       simply opens the image file. */
    function addImages(card, item) {
      if (!item.images || !item.images.length) return;
      var wrap = document.createElement("div");
      wrap.className = "flyer-row";
      item.images.forEach(function (img) {
        var a = document.createElement("a");
        a.className = "flyer-row__link";
        a.href = img.full || img.src;
        if (img.download) a.setAttribute("data-download", img.download);
        a.setAttribute("aria-haspopup", "dialog");
        var im = document.createElement("img");
        im.src = img.src;
        im.alt = img.alt;
        im.loading = "lazy";
        im.width = 601;
        im.height = 801;
        a.appendChild(im);
        var vh = document.createElement("span");
        vh.className = "visually-hidden";
        vh.textContent = " (opens a larger view)";
        a.appendChild(vh);
        wrap.appendChild(a);
      });
      card.appendChild(wrap);
    }

  /* Optional concert program ("program" = [{ choir, leads, pieces: [[title, credit, optionalVideoLink], ...] }, ...]).
     Shown as a collapsed "View the program" section so the card stays short. */
  function programBlock(program) {
    if (!program || !program.length) return null;
    var details = document.createElement("details");
    details.className = "concert-program";
    var summary = document.createElement("summary");
    summary.textContent = "View the program";
    details.appendChild(summary);
    var body = document.createElement("div");
    body.className = "concert-program__body";
    program.forEach(function (set) {
      var sec = document.createElement("section");
      sec.className = "concert-program__set";
      var h = document.createElement("h4");
      h.textContent = set.choir;
      sec.appendChild(h);
      if (set.leads) {
        var lp = document.createElement("p");
        lp.className = "concert-program__leads";
        lp.textContent = set.leads;
        sec.appendChild(lp);
      }
      var ul = document.createElement("ul");
      (set.pieces || []).forEach(function (pc) {
        var li = document.createElement("li");
        li.appendChild(document.createTextNode(pc[0]));
        if (pc[1]) {
          var cr = document.createElement("span");
          cr.className = "concert-program__credit";
          cr.textContent = pc[1];
          li.appendChild(cr);
        }
        if (pc[2]) {
          var w = document.createElement("a");
          w.className = "concert-program__watch";
          w.textContent = "Watch the video";
          w.href = pc[2];
          var rec = window.DCCMedia && window.DCCMedia.find(pc[2].split("#")[1]);
          if (rec && rec.videoId) {
            w.setAttribute("data-video-id", rec.videoId);
            w.setAttribute("data-video-title", rec.title);
          }
          w.setAttribute("aria-label", "Watch the video of " + pc[0]);
          li.appendChild(w);
        }
        ul.appendChild(li);
      });
      sec.appendChild(ul);
      body.appendChild(sec);
    });
    details.appendChild(body);
    return details;
  }

    function cardTemplate(item) {
      var card = document.createElement("article");
      card.className = "news-card";
      var time = document.createElement("time");
      time.textContent = item.date;
      var h3 = document.createElement("h3");
      h3.textContent = item.title;
      var p = document.createElement("p");
      /* blurb is one string, or an array of strings for a multi-paragraph entry */
      var blurbs = Array.isArray(item.blurb) ? item.blurb : [item.blurb];
      p.textContent = blurbs[0];
      card.appendChild(time);
      card.appendChild(h3);
      card.appendChild(p);
      blurbs.slice(1).forEach(function (text) {
        var more = document.createElement("p");
        more.textContent = text;
        card.appendChild(more);
      });

      var prog = programBlock(item.program);
      if (prog) card.appendChild(prog);

      /* Optional YouTube recording ("videoId" = the part after /embed/ or
         "watch?v="). Uses the same privacy-enhanced youtube-nocookie embed as
         the Media page. */
      if (item.videoId) {
        var embed = document.createElement("div");
        embed.className = "video-embed";
        if (window.DCCVideo) {
          /* Thumbnail with a play button; opens the video in a pop-up on this page. */
          embed.appendChild(window.DCCVideo.poster({ videoId: item.videoId, title: item.title }));
        } else {
          var iframe = document.createElement("iframe");
          iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(item.videoId) + "?rel=0";
          iframe.title = "Video: " + item.title;
          iframe.loading = "lazy";
          iframe.setAttribute("frameborder", "0");
          iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
          iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
          iframe.setAttribute("allowfullscreen", "");
          embed.appendChild(iframe);
        }
        // Offset outline behind the video, same treatment as the Give page video.
        var frame = document.createElement("div");
        frame.className = "frame";
        frame.setAttribute("aria-hidden", "true");
        embed.appendChild(frame);
        card.appendChild(embed);
      }

      /* Optional call-to-action buttons (e.g. "Buy Tickets" linking out to
         the DSO’s site). Mirrors the external-link button markup used on
         index.html / our-connection-to-the-dso.html -- diagonal arrow icon
         plus visually-hidden "(opens in a new tab)" text -- built with the
         DOM API since this list is rendered from plain data, not HTML. */
      if (item.ctas && item.ctas.length) {
        var svgNS = "http://www.w3.org/2000/svg";
        var row = document.createElement("div");
        row.className = "btn-row mt-sm";
        item.ctas.forEach(function (cta) {
          var a = document.createElement("a");
          a.href = cta.href;
          a.appendChild(document.createTextNode(cta.label));

          /* An "internal" CTA stays in the same tab and skips the external-
             link arrow / "(opens in a new tab)" text. */
          if (cta.internal) {
            a.className = "btn btn--outline";
            row.appendChild(a);
            return;
          }
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "btn btn--accent btn--external";

          var vh = document.createElement("span");
          vh.className = "visually-hidden";
          vh.textContent = " (opens in a new tab)";
          a.appendChild(vh);

          var svg = document.createElementNS(svgNS, "svg");
          svg.setAttribute("viewBox", "0 0 16 16");
          svg.setAttribute("fill", "none");
          var path = document.createElementNS(svgNS, "path");
          path.setAttribute("d", "M5 11 11 5M11 5H6M11 5v5");
          path.setAttribute("stroke", "currentColor");
          path.setAttribute("stroke-width", "1.4");
          path.setAttribute("stroke-linecap", "round");
          path.setAttribute("stroke-linejoin", "round");
          svg.appendChild(path);
          a.appendChild(svg);

          row.appendChild(a);
        });
        card.appendChild(row);
      }

      addImages(card, item);

      return card;
    }

    function selectSeason(season) {
      var buttons = yearListEl.querySelectorAll(".year-list__btn");
      for (var i = 0; i < buttons.length; i++) {
        var isActive = buttons[i].getAttribute("data-season") === season;
        buttons[i].classList.toggle("is-active", isActive);
        buttons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
      }

      var items = NEWS_ITEMS
        .filter(function (i) { return seasonOf(i) === season; })
        .sort(function (a, b) { return a.sortDate < b.sortDate ? 1 : -1; });

      listEl.innerHTML = "";
      if (!items.length) {
        listEl.innerHTML = '<p class="news-empty">No announcements posted for the ' + season + ' season yet.</p>';
        return;
      }
      items.forEach(function (item) { listEl.appendChild(cardTemplate(item)); });
    }

    selectSeason(defaultSeason);
  });
})();
