# Plyr video and audio player for WaxedPHP

A video and audio player for your [WaxedPHP](https://github.com/waxedphp/waxedphp) application, made with [Plyr](https://github.com/sampotts/plyr) 3.8.5. You can control it from PHP.

- **Your own videos and audio,** YouTube and Vimeo
- **Control from PHP:** change the video, start time, volume, speed and more
- **Private:** with your own videos, visitors load nothing from other servers

![The player with a video](doc/plyr.png)

## Install

```bash
composer require waxedphp/plyr
vendor/bin/wax --install=plyr
```

The second command installs Plyr from npm. The plugin needs `waxedphp/waxedphp` 0.3.28 or newer.

## Your first video

Add the plugin to your page:

```php
$waxed->plugin->uses('base', 'plyr')->inMethod(__CLASS__, __FUNCTION__);
```

Put the video in your template:

```html
<video class="waxed-plyr" data-name="player" controls playsinline>
  <source src="/media/video.mp4" type="video/mp4">
</video>
```

That's all you need for a working player. For audio, use `<audio>` in the same way.

### YouTube and Vimeo

```html
<div class="waxed-plyr" data-name="player">
  <iframe src="https://www.youtube.com/embed/bTqVqk7FSmY?enablejsapi=1" allowfullscreen allow="autoplay"></iframe>
</div>
```

These videos are loaded from YouTube or Vimeo, so your visitors' browsers contact them.

## Control it from PHP

The key in `display()` must be the same as `data-name`:

```php
use Waxedphp\Plyr\Setter as Plyr;

$player = new Plyr($waxed);
$player->setCurrentTime(12.5)->setVolume(0.5);

$waxed->pick('main')->display(['player' => $player->value()], 'template');
```

### Choose the video in PHP

Leave the element empty:

```html
<div class="waxed-plyr" data-name="player"></div>
```

and send the video:

```php
$player->setSource([
  'type' => 'video',
  'title' => 'My video',
  'poster' => '/media/poster.jpg',
  'sources' => [
    ['src' => '/media/video.mp4', 'type' => 'video/mp4'],
  ],
]);
```

You can use `setSource()` again later to change the video. For audio, the `type` is `audio`.

For YouTube, use the ID of the video:

```php
$player->setSource([
  'type' => 'video',
  'sources' => [
    ['src' => 'bTqVqk7FSmY', 'provider' => 'youtube'],
  ],
]);
```

For Vimeo, the provider is `vimeo`.

### Options

| Method | Value |
|---|---|
| `setSource([...])` | The video or audio |
| `setCurrentTime(12.5)` | Position in seconds |
| `setVolume(0.5)` | From 0 to 1 |
| `setMuted(true)` | Sound off or on |
| `setSpeed(1.5)` | 1 is the normal speed |
| `setLoop(true)` | Starts again at the end |
| `setPoster('/media/poster.jpg')` | Picture before the start |
| `setRatio('16:9')` | Shape of the player |
| `setQuality(720)` | One of the qualities of your video |
| `setLanguage('en')` | Language of the captions |
| `setCurrentTrack(0)` | Number of the captions, `-1` is none |
| `setPip(true)` | Picture in picture |
| `setDownload('/media/video.mp4')` | Address for the download button |

### Commands

| Method | What it does |
|---|---|
| `play()`, `pause()`, `stop()` | Controls the playing |
| `rewind(10)`, `forward(10)` | Moves by seconds |
| `increaseVolume(0.1)`, `decreaseVolume(0.1)` | Changes the volume |
| `toggleCaptions(true)` | Shows or hides the captions |
| `toggleControls(false)` | Shows or hides the controls |
| `setPreviewThumbnails('/media/thumbs.vtt')` | Small pictures above the timeline |

## Buttons and other settings

Put [options of Plyr](https://github.com/sampotts/plyr#options) into `data-plyr-config`, for example your own choice of buttons:

```html
<video class="waxed-plyr" data-name="player" controls
  data-plyr-config='{"controls": ["play", "progress", "mute", "volume", "download"]}'>
  <source src="/media/video.mp4" type="video/mp4">
</video>
```

The download button is shown only if you add it here.

## Look

Change the main color with CSS:

```css
:root { --plyr-color-main: #e4572e; }
```

Plyr puts its own element around your `<video>` and the class `waxed-plyr` moves there. So in your CSS, write `.waxed-plyr video` and not `video.waxed-plyr`.

## Good to know

- **Playing without a click:** browsers usually refuse `play()` with sound until the visitor clicks on the page. With `setMuted(true)` it normally works. Picture in picture always needs a click.
- **Moving in the video:** your web server must support range requests. Apache and nginx do, but the small server in PHP (`php -S`) doesn't.
- **If the player doesn't do something,** look in the browser console for messages starting with `waxed-plyr`.
- Before you deploy, run `vendor/bin/wax --compile`. Do it again after every update.

## License

MIT, the same as Plyr.
