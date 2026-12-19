'use strict';
document.getElementById('accountHome').addEventListener('click',()=>{
  const installed=new URLSearchParams(location.search).get('app')==='1';
  const fragment=location.hash.startsWith('#visit=')?location.hash:'';
  location.assign('/assets/field-7d42a9/'+(installed?'?app=1':'')+fragment);
});
