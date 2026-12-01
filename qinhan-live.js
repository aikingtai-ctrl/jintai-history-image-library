(() => {
  const base='https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/main/history-ai/qinhan/';
  const release='https://github.com/aikingtai-ctrl/jintai-history-image-library/releases/download/';
  let loading=false;
  window.JINTAI_QINHAN_IMAGES={};
  async function syncQinhanImages(){
    if(loading||document.hidden)return;
    loading=true;
    try{
      const data=await fetch(base+'manifest.json?t='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('manifest');return r.json()});
      if(data.era!=='秦汉'||data.target!==8693||!data.images)throw Error('invalid manifest');
      const images=Object.create(null);
      for(const [id,item] of Object.entries(data.images)){
        if(!/^[A-Z0-9-]+$/.test(id)||!item.preview?.startsWith(base)||!item.preview.endsWith('.jpg')||
           !(item.original?.startsWith(base)||item.original?.startsWith(release))||!item.original.endsWith('.png'))continue;
        images[id]=item;
      }
      if(Object.keys(images).length!==data.count)throw Error('count mismatch');
      const current=window.JINTAI_QINHAN_IMAGES;
      if(Object.keys(current).length===data.count&&Object.entries(images).every(([id,item])=>
        current[id]?.sha256===item.sha256&&current[id]?.preview===item.preview&&current[id]?.original===item.original))return;
      window.JINTAI_QINHAN_IMAGES=images;
      if(typeof render==='function'&&typeof list!=='undefined'&&list.length)render();
    }catch(e){console.warn('秦汉图片清单暂不可用',e)}
    finally{loading=false}
  }
  syncQinhanImages();
  setInterval(syncQinhanImages,90000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncQinhanImages()});
})();
