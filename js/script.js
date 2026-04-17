document.addEventListener("DOMContentLoaded", function () {
  // Drawer functionality
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const drawer = document.getElementById("drawer");
  const closeDrawerBtn = document.querySelector(".close-drawer");

  if (hamburgerBtn && drawer) {
    hamburgerBtn.addEventListener("click", function () {
      drawer.classList.toggle("open");
    });
  }

  if (closeDrawerBtn && drawer) {
    closeDrawerBtn.addEventListener("click", function () {
      drawer.classList.remove("open");
    });
  }

  // Close drawer when clicking outside
  document.addEventListener("click", function (e) {
    if (!drawer.contains(e.target) && !hamburgerBtn.contains(e.target)) {
      drawer.classList.remove("open");
    }
  });

  // Create image modal
  const modal = document.createElement("div");
  modal.id = "image-modal";
  modal.style.cssText = `
    display: none;
    position: fixed;
    top: 10%;
    left: 10%;
    width: 80%;
    height: 80%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 1000;
    justify-content: center;
    align-items: center;
  `;
  modal.innerHTML = `
    <div style="position: relative; display: flex; align-items: center; justify-content: space-between; width: 100%; height: 100%;">
      <button id="prev-btn" style="background: white; border: none; padding: 10px; cursor: pointer; font-size: 24px;"><</button>
      <img id="modal-img" style="max-width: 100%; max-height: 100%; flex: 1; object-fit: contain;" />
      <button id="next-btn" style="background: white; border: none; padding: 10px; cursor: pointer; font-size: 24px;">></button>
    </div>
    <button id="close-btn" style="position: absolute; top: 10px; right: 10px; background: white; border: none; padding: 10px; cursor: pointer; font-size: 24px;">&times;</button>
  `;
  document.body.appendChild(modal);

  // Logout functionality
  const logoutLinks = document.querySelectorAll("#logout-link");
  logoutLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("userType");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("token");
      alert("Logged out successfully!");
      window.location.href = "login.html";
    });
  });

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let products = [];
  let token = localStorage.getItem("token");

  // Load products from localStorage
  function loadProductsFromLocalStorage() {
    products = JSON.parse(localStorage.getItem("products")) || [];
    // Initialize default products if none exist
    if (products.length === 0) {
      products = [
        {
          id: 1,
          name: "Stylish Backpack",
          price: 29.99,
          factory_rate: 20.0,
          images: ["https://via.placeholder.com/300x200?text=Backpack"],
          category: "bags",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Elegant Handbag",
          price: 49.99,
          factory_rate: 35.0,
          images: ["https://via.placeholder.com/300x200?text=Handbag"],
          category: "bags",
          discount: 10,
          created_at: new Date().toISOString(),
        },
        {
          id: 3,
          name: "Canvas Tote Bag",
          price: 15.99,
          factory_rate: 10.0,
          images: ["https://via.placeholder.com/300x200?text=Tote+Bag"],
          category: "bags",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 4,
          name: "Leather Laptop Bag",
          price: 79.99,
          factory_rate: 55.0,
          images: ["https://via.placeholder.com/300x200?text=Laptop+Bag"],
          category: "bags",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 5,
          name: "Soft Teddy Bear",
          price: 19.99,
          factory_rate: 12.0,
          images: ["https://via.placeholder.com/300x200?text=Teddy+Bear"],
          category: "toys",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 6,
          name: "Building Blocks Set",
          price: 39.99,
          factory_rate: 25.0,
          images: ["https://via.placeholder.com/300x200?text=Building+Blocks"],
          category: "toys",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 7,
          name: "Fashion Doll",
          price: 24.99,
          factory_rate: 15.0,
          images: ["https://via.placeholder.com/300x200?text=Doll"],
          category: "toys",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 8,
          name: "Remote Control Car",
          price: 59.99,
          factory_rate: 40.0,
          images: ["https://via.placeholder.com/300x200?text=RC+Car"],
          category: "toys",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 9,
          name: "500-Piece Puzzle",
          price: 14.99,
          factory_rate: 8.0,
          images: ["https://via.placeholder.com/300x200?text=Puzzle"],
          category: "toys",
          discount: 0,
          created_at: new Date().toISOString(),
        },
        {
          id: 10,
          name: "Family Board Game",
          price: 34.99,
          factory_rate: 22.0,
          images: ["https://via.placeholder.com/300x200?text=Board+Game"],
          category: "toys",
          discount: 0,
          created_at: new Date().toISOString(),
        },
      ];
      localStorage.setItem("products", JSON.stringify(products));
    }
    updateCartCount();
  }

  loadProductsFromLocalStorage();


  function attachListeners() {
    document.addEventListener("click", function (e) {
      if (e.target.classList.contains("add-to-cart")) {
        e.preventDefault();
        const productName = e.target.getAttribute("data-product");
        const product = products.find((p) => p.name === productName);
        if (product) {
          // Check if item already in cart
          const existingItem = cart.find((item) => item.name === product.name);
          if (existingItem) {
            alert(productName + " is already in your cart!");
            return;
          }

          cart.push({
            name: product.name,
            price: product.price,
            image: product.images[0],
          });
          localStorage.setItem("cart", JSON.stringify(cart));
          updateCartCount();
          alert(productName + " added to cart!");
        } else {
          alert("Product not found: " + productName);
        }
      } else if (e.target.classList.contains("add-to-wishlist")) {
        e.preventDefault();
        const product = e.target.getAttribute("data-product");
        if (!wishlist.includes(product)) {
          wishlist.push(product);
          localStorage.setItem("wishlist", JSON.stringify(wishlist));
          alert(product + " added to wishlist!");
        } else {
          alert(product + " is already in your wishlist!");
        }
      }
    });
  }

  function updateCartCount() {
    const count = cart.length;
    const cartLink = document.getElementById("cart-link");
    const cartLinkDrawer = document.getElementById("cart-link-drawer");
    if (cartLink) {
      cartLink.textContent = "Cart (" + count + ")";
    }
    if (cartLinkDrawer) {
      cartLinkDrawer.textContent = "Cart (" + count + ")";
    }
  }

  // Tab functionality
  const loginTab = document.getElementById("login-tab");
  const signupTab = document.getElementById("signup-tab");
  const customerLogin = document.querySelector(".customer-login");
  const customerSignup = document.querySelector(".customer-signup");

  if (loginTab && signupTab) {
    loginTab.addEventListener("click", function () {
      loginTab.classList.add("active");
      signupTab.classList.remove("active");
      customerLogin.classList.add("active");
      customerSignup.classList.remove("active");
    });

    signupTab.addEventListener("click", function () {
      signupTab.classList.add("active");
      loginTab.classList.remove("active");
      customerSignup.classList.add("active");
      customerLogin.classList.remove("active");
    });
  }

  // Admin toggle
  const adminLink = document.getElementById("admin-link");
  const adminSection = document.getElementById("admin-login-section");
  if (adminLink && adminSection) {
    adminLink.addEventListener("click", function (e) {
      e.preventDefault();
      adminSection.style.display =
        adminSection.style.display === "none" ? "block" : "none";
    });
  }

  // Sign up functionality
  const signupForm = document.getElementById("customer-signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (!email || !password) {
        alert("Please fill in all fields!");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      if (password.length < 6) {
        alert("Password must be at least 6 characters long!");
        return;
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Invalid email format");
        return;
      }

      // Check if user already exists
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const existingUser = users.find((user) => user.email === email);
      if (existingUser) {
        alert("Email already registered");
        return;
      }

      // Create new user
      const newUser = {
        id: Date.now(),
        email,
        password, // In a real app, this should be hashed
        name: "",
        address: "",
        phone: "",
        created_at: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Sign up successful! Please login.");
      loginTab.click();
    });
  }

  // Admin login functionality
  const adminForm = document.getElementById("admin-login-form");
  if (adminForm) {
    adminForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("admin-email").value.trim();
      const password = document.getElementById("admin-password").value;

      if (!email || !password) {
        alert("Please enter both email and password!");
        return;
      }

      // Check admin credentials (hardcoded for demo)
      if (
        email === "rishabsainiupw3112@gmail.com" &&
        password === "Rishab@31"
      ) {
        localStorage.setItem("userType", "admin");
        window.location.href = "admin.html";
      } else {
        alert("Invalid admin credentials!");
      }
    });
  }

  const customerForm = document.getElementById("customer-login-form");
  if (customerForm) {
    customerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("customer-email").value.trim();
      const password = document.getElementById("customer-password").value;

      if (!email || !password) {
        alert("Please enter both email and password!");
        return;
      }

      // Check user credentials
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        localStorage.setItem("userType", "customer");
        localStorage.setItem("userEmail", email);
        window.location.href = "user.html";
      } else {
        alert("Invalid email or password!");
      }
    });
  }

  // Display orders in admin dashboard
  if (document.querySelector(".admin-dashboard")) {
    // Check if admin is logged in
    const userType = localStorage.getItem("userType");
    if (userType !== "admin") {
      window.location.href = "login.html";
      return;
    }

    updateNotificationBadge();

    document
      .getElementById("view-orders-btn")
      .addEventListener("click", function () {
        document
          .getElementById("admin-orders-section")
          .classList.remove("hidden");
        document.getElementById("analytics-section").classList.add("hidden");
        document.getElementById("profit-section").classList.add("hidden");
        document.getElementById("delivered-section").classList.add("hidden");
        document.getElementById("returned-section").classList.add("hidden");
        document
          .getElementById("order-management-section")
          .classList.add("hidden");
        document.getElementById("hero-section").classList.add("hidden");
        displayOrderManagement();
        // Reset notifications
        localStorage.setItem("newOrders", 0);
        updateNotificationBadge();
      });

    document
      .getElementById("view-analytics-btn")
      .addEventListener("click", function () {
        document.getElementById("analytics-section").classList.remove("hidden");
        document.getElementById("admin-orders-section").classList.add("hidden");
        document.getElementById("profit-section").classList.add("hidden");
        document.getElementById("delivered-section").classList.add("hidden");
        document.getElementById("returned-section").classList.add("hidden");
        document
          .getElementById("order-management-section")
          .classList.add("hidden");
        document.getElementById("hero-section").classList.add("hidden");
        displayAnalytics();
      });
  }

  function displayAdminOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const ordersDiv = document.getElementById("admin-orders-list");
    if (!ordersDiv) return;
    if (orders.length === 0) {
      ordersDiv.innerHTML = "<p>No orders yet.</p>";
      return;
    }
    let html = "<ul>";
    orders.forEach((order, index) => {
      const status = order.status || "pending";
      const statusText =
        status === "delivered"
          ? " (Delivered)"
          : status === "returned"
          ? " (Returned)"
          : "";
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }${statusText}<br><strong>Customer:</strong> ${
        order.customer_email
      }<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Time:</strong> ${new Date(
        order.timestamp
      ).toLocaleString()}<br>`;
      if (status === "pending") {
        html += `<button class="deliver-order-btn" data-order-id="${order.id}">Mark as Delivered</button> `;
      }
      html += `<button class="delete-order-btn" data-index="${index}">Delete Order</button></li>`;
    });
    html += "</ul>";
    ordersDiv.innerHTML = html;

    // Add event listeners for deliver buttons
    document.querySelectorAll(".deliver-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        markOrderAsDelivered(orderId);
      });
    });

    // Add event listeners for delete buttons
    document.querySelectorAll(".delete-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const index = this.getAttribute("data-index");
        deleteOrder(index);
      });
    });
  }

  function markOrderAsDelivered(orderId) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    const orderIndex = orders.findIndex((order) => order.id == orderId);
    if (orderIndex !== -1) {
      orders[orderIndex].status = "delivered";
      orders[orderIndex].delivered_time = new Date().toISOString();
      localStorage.setItem("orders", JSON.stringify(orders));
      displayAdminOrders();
      displayDelivered();
      displayOrderManagement();
    }
  }

  function displayAnalytics() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const analyticsDiv = document.getElementById("analytics-data");
    if (!analyticsDiv) return;

    let totalOrders = orders.length;
    let codCount = 0;
    let onlineCount = 0;

    orders.forEach((order) => {
      if (order.payment_method === "Cash on Delivery") {
        codCount++;
      } else if (order.payment_method === "Online Payment") {
        onlineCount++;
      }
    });

    let html = `
      <p><strong>Total Orders:</strong> ${totalOrders}</p>
      <p><strong>Cash on Delivery Payments:</strong> ${codCount}</p>
      <p><strong>Online Payments:</strong> ${onlineCount}</p>
      <p><strong>Most Recent Order:</strong> ${
        orders.length > 0
          ? new Date(orders[orders.length - 1].timestamp).toLocaleString()
          : "None"
      }</p>
    `;
    analyticsDiv.innerHTML = html;
  }

  function displayProfit() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const profitDiv = document.getElementById("profit-data");
    if (!profitDiv) return;

    let totalProfit = 0;
    let totalRevenue = 0;
    let totalCost = 0;
    let productProfits = [];

    orders.forEach((order) => {
      const lines = order.details.split("\n");
      lines.forEach((line) => {
        if (line.startsWith("Product: ")) {
          const productMatch = line.match(/Product: (.+?) x(\d+) - \$([\d.]+)/);
          if (productMatch) {
            const productName = productMatch[1];
            const quantity = parseInt(productMatch[2]);
            const sellingPrice = parseFloat(productMatch[3]);

            const product = products.find((p) => p.name === productName);
            if (product) {
              const factoryRate = product.factory_rate || product.price;
              const profit = (sellingPrice - factoryRate) * quantity;
              totalProfit += profit;
              totalRevenue += sellingPrice * quantity;
              totalCost += factoryRate * quantity;

              // Track per product profits
              let existingProduct = productProfits.find(
                (p) => p.name === productName
              );
              if (!existingProduct) {
                existingProduct = {
                  name: productName,
                  factoryRate: factoryRate,
                  sellingPrice: sellingPrice,
                  profit: 0,
                  quantity: 0,
                };
                productProfits.push(existingProduct);
              }
              existingProduct.profit += profit;
              existingProduct.quantity += quantity;
            }
          }
        }
      });
    });

    let html = `
      <div style="margin-bottom: 20px;">
        <h4>Overall Summary</h4>
        <p><strong>Total Revenue:</strong> $${totalRevenue.toFixed(2)}</p>
        <p><strong>Total Cost:</strong> $${totalCost.toFixed(2)}</p>
        <p><strong>Total Profit:</strong> $${totalProfit.toFixed(2)}</p>
      </div>

      <div>
        <h4>Profit Breakdown by Product</h4>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <thead>
              <tr style="background-color: #f8f9fa;">
                <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Product</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Factory Rate</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Selling Price</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Profit per Unit</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Quantity Sold</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Total Profit</th>
              </tr>
            </thead>
            <tbody>
    `;

    productProfits.forEach((product) => {
      const profitPerUnit = product.sellingPrice - product.factoryRate;
      const totalProfitForProduct = product.profit;
      const profitColor = totalProfitForProduct >= 0 ? "#28a745" : "#dc3545";

      html += `
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;">${product.name}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">$${product.factoryRate.toFixed(
            2
          )}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">$${product.sellingPrice.toFixed(
            2
          )}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">$${profitPerUnit.toFixed(
            2
          )}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${
            product.quantity
          }</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: ${profitColor}; font-weight: bold;">$${totalProfitForProduct.toFixed(
        2
      )}</td>
        </tr>
      `;
    });

    html += `
            </tbody>
          </table>
        </div>
      </div>

      <div style="margin-top: 20px;">
        <h4>Profit Analysis: Factory Rate - Selling Price = Profit</h4>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <thead>
              <tr style="background-color: #f8f9fa;">
                <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Product</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Factory Rate</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Selling Price</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Calculation</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Profit per Unit</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Profit Margin</th>
              </tr>
            </thead>
            <tbody>
    `;

    productProfits.forEach((product) => {
      const profitPerUnit = product.sellingPrice - product.factoryRate;
      const profitPercentage =
        product.factoryRate > 0
          ? (profitPerUnit / product.factoryRate) * 100
          : 0;
      const profitColor = profitPerUnit >= 0 ? "#28a745" : "#dc3545";

      html += `
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px; font-weight: bold;">${
            product.name
          }</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: #dc3545;">$${product.factoryRate.toFixed(
            2
          )}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: #007bff;">$${product.sellingPrice.toFixed(
            2
          )}</td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center; font-family: monospace;">
            $${product.sellingPrice.toFixed(
              2
            )} - $${product.factoryRate.toFixed(2)}
          </td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: ${profitColor}; font-weight: bold;">
            ${profitPerUnit >= 0 ? "+" : ""}$${profitPerUnit.toFixed(2)}
          </td>
          <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: ${profitColor}; font-weight: bold;">
            ${profitPercentage >= 0 ? "+" : ""}${profitPercentage.toFixed(1)}%
          </td>
        </tr>
      `;
    });

    html += `
            </tbody>
          </table>
        </div>

        <div style="margin-top: 20px;">
          <h4>Visual Profit Chart</h4>
          <div style="display: flex; flex-direction: column; gap: 15px; margin-top: 10px;">
    `;

    productProfits.forEach((product) => {
      const profitPerUnit = product.sellingPrice - product.factoryRate;
      const profitPercentage =
        product.factoryRate > 0
          ? (profitPerUnit / product.factoryRate) * 100
          : 0;
      const profitColor = profitPerUnit >= 0 ? "#28a745" : "#dc3545";

      // Calculate bar widths (max 300px for selling price)
      const maxPrice = Math.max(...productProfits.map((p) => p.sellingPrice));
      const costWidth = (product.factoryRate / maxPrice) * 300;
      const priceWidth = (product.sellingPrice / maxPrice) * 300;

      html += `
        <div style="border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
          <div style="font-weight: bold; margin-bottom: 8px;">${
            product.name
          }</div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="min-width: 80px; font-size: 12px;">Factory Rate:</div>
            <div style="flex: 1; position: relative;">
              <div style="height: 25px; width: ${costWidth}px; background-color: #dc3545; border-radius: 3px; display: flex; align-items: center; padding-left: 5px; color: white; font-size: 12px; font-weight: bold;">
                $${product.factoryRate.toFixed(2)}
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
            <div style="min-width: 80px; font-size: 12px;">Selling Price:</div>
            <div style="flex: 1; position: relative;">
              <div style="height: 25px; width: ${priceWidth}px; background-color: #007bff; border-radius: 3px; display: flex; align-items: center; padding-left: 5px; color: white; font-size: 12px; font-weight: bold;">
                $${product.sellingPrice.toFixed(2)}
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
            <div style="min-width: 80px; font-size: 12px;">Profit:</div>
            <div style="flex: 1; position: relative;">
              <div style="height: 25px; width: ${
                (Math.abs(profitPerUnit) / maxPrice) * 300
              }px; background-color: ${profitColor}; border-radius: 3px; display: flex; align-items: center; padding-left: 5px; color: white; font-size: 12px; font-weight: bold;">
                ${profitPerUnit >= 0 ? "+" : ""}$${profitPerUnit.toFixed(
        2
      )} (${profitPercentage.toFixed(1)}%)
              </div>
            </div>
          </div>
          <div style="margin-top: 8px; font-size: 14px; text-align: center; color: ${profitColor}; font-weight: bold;">
            Formula: $${product.sellingPrice.toFixed(
              2
            )} - $${product.factoryRate.toFixed(2)} = ${
        profitPerUnit >= 0 ? "+" : ""
      }$${profitPerUnit.toFixed(2)} Profit
          </div>
        </div>
      `;
    });

    html += `
          </div>
        </div>
      </div>
    `;

    profitDiv.innerHTML = html;
  }

  function displayDelivered() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const deliveredDiv = document.getElementById("delivered-data");
    if (!deliveredDiv) return;

    const deliveredOrders = orders.filter(
      (order) => order.status === "delivered"
    );

    if (deliveredOrders.length === 0) {
      deliveredDiv.innerHTML = "<p>No delivered products yet.</p>";
      return;
    }

    let html = "<ul>";
    deliveredOrders.forEach((order) => {
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }<br><strong>Customer:</strong> ${
        order.customer_email
      }<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Delivered Time:</strong> ${new Date(
        order.delivered_time || order.timestamp
      ).toLocaleString()}<br><button class="mark-returned-btn" data-order-id="${
        order.id
      }">Mark as Returned</button></li>`;
    });
    html += "</ul>";
    deliveredDiv.innerHTML = html;

    // Add event listeners for mark as returned buttons
    document.querySelectorAll(".mark-returned-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        markOrderAsReturned(orderId);
      });
    });
  }

  function displayReturned() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const returnedDiv = document.getElementById("returned-data");
    if (!returnedDiv) return;

    const returnedOrders = orders.filter(
      (order) => order.status === "returned"
    );

    if (returnedOrders.length === 0) {
      returnedDiv.innerHTML = "<p>No returned products yet.</p>";
      return;
    }

    let html = "<ul>";
    returnedOrders.forEach((order) => {
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }<br><strong>Customer:</strong> ${
        order.customer_email
      }<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Returned Time:</strong> ${new Date(
        order.returned_time || order.timestamp
      ).toLocaleString()}`;
      if (order.return_reason) {
        html += `<br><strong>Return Reason:</strong> ${order.return_reason}`;
      }
      html += `</li>`;
    });
    html += "</ul>";
    returnedDiv.innerHTML = html;
  }

  function markOrderAsReturned(orderId) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    const orderIndex = orders.findIndex((order) => order.id == orderId);
    if (orderIndex !== -1) {
      orders[orderIndex].status = "returned";
      orders[orderIndex].returned_time = new Date().toISOString();
      localStorage.setItem("orders", JSON.stringify(orders));
      displayDelivered();
      displayReturned();
      displayOrderManagement();
    }
  }

  function displayOrderManagement() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const managementDiv = document.getElementById("order-management-list");
    if (!managementDiv) return;

    if (orders.length === 0) {
      managementDiv.innerHTML = "<p>No orders yet.</p>";
      return;
    }

    let html = "<div style='margin-bottom: 20px;'>";
    html += "<h4>Filter by Status:</h4>";
    html +=
      "<select id='status-filter' style='padding: 5px; margin-right: 10px;'>";
    html += "<option value='all'>All Orders</option>";
    html += "<option value='pending'>Pending</option>";
    html += "<option value='delivered'>Delivered</option>";
    html += "<option value='return_requested'>Return Requested</option>";
    html += "<option value='cancelled'>Cancelled</option>";
    html += "<option value='returned'>Returned</option>";
    html += "</select>";
    html +=
      "<button id='refresh-orders-btn' class='btn' style='padding: 5px 10px;'>Refresh</button>";
    html += "</div>";

    html += "<ul>";
    orders.forEach((order) => {
      const status = order.status || "pending";
      const statusClass =
        status === "delivered"
          ? "status-delivered"
          : status === "cancelled"
          ? "status-cancelled"
          : status === "returned"
          ? "status-returned"
          : status === "return_requested"
          ? "status-return-requested"
          : "status-pending";

      html += `<li class="order-item" data-status="${status}" style="border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; border-radius: 5px;">`;
      html += `<div style="display: flex; justify-content: space-between; align-items: center;">`;
      html += `<strong>Order ID: ${order.id}</strong>`;
      html += `<span class="status-badge ${statusClass}" style="padding: 3px 8px; border-radius: 3px; font-size: 12px; font-weight: bold;">${status.toUpperCase()}</span>`;
      html += `</div>`;
      html += `<br><strong>Customer:</strong> ${order.customer_email}`;
      html += `<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}`;
      html += `<br><strong>Time:</strong> ${new Date(
        order.timestamp
      ).toLocaleString()}`;

      if (status === "pending") {
        html += `<br><div style="margin-top: 10px;">`;
        html += `<button class="deliver-order-btn btn" data-order-id="${order.id}" style="margin-right: 5px;">Mark Delivered</button>`;
        html += `<button class="cancel-order-btn btn" data-order-id="${order.id}" style="background: #dc3545;">Cancel Order</button>`;
        html += `</div>`;
      } else if (status === "delivered") {
        html += `<br><strong>Delivered:</strong> ${new Date(
          order.delivered_time
        ).toLocaleString()}`;
        html += `<br><div style="margin-top: 10px;">`;
        html += `<button class="return-order-btn btn" data-order-id="${order.id}" style="background: #ffc107; color: black;">Mark Returned</button>`;
        html += `</div>`;
      } else if (status === "return_requested") {
        html += `<br><strong>Return Requested:</strong> ${new Date(
          order.return_request_time
        ).toLocaleString()}`;
        html += `<br><strong>Reason:</strong> ${order.return_reason}`;
        html += `<br><div style="margin-top: 10px;">`;
        html += `<button class="approve-return-btn btn" data-order-id="${order.id}" style="background: #28a745; margin-right: 5px;">Approve Return</button>`;
        html += `<button class="reject-return-btn btn" data-order-id="${order.id}" style="background: #dc3545;">Reject Return</button>`;
        html += `</div>`;
      } else if (status === "returned") {
        html += `<br><strong>Returned:</strong> ${new Date(
          order.returned_time
        ).toLocaleString()}`;
      } else if (status === "cancelled") {
        html += `<br><strong>Cancelled:</strong> ${new Date(
          order.cancelled_time || order.timestamp
        ).toLocaleString()}`;
      }

      html += `</li>`;
    });
    html += "</ul>";

    managementDiv.innerHTML = html;

    // Add event listeners
    document.querySelectorAll(".deliver-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        markOrderAsDelivered(orderId);
      });
    });

    document.querySelectorAll(".cancel-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        markOrderAsCancelled(orderId);
      });
    });

    document.querySelectorAll(".return-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        markOrderAsReturned(orderId);
      });
    });

    document.querySelectorAll(".approve-return-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        approveReturn(orderId);
      });
    });

    document.querySelectorAll(".reject-return-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        rejectReturn(orderId);
      });
    });

    // Filter functionality
    document
      .getElementById("status-filter")
      .addEventListener("change", function () {
        const filterValue = this.value;
        const orderItems = document.querySelectorAll(".order-item");

        orderItems.forEach((item) => {
          if (
            filterValue === "all" ||
            item.getAttribute("data-status") === filterValue
          ) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      });

    document
      .getElementById("refresh-orders-btn")
      .addEventListener("click", function () {
        displayOrderManagement();
      });
  }

  function markOrderAsCancelled(orderId) {
    if (confirm("Are you sure you want to cancel this order?")) {
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      const orderIndex = orders.findIndex((order) => order.id == orderId);
      if (orderIndex !== -1) {
        orders[orderIndex].status = "cancelled";
        orders[orderIndex].cancelled_time = new Date().toISOString();
        localStorage.setItem("orders", JSON.stringify(orders));
        displayOrderManagement();
        displayAdminOrders();
      }
    }
  }

  function approveReturn(orderId) {
    if (confirm("Are you sure you want to approve this return request?")) {
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      const orderIndex = orders.findIndex((order) => order.id == orderId);
      if (orderIndex !== -1) {
        orders[orderIndex].status = "returned";
        orders[orderIndex].returned_time = new Date().toISOString();
        localStorage.setItem("orders", JSON.stringify(orders));
        displayOrderManagement();
        displayReturned();
        alert("Return approved successfully!");
      }
    }
  }

  function rejectReturn(orderId) {
    if (confirm("Are you sure you want to reject this return request?")) {
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      const orderIndex = orders.findIndex((order) => order.id == orderId);
      if (orderIndex !== -1) {
        orders[orderIndex].status = "delivered"; // Reset to delivered status
        delete orders[orderIndex].return_reason;
        delete orders[orderIndex].return_request_time;
        localStorage.setItem("orders", JSON.stringify(orders));
        displayOrderManagement();
        displayDelivered();
        alert("Return request rejected!");
      }
    }
  }

  function deleteOrder(index) {
    if (confirm("Are you sure you want to delete this order?")) {
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      orders.splice(index, 1);
      localStorage.setItem("orders", JSON.stringify(orders));
      displayAdminOrders();
      displayAnalytics();
    }
  }

  // Forgot password functionality
  const forgotPasswordLink = document.getElementById("forgot-password-link");
  const forgotModal = document.getElementById("forgot-password-modal");
  const resetModal = document.getElementById("reset-password-modal");
  const closeForgotModal = document.getElementById("close-forgot-modal");
  const closeResetModal = document.getElementById("close-reset-modal");

  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener("click", function (e) {
      e.preventDefault();
      forgotModal.style.display = "block";
    });
  }

  if (closeForgotModal) {
    closeForgotModal.addEventListener("click", function () {
      forgotModal.style.display = "none";
    });
  }

  if (closeResetModal) {
    closeResetModal.addEventListener("click", function () {
      resetModal.style.display = "none";
    });
  }

  // Close modals when clicking outside
  window.addEventListener("click", function (event) {
    if (event.target === forgotModal) {
      forgotModal.style.display = "none";
    }
    if (event.target === resetModal) {
      resetModal.style.display = "none";
    }
  });

  // Forgot password form
  const forgotForm = document.getElementById("forgot-password-form");
  if (forgotForm) {
    forgotForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("forgot-email").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find((u) => u.email === email);

      const messageDiv = document.getElementById("forgot-message");
      if (user) {
        // For demo purposes, show a simple message
        messageDiv.innerHTML = `<p style="color: green;">Password reset link sent to ${email}</p><p style="color: blue;">Demo: Your password is stored locally. In a real app, this would send an email.</p>`;
        forgotModal.style.display = "none";
        resetModal.style.display = "block";
      } else {
        messageDiv.innerHTML = `<p style="color: red;">Email not found</p>`;
      }
    });
  }

  // Reset password form
  const resetForm = document.getElementById("reset-password-form");
  if (resetForm) {
    resetForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("forgot-email").value; // Get email from previous form
      const newPassword = document.getElementById("new-password").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const userIndex = users.findIndex((u) => u.email === email);

      const messageDiv = document.getElementById("reset-message");
      if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem("users", JSON.stringify(users));
        messageDiv.innerHTML =
          '<p style="color: green;">Password reset successfully! You can now login.</p>';
        setTimeout(() => {
          resetModal.style.display = "none";
          resetForm.reset();
        }, 2000);
      } else {
        messageDiv.innerHTML = `<p style="color: red;">User not found</p>`;
      }
    });
  }

  // Display user info
  const userInfoDiv = document.getElementById("user-info");
  if (userInfoDiv) {
    const userType = localStorage.getItem("userType");
    const userEmail = localStorage.getItem("userEmail");
    if (userType === "customer" && userEmail) {
      userInfoDiv.innerHTML = `<p>Welcome, ${userEmail}</p>`;
      userInfoDiv.style.display = "block";
    } else if (userType === "admin") {
      userInfoDiv.innerHTML = `<p>Logged in as Admin</p>`;
      userInfoDiv.style.display = "block";
    } else {
      userInfoDiv.style.display = "none";
    }
  }

  // Customer dashboard functionality
  if (document.querySelector(".user-dashboard")) {
    // Check if customer is logged in
    const userType = localStorage.getItem("userType");
    if (userType !== "customer") {
      window.location.href = "login.html";
      return;
    }

    const userEmail = localStorage.getItem("userEmail");
    if (userEmail) {
      loadProfile(userEmail);
    }

    document
      .getElementById("edit-profile-btn")
      .addEventListener("click", function () {
        document.getElementById("profile-section").style.display = "block";
        document.getElementById("wishlist-section").style.display = "none";
        document.getElementById("user-orders-section").style.display = "none";
        document.getElementById("returned-orders-section").style.display =
          "none";
      });

    document
      .getElementById("view-wishlist-btn")
      .addEventListener("click", function () {
        document.getElementById("wishlist-section").style.display = "block";
        document.getElementById("profile-section").style.display = "none";
        document.getElementById("user-orders-section").style.display = "none";
        document.getElementById("returned-orders-section").style.display =
          "none";
        displayWishlist();
      });

    document
      .getElementById("view-user-orders-btn")
      .addEventListener("click", function () {
        document.getElementById("user-orders-section").style.display = "block";
        document.getElementById("profile-section").style.display = "none";
        document.getElementById("wishlist-section").style.display = "none";
        document.getElementById("returned-orders-section").style.display =
          "none";
        displayUserOrders();
      });

    document
      .getElementById("view-returned-orders-btn")
      .addEventListener("click", function () {
        document.getElementById("returned-orders-section").style.display =
          "block";
        document.getElementById("profile-section").style.display = "none";
        document.getElementById("wishlist-section").style.display = "none";
        document.getElementById("user-orders-section").style.display = "none";
        displayReturnedOrdersForCustomer();
      });

    const profileForm = document.getElementById("profile-form");
    if (profileForm) {
      profileForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("profile-name").value;
        const email = document.getElementById("profile-email").value;
        const address = document.getElementById("profile-address").value;
        const phone = document.getElementById("profile-phone").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const userIndex = users.findIndex((u) => u.email === email);
        if (userIndex !== -1) {
          users[userIndex].name = name;
          users[userIndex].address = address;
          users[userIndex].phone = phone;
          localStorage.setItem("users", JSON.stringify(users));
          alert("Profile updated!");
        } else {
          alert("Error updating profile");
        }
      });
    }
  }

  function loadProfile(email) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email);
    if (user) {
      document.getElementById("profile-name").value = user.name || "";
      document.getElementById("profile-email").value = user.email || email;
      document.getElementById("profile-address").value = user.address || "";
      document.getElementById("profile-phone").value = user.phone || "";
    }
  }

  function displayWishlist() {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const wishlistDiv = document.getElementById("wishlist-items");
    if (!wishlistDiv) return;
    if (wishlist.length === 0) {
      wishlistDiv.innerHTML = "<p>Your wishlist is empty.</p>";
      return;
    }
    let html = "<ul>";
    wishlist.forEach((item) => {
      html += `<li>${item} <button class="remove-wishlist" data-product="${item}">Remove</button></li>`;
    });
    html += "</ul>";
    wishlistDiv.innerHTML = html;

    // Add remove functionality
    document.querySelectorAll(".remove-wishlist").forEach((btn) => {
      btn.addEventListener("click", function () {
        const product = this.getAttribute("data-product");
        let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
        wishlist = wishlist.filter((item) => item !== product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        displayWishlist();
      });
    });
  }

  function displayUserOrders() {
    const userEmail = localStorage.getItem("userEmail");
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const userOrders = orders.filter(
      (order) => order.customer_email === userEmail
    );
    const ordersDiv = document.getElementById("user-orders-list");
    if (!ordersDiv) return;

    if (userOrders.length === 0) {
      ordersDiv.innerHTML = "<p>You have no orders yet.</p>";
      return;
    }
    let html = "<ul>";
    userOrders.forEach((order) => {
      const status = order.status || "pending";
      const statusText =
        status === "delivered"
          ? " (Delivered)"
          : status === "returned"
          ? " (Returned)"
          : status === "cancelled"
          ? " (Cancelled)"
          : "";
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }${statusText}<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Time:</strong> ${new Date(
        order.timestamp
      ).toLocaleString()}`;

      // Show return button for all orders except cancelled and already returned
      if (status !== "cancelled" && status !== "returned") {
        html += `<br><button class="return-order-btn btn" data-order-id="${order.id}" style="background: #dc3545; color: white; margin-top: 5px;">Return Order</button>`;
      }

      html += `</li>`;
    });
    html += "</ul>";
    ordersDiv.innerHTML = html;

    // Add event listeners for return order buttons
    document.querySelectorAll(".return-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const orderId = this.getAttribute("data-order-id");
        returnOrder(orderId);
      });
    });
  }

  function displayReturnedOrdersForCustomer() {
    const userEmail = localStorage.getItem("userEmail");
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const returnedOrders = orders.filter(
      (order) =>
        order.customer_email === userEmail && order.status === "returned"
    );
    const returnedOrdersDiv = document.getElementById("returned-orders-list");
    if (!returnedOrdersDiv) return;

    if (returnedOrders.length === 0) {
      returnedOrdersDiv.innerHTML = "<p>You have no returned orders yet.</p>";
      return;
    }

    let html = "<ul>";
    returnedOrders.forEach((order) => {
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Original Order Time:</strong> ${new Date(
        order.timestamp
      ).toLocaleString()}<br><strong>Returned Time:</strong> ${new Date(
        order.returned_time
      ).toLocaleString()}`;
      if (order.return_reason) {
        html += `<br><strong>Return Reason:</strong> ${order.return_reason}`;
      }
      html += `</li>`;
    });
    html += "</ul>";
    returnedOrdersDiv.innerHTML = html;
  }

  function returnOrder(orderId) {
    const reason = prompt("Please provide a reason for return:");
    if (reason && reason.trim()) {
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      const orderIndex = orders.findIndex((order) => order.id == orderId);
      if (orderIndex !== -1) {
        orders[orderIndex].status = "returned";
        orders[orderIndex].return_reason = reason.trim();
        orders[orderIndex].returned_time = new Date().toISOString();
        localStorage.setItem("orders", JSON.stringify(orders));
        alert("Order returned successfully!");
        displayUserOrders();
        // Update admin panels
        displayReturned();
        displayOrderManagement();
      }
    } else if (reason !== null) {
      alert("Please provide a reason for the return.");
    }
  }

  // Load products on product pages
  loadProducts("bags", "#bags .product-grid");
  loadProducts("toys", "#toys .product-grid");

  // Load products on specific pages
  if (window.location.pathname.includes("bags.html")) {
    loadProducts("bags", ".products .product-grid");
  }
  if (window.location.pathname.includes("toys.html")) {
    loadProducts("toys", ".products .product-grid");
  }

  // Attach listeners for dynamic buttons after products are loaded
  setTimeout(attachListeners, 1000); // Give time for products to load

  // Manage products functionality
  if (document.querySelector(".manage-products")) {
    // Check if admin is logged in
    const userType = localStorage.getItem("userType");
    if (userType !== "admin") {
      window.location.href = "login.html";
      return;
    }

    displayProducts();
    let editingIndex = -1;

    const productForm = document.getElementById("product-form");
    const cancelEditBtn = document.getElementById("cancel-edit");
    const formTitle = document.getElementById("form-title");

    productForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const name = document.getElementById("product-name").value;
      const price = parseFloat(document.getElementById("product-price").value);
      const factoryRate = parseFloat(
        document.getElementById("product-factory-rate").value
      );
      const discount =
        parseInt(document.getElementById("product-discount").value) || 0;
      const category = document.getElementById("product-category").value;
      const imageInput = document.getElementById("product-image");
      const files = Array.from(imageInput.files);

      let images = [];
      if (files.length > 0) {
        images = await Promise.all(
          files.map((file) => readFileAsDataURL(file))
        );
      }

      const products = JSON.parse(localStorage.getItem("products")) || [];

      if (editingIndex >= 0) {
        // Update existing product
        const existingProduct = products[editingIndex];
        if (images.length === 0) {
          images = existingProduct.images; // Keep existing images if no new ones
        }
        products[editingIndex] = {
          ...existingProduct,
          name,
          price,
          factory_rate: factoryRate,
          images,
          category,
          discount,
        };
        editingIndex = -1;
        formTitle.textContent = "Add New Product";
        cancelEditBtn.style.display = "none";
        alert("Product updated successfully!");
      } else {
        // Create new product
        if (images.length === 0) {
          alert("Please select image files.");
          return;
        }
        const newProduct = {
          id: Date.now(),
          name,
          price,
          factory_rate: factoryRate,
          images,
          category,
          discount,
          created_at: new Date().toISOString(),
        };
        products.push(newProduct);
        alert("Product added successfully!");
      }

      localStorage.setItem("products", JSON.stringify(products));
      productForm.reset();
      displayProducts();
      // Update global products array
      loadProductsFromLocalStorage();
    });

    cancelEditBtn.addEventListener("click", function () {
      editingIndex = -1;
      formTitle.textContent = "Add New Product";
      cancelEditBtn.style.display = "none";
      productForm.reset();
    });
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Image modal functionality
  let currentImages = [];
  let currentIndex = 0;

  window.openImageModal = function (imgElement) {
    currentImages = JSON.parse(imgElement.getAttribute("data-images"));
    currentIndex = currentImages.indexOf(imgElement.src);
    if (currentIndex === -1) currentIndex = 0;
    updateModalImage();
    document.getElementById("image-modal").style.display = "flex";
  };

  function updateModalImage() {
    document.getElementById("modal-img").src = currentImages[currentIndex];
  }

  document.getElementById("prev-btn").addEventListener("click", function () {
    currentIndex =
      (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateModalImage();
  });

  document.getElementById("next-btn").addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateModalImage();
  });

  document.getElementById("close-btn").addEventListener("click", function () {
    document.getElementById("image-modal").style.display = "none";
  });

  document
    .getElementById("image-modal")
    .addEventListener("click", function (e) {
      if (e.target === this) {
        this.style.display = "none";
      }
    });

  function displayProducts() {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const productsDiv = document.getElementById("products-list");
    if (!productsDiv) return;

    let html = "<h3>Current Products</h3>";
    products.forEach((product, index) => {
      const images = Array.isArray(product.images)
        ? product.images
        : [product.image || ""];
      html += `
        <div class="product-item">
          <div class="image-gallery">
            ${images
              .map((img) => `<img src="${img}" alt="${product.name}" />`)
              .join("")}
          </div>
          <h4>${product.name}</h4>
          <p>$${product.price}</p>
          <p>Category: ${product.category}</p>
          <div class="product-actions">
            <button class="edit-btn" data-index="${index}">Edit</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
          </div>
        </div>
      `;
    });
    productsDiv.innerHTML = html;

    // Add event listeners for edit and delete
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const index = this.getAttribute("data-index");
        editProduct(index);
      });
    });

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const index = this.getAttribute("data-index");
        deleteProduct(index);
      });
    });
  }

  function editProduct(index) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const product = products[index];
    document.getElementById("product-name").value = product.name;
    document.getElementById("product-price").value = product.price;
    document.getElementById("product-factory-rate").value =
      product.factory_rate || product.price;
    document.getElementById("product-discount").value = product.discount || 0;
    // Note: File input cannot be pre-filled for security reasons
    document.getElementById("product-category").value = product.category;

    editingIndex = index;
    document.getElementById("form-title").textContent = "Edit Product";
    document.getElementById("cancel-edit").style.display = "inline-block";
  }

  function deleteProduct(index) {
    if (confirm("Are you sure you want to delete this product?")) {
      const products = JSON.parse(localStorage.getItem("products")) || [];
      products.splice(index, 1);
      localStorage.setItem("products", JSON.stringify(products));
      displayProducts();
      // Update global products array
      loadProductsFromLocalStorage();
    }
  }

  function loadProducts(category, selector) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const container = document.querySelector(selector);
    if (!container) return;

    const filteredProducts = products.filter((p) => p.category === category);
    let html = "";
    filteredProducts.forEach((product) => {
      const images = Array.isArray(product.images)
        ? product.images
        : [product.image || ""];
      const firstImage = images[0] || "";
      const discount = product.discount || 0;
      const originalPrice = parseFloat(product.price.replace("$", ""));
      const discountedPrice =
        discount > 0
          ? (originalPrice * (1 - discount / 100)).toFixed(2)
          : originalPrice;
      const priceDisplay =
        discount > 0
          ? `<del>${product.price}</del> $${discountedPrice}`
          : product.price;
      let thumbnailsHtml = "";
      if (images.length > 1) {
        thumbnailsHtml = `<div class="thumbnails">${images
          .slice(1)
          .map(
            (img, idx) =>
              `<img src="${img}" alt="${
                product.name
              }" data-images='${JSON.stringify(
                images
              )}' onclick="openImageModal(this)" />`
          )
          .join("")}</div>`;
      }
      html += `
        <div class="product-card">
          <img src="${firstImage}" alt="${
        product.name
      }" data-images='${JSON.stringify(
        images
      )}' onclick="openImageModal(this)" />
          <div class="discount-badge" style="${
            discount > 0 ? "" : "display:none"
          }">${discount}% OFF</div>
          ${thumbnailsHtml}
          <h3>${product.name}</h3>
          <p class="price">${priceDisplay}</p>
          <button class="add-to-cart" data-product="${
            product.name
          }">Add to Cart</button>
          <button class="add-to-wishlist" data-product="${
            product.name
          }">Add to Wishlist</button>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  function displayAdminOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const ordersDiv = document.getElementById("admin-orders-list");
    if (!ordersDiv) return;
    if (orders.length === 0) {
      ordersDiv.innerHTML = "<p>No orders yet.</p>";
      return;
    }
    let html = "<ul>";
    orders.forEach((order, index) => {
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Time:</strong> ${new Date(
        order.timestamp
      ).toLocaleString()}<br><button class="delete-order-btn" data-index="${index}">Delete Order</button></li>`;
    });
    html += "</ul>";
    ordersDiv.innerHTML = html;

    // Add event listeners for delete buttons
    document.querySelectorAll(".delete-order-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const index = this.getAttribute("data-index");
        deleteOrder(index);
      });
    });
  }

  function displayAnalytics() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const analyticsDiv = document.getElementById("analytics-data");
    if (!analyticsDiv) return;

    let totalOrders = orders.length;
    let codCount = 0;
    let onlineCount = 0;

    orders.forEach((order) => {
      if (order.payment_method === "Cash on Delivery") {
        codCount++;
      } else if (order.payment_method === "Online Payment") {
        onlineCount++;
      }
    });

    let html = `
      <p><strong>Total Orders:</strong> ${totalOrders}</p>
      <p><strong>Cash on Delivery Payments:</strong> ${codCount}</p>
      <p><strong>Online Payments:</strong> ${onlineCount}</p>
      <p><strong>Most Recent Order:</strong> ${
        orders.length > 0
          ? new Date(orders[orders.length - 1].timestamp).toLocaleString()
          : "None"
      }</p>
    `;
    analyticsDiv.innerHTML = html;
  }

  function updateNotificationBadge() {
    const newOrders = parseInt(localStorage.getItem("newOrders")) || 0;
    const badge = document.getElementById("orders-badge");
    if (badge) {
      if (newOrders > 0) {
        badge.textContent = newOrders;
        badge.style.display = "inline";
      } else {
        badge.style.display = "none";
      }
    }
  }

  function deleteOrder(index) {
    if (confirm("Are you sure you want to delete this order?")) {
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      orders.splice(index, 1);
      localStorage.setItem("orders", JSON.stringify(orders));
      displayAdminOrders();
      displayAnalytics(); // Update analytics if needed
      displayDelivered();
      displayReturned();
    }
  }

  function displayOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const ordersDiv = document.getElementById("orders-list");
    if (!ordersDiv) return;
    if (orders.length === 0) {
      ordersDiv.innerHTML = "<h3>Recent Orders</h3><p>No orders yet.</p>";
      return;
    }
    let html = "<h3>Recent Orders</h3><ul>";
    orders.forEach((order) => {
      html += `<li><strong>Order ID:</strong> ${
        order.id
      }<br><strong>Details:</strong> ${order.details.replace(
        /\n/g,
        "<br>"
      )}<br><strong>Time:</strong> ${new Date(
        order.timestamp
      ).toLocaleString()}</li>`;
    });
    html += "</ul>";
    ordersDiv.innerHTML = html;
  }
});
