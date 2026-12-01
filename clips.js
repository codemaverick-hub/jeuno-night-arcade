// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. If none exist, the painted still (window.STILL) is shown instead.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
window.CLIP_XFADE = 0.4;
window.STILL = "art/lilisette-arcade-window-v2.jpg";   // key art (pose A), same framing as the clips
window.CLIPS = [
  { src: "art/lilisette-arcade-loop.mp4",   repeat: 1 },   // pose A: eyes closed, swaying, teacup in hand
  { src: "art/lilisette-a-to-b.mp4",        repeat: 1 },   // sets the cup on the sill, leans back
  { src: "art/lilisette-pose-b-loop.mp4",   repeat: 8 },   // pose B: vibing, eyes closed
  { src: "art/lilisette-b-to-a.mp4",        repeat: 1 },   // picks the cup back up, sips
];
