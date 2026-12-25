/* YOUR VIDEOS
   To add one: put the .mp4 and a .jpg cover in the "work" folder,
   copy a { ... } block below, and change the words. The order here is the order on the page.

   type    "short" or "long". A "long" heading only shows up once there is a long video.
   title   name of the video
   skill   what it shows, in a few words
   did     what you did, in plain words
   views   as TikTok or YouTube shows it. Leave it out if there is nothing to show.
   from    where the footage came from. Say it here if it was a fan edit, a sample or a paid job.
   file    the name in the "work" folder, without .mp4 or .jpg
   shape   "16/9" wide, "9/16" tall, "4/3" or "1/1"
   sound   true only if the file has sound people should hear
   youtube use this instead of file for a YouTube video: the code after watch?v=
           (YouTube's own cover is used unless you also name one with file)
   opensYouTube  true if YouTube won't let it play on other sites (age-restricted)
   link    where to watch it. linkText is the words on that link.

   Keep each .mp4 under about 6 MB. Put long videos on YouTube. */

const VIEWS_CHECKED = 'December 24, 2026';

const WORK = [
  {
    type: 'long',
    title: 'CORE PLAYS FAMILY FEUD!',
    skill: 'Cuts and color grading',
    did: 'I helped edit this video. My part was cuts and color grading.',
    from: 'Published on Marlon’s YouTube channel, @Mar3LG.',
    youtube: 'XtRpqBRsGRM',
    shape: '16/9',
    link: 'https://www.youtube.com/watch?v=XtRpqBRsGRM',
    linkText: 'Watch on YouTube',
  },
  {
    type: 'long',
    title: 'I Got MVP In CORE Basketball Championship!',
    skill: 'Cuts and color grading',
    did: 'I helped edit this video. My part was cuts and color grading.',
    from: 'Published on Marlon’s YouTube channel, @Mar3LG.',
    youtube: 'ZGOiZnES22Q',
    shape: '16/9',
    link: 'https://www.youtube.com/watch?v=ZGOiZnES22Q',
    linkText: 'Watch on YouTube',
  },
  {
    type: 'long',
    title: 'I Flew A Real Plane With CORE..',
    skill: 'Cuts and color grading',
    did: 'I helped edit this video. My part was cuts and color grading.',
    from: 'Published on Marlon’s YouTube channel, @Mar3LG.',
    youtube: 'fzGzqIr36R8',
    shape: '16/9',
    link: 'https://www.youtube.com/watch?v=fzGzqIr36R8',
    linkText: 'Watch on YouTube',
  },
  {
    type: 'short',
    title: 'then i go again',
    skill: 'Story and captions',
    did: 'I cut a talk to camera down to a 22-second story about losing, owning it and going again. I pulled the key lines, added captions and training shots, then opened it up with bigger moments at the end.',
    views: '4,635',
    from: 'Fan edit. Footage from @marlon3lg’s videos.',
    file: 'i-go-again',
    shape: '4/3',
    sound: true,
    link: 'https://www.tiktok.com/@_cree.24x/video/7722537577038859533',
    linkText: 'Watch with the music on TikTok',
  },
  {
    type: 'short',
    title: 'mogs stableronaldo',
    skill: 'Motion graphics',
    did: 'One car in three colors, cut to the music in widescreen. The logo cards slide in and type out the name of each car, and a price tag counts up.',
    views: '8,969',
    from: 'Fan edit. Footage from @marlon3lg’s videos.',
    file: 'one-car',
    shape: '16/9',
    sound: true,
    link: 'https://www.tiktok.com/@_cree.24x/video/7722561683486461197',
    linkText: 'Watch on TikTok',
  },
  {
    type: 'short',
    title: 'the true owner',
    skill: 'Comedic timing',
    did: 'A joke about who owns the haircut. The first half sets it up, the music cuts out, and the caption flips when it comes back. The cuts after that follow the beat.',
    views: '18.8K',
    from: 'Fan edit. Footage from Smallville and @marlon3lg’s stream.',
    file: 'true-owner',
    shape: '1/1',
    sound: true,
    link: 'https://www.tiktok.com/@_cree.24x/video/7722098162231512350',
    linkText: 'Watch on TikTok',
  },
];

/* Shown as a short list of links under the videos. */
const MORE = [
  { title: 'holy lightning', views: '36.8K', link: 'https://www.tiktok.com/@_cree.24x/video/7721632279117745421' },
  { title: 'ultraviolence edit', views: '22.4K', link: 'https://www.tiktok.com/@_cree.24x/video/7721428396483333390' },
];
