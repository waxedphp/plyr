# Plyr

A simple, accessible and customisable media player for Video, Audio, YouTube and Vimeo.

[https://github.com/sampotts/plyr](https://github.com/sampotts/plyr)

MIT license

---
### HTML:

A video or audio from your server:

```html
<video class="waxed-plyr" data-name="player" controls playsinline>
  <source src="/media/video.mp4" type="video/mp4">
</video>
```

YouTube or Vimeo:

```html
<div class="waxed-plyr" data-name="player">
  <iframe src="https://www.youtube.com/embed/bTqVqk7FSmY?enablejsapi=1" allowfullscreen allow="autoplay"></iframe>
</div>
```

An empty player, which gets its video from PHP by `setSource()`:

```html
<div class="waxed-plyr" data-name="player"></div>
```

Options of Plyr can be in `data-plyr-config`, for example the buttons:

```html
<video class="waxed-plyr" data-name="player"
  data-plyr-config='{"controls": ["play", "progress", "mute", "volume", "download"]}'>
```

---
### PHP:

```php
use Waxedphp\Plyr\Setter as Plyr;

$player = new Plyr($waxed);
$player->setSource([
    'type' => 'video',
    'title' => 'My video',
    'sources' => [
      ['src' => '/media/video.mp4', 'type' => 'video/mp4'],
    ],
  ])
  ->setVolume(0.5)
  ->setCurrentTime(12.5);

$waxed->pick('main')->display(['player' => $player->value()], 'template');
```

For YouTube, use `['src' => 'bTqVqk7FSmY', 'provider' => 'youtube']`. For Vimeo, the provider is `vimeo`.

### Commands

| Method | What it does |
|---|---|
| `play()`, `pause()`, `stop()` | Browsers can refuse `play()`, until the visitor clicks on the page |
| `rewind(10)`, `forward(10)` | Moves by seconds |
| `increaseVolume(0.1)`, `decreaseVolume(0.1)` | Changes the volume, which is from 0 to 1 |
| `toggleCaptions(true)` | Shows or hides captions |
| `toggleControls(false)` | Shows or hides controls |
| `setPreviewThumbnails('/media/thumbs.vtt')` | Small pictures above the timeline |
| `airplay()` | Opens AirPlay, only in Safari |
| `resetCommands()` | Forgets the commands. `value()` does it too |

### Options

| Method | Value |
|---|---|
| `setSource([...])` | The video or audio, see above |
| `setCurrentTime(125.5)` | Seconds |
| `setVolume(0.9)` | From 0 to 1 |
| `setMuted(true)` | |
| `setSpeed(1.5)` | |
| `setQuality(720)` | One of the qualities of your video, a whole number |
| `setLoop(true)` | |
| `setPoster('/media/poster.jpg')` | Picture before the start |
| `setAutoplay(true)` | |
| `setCurrentTrack(0)` | Index of captions, `-1` is none |
| `setLanguage('en')` | Language of captions |
| `setPip(true)` | Picture in picture. Browsers need a click of the visitor before it |
| `setRatio('16:9')` | |
| `setDownload('/media/video.mp4')` | Address for the download button, only `http` or `https` |

`setVolume()`, `setSpeed()`, `setQuality()` and `setCurrentTime()` need a version of waxedphp/waxedphp newer than 0.3.27.
