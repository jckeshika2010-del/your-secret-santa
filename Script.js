let currentParty = null;

/* =========================
   PARTY CODE
========================= */

function generateCode() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";

  for (let i = 0; i < 6; i++) {
    code += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return code;
}


/* =========================
   MODALS
========================= */

function openCreate() {
  document.getElementById("createModal")
    .classList.add("active");
}

function openJoin() {
  document.getElementById("joinModal")
    .classList.add("active");
}

function closeModals() {
  document.getElementById("createModal")
    .classList.remove("active");

  document.getElementById("joinModal")
    .classList.remove("active");
}


/* =========================
   CREATE PARTY
========================= */

function createParty() {

  const partyName =
    document.getElementById("partyName").value.trim();

  const creatorName =
    document.getElementById("creatorName").value.trim();

  if (!partyName || !creatorName) {
    alert("Please enter both your party name and your name.");
    return;
  }

  const code = generateCode();

  currentParty = {
    code: code,
    name: partyName,
    creator: creatorName,
    created: Date.now()
  };

  localStorage.setItem(
    "secretSantaParty",
    JSON.stringify(currentParty)
  );

  closeModals();
  showParty();

  alert("Your Secret Santa party has been created! 🎄");
}


/* =========================
   JOIN PARTY
========================= */

function joinExistingParty() {

  const code =
    document.getElementById("joinCode")
      .value.trim()
      .toUpperCase();

  const name =
    document.getElementById("joinName")
      .value.trim();

  if (!code || !name) {
    alert("Please enter the party code and your name.");
    return;
  }

  currentParty = {
    code: code,
    name: "Secret Santa Party",
    member: name
  };

  localStorage.setItem(
    "secretSantaParty",
    JSON.stringify(currentParty)
  );

  closeModals();
  showParty();

  alert("You joined the party! 🎁");
}


function joinParty() {

  const name =
    document.getElementById("nameInput")
      .value.trim();

  if (!name) {
    alert("Please enter your name.");
    return;
  }

  currentParty.member = name;

  localStorage.setItem(
    "secretSantaParty",
    JSON.stringify(currentParty)
  );

  alert(`Welcome to the party, ${name}! 🎄`);
}


/* =========================
   SHOW PARTY
========================= */

function showParty() {

  if (!currentParty) return;

  document.getElementById("partySection")
    .style.display = "block";

  document.getElementById("partyCode")
    .textContent = currentParty.code;

  document.getElementById("partySection")
    .scrollIntoView({
      behavior: "smooth"
    });
}


/* =========================
   SHARE PARTY LINK
========================= */

function getPartyLink() {

  const base =
    window.location.origin +
    window.location.pathname;

  return (
    base +
    "?party=" +
    encodeURIComponent(currentParty.code)
  );
}


async function copyPartyLink() {

  if (!currentParty) return;

  const link = getPartyLink();

  try {

    await navigator.clipboard.writeText(link);

    alert("Party link copied! 🔗");

  } catch {

    prompt(
      "Copy your Secret Santa link:",
      link
    );
  }
}


async function shareParty() {

  if (!currentParty) return;

  const link = getPartyLink();

  if (navigator.share) {

    try {

      await navigator.share({
        title: "Your Secret Santa 🎄",
        text: "Join my Secret Santa party!",
        url: link
      });

    } catch {
      // Sharing cancelled
    }

  } else {

    copyPartyLink();

  }
}


/* =========================
   WISHLIST
========================= */

function saveWishlist() {

  const wishlist =
    document.getElementById("wishlist").value;

  localStorage.setItem(
    "secretSantaWishlist",
    wishlist
  );

  alert("Wishlist saved! 🎁");
}


function loadWishlist() {

  const wishlist =
    localStorage.getItem(
      "secretSantaWishlist"
    );

  if (wishlist) {

    document.getElementById("wishlist")
      .value = wishlist;

  }
}


/* =========================
   SECRET LETTER
========================= */

function sendLetter() {

  const letter =
    document.getElementById("letter")
      .value.trim();

  if (!letter) {

    alert("Write a message first 💌");
    return;

  }

  const letters =
    JSON.parse(
      localStorage.getItem(
        "secretSantaLetters"
      ) || "[]"
    );

  letters.push({
    message: letter,
    time: Date.now()
  });

  localStorage.setItem(
    "secretSantaLetters",
    JSON.stringify(letters)
  );

  document.getElementById("letter")
    .value = "";

  alert("Your secret letter has been sent! 💌");
}


/* =========================
   CHRISTMAS COUNTDOWN
========================= */

function updateCountdown() {

  const now = new Date();

  let year = now.getFullYear();

  let christmas =
    new Date(
      year,
      11,
      25,
      0,
      0,
      0
    );

  if (now > christmas) {

    christmas =
      new Date(
        year + 1,
        11,
        25,
        0,
        0,
        0
      );

  }

  const difference =
    christmas.getTime() -
    now.getTime();

  const days =
    Math.floor(
      difference /
      (1000 * 60 * 60 * 24)
    );

  const hours =
    Math.floor(
      (difference /
        (1000 * 60 * 60)) % 24
    );

  const minutes =
    Math.floor(
      (difference /
        (1000 * 60)) % 60
    );

  const seconds =
    Math.floor(
      (difference / 1000) % 60
    );

  document.getElementById("days")
    .textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours")
    .textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes")
    .textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds")
    .textContent =
    String(seconds).padStart(2, "0");
}


/* =========================
   PARTY FROM URL
========================= */

function loadPartyFromURL() {

  const params =
    new URLSearchParams(
      window.location.search
    );

  const code =
    params.get("party");

  if (code) {

    currentParty = {
      code: code.toUpperCase(),
      name: "Secret Santa Party"
    };

    showParty();
  }
}


/* =========================
   START WEBSITE
========================= */

window.addEventListener(
  "DOMContentLoaded",
  () => {

    const savedParty =
      localStorage.getItem(
        "secretSantaParty"
      );

    if (savedParty) {

      try {

        currentParty =
          JSON.parse(savedParty);

        showParty();

      } catch {

        localStorage.removeItem(
          "secretSantaParty"
        );

      }
    }

    loadWishlist();
    loadPartyFromURL();
    updateCountdown();

    setInterval(
      updateCountdown,
      1000
    );

  }
);
