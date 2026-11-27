import { useMemo } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
type Note={x:number;y:number;text:string;size:number;color:string};
type Props={base64:string;page:number;zoom:number;notes:Note[]};
export default function PdfPreview({base64,page,zoom,notes}:Props){
 const html=useMemo(()=>{
  const clean=base64.replace(/[^A-Za-z0-9+/=]/g,'');
  const data=JSON.stringify(notes).replace(/</g,'\\u003c');
  return '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>*{box-sizing:border-box}body{margin:0;background:#202128;display:flex;justify-content:center;min-height:100vh;padding:16px}#wrap{position:relative;background:white;max-width:100%;box-shadow:0 12px 38px #0006}canvas{display:block;max-width:100%;height:auto}.note{position:absolute;white-space:pre-wrap;overflow-wrap:anywhere;max-width:80%;line-height:1.25;transform:translateY(-50%);font:500 '+(16*zoom)+'px Arial,sans-serif}</style></head><body><div id="wrap"><canvas id="pdf"></canvas><div id="notes"></div></div><script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script><script>pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";const raw=atob("'+clean+'");const data=Uint8Array.from(raw,c=>c.charCodeAt(0));pdfjsLib.getDocument({data}).promise.then(async doc=>{const p=await doc.getPage('+page+');const v=p.getViewport({scale:'+zoom+'});const c=document.getElementById("pdf"),r=Math.min(devicePixelRatio||1,2);c.width=v.width*r;c.height=v.height*r;c.style.width=v.width+"px";c.style.height=v.height+"px";document.getElementById("wrap").style.width=v.width+"px";await p.render({canvasContext:c.getContext("2d"),viewport:v,transform:r!==1?[r,0,0,r,0,0]:null}).promise;for(const n of '+data+'){const e=document.createElement("div");e.className="note";e.textContent=n.text;e.style.left=(n.x*100)+"%";e.style.top=(n.y*100)+"%";e.style.fontSize=(n.size*'+zoom+')+"px";e.style.color=n.color;document.getElementById("notes").append(e)}}).catch(()=>{document.body.innerHTML="<p style=color:#ddd;font:14px Arial;margin:auto>Não foi possível gerar a prévia. Confira a conexão.</p>"});</script></body></html>';
 },[base64,page,zoom,notes]);
 return <View style={{width:'100%',height:390}}><WebView source={{html}} originWhitelist={['*']} javaScriptEnabled domStorageEnabled setSupportMultipleWindows={false}/></View>;
}
