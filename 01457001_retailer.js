//商品資料
const PRODUCTS = [
	// --- 中信兄弟 ---
	{
		id: 1,
		team: "中信兄弟",
		name: "中信兄弟 2023榮耀黃主場球衣",
		price: 2180,
		stock: 10,
		image: "brothers_jersey.jpg",
		description: "以中信兄弟經典榮耀黃為主色調，搭配鋼鐵藍線條點綴，展現簡潔俐落的球衣設計。呼應2023年度「黃潮」精神，象徵猛象軍團的團結與榮耀，是兄弟球迷進場必備的經典戰袍。"
	},
	{
		id: 2,
		team: "中信兄弟",
		name: "中信兄弟 小象萌娃吊飾",
		price: 500,
		stock: 3,
		image: "brothers_doll.jpg",
		description: "以中信兄弟吉祥物 Eddy 小象為造型，打造可愛療癒的迷你娃娃吊飾，搭配球隊經典球衣，展現滿滿的兄弟應援魅力。採可拆卸球衣設計，可依喜好為小象變換造型，無論掛在包包、鑰匙圈或作為收藏都十分吸睛！"
	},
	{
		id: 3,
		team: "中信兄弟",
		name: "中信兄弟 2025【進化·決勝】應援毛巾",
		price: 450,
		stock: 6,
		image: "brothers_towel.jpeg",
		description: "以2025年度「進化・決勝」為設計主題，結合中信兄弟球隊元素與熱血應援精神，展現猛象軍團不斷突破、迎戰勝利的決心。無論進場觀賽、揮舞應援或收藏紀念，都能展現滿滿的兄弟魂。"
	},
	{
		id: 4,
		team: "中信兄弟",
		name: "中信兄弟 隊徽棒球帽-黃帽沿黃B",
		price: 650,
		stock: 10,
		image: "brothers_cap.jpg",
		description: "採用經典藍黃配色，搭配平沿潮流帽型與金黃色電繡象牙B字LOGO，展現鮮明的球隊特色。後方設有可調式扣帶，方便調整頭圍，無論球場應援或日常穿搭都相當適合。"
	},
	{
		id: 5,
		team: "中信兄弟",
		name: "中信兄弟 白象頭球",
		price: 150,
		stock: 10,
		image: "brothers_ball.jpg",
		description: "以經典棒球造型設計，搭配中信兄弟專屬隊徽 LOGO，展現濃厚的球隊特色。球面保留空白區域，可作為簽名收藏或紀念用途，無論是兄弟球迷收藏、給球員簽名留念，都是值得珍藏的應援周邊。"
	},

	// --- 富邦悍將 ---
	{
		id: 6,
		team: "富邦悍將",
		name: "富邦悍將 2026球迷版球衣",
		price: 1950,
		stock: 10,
		image: "guardians_jersey.webp",
		description: "富邦悍將 2026 年度球迷版球衣，推出主場白、客場藍及假日款等不同設計，融合球隊代表色與年度視覺元素。假日款採用日曜藍漸層設計，客場款則以復古條紋呈現俐落風格，展現獨特的悍將魅力，是球迷進場應援與日常穿搭的必備單品！"
	},
	{
		id: 7,
		team: "富邦悍將",
		name: "富邦悍將 悍將logo衝鋒旗",
		price: 200,
		stock: 8,
		image: "guardians_flag.webp",
		description: "以富邦悍將經典隊徽 LOGO 為設計主視覺，結合球隊代表色彩，展現熱血十足的應援氣勢。輕巧旗幟設計，適合進場觀賽時揮舞助陣，也能作為居家佈置與球迷收藏，讓悍將精神隨時陪伴左右！"
	},
	{
		id: 8,
		team: "富邦悍將",
		name: "富邦悍將 悍將十週年紀念球衣",
		price: 2450,
		stock: 5,
		image: "guardians_jersey10.webp",
		description: "為紀念富邦悍將十週年推出的限定紀念球衣，以十週年為設計主題，融合球隊經典元素與代表色彩，象徵球隊一路走來的成長與榮耀。透過專屬紀念設計，呈現獨特的收藏價值，是悍將球迷值得珍藏的紀念單品！"
	},
	{
		id: 9,
		team: "富邦悍將",
		name: "富邦悍將 悍將十週年球衣底紋紀念球",
		price: 250,
		stock: 10,
		image: "guardians_ball.webp",
		description: "以富邦悍將十週年紀念球衣底紋為設計靈感，將球隊專屬視覺元素融入棒球造型，呈現獨特的十週年紀念風格。結合棒球運動特色與球隊紀念意義，不僅適合球迷收藏，也能作為十週年限定紀念品，珍藏屬於悍將的精彩時刻！"
	},
	{
		id: 10,
		team: "富邦悍將",
		name: "富邦悍將 富藍奇小娃吊飾",
		price: 650,
		stock: 10,
		image: "guardians_doll.webp",
		description: "以富邦悍將吉祥物「富藍奇」為造型設計，打造可愛吸睛的迷你娃娃吊飾，呈現富藍奇活潑逗趣的角色魅力。搭配方便攜帶的吊掛設計，可掛在包包、背包或鑰匙上，讓悍將應援陪伴日常生活，也是球迷不可錯過的療癒系收藏小物！"
	}
];

