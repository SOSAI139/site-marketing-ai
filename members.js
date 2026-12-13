const el = id => document.getElementById(id);
const login = el("login"), adult = el("adult"), notice = el("notice"), story = el("pages"), exit = el("exit");
const report = message => { notice.textContent = message; };
async function start() {
  const sdk = "https://www.gstatic.com/firebasejs/11.10.0/";
  const [{initializeApp}, authApi, data] = await Promise.all(["app","auth","firestore"].map(name => import(sdk+"firebase-"+name+".js")));
  const app = initializeApp({apiKey:"AIzaSyAN3rLK-3asG9wKuKzqPmUG9Mw04YjJvmA",authDomain:"babe-k.firebaseapp.com",projectId:"babe-k",appId:"1:295620129161:web:e9e489ef186cead62bf158"});
  const auth = authApi.getAuth(app), db = data.getFirestore(app);
  await authApi.setPersistence(auth,authApi.browserSessionPersistence);
  await auth.authStateReady();

  const dance = document.body.dataset.section === "dance";
  const gate = el("gate");
  const page = location.pathname.split("/").pop().replace(/^(?!.*\.html$)([\w-]+)$/, "$1.html");
  const signed = () => {
    exit.hidden = !auth.currentUser;
    login.disabled = false;
    login.textContent = auth.currentUser ? (dance ? "Confirm and read" : "Open News") : "Continue with Google";
  };
  function clear(){
    story.replaceChildren();
    gate.hidden = false;
    adult.checked = false;
    signed();
    report("");
  }
  const get = async (collection,id) => {
    const snapshot = await data.getDocFromServer(data.doc(db,collection,id));
    if(!snapshot.exists()) throw Error("Missing article");
    return snapshot.data();
  };
  async function openStory(interactive){
    login.disabled = true;
    report("Opening…");
    try{
      const user = auth.currentUser || (await authApi.signInWithPopup(auth,new authApi.GoogleAuthProvider())).user;
      const uid = user.uid;
      exit.hidden = false;
      if(dance){
        const ref = data.doc(db,"danceAdults",uid);
        if(interactive && adult.checked) {
          await data.setDoc(ref,{adult:true,confirmedAt:data.serverTimestamp()});
        } else if(!(await data.getDocFromServer(ref)).data()?.adult) {
          report("Please confirm you’re 18 or older to continue.");
          return;
        }
      }
      const result = dance ? await get("danceStories","dance-v1") : await get("newsIssues","news-v1");
      const bytes = Uint8Array.from(atob(result.payload), c=>c.charCodeAt(0));
      const pages = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
      if(!Object.hasOwn(pages,page)) throw Error("Missing page");
      const template = document.createElement("template");
      template.innerHTML = pages[page];
      const extra = template.content.querySelector("#story");
      if(extra){
        const content = await get("danceStories","ranet-trojan-gial");
        for(const text of JSON.parse(content.paragraphs)){
          const p = document.createElement("p"); p.textContent=text; extra.append(p);
        }
      }
      if(auth.currentUser?.uid !== uid) return;
      gate.hidden = true;
      template.content.querySelector("main")?.removeAttribute("id"); story.replaceChildren(template.content);
      document.dispatchEvent(new Event("news:loaded"));
      report("");
      document.title = (story.querySelector("h1,h2")?.textContent || "News")+" | Babe Killa";
    }catch(error){
      const code = String(error.code || "").toLowerCase().replace(/_/g,"-");
      const reason = /^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(code) ? code : "unknown";
      if (/api-key|referer|referrer|configuration-not-found|operation-not-allowed|service-blocked/.test(reason)) {
        report("Google sign-in needs a site configuration update ("+reason+"). Contact contact@babekilla.com.");
        return;
      }
      report(error.code==="auth/popup-closed-by-user" ? "Sign-in cancelled." :
        error.code==="auth/popup-blocked" ? "Allow pop-ups to sign in." :
        error.code==="auth/unauthorized-domain" ? "Google sign-in is unavailable for this domain. Open www.babekilla.com." :
        error.code==="auth/network-request-failed" ? "Google sign-in couldn’t connect. Check your connection and retry." :
        (auth.currentUser ? "Article unavailable" : "Google sign-in failed")+" ("+reason+"). Retry or email contact@babekilla.com.");
    }finally{ signed(); }
  }
  login.onclick=()=>{
    if(dance && !adult.checked){report("Please confirm you’re 18 or older first.");adult.focus();return;}
    openStory(true);
  };
  exit.onclick=async()=>{
    story.replaceChildren();
    try { await authApi.signOut(auth); clear(); report("Signed out."); }
    catch { report("Close the tab to end this session."); }
  };
  window.addEventListener("pagehide",()=>story.replaceChildren());
  window.addEventListener("pageshow",e=>{if(e.persisted)location.reload();});
  clear();
  if(auth.currentUser) await openStory(false);
}
if(location.pathname.endsWith("/blog.html") && location.hash==="#dance") location.replace("dance.html");
else start().catch(()=>report("Sign-in unavailable. Reload or email contact@babekilla.com."));
