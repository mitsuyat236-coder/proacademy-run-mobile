export interface Fix { lat: number; lon: number; time: number; accuracy: number }
type Reading = { kind: 'anchor' | 'move' | 'still' | 'spike' | 'weak' | 'old'; km: number; speed: number | null };

function meters(a: Fix, b: Fix) {
  const rad = Math.PI / 180;
  const h = Math.sin((b.lat-a.lat)*rad/2)**2 + Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2;
  return 12742000 * Math.asin(Math.sqrt(Math.min(1,h)));
}

export function createMotionFilter(limit: number) {
  let anchor: Fix | undefined;
  let suspect: Fix | undefined;
  let lastTime = -Infinity;
  let filtered = 0;
  let movedAt = -Infinity;
  return (fix: Fix): Reading => {
    const empty = (kind: Reading['kind'], speed: number | null = null): Reading => ({kind, speed, km: 0});
    if (!Number.isFinite(fix.time) || fix.time <= lastTime) return empty('old');
    lastTime = fix.time;
    if (![fix.lat,fix.lon,fix.accuracy].every(Number.isFinite) || Math.abs(fix.lat)>90 || Math.abs(fix.lon)>180 || fix.accuracy<=0 || fix.accuracy>50) {
      anchor=undefined; suspect=undefined;
      return empty('weak');
    }
    if (!anchor || fix.time-anchor.time>20000) {
      anchor=fix; suspect=undefined; filtered=0; movedAt=-Infinity;
      return empty('anchor');
    }
    const distance=meters(anchor,fix);
    const seconds=(fix.time-anchor.time)/1000;
    const deadband=Math.max(2, (anchor.accuracy+fix.accuracy)*0.35);
    if (distance < deadband) {
      if (fix.time-movedAt >= 5000) {
        filtered=0;
        if (distance<0.6 && seconds>=5) anchor=fix;
      }
      return empty('still', filtered);
    }
    const speed=3.6*distance/seconds;
    if (speed>limit) {
      if (suspect && fix.time-suspect.time<10000 && meters(suspect,fix)<deadband) {
        anchor=fix; suspect=undefined; filtered=0; movedAt=-Infinity;
        return empty('anchor');
      }
      suspect=fix;
      return empty('spike');
    }
    suspect=undefined;
    if (speed<0.5) return empty('still',0);
    const gain=1-Math.exp(-seconds/2.5);
    filtered=filtered ? filtered+(speed-filtered)*gain : speed;
    anchor=fix; movedAt=fix.time;
    return {kind:'move', speed:filtered, km:distance/1000};
  };
}
