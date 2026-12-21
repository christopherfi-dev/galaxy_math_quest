// Prepare transparent game textures once in Chromium. No JPEG decoders, readbacks
// or keying loops are needed on the pupil's device. Each input is one intact sheet.
async ({src,rects})=>{
 const sheet=new Image();
 sheet.src=src;
 await sheet.decode();
 const tiles={};
 for(const [name,frame] of Object.entries(rects)){
   const full=!frame;
   const [x,y,w,h,max,centre]=frame||[0,0,sheet.width,sheet.height,1200];
   const pixels=document.createElement('canvas');
   // Lou's helmet centre is the registration point for both costume states.
   // Pad the arms equally instead of stretching each stride to the same width.
   const pad=centre===undefined?0:Math.round(223-(centre-x));
   pixels.width=centre===undefined?w:446; pixels.height=h;
   const ctx=pixels.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(sheet,x,y,w,h,pad,0,w,h);
   if(!full){
     const buffer=ctx.getImageData(0,0,pixels.width,h),rgb=buffer.data;
     for(let i=0;i<rgb.length;i+=4){
       if(!rgb[i+3])continue;
       const r=rgb[i],g=rgb[i+1],b=rgb[i+2],pink=Math.min(r,b)-g;
       if(pink<=12)continue;
       if(pink>=183){rgb[i+3]=0;continue}
       const a=(183-pink)/171;
       rgb[i+3]=255*a;
       rgb[i]=(r-pink)/a;rgb[i+1]=g/a;rgb[i+2]=(b-pink)/a;
     }
     ctx.putImageData(buffer,0,0);
   }
   const tile=document.createElement('canvas');
   const scale=Math.min(1,max/Math.max(pixels.width,h));
   tile.width=Math.round(pixels.width*scale);tile.height=Math.round(h*scale);
   const dest=tile.getContext('2d');
   dest.imageSmoothingQuality='high';dest.drawImage(pixels,0,0,tile.width,tile.height);
   const uri=tile.toDataURL('image/webp',full?.89:.93);
   if(!uri.startsWith('data:image/webp;'))throw Error('No WebP encoder');
   tiles[name]=[uri,tile.width,tile.height];
 }
 return tiles;
}
