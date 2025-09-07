let search = document.querySelector('#search');
let grid = document.querySelector('#productsGrid');
let items = Array.from(grid.querySelectorAll('.card'));
let cartCount = document.querySelector('#cartCount');
let cartList = document.querySelector('#cartList');
let count = 0;

let addedItems = new Set();

search.addEventListener('input', e => {
    let q = e.target.value.trim().toLowerCase();
    items.forEach(element => {
        let title = element.dataset.title.toLowerCase();
        element.style.display = title.includes(q) ? 'flex' : 'none';
    });
});

grid.addEventListener('click', e => {
    if (e.target.classList.contains('add')) {
        let card = e.target.closest('.card');
        let title = card.querySelector('.title').textContent;
        let img = card.querySelector('img').src;
        let price = card.querySelector('.price').textContent;


        addedItems.add(title);
        count++;
        cartCount.textContent = count;

        let node = document.createElement('div');
        node.className = 'cart-item';
        node.dataset.title = title;
        node.innerHTML = `
            <img src="${img}">
            <div style="flex:1">
                <div style="font-weight:700">${title}</div>
                <div style="color:var(--muted);font-size:13px;margin-top:6px">${price}</div>
            </div>
            <button class="btn btn--ghost remove">حذف</button>
        `;

        if (cartList.querySelector('.cart-empty')) cartList.innerHTML = '';
        cartList.prepend(node);

        e.target.disabled = true;
        e.target.style.background = "red";
    }
});

cartList.addEventListener('click', e => {
    if (e.target.classList.contains('remove')) {
        let item = e.target.closest('.cart-item');
        let title = item.dataset.title;

        item.remove();
        addedItems.delete(title);

        count = Math.max(0, --count);
        cartCount.textContent = count;

        if (count === 0) {
            cartList.innerHTML = '<div class="cart-empty">سبد خرید خالی است — محصولات اضافه کنید</div>';
        }

        let card = items.find(element => element.querySelector('.title').textContent === title);
        if (card) {
            let btn = card.querySelector('.add');
            btn.disabled = false;
            btn.style.background = "";
        }
    }
});

document.querySelector('.but').addEventListener('click', () => {
    if (count === 0) {
        alert("سبد خرید شما خالی است!");
        return;
    }
    else {

        alert("✅ خرید شما با موفقیت انجام شد!");
        cartList.innerHTML = '<div class="cart-empty">سبد خرید خالی است — محصولات اضافه کنید</div>';
        cartCount.textContent = "0";
        count = 0;
        addedItems.clear();

        items.forEach(element => {
            let btn = element.querySelector('.add');
            btn.disabled = false;
            btn.style.background = "";
        });
    }
});
