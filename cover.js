'use strict';
(()=>{const figure=document.getElementById('pnb-cover'),img=document.getElementById('pnb-cover-image');if(!figure||!img)return;const show=()=>{figure.hidden=!(img.complete&&img.naturalWidth>0)};img.addEventListener('load',show);img.addEventListener('error',()=>{figure.hidden=true});show()})();
