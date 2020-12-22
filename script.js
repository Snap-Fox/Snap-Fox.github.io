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

setTimeout(function() {
  add("js-box-load", "Preparing files...", "");
}, 1000);

setTimeout(function() {
  add("js-box-load", "Done!", "");
}, 2000);


setTimeout(function() {
  var settext = '<h2 style="margin-top:-0em;">Download</h2>'
  settext += '<a href="https://addons.mozilla.org/en-GB/firefox/addon/snapfox/"><img src="https://img.shields.io/github/v/release/snap-fox/snapfox?label=Download&logo=firefox&style=flat-square"> </a>'
  settext += '<a href="https://github.com/Snap-Fox/SnapFox/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/snap-fox/snapfox?label=Download&logo=github&style=flat-square"></a>'
  
  var usagetext = ''
  
  add("js-box-download", settext, "display: inline;");
  add("js-box-load", "", "display: none;");
  
  setTimeout(function() {
  add("js-box-usage", "Downloading text...", "");
}, 1000);

setTimeout(function() {
  add("js-box-usage", "Done!", "");
}, 2000);
  
  setTimeout(function() {
  add("js-box-usage", "!", "");
}, 2000);
  
  
  endloa()
}, 3000);


