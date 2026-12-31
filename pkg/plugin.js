
;(function ( $, window, document, undefined ) {

    var pluginName = 'plyr',
        _search = '.waxed-plyr',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false,
        allowedOptions = [
        'currentTime',
        'volume',
        'muted',
        'speed',
        'quality',
        'loop',
        'source',
        'poster',
        'previewThumbnails',
        'autoplay',
        'currentTrack',
        'language',
        'pip',
        'ratio',
        'download'
        ],
        allowedCommands = [
        'play',
        'pause',
        'stop',
        'rewind',
        'forward',
        'increaseVolume',
        'decreaseVolume',
        'toggleCaptions',
        'airplay',
        'setPreviewThumbnails',
        'toggleControls'
        ];


    // Icons of Plyr 3.8.5 (MIT license). They are here, so the browsers
    // of your visitors don't have to load them from cdn.plyr.io.
    const icons = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs/><symbol id="plyr-airplay" viewBox="0 0 18 18"><path d="M16 1H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3v-2H3V3h12v8h-2v2h3a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1"/><path d="M4 17h10l-5-6z"/></symbol><symbol id="plyr-captions-off" viewBox="0 0 18 18"><path fill-opacity=".5" fill-rule="evenodd" d="M1 1c-.6 0-1 .4-1 1v11c0 .6.4 1 1 1h4.6l2.7 2.7c.2.2.4.3.7.3s.5-.1.7-.3l2.7-2.7H17c.6 0 1-.4 1-1V2c0-.6-.4-1-1-1zm4.52 10.15c1.99 0 3.01-1.32 3.28-2.41l-1.29-.39c-.19.66-.78 1.45-1.99 1.45-1.14 0-2.2-.83-2.2-2.34 0-1.61 1.12-2.37 2.18-2.37 1.23 0 1.78.75 1.95 1.43l1.3-.41C8.47 4.96 7.46 3.76 5.5 3.76c-1.9 0-3.61 1.44-3.61 3.7s1.65 3.69 3.63 3.69m7.57 0c1.99 0 3.01-1.32 3.28-2.41l-1.29-.39c-.19.66-.78 1.45-1.99 1.45-1.14 0-2.2-.83-2.2-2.34 0-1.61 1.12-2.37 2.18-2.37 1.23 0 1.78.75 1.95 1.43l1.3-.41c-.28-1.15-1.29-2.35-3.25-2.35-1.9 0-3.61 1.44-3.61 3.7s1.65 3.69 3.63 3.69"/></symbol><symbol id="plyr-captions-on" viewBox="0 0 18 18"><path fill-rule="evenodd" d="M1 1c-.6 0-1 .4-1 1v11c0 .6.4 1 1 1h4.6l2.7 2.7c.2.2.4.3.7.3s.5-.1.7-.3l2.7-2.7H17c.6 0 1-.4 1-1V2c0-.6-.4-1-1-1zm4.52 10.15c1.99 0 3.01-1.32 3.28-2.41l-1.29-.39c-.19.66-.78 1.45-1.99 1.45-1.14 0-2.2-.83-2.2-2.34 0-1.61 1.12-2.37 2.18-2.37 1.23 0 1.78.75 1.95 1.43l1.3-.41C8.47 4.96 7.46 3.76 5.5 3.76c-1.9 0-3.61 1.44-3.61 3.7s1.65 3.69 3.63 3.69m7.57 0c1.99 0 3.01-1.32 3.28-2.41l-1.29-.39c-.19.66-.78 1.45-1.99 1.45-1.14 0-2.2-.83-2.2-2.34 0-1.61 1.12-2.37 2.18-2.37 1.23 0 1.78.75 1.95 1.43l1.3-.41c-.28-1.15-1.29-2.35-3.25-2.35-1.9 0-3.61 1.44-3.61 3.7s1.65 3.69 3.63 3.69"/></symbol><symbol id="plyr-download" viewBox="0 0 18 18"><path d="M9 13c.3 0 .5-.1.7-.3L15.4 7 14 5.6l-4 4V1H8v8.6l-4-4L2.6 7l5.7 5.7c.2.2.4.3.7.3M2 15h14v2H2z"/></symbol><symbol id="plyr-enter-fullscreen" viewBox="0 0 18 18"><path d="M10 3h3.6l-4 4L11 8.4l4-4V8h2V1h-7zM7 9.6l-4 4V10H1v7h7v-2H4.4l4-4z"/></symbol><symbol id="plyr-exit-fullscreen" viewBox="0 0 18 18"><path d="M1 12h3.6l-4 4L2 17.4l4-4V17h2v-7H1zM16 .6l-4 4V1h-2v7h7V6h-3.6l4-4z"/></symbol><symbol id="plyr-fast-forward" viewBox="0 0 18 18"><path d="M7.875 7.171 0 1v16l7.875-6.171V17L18 9 7.875 1z"/></symbol><symbol id="plyr-logo-vimeo" viewBox="0 0 18 18"><path d="M17 5.3c-.1 1.6-1.2 3.7-3.3 6.4-2.2 2.8-4 4.2-5.5 4.2-.9 0-1.7-.9-2.4-2.6C5 10.9 4.4 6 3 6c-.1 0-.5.3-1.2.8l-.8-1c.8-.7 3.5-3.4 4.7-3.5S7.7 3 8 4.8c.3 2 .8 6.1 1.8 6.1.9 0 2.5-3.4 2.6-4 .1-.9-.3-1.9-2.3-1.1.8-2.6 2.3-3.8 4.5-3.8q2.55.15 2.4 3.3"/></symbol><symbol id="plyr-logo-youtube" viewBox="0 0 18 18"><path d="M16.8 5.8c-.2-1.3-.8-2.2-2.2-2.4C12.4 3 9 3 9 3s-3.4 0-5.6.4C2 3.6 1.3 4.5 1.2 5.8 1 7.1 1 9 1 9s0 1.9.2 3.2.8 2.2 2.2 2.4C5.6 15 9 15 9 15s3.4 0 5.6-.4c1.4-.3 2-1.1 2.2-2.4S17 9 17 9s0-1.9-.2-3.2M7 12V6l5 3z"/></symbol><symbol id="plyr-muted" viewBox="0 0 18 18"><path d="m12.4 12.5 2.1-2.1 2.1 2.1 1.4-1.4L15.9 9 18 6.9l-1.4-1.4-2.1 2.1-2.1-2.1L11 6.9 13.1 9 11 11.1zM3.786 6.008H.714C.286 6.008 0 6.31 0 6.76v4.512c0 .452.286.752.714.752h3.072l4.071 3.858c.5.3 1.143 0 1.143-.602V2.752c0-.601-.643-.977-1.143-.601z"/></symbol><symbol id="plyr-pause" viewBox="0 0 18 18"><path d="M6 1H3c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h3c.6 0 1-.4 1-1V2c0-.6-.4-1-1-1M12 1c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h3c.6 0 1-.4 1-1V2c0-.6-.4-1-1-1z"/></symbol><symbol id="plyr-pip" viewBox="0 0 18 18"><path d="M13.293 3.293 7.022 9.564l1.414 1.414 6.271-6.271L17 7V1h-6z"/><path d="M13 15H3V5h5V3H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6h-2z"/></symbol><symbol id="plyr-play" viewBox="0 0 18 18"><path d="M15.562 8.1 3.87.225C3.052-.337 2 .225 2 1.125v15.75c0 .9 1.052 1.462 1.87.9L15.563 9.9c.584-.45.584-1.35 0-1.8"/></symbol><symbol id="plyr-restart" viewBox="0 0 18 18"><path d="m9.7 1.2.7 6.4 2.1-2.1c1.9 1.9 1.9 5.1 0 7-.9 1-2.2 1.5-3.5 1.5s-2.6-.5-3.5-1.5c-1.9-1.9-1.9-5.1 0-7 .6-.6 1.4-1.1 2.3-1.3l-.6-1.9C6 2.6 4.9 3.2 4 4.1 1.3 6.8 1.3 11.2 4 14c1.3 1.3 3.1 2 4.9 2 1.9 0 3.6-.7 4.9-2 2.7-2.7 2.7-7.1 0-9.9L16 1.9z"/></symbol><symbol id="plyr-rewind" viewBox="0 0 18 18"><path d="M10.125 1 0 9l10.125 8v-6.171L18 17V1l-7.875 6.171z"/></symbol><symbol id="plyr-settings" viewBox="0 0 18 18"><path d="M16.135 7.784a2 2 0 0 1-1.23-2.969c.322-.536.225-.998-.094-1.316l-.31-.31c-.318-.318-.78-.415-1.316-.094a2 2 0 0 1-2.969-1.23C10.065 1.258 9.669 1 9.219 1h-.438c-.45 0-.845.258-.997.865a2 2 0 0 1-2.969 1.23c-.536-.322-.999-.225-1.317.093l-.31.31c-.318.318-.415.781-.093 1.317a2 2 0 0 1-1.23 2.969C1.26 7.935 1 8.33 1 8.781v.438c0 .45.258.845.865.997a2 2 0 0 1 1.23 2.969c-.322.536-.225.998.094 1.316l.31.31c.319.319.782.415 1.316.094a2 2 0 0 1 2.969 1.23c.151.607.547.865.997.865h.438c.45 0 .845-.258.997-.865a2 2 0 0 1 2.969-1.23c.535.321.997.225 1.316-.094l.31-.31c.318-.318.415-.781.094-1.316a2 2 0 0 1 1.23-2.969c.607-.151.865-.547.865-.997v-.438c0-.451-.26-.846-.865-.997M9 12a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/></symbol><symbol id="plyr-volume" viewBox="0 0 18 18"><path d="M15.6 3.3c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4C15.4 5.9 16 7.4 16 9s-.6 3.1-1.8 4.3c-.4.4-.4 1 0 1.4.2.2.5.3.7.3.3 0 .5-.1.7-.3C17.1 13.2 18 11.2 18 9s-.9-4.2-2.4-5.7"/><path d="M11.282 5.282a.91.91 0 0 0 0 1.316c.735.735.995 1.458.995 2.402 0 .936-.425 1.917-.995 2.487a.91.91 0 0 0 0 1.316c.145.145.636.262 1.018.156a.7.7 0 0 0 .298-.156C13.773 11.733 14.13 10.16 14.13 9q.001-.255-.011-.51c-.053-.992-.319-2.005-1.522-3.208a.91.91 0 0 0-1.316 0M3.786 6.008H.714C.286 6.008 0 6.31 0 6.76v4.512c0 .452.286.752.714.752h3.072l4.071 3.858c.5.3 1.143 0 1.143-.602V2.752c0-.601-.643-.977-1.143-.601z"/></symbol></svg>';

    function addIcons() {
      if (document.getElementById('waxed-plyr-icons')) return;
      const el = document.createElement('div');
      el.id = 'waxed-plyr-icons';
      el.hidden = true;
      el.innerHTML = icons;
      document.body.prepend(el);
    }

    // only links to files, never "javascript:"
    function isSafeUrl(url) {
      try {
        return ['http:', 'https:'].includes(new URL(url, window.location.href).protocol);
      } catch (e) {
        return false;
      }
    }

    function warn(text, e) {
      console.warn('waxed-plyr: ' + text, (e && e.message) ? e.message : '');
    }


    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = pluginName;
      this.dd = dd;
      this.name = '';
      this.cfg = {
      };

      this.player = null;
      this.ready = false;
      this.waiting = [];
      this.loading = [];

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        this._keepElement();

        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);
        if ((typeof rec != 'object')||(!rec)) { return; };
        const config = rec.config || {};

        // the source must be the first, because it resets the player
        if (config.source) this._source(config.source);
        if (!that.player) return;

        this._whenReady(function() {
          for (var x in config) {
            if ((x != 'source') && (allowedOptions.includes(x))) {
              that._option(x, config[x]);
            };
          }
          if (Array.isArray(rec.commands)) {
            for (var i = 0; i < rec.commands.length; i++) {
              const o = rec.commands[i];
              if ((o) && (allowedCommands.includes(o.cmd))) that._command(o);
            }
          };
        });
      },

      this._option = function(name, value) {
        const player = that.player;
        try {
          switch (name) {
            case 'currentTime':
              that._whenLoaded(function() { player.currentTime = value; });
              break;
            case 'pip':
              that._whenLoaded(function() { that._pip(value); });
              break;
            case 'ratio':
              that._ratio(value);
              break;
            case 'download':
              if (isSafeUrl(value)) player.download = value;
              else warn('this address for download is not allowed');
              break;
            default:
              player[name] = value;
          }
        } catch (e) {
          warn(name, e);
        }



      },

      this._command = function(o) {
        const run = function() {
          try {
            const result = (typeof o.value != 'undefined')
              ? that.player[o.cmd](o.value) : that.player[o.cmd]();
            // browsers can refuse to play, until the visitor clicks on the page
            if ((result) && (typeof result.catch == 'function')) {
              result.catch(function(e) { warn(o.cmd, e); });
            }
          } catch (e) {
            warn(o.cmd, e);
          }
        };
        if ((o.cmd == 'rewind') || (o.cmd == 'forward')) {
          that._whenLoaded(run);
        } else {
          run();
        }
      },

      this._pip = function(value) {
        const media = that.player.media;
        if ((value) && (media) && (typeof media.requestPictureInPicture == 'function')) {
          media.requestPictureInPicture().catch(function(e) { warn('pip', e); });
        } else {
          that.player.pip = value;
        }
      },

      // player.ratio of Plyr 3.8.5 loses the value
      this._ratio = function(value) {
        const player = that.player;
        const a = /^(\d+):(\d+)$/.exec(value);
        if ((!a) || (!player.isVideo)) return;
        player.config.ratio = value;
        const wrapper = player.elements.wrapper;
        if (!wrapper) return;
        wrapper.style.aspectRatio = a[1] + ' / ' + a[2];
        if (player.isHTML5) wrapper.classList.add(player.config.classNames.videoFixedRatio);
      },

      this._source = function(source) {
        if ((!Array.isArray(source.sources)) || (!source.sources.length)) {
          warn('the source has no "sources"');
          return;
        }
        source = Object.assign({}, source);
        if (source.type != 'audio') source.type = 'video';
        if (!that.player) {
          const media = document.createElement(source.type);
          that.element.appendChild(media);
          if (!that._create(media)) return;
        }
        that.ready = false;
        that.waiting = [];
        that.loading = [];
        try {
          that.player.source = source;
        } catch (e) {
          warn('source', e);
        }
        that._keepElement();
      },

      // runs the function when the player accepts commands
      this._whenReady = function(f) {
        if (that.ready) f(); else that.waiting.push(f);
      },

      // runs the function when the length is known, so it is possible to seek
      this._whenLoaded = function(f) {
        if (that.player.duration > 0) f(); else that.loading.push(f);
      },

      /**
       * WaxedPHP finds the plugins by their class. But Plyr puts its own
       * element around the video, removes classes and replaces the video when
       * the source changes. So everything belongs to that outer element.
       */
      this._keepElement = function() {
        if (!that.player) return;
        const container = that.player.elements.container;
        if (!container) return;
        const old = that.element;
        if ((old !== container) && (!old.contains(container))) {
          for (const a of Array.from(old.attributes)) {
            if ((a.name.indexOf('data-') === 0) && (a.name.indexOf('data-plyr') !== 0)) {
              container.setAttribute(a.name, a.value);
            }
          }
          const data = $.data(old);
          for (const x in data) $.data(container, x, data[x]);
          $(old).removeClass('waxed-plyr');
          that.element = that.o = container;
        }
        $(that.element).addClass('waxed-plyr');
      },

      this._create = function(target) {
        const cfg = {
          blankVideo: 'data:video/mp4;base64,'
        };
        // your own iconUrl in data-plyr-config is still possible
        if ((target.getAttribute('data-plyr-config') || '').indexOf('iconUrl') < 0) {
          addIcons();
          cfg.iconUrl = '';
          cfg.loadSprite = false;
        }
        const player = new Plyr(target, cfg);
        const container = player.elements.container;
        if (!container) {
          warn('there is no video or audio which can be played');
          return false;
        }
        that.player = player;
        container.addEventListener('ready', function() {
          if (that.player !== player) return;
          that._keepElement();
          that.ready = true;
          that.waiting.splice(0).forEach(function(f) { f(); });
        }, true);
        const loaded = function() {
          if ((that.player === player) && (that.loading.length) && (player.duration > 0)) {
            that.loading.splice(0).forEach(function(f) { f(); });
          }
        };
        ['loadedmetadata', 'durationchange', 'canplay', 'playing', 'timeupdate'].forEach(function(name) {
          container.addEventListener(name, loaded, true);
        });
        return true;
      },

      this.free = function() {
        const player = that.player;
        that.player = null;
        that.waiting = [];
        that.loading = [];
        if (!player) return;
        try {
          player.pause();
          player.destroy();
        } catch (e) {
          warn('free', e);
        }
      },


      this.init=function() {

        const el = that.element;
        const isMedia = ['VIDEO', 'AUDIO'].includes(el.tagName);
        const inner = isMedia ? null : el.querySelector('video, audio');

        if (inner) {
          this._create(inner);
        } else if ((isMedia) || (el.querySelector('iframe')) || (el.hasAttribute('data-plyr-provider'))) {
          this._create(el);
        }
        // an empty element waits for the source from PHP

        //plyr replaces all class names, so this is a must:
        $(that.element).addClass('waxed-plyr');

        inited = true;
      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