//LocalStorage儲存KEY & 設全域狀態變數
const STORAGE_KEY = "cpbl_brothers_guardians_cart";

let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all"; // 目前篩選的球隊(預設為全部商品) ("all" / "中信兄弟" / "富邦悍將")
let activeModalProductId = null;

// 抓HTML DOM 元素
const productListEl = document.getElementById("product-list");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const navCartCountEl = document.getElementById("nav-cart-count");
const filterBarEl = document.getElementById("filter-bar");
const modalEl = document.getElementById("product-modal");
const hintEl = document.getElementById("hint");

//計算商品剩餘庫存 & 看是哪隊的badge
function getRemainingStock(productId) {
	//原始的庫存
	const product = PRODUCTS.find(p => p.id === productId);
	if (!product) return 0;

	//購物車放了幾個
	const cartItem = cart.find(item => item.productId === productId);
	const inCartQty = cartItem ? cartItem.quantity : 0;

	//相減 = 剩餘庫存
	return product.stock - inCartQty;
}

function getTeamBadgeClass(team) {
	return team === "中信兄弟" ? "badge-brothers" : "badge-guardians";
}

//渲染商品列表 (用球隊篩選）
function renderProducts() {
	productListEl.innerHTML = "";

	const filteredProducts = currentFilter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.team === currentFilter);

	filteredProducts.forEach(product => {
		const remaining = getRemainingStock(product.id);
		const isSoldOut = remaining <= 0;

		const card = document.createElement("article");
		card.className = "product-card";
		card.innerHTML = `
			<img src="${product.image}" alt="${product.name}" class="product-img" data-id="${product.id}">
			<div class="product-info">
				<span class="team-badge ${getTeamBadgeClass(product.team)}">${product.team}</span>
				<h3 class="product-name" data-id="${product.id}">${product.name}</h3>
				<p class="product-price">NT$ ${product.price.toLocaleString()}</p>
				<p class="product-stock">剩餘庫存：${remaining} 件</p>
				<button class="btn-primary add-btn" data-id="${product.id}" ${isSoldOut ? "disabled" : ""}>
					${isSoldOut ? "Sold Out" : "加入購物車"}
				</button>
			</div>
		`;

		productListEl.appendChild(card);
	});
}

// 渲染購物車 & 計算總金額
function renderCart() {
	cartItemsEl.innerHTML = "";

	if (cart.length === 0) {
		cartItemsEl.innerHTML = `<p class="empty-cart-msg">購物車目前是空的！</p>`;
		cartTotalEl.textContent = "0";
		navCartCountEl.textContent = "0";
		return;
	}

	let totalPrice = 0;
	let totalCount = 0;

	cart.forEach(item => {
		const product = PRODUCTS.find(p => p.id === item.productId);
		if (!product) return;

		const subtotal = product.price * item.quantity;
		totalPrice += subtotal;
		totalCount += item.quantity;
		const remaining = getRemainingStock(product.id);

		const row = document.createElement("div");
		row.className = "cart-item";
		row.innerHTML = `
			<div class="cart-item-info">
				<div class="cart-item-title">${product.name}</div>
				<div class="cart-item-price">NT$ ${product.price.toLocaleString()} × ${item.quantity} = NT$ ${subtotal.toLocaleString()}</div>
			</div>
			<div class="qty-controls">
				<button class="qty-btn" data-action="decrease" data-id="${product.id}">-</button>
				<span>${item.quantity}</span>
				<button class="qty-btn" data-action="increase" data-id="${product.id}" ${remaining <= 0 ? "disabled" : ""}>+</button>
				<button class="remove-btn" data-action="remove" data-id="${product.id}">移除</button>
			</div>
		`;

		cartItemsEl.appendChild(row);
	});

	cartTotalEl.textContent = totalPrice.toLocaleString();
	navCartCountEl.textContent = totalCount;
}

