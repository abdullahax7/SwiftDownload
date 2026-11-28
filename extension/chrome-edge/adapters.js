/*
 * SwiftDownload: website adapters. The generic detector (network responses + page scanning)
 * works on any site; an adapter only adds site-specific knowledge: which network requests are
 * pieces of a player's stream rather than files, page metadata, and what cannot be downloaded.
 * Adapters never change the global classification rules.
 *
 * Each adapter declares: id, name, match(hostname), detection (methods used), capabilities,
 * limitations (shown to the user), permissions (beyond the extension's own) and optionally
 * filterNetwork(url) → false to ignore a request, floatingButton: false, pageInfo(document),
 * pageVideo(url) → is this the page of one video (SwiftDownload can then read its qualities
 * with yt-dlp from the page address; capabilities.page).
 */
(function (root) {
  const generic = {
    id: 'generic',
    name: 'Any website',
    match: () => true,
    detection: ['network responses (MIME type, Content-Disposition, size)', 'page elements (video, audio, source, img, links, Open Graph and JSON-LD metadata)', 'browser downloads'],
    capabilities: { direct: true, hls: true, dash: true, images: true, documents: true, page: true },
    limitations:
      'Media the page loads from a direct file link or an unencrypted HLS/DASH stream is downloaded directly; for other players SwiftDownload reads the page with yt-dlp. DRM-protected (Widevine, PlayReady, FairPlay) and live streams are not supported.',
    permissions: [],
    floatingButton: true,
    pageVideo: () => true
  };

  const youtube = {
    id: 'youtube',
    name: 'YouTube',
    match: (host) => /(^|\.)youtube\.com$|(^|\.)youtube-nocookie\.com$|^youtu\.be$/.test(host),
    detection: ['page metadata (title)', 'the page address (qualities are read by yt-dlp in SwiftDownload)'],
    capabilities: { direct: false, hls: false, dash: false, images: true, documents: true, page: true },
    limitations:
      "YouTube delivers video in pieces that are not files, so nothing is listed here: use the Download video button on the player, which reads the qualities with yt-dlp in SwiftDownload. YouTube's Terms of Service restrict downloading to YouTube's own features (such as YouTube Premium offline downloads); whether you may download a video is your responsibility.",
    permissions: [],
    floatingButton: true,
    // One video: a watch page, a Short, an embedded player. Not the home page, search or channels.
    pageVideo: (url) => /^https:\/\/[^/]+\/(watch\?|shorts\/|embed\/|live\/|clip\/)[^/]/.test(url) || /^https:\/\/youtu\.be\/[\w-]/.test(url),
    // The player fetches the video in byte-range pieces from googlevideo.com; none is a file.
    filterNetwork: (url) => !/^https:\/\/[^/]*\.googlevideo\.com\/videoplayback/i.test(url),
    pageInfo(doc) {
      const og = doc.querySelector('meta[property="og:title"]');
      const title = (og && og.content) || doc.title.replace(/\s*-\s*YouTube\s*$/, '');
      return { title: title || null, unsupported: true };
    }
  };

  const adapters = [youtube];

  function hostOf(url) {
    try {
      return new URL(url).hostname.toLowerCase();
    } catch (e) {
      return '';
    }
  }

  function forUrl(url) {
    const host = hostOf(url);
    return adapters.find((a) => a.match(host)) || generic;
  }

  /** Should a network request seen on `pageUrl` be considered at all? */
  function allowNetwork(pageUrl, requestUrl) {
    const a = forUrl(pageUrl);
    if (a.filterNetwork && !a.filterNetwork(requestUrl)) return false;
    // googlevideo pieces can also appear on pages embedding a YouTube player.
    return youtube.filterNetwork(requestUrl);
  }

  /** Plain description for the popup (no functions). */
  function describe(url) {
    const a = forUrl(url);
    return { id: a.id, name: a.name, limitations: a.limitations, capabilities: a.capabilities, detection: a.detection, unsupported: a.capabilities.direct === false, page: !!a.capabilities.page };
  }

  root.SwiftAdapters = { generic, all: [generic, ...adapters], forUrl, allowNetwork, describe, hostOf };
})(globalThis);
