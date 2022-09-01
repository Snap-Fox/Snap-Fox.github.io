var userHasSnapfox = false
if (userHasSnapfox){
  setTimeout(() => {
    document.getElementById("load").style="display:none"
    document.getElementById("loadtext").style="display:none"
  }, 5000 )
}else{
  setTimeout(() => {
        document.getElementById("load").style="display:none"
    document.getElementById("loadtext").innerHTML = "Couldn't find SnapFox..."
  }, 1000 )
  setTimeout(() => {
    document.getElementById("load").style="display:none"
    document.getElementById("loadtext").style="display:none"
  }, 3000 )
  
}