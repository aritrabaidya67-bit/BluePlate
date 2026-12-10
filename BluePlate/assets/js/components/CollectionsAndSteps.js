function CollectionsAndSteps() {
  return `
    <section class="taste-section">
      <div class="container">
        <div class="taste-heading">
          <span class="section-kicker">Collections</span>
          <h2 class="section-title">Pick a mood for the table</h2>
        </div>

        <div class="taste-grid">
          <article class="taste-card taste-card-large">
            <img class="img-fluid" src="assets/images/food/sesame-tofu-bowl.jpg" alt="Crispy sesame tofu and fresh green grain bowl">
            <div>
              <span>Healthy bowls</span>
              <h3>Fresh greens and grain bowls</h3>
              <a href="#menu" data-category-shortcut="healthy">Browse healthy ${icon("arrowUpRight", { size: 16 })}</a>
            </div>
          </article>

          <article class="taste-card">
            <img class="img-fluid" src="assets/images/food/burger.jpg" alt="Double cheeseburger with fries">
            <div>
              <span>Burgers</span>
              <h3>Smash patties and toasted buns</h3>
              <a href="#menu" data-category-shortcut="burger">Browse burgers ${icon("arrowUpRight", { size: 16 })}</a>
            </div>
          </article>

          <article class="taste-card">
            <img class="img-fluid" src="assets/images/food/chocolate-cake.jpg" alt="Layered chocolate fudge cake">
            <div>
              <span>Desserts</span>
              <h3>Cakes, cheesecakes, and shakes</h3>
              <a href="#menu" data-category-shortcut="dessert">Browse desserts ${icon("arrowUpRight", { size: 16 })}</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="steps-section" id="steps">
      <div class="container">
        <div class="steps-header">
          <span class="section-kicker">How ordering works</span>
          <h2 class="section-title">Three steps to your order</h2>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <article class="step-card">
              <div class="step-card-top">
                <div class="step-icon">${icon("search", { size: 18 })}</div>
                <span class="step-number">01</span>
              </div>
              <h3>Choose dishes</h3>
              <p>Search across kitchens or filter by vegetarian, price, and rating.</p>
            </article>
          </div>

          <div class="col-md-4">
            <article class="step-card">
              <div class="step-card-top">
                <div class="step-icon">${icon("plus", { size: 18 })}</div>
                <span class="step-number">02</span>
              </div>
              <h3>Build your cart</h3>
              <p>Adjust quantities, save favourites, and apply a promo code.</p>
            </article>
          </div>

          <div class="col-md-4">
            <article class="step-card">
              <div class="step-card-top">
                <div class="step-icon">${icon("check", { size: 18 })}</div>
                <span class="step-number">03</span>
              </div>
              <h3>Pay on delivery</h3>
              <p>Enter your delivery details once and pay in cash when your order arrives.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="closing-cta">
      <div class="container">
        <div class="closing-card">
          <div class="closing-copy">
            <span class="section-kicker">Ready to order</span>
            <h2>Your cart is ready for checkout</h2>
            <p>Keep dishes in your cart, mark favourites, and reorder meals in one tap during your session.</p>
          </div>
          <a class="closing-button" href="#menu">Browse the menu ${icon("arrowRight", { size: 16 })}</a>
        </div>
      </div>
    </section>`;
}

