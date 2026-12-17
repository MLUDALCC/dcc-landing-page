/* ============================================================================
   Video poster + pop-up player (shared: Media page, Give page)

   Shows a recording as its YouTube thumbnail with a play button. Clicking it
   opens the video in a large pop-up player (about 95% of the window on a
   computer; the full screen on a phone). Browsers without <dialog> support
   play the video in place instead.

   Use from code:   DCCVideo.poster({ videoId, title })  -> a <button> element
   Use from HTML:   <div class="video-embed" data-video-id="ID"
                         data-video-title="Title"> ...fallback iframe... </div>
                    (the fallback inside is replaced by the poster when this
                    script runs, so the video still works without JavaScript)
   ========================================================================= */
(function () {
  "use strict";

  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }

    var EMBED_ALLOW = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    function makeIframe(item, autoplay) {
      var iframe = document.createElement("iframe");
      var src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(item.videoId) + "?rel=0" + (autoplay ? "&autoplay=1" : "");
      if (autoplay && /^https?:$/.test(location.protocol)) {
        /* lets the pop-up hear when the video ends and close itself */
        src += "&enablejsapi=1&origin=" + encodeURIComponent(location.origin);
        iframe.addEventListener("load", function () {
          try { iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"); } catch (err) {}
        });
      }
      iframe.src = src;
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


    /* Close the pop-up when the video finishes (YouTube reports state 0 = ended). */
    window.addEventListener("message", function (e) {
      if (!lightbox || !lightbox.open || e.origin !== "https://www.youtube-nocookie.com") return;
      var data = e.data;
      if (typeof data === "string") { try { data = JSON.parse(data); } catch (err) { return; } }
      if (!data) return;
      var ended = (data.event === "onStateChange" && data.info === 0) ||
                  (data.event === "infoDelivery" && data.info && data.info.playerState === 0);
      if (ended) lightbox.close();
    });

    /* Links like <a href="media.html#..." data-video-id="..."> play the video in
       a pop-up on the current page. Without JavaScript, or with a modified click
       (new tab, etc.), they still go to the Media page. */
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest("a[data-video-id]");
      if (!a || typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) return;
      e.preventDefault();
      openPlayer({ videoId: a.getAttribute("data-video-id"), title: a.getAttribute("data-video-title") || "Video" }, a);
    });

    window.DCCVideo = { poster: poster, open: openPlayer };

    /* Turn any <div class="video-embed" data-video-id="..."> into a poster. */
    function enhance() {
      var nodes = document.querySelectorAll(".video-embed[data-video-id]");
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var item = { videoId: n.getAttribute("data-video-id"), title: n.getAttribute("data-video-title") || "Video" };
        n.innerHTML = "";
        n.appendChild(poster(item));
      }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance);
    else enhance();
})();
