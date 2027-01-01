/**
 * Script for <head> that sends visitors of the English home page to the Polish one: the choice saved by
 * LanguageSwitch decides, else the first Polish or English entry of the browser languages.
 */
export function getLocaleScript(basePath: string): string {
  return `(()=>{if(location.pathname.replace(/\\/$/,"")!=="${basePath}")return;const first=navigator.languages.map((l)=>l.split("-")[0]).find((l)=>l==="pl"||l==="en");if((localStorage.locale??first)==="pl")location.replace("${basePath}/pl"+location.search+location.hash)})()`;
}
