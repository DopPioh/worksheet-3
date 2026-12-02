const products = [
  { id: 1, name: "เมาส์ไร้สาย RGB", price: 490, icon: "🖱️", tag: "BEST SELLER", background: "#f0eaff" },
  { id: 2, name: "คีย์บอร์ดกลไก", price: 1290, icon: "⌨️", tag: "HOT ITEM", background: "#e5f7ef" },
  { id: 3, name: "หูฟังตัดเสียงรบกวน", price: 890, icon: "🎧", tag: "NEW", background: "#fff0df" }
];

const productList = document.querySelector("#productList");
const cart = document.querySelector("#cart");
const cartTotal = document.querySelector("#cartTotal");
const cartCount = document.querySelector("#cartCount");
const checkoutBtn = document.querySelector("#checkoutBtn");
const currency = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0
});
let cartItems = [];
let nextCartItemId = 1;

products.forEach((product) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-art" style="--product-bg: ${product.background}">
      <span class="product-tag">${product.tag}</span>
      <span class="product-emoji" aria-hidden="true">${product.icon}</span>
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      <div class="product-bottom">
        <span class="product-price">${currency.format(product.price)}</span>
        <button class="add-to-cart" type="button" data-product-id="${product.id}" aria-label="เพิ่ม ${product.name} ลงตะกร้า">+</button>
      </div>
    </div>
  `;
  productList.appendChild(card);
});

function renderCart() {
  cart.innerHTML = "";

  if (cartItems.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "cart-empty";
    emptyMessage.innerHTML = "ยังไม่มีสินค้าในตะกร้า<br><span>เลือกไอเทมที่ชอบได้เลย</span>";
    cart.appendChild(emptyMessage);
  } else {
    cartItems.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.className = "cart-item";
      listItem.dataset.cartItemId = item.cartItemId;
      listItem.innerHTML = `
        <span class="cart-item-art" style="--product-bg: ${item.background}" aria-hidden="true">${item.icon}</span>
        <div>
          <p class="cart-item-name">${item.name}</p>
          <span class="cart-item-price">${currency.format(item.price)}</span>
        </div>
        <button class="remove-item" type="button" data-remove-id="${item.cartItemId}" aria-label="ลบ ${item.name} ออกจากตะกร้า">×</button>
      `;
      cart.appendChild(listItem);
    });
  }

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = currency.format(total);
  cartCount.textContent = cartItems.length;
  checkoutBtn.disabled = cartItems.length === 0;
}

productList.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-product-id]");
  if (!addButton) return;

  const product = products.find((item) => item.id === Number(addButton.dataset.productId));
  if (!product) return;

  cartItems.push({ ...product, cartItemId: nextCartItemId });
  nextCartItemId += 1;
  renderCart();
});

cart.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-id]");
  if (!removeButton) return;

  const itemElement = removeButton.closest(".cart-item");
  const itemId = Number(removeButton.dataset.removeId);
  cartItems = cartItems.filter((item) => item.cartItemId !== itemId);
  itemElement.remove();
  renderCart();
});

document.querySelector("#checkoutBtn").addEventListener("click", () => {
  if (cartItems.length === 0) return;
  window.alert(`ขอบคุณที่เลือกช้อปกับเรา ยอดสั่งซื้อ ${cartTotal.textContent}`);
  cartItems = [];
  renderCart();
});

const welcomeForm = document.querySelector("#welcomeForm");
const userNameInput = document.querySelector("#userName");
const welcomeMessage = document.querySelector("#welcomeMessage");

welcomeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const userName = userNameInput.value.trim();

  if (!userName) {
    window.alert("กรุณากรอกชื่อก่อนเข้าสู่ระบบ");
    userNameInput.focus();
    return;
  }

  welcomeMessage.textContent = `ยินดีต้อนรับ คุณ${userName} เข้าสู่ระบบ`;
  userNameInput.value = "";
  welcomeForm.hidden = true;
});

document.querySelector("#themeToggle").addEventListener("click", (event) => {
  const isDark = document.body.classList.toggle("dark-theme");
  const button = event.currentTarget;
  button.setAttribute("aria-pressed", String(isDark));
  button.querySelector(".theme-label").textContent = isDark ? "โหมดกลางวัน" : "โหมดกลางคืน";
  button.querySelector("span").textContent = isDark ? "☀" : "☾";
});

const prompts = [
  "ในเช้าวันหยุดฉันชอบตื่นมารดน้ำต้นไม้หน้าบ้านและเตรียมอาหารเช้าง่ายง่ายให้ทุกคนในครอบครัว",
  "ห้องสมุดของโรงเรียนมีหนังสือหลากหลายประเภทให้นักเรียนเลือกอ่านและค้นคว้าความรู้ได้อย่างอิสระ",
  "การวางแผนงานล่วงหน้าช่วยให้เราแบ่งเวลาได้เหมาะสมและทำงานสำคัญให้เสร็จตามเป้าหมาย",
  "หลังเลิกเรียนเพื่อนกลุ่มหนึ่งช่วยกันเก็บอุปกรณ์และจัดโต๊ะเก้าอี้ให้ห้องเรียนสะอาดเรียบร้อย",
  "การเดินทางไปสถานที่ใหม่ทำให้เราได้พบผู้คนและเรียนรู้วิถีชีวิตที่แตกต่างจากที่คุ้นเคย",
  "คุณยายเล่าเรื่องสวนผักหลังบ้านที่ปลูกทั้งพริกมะเขือกะเพราและผักสวนครัวไว้นานหลายปี",
  "เมื่อมีเวลาว่างฉันมักฝึกทำอาหารเมนูใหม่และจดบันทึกส่วนผสมที่อยากปรับปรุงในครั้งต่อไป",
  "การดูแลสุขภาพเริ่มได้จากการนอนหลับให้เพียงพอดื่มน้ำสะอาดและขยับร่างกายเป็นประจำ",
  "ชุมชนของเราจัดกิจกรรมปลูกต้นไม้ริมคลองเพื่อเพิ่มพื้นที่สีเขียวและดูแลสิ่งแวดล้อมร่วมกัน",
  "ก่อนออกจากบ้านควรตรวจสอบสิ่งของจำเป็นและวางแผนเส้นทางเพื่อไปถึงจุดหมายอย่างปลอดภัย"
];
const typingPrompt = document.querySelector("#typingPrompt");
const typingInput = document.querySelector("#typingInput");
const typingFeedback = document.querySelector("#typingFeedback");
const timeStat = document.querySelector("#timeStat");
const accuracyStat = document.querySelector("#accuracyStat");
const speedStat = document.querySelector("#speedStat");
const roundLabel = document.querySelector("#roundLabel");
const restartGameBtn = document.querySelector("#restartGameBtn");
let promptIndex = 0;
let promptNumber = 1;
let startTime = null;
let timerId = null;
let transitionId = null;
let isTransitioning = false;
let completedCharacters = 0;
let completedCorrectCharacters = 0;

function chooseRandomPrompt() {
  if (prompts.length < 2) {
    promptIndex = 0;
    return;
  }
  const randomIndex = Math.floor(Math.random() * (prompts.length - 1));
  promptIndex = randomIndex >= promptIndex ? randomIndex + 1 : randomIndex;
}

function renderPrompt() {
  const text = prompts[promptIndex];
  const typed = typingInput.value;
  typingPrompt.innerHTML = "";
  const promptLine = document.createElement("span");
  promptLine.className = "prompt-line";

  Array.from(text).forEach((character, index) => {
    const letter = document.createElement("span");
    letter.textContent = character;
    if (index < typed.length) {
      letter.className = typed[index] === character ? "correct" : "incorrect";
    } else if (index === typed.length && !isTransitioning) {
      letter.className = "current";
    }
    promptLine.appendChild(letter);
  });
  typingPrompt.appendChild(promptLine);
}

function updateTypingStats() {
  const text = prompts[promptIndex];
  const expectedCharacters = Array.from(text);
  const typed = Array.from(typingInput.value);
  const correctCount = typed.reduce((count, character, index) => {
    return count + (character === expectedCharacters[index] ? 1 : 0);
  }, 0);
  const totalTyped = completedCharacters + typed.length;
  const totalCorrect = completedCorrectCharacters + correctCount;
  const accuracy = totalTyped === 0 ? 100 : Math.round((totalCorrect / totalTyped) * 100);
  const elapsedSeconds = startTime === null ? 0 : Math.floor((Date.now() - startTime) / 1000);
  const charactersPerMinute = elapsedSeconds > 0 ? Math.round((totalTyped / elapsedSeconds) * 60) : 0;

  accuracyStat.textContent = `${accuracy}%`;
  speedStat.textContent = String(charactersPerMinute);
}

function updateTimer() {
  if (startTime === null) return;
  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");
  timeStat.textContent = `${minutes}:${seconds}`;
  updateTypingStats();
}

function renderTime() {
  const elapsedSeconds = startTime === null ? 0 : Math.floor((Date.now() - startTime) / 1000);
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");
  timeStat.textContent = `${minutes}:${seconds}`;
}

function updateTimer() {
  if (startTime === null) return;
  renderTime();
  updateTypingStats();
}

function startNextPrompt() {
  const completedPromptLength = Array.from(prompts[promptIndex]).length;
  completedCharacters += completedPromptLength;
  completedCorrectCharacters += completedPromptLength;
  chooseRandomPrompt();
  promptNumber += 1;
  isTransitioning = false;
  typingInput.disabled = false;
  typingInput.value = "";
  typingFeedback.textContent = "พิมพ์ประโยคใหม่ต่อได้เลย";
  typingFeedback.className = "typing-feedback";
  roundLabel.textContent = `ประโยคที่ ${promptNumber}`;
  renderPrompt();
  updateTypingStats();
  typingInput.focus();
}

function resetGame() {
  if (timerId !== null) window.clearInterval(timerId);
  if (transitionId !== null) window.clearTimeout(transitionId);
  timerId = null;
  transitionId = null;
  startTime = null;
  isTransitioning = false;
  completedCharacters = 0;
  completedCorrectCharacters = 0;
  promptNumber = 1;
  chooseRandomPrompt();
  typingInput.disabled = false;
  typingInput.value = "";
  typingFeedback.textContent = "เริ่มพิมพ์ประโยคด้านบนเพื่อฝึกได้เลย";
  typingFeedback.className = "typing-feedback";
  timeStat.textContent = "00:00";
  accuracyStat.textContent = "100%";
  speedStat.textContent = "0";
  roundLabel.textContent = `ประโยคที่ ${promptNumber}`;
  renderPrompt();
  typingInput.focus();
}

typingInput.addEventListener("input", () => {
  if (isTransitioning) return;
  if (startTime === null && typingInput.value.length > 0) {
    startTime = Date.now();
    timerId = window.setInterval(updateTimer, 250);
  }

  const expected = prompts[promptIndex];
  const expectedCharacters = Array.from(expected);
  const typed = Array.from(typingInput.value);
  renderPrompt();
  updateTypingStats();

  if (typed.some((character, index) => character !== expectedCharacters[index])) {
    typingFeedback.textContent = "มีตัวอักษรที่ไม่ตรง ลองแก้แล้วพิมพ์ต่อได้เลย";
    typingFeedback.className = "typing-feedback error";
  } else {
    typingFeedback.textContent = "เยี่ยมเลย พิมพ์ต่อได้ตามสบาย";
    typingFeedback.className = "typing-feedback";
  }

  if (typingInput.value === expected) {
    isTransitioning = true;
    typingInput.disabled = true;
    updateTypingStats();
    typingFeedback.textContent = "ถูกต้อง! กำลังสุ่มประโยคใหม่...";
    typingFeedback.className = "typing-feedback success";
    transitionId = window.setTimeout(startNextPrompt, 650);
  }
});

restartGameBtn.addEventListener("click", resetGame);
resetGame();
renderCart();
