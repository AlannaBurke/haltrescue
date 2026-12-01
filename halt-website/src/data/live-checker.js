// The HALT Live Checker: an Apps Script web app that asks Facebook's
// API which of the Page's videos is LIVE right now and answers with
// JSON ({live, videoId}). Used by the /live page (to point its player
// at the current broadcast) and by the LiveBadge corner widget (to
// show itself only while a stream is live). Script source lives in
// ~/workspace/hammy-cam/live-checker/live-checker.gs.
export const LIVE_CHECKER_URL =
  'https://script.google.com/macros/s/AKfycbzVuRf3PIQfl__kb3tdQcxSWffYmgqRkCoYymytCnDxYfD-f72O6amrkjkA_lY0grWxrA/exec';