//商品詳情視窗開啟&關閉
function openProductModal(productId) {
	const product = PRODUCTS.find(p => p.id === productId);
	if (!product) return;

	activeModalProductId = productId;
	const remaining = getRemainingStock(productId);
	const isSoldOut = remaining <= 0;

	const modalTeamEl = document.getElementById("modal-team");
	modalTeamEl.textContent = product.team;
	modalTeamEl.className = `team-badge ${getTeamBadgeClass(product.team)}`;

	document.getElementById("modal-img").src = product.image;
	document.getElementById("modal-title").textContent = product.name;
	document.getElementById("modal-price").textContent = `NT$ ${product.price.toLocaleString()}`;
	document.getElementById("modal-stock").textContent = `剩餘庫存：${remaining} 件`;
	document.getElementById("modal-desc").textContent = product.description;

	const modalAddBtn = document.getElementById("modal-add-btn");
	modalAddBtn.disabled = isSoldOut;
	modalAddBtn.textContent = isSoldOut ? "Sold Out" : "加入購物車";

	modalEl.classList.remove("hidden");
	modalEl.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
	activeModalProductId = null;
	modalEl.classList.add("hidden");
	modalEl.setAttribute("aria-hidden", "true");
}

// 購物車操作（新增、增減數量、移除）
function addToCart(productId) {
	if (getRemainingStock(productId) <= 0) {
		showHint("此商品已售完！");
		return;
	}

	const existingItem = cart.find(item => item.productId === productId);
	if (existingItem) {
		existingItem.quantity += 1;
	} else {
		cart.push({ productId, quantity: 1 });
	}

	saveAndSync();
	showHint("已加入購物車！");
}

function updateCartQuantity(productId, delta) {
	const item = cart.find(i => i.productId === productId);
	if (!item) return;

	if (delta > 0 && getRemainingStock(productId) <= 0) {
		showHint("已達最大可購買庫存！");
		return;
	}

	item.quantity += delta;
	if (item.quantity <= 0) {
		cart = cart.filter(i => i.productId !== productId);
	}

	saveAndSync();
}

function removeFromCart(productId) {
	cart = cart.filter(item => item.productId !== productId);
	saveAndSync();
	showHint("已移除該項商品");
}

// 同步寫進LocalStorage 然後刷新所有畫面
function saveAndSync() {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
	renderProducts();
	renderCart();

	if (activeModalProductId !== null) {
		openProductModal(activeModalProductId);
	}
}

//顯示底部短暫提示訊息
let hintTimer;
function showHint(message) {
	hintEl.textContent = message;
	hintEl.classList.add("show");
	clearTimeout(hintTimer);
	hintTimer = setTimeout(() => {
		hintEl.classList.remove("show");
	}, 1800);
}

// 點球隊篩選列
filterBarEl.addEventListener("click", (e) => {
	const btn = e.target.closest(".filter-btn");
	if (!btn) return;

	document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
	btn.classList.add("active");

	currentFilter = btn.dataset.team;
	renderProducts();
});

//點商品卡（開詳情或加購物車）
productListEl.addEventListener("click", (e) => {
	const target = e.target;
	const productId = Number(target.dataset.id);
	if (!productId) return;

	if (target.classList.contains("product-img") || target.classList.contains("product-name")) {
		openProductModal(productId);
	}
	if (target.classList.contains("add-btn")) {
		addToCart(productId);
	}
});

// 購物車加減 & 移除
cartItemsEl.addEventListener("click", (e) => {
	const target = e.target;
	const action = target.dataset.action;
	const productId = Number(target.dataset.id);
	if (!action || !productId) return;

	if (action === "increase") updateCartQuantity(productId, 1);
	if (action === "decrease") updateCartQuantity(productId, -1);
	if (action === "remove") removeFromCart(productId);
});

//Modal 內部按鈕&關閉事件
document.getElementById("modal-add-btn").addEventListener("click", () => {
	if (activeModalProductId !== null) {
		addToCart(activeModalProductId);
	}
});

document.getElementById("close-modal-btn").addEventListener("click", closeProductModal);
modalEl.addEventListener("click", (e) => {
	if (e.target === modalEl) closeProductModal();
});

//清空購物車 & 結帳
document.getElementById("clear-cart-btn").addEventListener("click", () => {
	if (cart.length === 0) return;
	cart = [];
	saveAndSync();
	showHint("購物車已清空");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
	if (cart.length === 0) {
		showHint("購物車目前沒有商品！");
		return;
	}
	alert(`感謝你支持中華職棒！訂單已成立，總金額 NT$ ${cartTotalEl.textContent}`);
	cart = [];
	saveAndSync();
});

//網頁第1次載入時執行渲染
renderProducts();
renderCart();