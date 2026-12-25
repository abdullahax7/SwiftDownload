# Changelog

## 1.5.2

- Browser extension: refreshed popup with a Pause/Resume toggle in place of the Take over checkbox, colored category icons, a version pill, and a modernized light/dark theme.

## 1.5.1

- Fixes: pasting and dropping link-list files (.csv, .lst, .list, .url) now works the same everywhere, and oversized .torrent files are rejected up front instead of failing later.
- Internal test fixes for torrent seeding settings.

## 1.5.0

- Newest downloads now appear at the top, and active downloads stay pinned above them.
- Taskbar icon shows overall download progress.
- The Download complete window closes instantly when you click a button.
- Resizable window that remembers its size, resizable and reorderable columns, and an optional left sidebar with counts.
- Batch URL import with number and letter ranges, drag and drop of .torrent files and link lists, and Ctrl+V to add.
- Refresh the address of an expired download and resume it, and optional clipboard link detection.
- Per-site headers, cookies and logins, per-download speed limit and queue order in Properties.
- Calculate MD5, SHA-1, SHA-256 and SHA-512 for finished files.
- After downloads finish: sleep, hibernate, exit, a sound, or a Defender scan.
- YouTube playlists, subtitles and embedded chapters, thumbnails and metadata.
- Search and select several items in the media detector.
- Torrents keep seeding with ratio and time limits, with peer and tracker details in Properties.
- Optional updates no longer block the app; install them when your downloads finish.

## 1.4.0

- yt-dlp and FFmpeg are now included: nothing extra to install for YouTube and other video sites, HD video and MP3.
- New Download video button on video players in your browser: pick a quality (highest first), audio only or MP3.
- The browser extension now updates itself together with the app. This one time, after updating, open your browser's extensions page and click the reload arrow on SwiftDownload.

## 1.3.0

- Download videos from YouTube and other video sites: paste the page link in Add URL and pick a quality (or audio only).
- Needs yt-dlp, which is not bundled: install it and set its path in Options > Media. HD qualities also need FFmpeg.
- Pause, resume, cancel and the per-download speed limit work for these downloads.

## 1.2.3

- Media downloads now show size, quality and format in detail: resolution, frame rate, video and audio codecs, audio channels, bitrate, the file type it will be saved as, and a table of every available format.

## 1.2.2

- Downloads started from the Media page now open the download list, selected and scrolled into view, so you can see their progress.
- New downloads that arrive while the Media page is open are shown the same way.

## 1.2.1

- Updates are now required: SwiftDownload can't be used until a new version is installed (no skipping, also after a restart or offline).
- While an update is pending, downloads pause and new ones are refused; downloads from the browser stay in the browser.
- If the update can't be downloaded it is retried every minute, with a link to download it from GitHub.

## 1.2.0

- Automatic updates: SwiftDownload now updates itself from GitHub (signed and verified).
- Toolbar fits the window; the filter and search box are no longer cut off.
- Extension pages are readable in dark mode.
- Credit line: Created with love by Webxoo.com.

## 1.1.0

**New: browser media detection**
- The extension finds video, audio, images, documents, archives and programs on any page, from network responses and from the page itself (players, links, images, Open Graph and JSON-LD), including content that loads later.
- Toolbar popup listing the page's media, with format, size, quality and download method; filters by type.
- Download button on video and audio players, with a quality menu for streams.
- Right-click **Download with SwiftDownload** on links, images, video and audio.
- New Options: file types to detect, excluded websites, player button, image button, list in the app.
- Clear status when the app isn't running, and a **Reconnect** button.
- New **Media** view in the app with filters and a format/quality picker.

**New: HLS and MPEG-DASH streams**
- Downloaded natively: choose the quality and audio track; segments download in parallel and resume after pauses, crashes and restarts.
- Separate video and audio are combined with FFmpeg when it's installed (optional).
- DRM-protected, live and unsupported streams are detected and reported clearly.
- Cookies are only sent to the server the stream came from.

**Improvements**
- Stream downloads show segment progress, and their size is marked as an estimate until finished.
- Toolbar fits the window: the filter and search box are no longer cut off.
- Extension pages are readable in dark mode.

## 1.0.0
- Segmented, resumable downloads; queue and scheduler; speed limits; categories; torrents and magnet links; browser download takeover.
