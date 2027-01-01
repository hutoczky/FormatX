'use strict';
// R2988: exact canonical visibility gate; source parity checked in CI.
  function visibleMirrorPixels(data,width,height){
    let lit=0,lo=255,hi=0;
    for(let y=0;y<32;y++)for(let x=0;x<32;x++){
      const i=(Math.min(height-1,Math.floor((y+.5)*height/32))*width+Math.min(width-1,Math.floor((x+.5)*width/32)))*4;
      if(data[i+3]<24)continue;
      const peak=Math.max(data[i],data[i+1],data[i+2]);
      if(peak>32)lit++;
      lo=Math.min(lo,peak);hi=Math.max(hi,peak);
    }
    return lit>=4&&hi-lo>=12;
  }


self.onmessage=({data})=>{
  const bitmap=data?.bitmap;
  try{
    if(!(bitmap instanceof ImageBitmap)||bitmap.width<8||bitmap.height<8||bitmap.width>1100||bitmap.height>1100)throw Error('invalid-mirror-bitmap');
    const width=bitmap.width,height=bitmap.height;
    const canvas=new OffscreenCanvas(width,height),ctx=canvas.getContext('2d',{alpha:true});
    if(!ctx)throw Error('snapshot-context-unavailable');
    ctx.drawImage(bitmap,0,0);bitmap.close();
    const pixels=ctx.getImageData(0,0,width,height).data;
    self.postMessage({visible:visibleMirrorPixels(pixels,width,height),width,height});
  }catch(_){try{bitmap?.close();}catch(_){}self.postMessage({error:true});}
};
