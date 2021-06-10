/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log("Hewwo! You found an easter egg UwU!");

function add(id, text, style) {
  var s = document.getElementById(id);
  s.innerHTML = text;
  s.style = style;
}
function endloa(){
  var s = document.getElementById("load");
  s.style = "display: none;";
}

add("js-box-usage", "" , "display:none;");

setTimeout(function() {
  
  add("js-box-load", "Preparing files...", "");
}, 1000);

setTimeout(function() {
  add("js-box-load", "Done!", "");
}, 2000);


setTimeout(function() {
  var settext = '<h2 style="margin-top:-0em;">Download</h2>'
  settext += '<a href="https://addons.mozilla.org/en-GB/firefox/addon/snapfox/"><img src="https://img.shields.io/github/v/release/snap-fox/snapfox?label=Download&logo=firefox&style=flat-square"></a> '
  settext += '<img src="https://img.shields.io/badge/-OR-blue?style=flat-square"> '
  settext += '<a href="https://github.com/Snap-Fox/SnapFox/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/snap-fox/snapfox?label=Download&logo=github&style=flat-square"></a>'
  settext += ' <a href="https://github.com/Snap-Fox/SnapFox#install"><img alt="GitHub release" src="https://img.shields.io/badge/Download%20for-other%20browser-lightgrey?style=flat-square"></a>'
  
  var usagetext = '<h2 id="guide">Guide</h2><h3 id="install">Install</h3><p>You can install SnapFox on <a href="https://addons.mozilla.org">https://addons.mozilla.org</a> for Firefox<br>Or <a href="https://github.com/Snap-Fox/SnapFox#install">read this guide<a> to install on other browsers</p><h3 id="usage">Usage</h3><p>You can <strong>only</strong> use SnapFox on <a href="https://snap.berkeley.edu/">https://snap.berkeley.edu/</a></p><h2 id="updates">Updates</h2><p>Dark mode is now live in <code>v1.1</code>!</p><p><img style="border-radius:10px;" src="https://addons.cdn.mozilla.net/user-media/previews/full/249/249067.png?modified=1608109037" width="600"></p>'
  
  add("js-box-download", settext, "display: inline;");
  add("js-box-load", "", "display: none;");
  
  setTimeout(function() {
  add("js-box-usage", "Downloading README.md...", "display: inline;");
}, 1000);

setTimeout(function() {
  add("js-box-usage", "Done!", "display: inline;");
}, 2000);
  
  setTimeout(function() {
  add("js-box-usage", usagetext , "display: inline;");
    endloa()
}, 3000);
  
  
  
  
}, 3000);


