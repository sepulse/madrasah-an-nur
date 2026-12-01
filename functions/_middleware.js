// Cloudflare Pages Function: hantar semua pelawat ke domain utama https://mtag.com.my.
// - www.mtag.com.my           → mtag.com.my (301)
// - madrasah-an-nur.pages.dev → mtag.com.my (301)
// Pratonton deploy (cth. 6d99dc1b.madrasah-an-nur.pages.dev) tidak diredirect supaya
// setiap deploy masih boleh disemak sebelum/selepas diterbitkan.
const DOMAIN_UTAMA = "mtag.com.my";
const HOS_REDIRECT = new Set(["www.mtag.com.my", "madrasah-an-nur.pages.dev"]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (HOS_REDIRECT.has(url.hostname)) {
    url.hostname = DOMAIN_UTAMA;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
