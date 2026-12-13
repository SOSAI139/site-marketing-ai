const el = id => document.getElementById(id);
const login = el("login"), adult = el("adult"), notice = el("notice"), story = el("story"), exit = el("exit");
const report = message => { notice.textContent = message; };
async function start() {
  const sdk = "https://www.gstatic.com/firebasejs/11.10.0/";
  const [{initializeApp}, authApi, data] = await Promise.all(["app","auth","firestore"].map(name => import(sdk+"firebase-"+name+".js")));
  const app = initializeApp({apiKey:"AIzaSyAN3rLK-3asG9wKuKzqPmUG9Mw04YjJvmA",authDomain:"babe-k.firebaseapp.com",projectId:"babe-k",appId:"1:295620129161:web:e9e489ef186cead62bf158"});
  const auth = authApi.getAuth(app), db = data.getFirestore(app);
  await authApi.setPersistence(auth,authApi.browserSessionPersistence);
  await auth.authStateReady();
  const label = () => { login.textContent = auth.currentUser ? "Confirm and read" : "Continue with Google"; };
  function clear() {
    story.replaceChildren();
    el("gate").hidden = false;
    exit.hidden = !auth.currentUser;
    adult.checked = false;
    label();
    login.disabled = false;
    report("");
  }
  async function read(user,confirm) {
    const member = data.doc(db,"danceAdults",user.uid);
    if(confirm) await data.setDoc(member,{adult:true,confirmedAt:data.serverTimestamp()});
    else if(!(await data.getDocFromServer(member)).data()?.adult) return;
    const result = await data.getDocFromServer(data.doc(db,"danceStories","ranet-trojan-gial"));
    const paragraphs = JSON.parse(result.data().paragraphs);
    if(auth.currentUser?.uid !== user.uid) return;
    story.replaceChildren(...paragraphs.map(text => {
      const p = document.createElement("p");
      p.textContent = text;
      return p;
    }));
    el("gate").hidden = true;
    report("Members only · Signed in with Google");
  }
  async function enter(confirm) {
    login.disabled = true;
    report("Opening your story…");
    try {
      const user = auth.currentUser || (await authApi.signInWithPopup(auth,new authApi.GoogleAuthProvider())).user;
      exit.hidden = false;
      label();
      report("");
      await read(user,confirm);
    } catch(e) {
      report(e.code === "auth/popup-blocked" ? "Allow pop-ups for this site and try again." :
        e.code === "auth/popup-closed-by-user" ? "Sign-in cancelled." :
        "Couldn’t open the story. Try signing in again or email contact@babekilla.com.");
    } finally { login.disabled = false; }
  }
  login.onclick = () => {
    if(!adult.checked) { report("Please confirm you’re 18 or older first."); adult.focus(); return; }
    enter(true);
  };
  exit.onclick = async () => {
    story.replaceChildren();
    try { await authApi.signOut(auth); clear(); report("Signed out."); }
    catch { report("Couldn’t sign out. Close this tab to end the session."); }
  };
  window.addEventListener("pagehide",()=>story.replaceChildren());
  window.addEventListener("pageshow",event=>{if(event.persisted) location.reload();});
  clear();
  if(auth.currentUser) await enter(false);
}
start().catch(()=>report("Sign-in unavailable. Reload the page or email contact@babekilla.com."));
