'use strict'
const homeIcon = navigator.standalone===true || matchMedia('(display-mode: standalone)').matches
const pocketStates = {
  saving:['正在保存','请保持联网，正在保存食物分级资料。'],
  ready:['可离线使用','已保存 '+foods.length+' 项分级资料。离线时可以搜索食物、查看分级和适用条件，也可以使用收藏。'],
  error:['未完成保存','请连接网络并检查手机储存空间。在 Safari 或主屏幕的“食伴”中打开后，轻点“重新保存”。']
}
let pocketState='saving',checking=false
window.updatePocket=()=>{
  const el=document.querySelector('.pocket')
  el.dataset.state=pocketState
  el.innerHTML=ico(pocketState==='ready'?'CircleCheck':pocketState==='saving'?'RefreshCw':'TriangleAlert',15)+pocketStates[pocketState][0]
  if(dialog.open && dialog.dataset.view==='pocket') $('#pocketContent').innerHTML=pocketGuide()
}
function pocketGuide(){
  const [label,text]=pocketStates[pocketState]
  return '<h2>'+label+'</h2><p class="pocket-info">'+text+'</p>'+
    (pocketState==='error'?'<button class="primary" data-act="retry">重新保存</button>':'')+
    (homeIcon?'':'<h3>添加到 iPhone 主屏幕</h3><ol><li>在 Safari 打开本页，轻点共享按钮。</li><li>选择“添加到主屏幕”，打开“作为网页 App 打开”，轻点“添加”。</li><li>保持联网，从主屏幕打开“食伴”，等顶部显示“可离线使用”。</li></ol>')+
    '<h3>怎么确认已经保存？</h3><p>打开飞行模式并关闭 Wi-Fi，完全退出食伴，再从主屏幕打开，搜索“豆浆”并查看分级。</p>'+
    '<p class="fine">访问参考资料原文需要网络。清除网站数据或系统回收储存空间后，需重新联网保存。食物收藏只保存在本机。</p>'
}
function within(promise,millis) {
  let timer
  return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('保存超时')),millis)})]).finally(()=>clearTimeout(timer))
}
async function prepareOffline(){
  if(checking)return
  checking=true
  if(pocketState!=='ready'){pocketState='saving';updatePocket()}
  try{
    if(!('serviceWorker' in navigator))throw Error('无法启用离线功能')
    const workers=navigator.serviceWorker
    if(!workers.controller){
      const registration=await within(workers.register('./sw.js',{scope:'./',updateViaCache:'none'}),20000)
      const installing=registration.installing
      const failed=new Promise((_,reject)=>{
        if(installing)installing.addEventListener('statechange',()=>{
          if(installing.state==='redundant' && !registration.active)reject(Error('未能安装'))
        })
      })
      await within(Promise.race([workers.ready,failed]),65000)
      if(!workers.controller)await within(new Promise(resolve=>workers.addEventListener('controllerchange',resolve,{once:true})),6000)
    }
    const port=new MessageChannel()
    const result=new Promise(resolve=>{port.port1.onmessage=e=>resolve(e.data)})
    workers.controller.postMessage('check-pocket',[port.port2])
    const check=await within(result,35000)
    if(!check.ready)throw Error('未完整保存')
    pocketState='ready'
    if(homeIcon && navigator.storage?.persist) navigator.storage.persist().catch(()=>{})
  }catch{
    pocketState='error'
  }finally{
    checking=false
    updatePocket()
  }
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)prepareOffline()})
window.addEventListener('online',prepareOffline)
document.addEventListener('click',e=>{
  const ref=e.target.closest('.refs a')
  if(!ref||navigator.onLine)return
  e.preventDefault()
  const container=ref.closest('.refs')
  if(!container.querySelector('.need-network'))container.insertAdjacentHTML('afterbegin','<p class="need-network" role="status">查看外部原文需要联网，应用内的饮食建议仍可阅读。</p>')
  container.querySelector('.need-network').scrollIntoView({block:'nearest'})
})
prepareOffline()
