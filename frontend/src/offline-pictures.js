import { documentMediaRanges, imageReplacement } from './portable-images.js';
import { prepareTextPackExport, scanOfflinePackageImages } from './textpack.js';

const remote = s => /^(?:https?:|\/\/)/i.test(s);
const bytes = new TextEncoder();
export function offlinePicturePlan(source, packaged, id) {
  const prepared = packaged ? scanOfflinePackageImages(source) : prepareTextPackExport(source,{skipResponsive:true});
  const content = packaged ? source : prepared.content;
  const images = packaged ? prepared.ranges : documentMediaRanges(content,{skipResponsive:true}).images;
  const links=[], edits=[], ids=new Map(), required=new Set();
  const marker='quillite-'+id;
  let prev=0,offset=0;
  for (const item of images) {
    if (!remote(item.ref)) {
      if (packaged && !/^data:/i.test(item.ref)) required.add(item.ref);
      continue;
    }
    if (!ids.has(item.ref)) {
      if (links.length >= 512) throw Error('TEXTPACK_LIMIT');
      ids.set(item.ref,links.length);links.push(item.ref);
    }
    const start=offset+bytes.encode(content.slice(prev,item.from)).length, end=start+bytes.encode(content.slice(item.from,item.to)).length;
    const parts=imageReplacement(item,marker).split(marker);
    if (parts.length!==2 || item.from<prev) throw Error('TEXTPACK_INVALID');
    edits.push({start,end,index:ids.get(item.ref),before:parts[0],after:parts[1]});
    prev=item.to;offset=end;
  }
  return {content,links,edits,required:[...required],local:packaged?[]:prepared.images,warnings:prepared.warnings.filter(w=>w.code!=='REMOTE_IMAGE')};
}
export function singlePictureEdits(source, url, local) {
  return scanOfflinePackageImages(source).ranges.filter(i=>i.ref===url)
    .map(i=>({from:i.from,to:i.to,insert:imageReplacement(i,local)}));
}
