// Dated Google Maps snapshots reproduced by the cited third-party directory.
export const reviewSource = 'https://kaohsiungcity.swipepoint.app/index.php';
export const reviewDate = '2026-07-04';
export const attractionReviews: Record<string, { score: string; count: number; cid: string }> = {
  'chen-zhong-he-memorial': { score: '4.0', count: 200, cid: '15955790664077589586' },
  'glory-pier': { score: '4.6', count: 10280, cid: '17435201650551476499' },
  'fine-arts-museum': { score: '4.5', count: 11405, cid: '5733275076913806623' },
  'kaohsiung-lighthouse': { score: '4.6', count: 5173, cid: '5389864522390445389' },
  'cijin-star-tunnel': { score: '4.3', count: 4915, cid: '2439986599474031565' },
  'zhongdu-wetlands': { score: '4.2', count: 2709, cid: '7312102951122167320' },
  'cijin-tianhou-temple': { score: '4.6', count: 850, cid: '12745611593498069954' },
  'cianjhen-star': { score: '4.2', count: 1084, cid: '17167252647233720078' },
  'waterworks-park': { score: '4.0', count: 1135, cid: '12764931745573552869' },
  'kaohsiung-library': { score: '4.6', count: 4808, cid: '7120926458070558056' },
  'kaohsiung-exhibition-center': { score: '4.3', count: 13293, cid: '1557658155871318318' },
};
export const reviewMap = (cid: string) => 'https://maps.google.com/?cid=' + cid;
