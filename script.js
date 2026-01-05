document.getElementById('year').textContent = new Date().getFullYear();

function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

function toggleTheme(){
  const root = document.documentElement;
  if(root.style.getPropertyValue("--cream") === "#F6EEE0"){
    root.style.setProperty("--cream", "#FFFFFF");
    root.style.setProperty("--white", "#F6EEE0");
  } else {
    root.style.setProperty("--cream", "#F6EEE0");
    root.style.setProperty("--white", "#FFFFFF");
  }
}

function downloadVCard(){
  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Muhammad Umar Faruq
EMAIL:maarrew.x@icloud.com
TEL:+6287703584237
END:VCARD`;

  const blob = new Blob([vcard], {type: "text/vcard"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "muhammad_umar_faruq.vcf";
  a.click();
}
