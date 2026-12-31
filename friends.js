// Friends, friend requests and "last seen". Needs cloud accounts (Firebase). Loads after script.js.
let incoming = [];
let outgoing = [];
let friendUnsubs = [];
let lastPending = null;
let myDisplay = "";
let presenceTimer = null;
let seenTimer = null;
let hideSeen = getItem("justtype-hideseen") === "on";
const seenNodes = {};

function el(tag, text, parent, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  if (parent) parent.appendChild(e);
  return e;
}

const accountName = (a) => (a.providerData.some((p) => p.providerId === "google.com") && a.displayName ? a.displayName : a.email.split("@")[0]).slice(0, 16);
const meUid = () => (fbAuth.currentUser ? fbAuth.currentUser.uid : null);

function ago(t) {
  const minutes = Math.floor((Date.now() - t) / 60000);
  if (minutes < 3) return "online now";
  if (minutes < 60) return "last seen " + minutes + "m ago";
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? "last seen " + hours + "h ago" : "last seen " + Math.floor(hours / 24) + "d ago";
}

function toast(text) {
  const t = $("toast");
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { t.hidden = true; }, 5000);
}

const friendsList = () => incoming.filter((r) => r.status === "accepted").map((r) => ({ uid: r.from, name: r.fromName, id: r.id }))
  .concat(outgoing.filter((r) => r.status === "accepted").map((r) => ({ uid: r.to, name: r.toName, id: r.id })));

function renderFriends() {
  const pending = incoming.filter((r) => r.status === "pending");
  $("friends-badge").textContent = pending.length;
  $("friends-badge").hidden = pending.length === 0;
  document.title = (pending.length ? "(" + pending.length + ") " : "") + "0x20";
  if (lastPending !== null && pending.length > lastPending) toast(pending[pending.length - 1].fromName + " wants to add you as a friend");
  lastPending = pending.length;

  const requests = $("friend-requests");
  requests.innerHTML = "";
  pending.forEach((r) => {
    const row = el("div", "", requests, "frow");
    el("span", r.fromName + " wants to add you as a friend", row);
    el("button", "accept", row, "secondary").addEventListener("click", () => db.collection("friendRequests").doc(r.id).update({ status: "accepted" }));
    el("button", "decline", row, "secondary").addEventListener("click", () => db.collection("friendRequests").doc(r.id).delete());
  });
  outgoing.filter((r) => r.status === "pending").forEach((r) => {
    const row = el("div", "", requests, "frow");
    el("span", "Request sent to " + r.toName, row);
    el("button", "cancel", row, "secondary").addEventListener("click", () => db.collection("friendRequests").doc(r.id).delete());
  });
  if (!requests.children.length) el("p", "No requests.", requests, "muted");

  const list = $("friend-list");
  list.innerHTML = "";
  const friends = friendsList();
  friends.forEach((f) => {
    const row = el("div", "", list, "frow");
    const name = el("span", f.name, row);
    seenNodes[f.uid] = el("span", "", name, "seen");
    seenNodes[f.uid].textContent = " ";
    el("button", "remove", row, "secondary").addEventListener("click", () => db.collection("friendRequests").doc(f.id).delete());
  });
  if (!friends.length) el("p", "No friends yet.", list, "muted");
  refreshSeen();
}

// Last seen is only readable by accepted friends (the database rules enforce this)
async function refreshSeen() {
  if (!$("friends").open) return;
  for (const f of friendsList()) {
    let text = "hidden";
    try {
      const doc = await db.collection("presence").doc(f.uid).get();
      if (doc.exists && doc.data().t) text = ago(doc.data().t);
    } catch (error) {
      text = "unavailable";
    }
    const node = seenNodes[f.uid];
    if (node) {
      node.textContent = " " + (text === "hidden" || text === "unavailable" ? "last seen " + text : text);
      node.className = text === "online now" ? "seen on" : "seen";
    }
  }
}

async function sendRequest(raw) {
  const me = meUid();
  const name = raw.trim().toLowerCase();
  if (!me) return "Log in first.";
  if (name.length < 3 || name.length > 16) return "Type a username (3 to 16 characters).";
  let found;
  try {
    const snap = await db.collection("profiles").where("name", "==", name).limit(1).get();
    found = snap.docs[0];
  } catch (error) {
    return "Could not search. Check your connection.";
  }
  if (!found) return "No one has that username yet.";
  const other = found.id;
  if (other === me) return "That is you.";
  const existing = incoming.concat(outgoing).filter((r) => r.from === other || r.to === other);
  if (existing.some((r) => r.status === "accepted")) return "You are already friends.";
  if (existing.some((r) => r.from === me)) return "You already sent that request.";
  if (existing.length) return "They already sent you a request. Accept it below.";
  try {
    await db.collection("friendRequests").doc(me + "_" + other).set({
      from: me, to: other, fromName: myDisplay, toName: found.data().display, status: "pending", created: Date.now()
    });
  } catch (error) {
    return "Could not send the request.";
  }
  return "Request sent to " + found.data().display + ".";
}

function beat() {
  if (hideSeen || document.hidden || !meUid()) return;
  db.collection("presence").doc(meUid()).set({ t: Date.now() }).catch(() => {});
}

function stopFriends() {
  friendUnsubs.forEach((u) => u());
  friendUnsubs = [];
  incoming = [];
  outgoing = [];
  lastPending = null;
  clearInterval(presenceTimer);
  $("friends-btn").hidden = true;
}

function startFriends(account) {
  stopFriends();
  myDisplay = accountName(account);
  $("friends-btn").hidden = false;
  db.collection("profiles").doc(account.uid).set({ name: myDisplay.toLowerCase(), display: myDisplay }, { merge: true }).catch(() => {});
  const watch = (field, assign) => db.collection("friendRequests").where(field, "==", account.uid).onSnapshot((snap) => {
    assign(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    renderFriends();
  }, () => {});
  friendUnsubs = [watch("to", (rows) => { incoming = rows; }), watch("from", (rows) => { outgoing = rows; })];
  beat();
  presenceTimer = setInterval(beat, 120000);
}

if (CLOUD) {
  fbAuth.onAuthStateChanged((account) => (account ? startFriends(account) : stopFriends()));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) beat(); });

  const showHide = () => { $("hide-seen").textContent = "hide my last seen: " + (hideSeen ? "on" : "off"); };
  showHide();
  $("hide-seen").addEventListener("click", () => {
    hideSeen = !hideSeen;
    setItem("justtype-hideseen", hideSeen ? "on" : "off");
    showHide();
    if (hideSeen && meUid()) db.collection("presence").doc(meUid()).delete().catch(() => {}); // nothing stays stored
    else beat();
  });
  $("friends-btn").addEventListener("click", () => {
    $("friend-msg").textContent = "";
    $("friends").showModal();
    renderFriends();
    seenTimer = setInterval(refreshSeen, 60000);
  });
  $("friends").addEventListener("close", () => clearInterval(seenTimer));
  $("friends-close").addEventListener("click", () => $("friends").close());
  $("friend-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    $("friend-msg").textContent = "...";
    $("friend-msg").textContent = await sendRequest($("friend-name").value);
    $("friend-name").value = "";
  });
}