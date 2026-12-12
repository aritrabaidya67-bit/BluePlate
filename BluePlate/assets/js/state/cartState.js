const coupons = {
  WELCOME10: { type: "percent", value: 10, maximum: 100, minimum: 199 },
  BLUEPLATE15: { type: "percent", value: 15, maximum: 150, minimum: 499 }
};

let appState = createEmptyState();

function createEmptyState() {
  return {
    cart: [],
    favorites: [],
    orders: [],
    coupon: "",
    profile: { name: "", phone: "", address: "", city: "", pincode: "" }
  };
}

function resetAppState(name, phone) {
  appState = createEmptyState();
  appState.profile.name = name || "";
  appState.profile.phone = phone || "";
}

function getState() {
  return appState;
}

function findCartItem(id) {
  for (let i = 0; i < appState.cart.length; i++) {
    if (appState.cart[i].id === id) {
      return appState.cart[i];
    }
  }
  return null;
}

function addToCart(dish, quantity) {
  if (!dish || typeof dish.id !== "string") {
    throw new Error("This dish is currently unavailable.");
  }
  let amount = Math.floor(Number(quantity) || 1);
  if (amount < 1) amount = 1;
  if (amount > 20) amount = 20;

  const existing = findCartItem(dish.id);
  if (existing) {
    if (existing.quantity >= 20) {
      throw new Error("Maximum quantity (20) reached for " + dish.name + ".");
    }
    existing.quantity = Math.min(20, existing.quantity + amount);
  } else {
    appState.cart.push({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      restaurant: dish.restaurant,
      quantity: amount
    });
  }
}

function changeQuantity(id, amount) {
  const delta = Number(amount);
  for (let i = 0; i < appState.cart.length; i++) {
    if (appState.cart[i].id === id) {
      if (delta > 0 && appState.cart[i].quantity >= 20) {
        throw new Error("Maximum quantity (20) reached for " + appState.cart[i].name + ".");
      }
      const nextQuantity = appState.cart[i].quantity + delta;
      if (nextQuantity <= 0) {
        appState.cart.splice(i, 1);
      } else {
        appState.cart[i].quantity = Math.min(20, nextQuantity);
      }
      return;
    }
  }
}

function removeFromCart(id) {
  for (let i = 0; i < appState.cart.length; i++) {
    if (appState.cart[i].id === id) {
      appState.cart.splice(i, 1);
      return;
    }
  }
}

function clearCart() {
  appState.cart = [];
  appState.coupon = "";
}

function toggleFavorite(id) {
  const index = appState.favorites.indexOf(id);
  if (index === -1) {
    appState.favorites.push(id);
  } else {
    appState.favorites.splice(index, 1);
  }
}

function isDishFavorite(id) {
  return appState.favorites.indexOf(id) !== -1;
}

function getCartSubtotal() {
  let subtotal = 0;
  for (let i = 0; i < appState.cart.length; i++) {
    subtotal += appState.cart[i].price * appState.cart[i].quantity;
  }
  return subtotal;
}

function validateCoupon(code) {
  const normalized = String(code || "").trim().toUpperCase();
  const coupon = coupons[normalized];
  if (!coupon) {
    return { valid: false, message: "Code not found. Try WELCOME10 or BLUEPLATE15." };
  }
  const subtotal = getCartSubtotal();
  if (subtotal < coupon.minimum) {
    return { valid: false, message: "Add at least ₹" + coupon.minimum + " to use " + normalized + "." };
  }
  return { valid: true, code: normalized, message: coupon.value + "% saving applied" };
}

function setCoupon(code) {
  const normalized = String(code || "").trim().toUpperCase();
  if (!normalized) {
    appState.coupon = "";
    return;
  }
  const result = validateCoupon(normalized);
  if (!result.valid) {
    throw new Error(result.message);
  }
  appState.coupon = normalized;
}

function setProfile(profileData) {
  appState.profile.name = String(profileData.name || "").trim();
  appState.profile.phone = String(profileData.phone || "").trim();
  appState.profile.address = String(profileData.address || "").trim();
  appState.profile.city = String(profileData.city || "").trim();
  appState.profile.pincode = String(profileData.pincode || "").trim();
}

function getCartTotals() {
  const subtotal = getCartSubtotal();
  const delivery = (subtotal === 0 || subtotal >= 499) ? 0 : 39;
  const activeCoupon = coupons[appState.coupon];
  let discount = 0;

  if (activeCoupon && subtotal >= activeCoupon.minimum) {
    const rawDiscount = Math.round((subtotal * activeCoupon.value) / 100);
    discount = Math.min(rawDiscount, activeCoupon.maximum);
  }

  const tax = Math.round((subtotal - discount) * 0.05);
  return { subtotal: subtotal, delivery: delivery, discount: discount, tax: tax, total: subtotal + delivery + tax - discount };
}

function saveOrder(customer) {
  if (appState.cart.length === 0) {
    throw new Error("Your cart is empty.");
  }

  const totals = getCartTotals();
  const orderedItems = appState.cart.map(function (item) {
    return { id: item.id, name: item.name, price: item.price, image: item.image, restaurant: item.restaurant, quantity: item.quantity };
  });

  const order = {
    id: createId("BP"),
    createdAt: new Date(),
    customer: customer,
    items: orderedItems,
    totals: totals,
    total: totals.total,
    paymentMethod: "Cash on delivery",
    status: "Placed"
  };

  setProfile(customer);
  appState.orders.unshift(order);
  clearCart();
  return order;
}

function reorderItems(orderId) {
  for (let i = 0; i < appState.orders.length; i++) {
    if (appState.orders[i].id === orderId) {
      const items = appState.orders[i].items;
      for (let j = 0; j < items.length; j++) {
        const existing = findCartItem(items[j].id);
        if (existing && existing.quantity >= 20) continue;
        addToCart(items[j], items[j].quantity);
      }
      return;
    }
  }
  throw new Error("We could not find that order.");
}

