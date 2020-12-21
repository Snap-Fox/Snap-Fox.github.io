/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log("Hewwo! You found an easter egg UwU!");

function add(id, text, style) {
  var s = document.getElementById(id);
  s.innerHTML = text;
  s.style = style;
}

setTimeout(function() {
  var settext = '<h2 style="margin-top:-0em;">Download</h2>'
  settext += '<a href="https://addons.mozilla.org/en-GB/firefox/addon/snapfox/"><img src="https://img.shields.io/badge/Download-on%20Firefox-blueviolet?style=flat-square&logo=firefox"> </a>'
  add("js-box", settext, "display: inline;");
  add("js-box-before", "", "display: none;");
}, 1000);
