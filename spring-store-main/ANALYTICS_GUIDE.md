# E-Commerce Analytics Tracking - Grafana Guide

## Implemented Metrics

### 1. **cart_additions_total**
- **What it tracks**: Number of times users add products to their cart
- **When it increments**: Every time "Add to Cart" button is clicked
- **Location**: `CartController.addToCart()`

### 2. **checkout_initiated_total**
- **What it tracks**: Number of times users click "Proceed to Checkout"
- **When it increments**: When users move from cart to checkout page
- **Location**: `AnalyticsController.trackCheckoutInitiated()`
- **Frontend**: Called in `app.js` when checkout button is clicked

### 3. **checkout_abandoned_total**
- **What it tracks**: Number of times users leave checkout without completing order
- **When it increments**: When users click "Back" button on checkout page
- **Location**: `AnalyticsController.trackCheckoutAbandoned()`
- **Frontend**: Called in `app.js` `backToProducts()` function

### 4. **order_completed_total**
- **What it tracks**: Number of successfully completed orders
- **When it increments**: After successful payment/order placement
- **Location**: `OrderService.processCheckout()`

### 5. **user_registration_total** (Already existed)
- **What it tracks**: Number of new user signups
- **When it increments**: When new users register
- **Location**: `UserService.registerUser()`

---

## Accessing Metrics

### Prometheus (Raw Metrics)
- **URL**: http://localhost:9090
- **Query examples**:
  - `cart_additions_total` - Total cart additions
  - `checkout_initiated_total` - Total checkout starts
  - `checkout_abandoned_total` - Total checkout abandonments
  - `order_completed_total` - Total completed orders
  - `rate(cart_additions_total[5m])` - Cart additions per second (5min window)

### Grafana (Visualization)
- **URL**: http://localhost:3000
- **Login**: Username: `admin`, Password: `admin`

---

## Creating Sales Funnel Dashboard in Grafana

### Step 1: Add Data Source
1. Go to Grafana (http://localhost:3000)
2. Login with `admin` / `admin`
3. Click **Configuration** (⚙️) → **Data Sources**
4. Click **Add data source**
5. Select **Prometheus**
6. Set URL to: `http://prometheus:9090`
7. Click **Save & Test**

### Step 2: Create Dashboard
1. Click **+** → **Dashboard** → **Add new panel**
2. Create panels for each metric:

#### Panel 1: Cart Additions
- **Query**: `cart_additions_total`
- **Visualization**: Stat or Time series
- **Title**: "Total Cart Additions"

#### Panel 2: Checkout Initiated
- **Query**: `checkout_initiated_total`
- **Visualization**: Stat
- **Title**: "Checkout Initiated"

#### Panel 3: Orders Completed
- **Query**: `order_completed_total`
- **Visualization**: Stat
- **Title**: "Orders Completed"

#### Panel 4: Checkout Abandoned
- **Query**: `checkout_abandoned_total`
- **Visualization**: Stat
- **Title**: "Checkout Abandoned"

#### Panel 5: Conversion Rate (Cart → Order)
- **Query**: `(order_completed_total / cart_additions_total) * 100`
- **Visualization**: Gauge
- **Title**: "Cart to Order Conversion %"
- **Unit**: Percent (0-100)

#### Panel 6: Checkout Completion Rate
- **Query**: `(order_completed_total / checkout_initiated_total) * 100`
- **Visualization**: Gauge
- **Title**: "Checkout Completion Rate %"
- **Unit**: Percent (0-100)

#### Panel 7: Checkout Abandonment Rate
- **Query**: `(checkout_abandoned_total / checkout_initiated_total) * 100`
- **Visualization**: Gauge
- **Title**: "Checkout Abandonment Rate %"
- **Unit**: Percent (0-100)

### Step 3: Sales Funnel Visualization
Create a single panel showing the funnel:

1. **Add new panel**
2. Set visualization to **Bar Chart** or **Table**
3. Add multiple queries:
   - A: `cart_additions_total` (alias: "Cart Additions")
   - B: `checkout_initiated_total` (alias: "Checkout Started")
   - C: `order_completed_total` (alias: "Orders Completed")
4. Title: "Sales Funnel"

---

## Sample Grafana Queries

### Rate of events (events per minute)
```promql
rate(cart_additions_total[1m]) * 60
rate(checkout_initiated_total[1m]) * 60
rate(order_completed_total[1m]) * 60
```

### Total events in last 24 hours
```promql
increase(cart_additions_total[24h])
increase(checkout_initiated_total[24h])
increase(order_completed_total[24h])
```

### Drop-off between stages
```promql
# Users who added to cart but didn't checkout
cart_additions_total - checkout_initiated_total

# Users who started checkout but didn't complete
checkout_initiated_total - order_completed_total
```

---

## Testing the Metrics

1. **Start your Spring Boot app** (if not running):
   ```bash
   mvn spring-boot:run
   ```

2. **Open your website**: http://localhost:8080

3. **Perform actions**:
   - Add products to cart → `cart_additions_total` increments
   - Click "Proceed to Checkout" → `checkout_initiated_total` increments
   - Click "Back" on checkout → `checkout_abandoned_total` increments
   - Complete an order → `order_completed_total` increments

4. **Check Prometheus**: http://localhost:9090
   - Type metric name (e.g., `cart_additions_total`)
   - Click "Execute"
   - See the current value

5. **Visualize in Grafana**: http://localhost:3000
   - Create dashboard as described above

---

## Architecture

```
User Action (Frontend)
        ↓
JavaScript (app.js) calls API
        ↓
Spring Controller
        ↓
MeterRegistry.counter().increment()
        ↓
Micrometer (Spring Boot Actuator)
        ↓
Prometheus scrapes /actuator/prometheus
        ↓
Grafana queries Prometheus
        ↓
Beautiful Dashboard! 📊
```

---

## Troubleshooting

### Metrics not showing up in Prometheus?
1. Check Spring Boot is running: http://localhost:8080
2. Check actuator endpoint: http://localhost:8080/actuator/prometheus
3. Verify you see your metrics in the output (search for `cart_additions_total`)

### Prometheus not scraping?
1. Check Prometheus targets: http://localhost:9090/targets
2. Should see `spring-boot` target as **UP**
3. If **DOWN**, check `prometheus.yml` configuration

### Grafana can't connect to Prometheus?
1. Use `http://prometheus:9090` as the URL (Docker network name)
2. NOT `http://localhost:9090` (that's from your host machine)

---

## Next Steps

1. Restart your Spring Boot application to load the new code
2. Test by adding products to cart, going to checkout, etc.
3. Open Prometheus and verify metrics are incrementing
4. Create your Grafana dashboard
5. Share insights with your team! 📈
