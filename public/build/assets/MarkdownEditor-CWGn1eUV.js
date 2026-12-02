import{i as e,r as t,t as n}from"./jsx-runtime-Cx0BB4qO.js";import{t as r}from"./react-DcbZhysA.js";import{t as i}from"./utils-B77BhQAD.js";import{t as a}from"./button-BIa-w2_k.js";import{$ as o,K as s,Nt as c,O as l,U as u,W as d,X as f,_ as p,c as m,dt as h,ft as g,h as _,k as v,nt as y,t as b,yt as x}from"./icons-z3GHyEng.js";import{t as S}from"./markdown-it-BNsNIaAJ.js";var C=t({default:()=>j}),w=e(r(),1),T=n(),E=`
.markdown-preview {
  color: var(--foreground);
  font-size: 0.875rem;
  line-height: 1.625;
}

.markdown-preview h1 {
  font-size: 1.875rem;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: 1rem;
  line-height: 2.25rem;
  color: var(--foreground);
}

.markdown-preview h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  line-height: 2rem;
  color: var(--foreground);
}

.markdown-preview h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
  line-height: 1.75rem;
  color: var(--foreground);
}

.markdown-preview h4 {
  font-size: 1.125rem;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  line-height: 1.5rem;
  color: var(--foreground);
}

.markdown-preview h5,
.markdown-preview h6 {
  font-size: 1rem;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  line-height: 1.5rem;
  color: var(--foreground);
}

.markdown-preview p {
  margin-top: 0;
  margin-bottom: 1rem;
}

.markdown-preview a {
  color: var(--primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.markdown-preview a:hover {
  opacity: 0.8;
}

.markdown-preview strong {
  font-weight: 600;
  color: var(--foreground);
}

.markdown-preview em {
  font-style: italic;
}

.markdown-preview code {
  background-color: var(--muted);
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-size: 0.875em;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  color: var(--foreground);
}

.markdown-preview pre {
  background-color: var(--muted);
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin-top: 0;
  margin-bottom: 1rem;
}

.markdown-preview pre code {
  background-color: transparent;
  padding: 0;
  border-radius: 0;
  font-size: 0.875rem;
}

.markdown-preview ul,
.markdown-preview ol {
  margin-top: 0;
  margin-bottom: 1rem;
  padding-left: 1.625rem;
}

.markdown-preview ul {
  list-style-type: disc;
}

.markdown-preview ol {
  list-style-type: decimal;
}

.markdown-preview li {
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
}

.markdown-preview blockquote {
  border-left: 4px solid var(--border);
  padding-left: 1rem;
  margin: 1rem 0;
  font-style: italic;
  color: var(--muted-foreground);
}

.markdown-preview hr {
  border: none;
  border-top: 1px solid var(--border);
  margin: 1.5rem 0;
}

.markdown-preview table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}

.markdown-preview th,
.markdown-preview td {
  border: 1px solid var(--border);
  padding: 0.5rem 0.75rem;
  text-align: left;
}

.markdown-preview th {
  background-color: var(--muted);
  font-weight: 600;
}

.markdown-preview img {
  max-width: 100%;
  height: auto;
  border-radius: 0.5rem;
  margin: 1rem 0;
}
`,D=[[`bold`,`italic`,`strike`,`link`],[`heading`],[`blockquote`,`codeBlock`,`bulletList`,`orderedList`],[`table`,`attachFiles`],[`undo`,`redo`]],O=[`image/png`,`image/jpeg`,`image/gif`,`image/webp`],k={bold:c,italic:f,strike:p,link:s,heading:y,blockquote:v,codeBlock:x,bulletList:u,orderedList:d,table:_,attachFiles:o,undo:m,redo:l},A=e=>e&&{primary:`text-primary`,secondary:`text-secondary`,success:`text-green-600`,danger:`text-red-600`,warning:`text-yellow-600`,info:`text-blue-600`,muted:`text-muted-foreground`,destructive:`text-destructive`}[e]||`text-muted-foreground`;function j({name:e,value:t,modelValue:n=``,label:r,placeholder:o=`Write markdown...`,preview:s=!0,disabled:c=!1,required:l,helperText:u,prefixIcon:d,suffixIcon:f,prefixIconColor:p,suffixIconColor:m,toolbarButtons:_=D,fileAttachmentsEnabled:v=!1,fileAttachmentsDisk:y=`public`,fileAttachmentsDirectory:x=`attachments`,fileAttachmentsAcceptedFileTypes:C=O,fileAttachmentsMaxSize:j=12288,onUpdateModelValue:M,onUpdateValue:N}){let P=t??n,[F,I]=(0,w.useState)(()=>P??``),L=(0,w.useRef)(F),R=e=>{L.current=e,I(e)};(0,w.useEffect)(()=>{R(P??``)},[P]);let[z,ee]=(0,w.useState)(s),[te,B]=(0,w.useState)(!1),V=(0,w.useRef)(null),H=(0,w.useRef)(null),U=(0,w.useRef)([]),W=(0,w.useRef)(-1),G=(0,w.useMemo)(()=>new S({html:!1,xhtmlOut:!1,breaks:!0,linkify:!0,typographer:!0}),[]),K=(0,w.useMemo)(()=>F?G.render(F):``,[G,F]),q=e=>{M?.(e),N?.(e)},J=(e,t)=>{U.current=U.current.slice(0,W.current+1),U.current.push({action:e,value:t}),W.current=U.current.length-1},Y=(e,t=``,n=``)=>{let r=V.current;if(!r)return;let i=L.current,a=r.selectionStart,o=r.selectionEnd,s=i.substring(a,o),c=e+(s||n)+t,l=i.substring(0,a)+c+i.substring(o);J(`insert`,l),R(l),q(l),setTimeout(()=>{s?r.setSelectionRange(a+e.length,a+e.length+s.length):r.setSelectionRange(a+e.length,a+e.length+n.length),r.focus()},0)},X=()=>{if(W.current>0){W.current--;let e=U.current[W.current].value;R(e),q(e)}},Z=()=>{if(W.current<U.current.length-1){W.current++;let e=U.current[W.current].value;R(e),q(e)}},ne=e=>{switch(e){case`bold`:Y(`**`,`**`,`bold text`);break;case`italic`:Y(`*`,`*`,`italic text`);break;case`strike`:Y(`~~`,`~~`,`strikethrough text`);break;case`link`:Y(`[`,`](url)`,`link text`);break;case`heading`:Y(`## `,``,`Heading`);break;case`blockquote`:Y(`> `,``,`Quote`);break;case`codeBlock`:Y("```\n","\n```",`code`);break;case`bulletList`:Y(`- `,``,`List item`);break;case`orderedList`:Y(`1. `,``,`List item`);break;case`table`:Y(`| Column 1 | Column 2 |
|----------|----------|
| `,` | Cell 2 |`,`Cell 1`);break;case`attachFiles`:H.current?.click();break;case`undo`:X();break;case`redo`:Z()}},re=async e=>{let t=e.target,n=t.files?.[0];if(n){if(!C.includes(n.type)){alert(`File type not accepted. Allowed types: ${C.join(`, `)}`);return}if(n.size/1024>j){alert(`File size exceeds maximum allowed size of ${j} KB`);return}t.value=``,B(!0);try{let e=await ie(n);Y(`![`,`](${e})`,n.name)}catch(e){console.error(`[MarkdownEditor] Attachment upload failed:`,e),alert(`File upload failed. Please try again.`)}finally{B(!1)}}},ie=async e=>{let t=new FormData;t.append(`file`,e),t.append(`disk`,y),t.append(`directory`,x),t.append(`visibility`,`public`),t.append(`maxSize`,String(j)),C.forEach(e=>t.append(`acceptedFileTypes[]`,e)),t.append(`withUrl`,`1`);let n=await fetch(`/uploads`,{method:`POST`,headers:{Accept:`application/json`,"X-CSRF-TOKEN":document.querySelector(`meta[name="csrf-token"]`)?.getAttribute(`content`)||``,"X-Requested-With":`XMLHttpRequest`},credentials:`include`,body:t});if(!n.ok)throw Error(`Upload failed with status ${n.status}`);let r=await n.json();if(!r?.url)throw Error(`Upload response did not include a URL`);return r.url},ae=e=>{let t=e.target.value;R(t),q(t)},oe=()=>{ee(e=>!e)},Q=b(d),$=b(f),se=z?g:h;return(0,T.jsxs)(`div`,{className:`w-full space-y-2`,children:[(0,T.jsx)(`style`,{href:`laravilt-forms-markdown-editor`,precedence:`default`,children:E}),r&&(0,T.jsxs)(`label`,{htmlFor:e,className:`text-sm font-medium block text-foreground`,children:[r,` `,l&&(0,T.jsx)(`span`,{className:`text-destructive ms-0.5`,children:`*`})]}),e&&(0,T.jsx)(`input`,{type:`hidden`,name:e,value:F}),(0,T.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,T.jsx)(`div`,{className:`flex items-center gap-2`,children:Q&&(0,T.jsx)(Q,{className:i(`h-4 w-4`,A(p))})}),(0,T.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,T.jsxs)(a,{type:`button`,variant:`ghost`,size:`sm`,onClick:oe,children:[(0,T.jsx)(se,{className:`h-4 w-4 mr-2`}),z?`Hide`:`Show`,` Preview`]}),$&&(0,T.jsx)($,{className:i(`h-4 w-4`,A(m))})]})]}),_&&_.length>0&&(0,T.jsx)(`div`,{className:`flex flex-wrap items-center gap-1 p-2 border border-input rounded-md bg-muted/50`,children:_.map((e,t)=>(0,T.jsxs)(w.Fragment,{children:[(0,T.jsx)(`div`,{className:`flex items-center gap-1`,children:e.map(e=>{let t=k[e];return(0,T.jsx)(a,{type:`button`,variant:`ghost`,size:`sm`,className:`h-8 w-8 p-0`,disabled:c||e===`attachFiles`&&(!v||te),title:e,onClick:()=>ne(e),children:t&&(0,T.jsx)(t,{className:`h-4 w-4`})},e)})}),t<_.length-1&&(0,T.jsx)(`div`,{className:`h-6 w-px bg-border`})]},t))}),v&&(0,T.jsx)(`input`,{ref:H,type:`file`,accept:C.join(`,`),className:`hidden`,onChange:re}),(0,T.jsxs)(`div`,{className:i(`grid gap-4`,z?`md:grid-cols-2`:`grid-cols-1`),children:[(0,T.jsx)(`div`,{children:(0,T.jsx)(`textarea`,{ref:V,value:F,placeholder:o,disabled:c,rows:12,className:`flex min-h-[240px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm font-mono`,onChange:ae})}),z&&(0,T.jsx)(`div`,{className:`border border-input rounded-md p-4 bg-background min-h-[200px] overflow-auto`,children:K?(0,T.jsx)(`div`,{className:`markdown-preview`,dangerouslySetInnerHTML:{__html:K}}):(0,T.jsx)(`p`,{className:`text-muted-foreground text-sm`,children:`Start typing to see a preview...`})})]}),u&&(0,T.jsx)(`p`,{className:`text-xs text-muted-foreground mt-1`,children:u})]})}export{C as n,j as t};