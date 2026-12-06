window.RENDER_PACE=function(renderer,onScale){
  const R=window.CORE_RULES,q=new URLSearchParams(location.search),forced=+q.get('scale')||0,show=q.get('perf')==='1';
  const st={scale:forced>0?forced:R.renderScaleCeiling(devicePixelRatio),ms:0,sample:null,forced:forced>0};
  let el=null;
  if(show){el=document.createElement('div');el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99;font:600 12px/1.3 ui-monospace,Menlo,monospace;color:#f5ecd6;background:#0f2730;padding:4px 7px;border-radius:6px;pointer-events:none';document.body.appendChild(el)}
  renderer.setPixelRatio(st.scale);
  st.tick=function(frameMs){
    st.sample=R.frameSampleAdd(st.sample,frameMs);const avg=R.frameSampleAverage(st.sample);if(!avg)return;
    st.sample=null;st.ms=avg;
    if(!st.forced){const next=R.renderScaleNext(st.scale,avg,devicePixelRatio);if(next!==st.scale){st.scale=next;renderer.setPixelRatio(next);if(onScale)onScale(next)}}
    if(el)el.textContent=avg.toFixed(1)+' ms  '+Math.round(1000/avg)+' fps  x'+st.scale.toFixed(2);
  };
  return st;
};
