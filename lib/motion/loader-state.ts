import { BASE_PATH } from "@/lib/asset"

// Enquanto a tela de loading cobre a página, os títulos esperam por este aviso.
const EVENT = "vero:intro"

export const isLoading = () => "loading" in document.documentElement.dataset

export const playIntro = () => window.dispatchEvent(new Event(EVENT))

export function onIntro(callback: () => void) {
  window.addEventListener(EVENT, callback, { once: true })
  return () => window.removeEventListener(EVENT, callback)
}

/** Roda no <head>, antes da primeira pintura. Se o site não assumir em 3,5 s, libera a página. */
export const LOADER_SCRIPT = `(function(h){if(!/^\\/?(work\\/[\\w-]+)?\\/?$/.test(location.pathname.slice(${BASE_PATH.length})))return;var s="";try{s=sessionStorage.getItem("vero-intro")?"short":""}catch(e){}h.dataset.loading=s;setTimeout(function(){if(!window.__veroMotion)delete h.dataset.loading},3500)})(document.documentElement)`
