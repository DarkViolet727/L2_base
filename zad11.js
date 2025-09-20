function domainName(url){
  url = url.replace("http://", "");
  url = url.replace("https://", "");
  url = url.replace("www.", "");
  
  let firstSlash = url.indexOf("/");
  if (firstSlash !== -1) {
    url = url.substring(0, firstSlash);
  }
  
  let firstDot = url.indexOf(".");
  if (firstDot !== -1) {
    return url.substring(0, firstDot);
  }

  return url;
}