// 每次发布静态资源变更时同时更新版本，完整下载后才替换旧版。
const version = 'shiban-pocket-grades-v1'
const root = self.registration.scope
const urls = ["./", "shiban.js", "style.css", "offline.js", "manifest.json", "icon-192.png", "icon-512.png", "produce.webp"].map(path=>new URL(path,root).href)
const entry = new URL('index.html',root).href
const match = (cache,url) => cache.match(url,{ignoreVary:true})

async function storeFile(cache,url) {
  const response = await fetch(url,{cache:'reload',credentials:'same-origin'})
  if (!response.ok || response.redirected || (url!==root && /text\/html/.test(response.headers.get('Content-Type')||''))) {
    throw Error('无法下载应用资源')
  }
  if(url===root && !(await response.clone().text()).includes('src="offline.js"')) throw Error('未能获取食伴首页')
  await cache.put(url,response)
}
async function prepare() {
  const cache = await caches.open(version)
  const missing = []
  for(const url of urls) if(!await match(cache,url)) missing.push(url)
  for(let i=0;i<missing.length;i+=6) {
    await Promise.all(missing.slice(i,i+6).map(url=>storeFile(cache,url)))
  }
  const keys = new Set((await cache.keys()).map(k=>k.url))
  if(!urls.every(url=>keys.has(url))) throw Error('离线文件不完整')
}
self.addEventListener('install', e=>e.waitUntil(prepare().then(()=>self.skipWaiting())))
self.addEventListener('activate', e=>e.waitUntil((async()=>{
  await self.clients.claim()
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith('shiban-pocket-')&&k!==version).map(k=>caches.delete(k)))
})()))
self.addEventListener('message',e=>{
  if(e.data==='check-pocket' && e.ports[0]) e.waitUntil(
    prepare().then(()=>e.ports[0].postMessage({ready:true,total:urls.length}))
      .catch(()=>e.ports[0].postMessage({ready:false}))
  )
})
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return
  const url = new URL(e.request.url)
  url.search=''; url.hash=''
  const key = url.href===entry ? root : url.href
  if(!urls.includes(key))return
  e.respondWith((async()=>{
    const cache=await caches.open(version)
    const file=await match(cache,key)
    if(file)return file
    await storeFile(cache,key)
    return match(cache,key)
  })())
})
