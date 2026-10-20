# Checkout concurrency

Run two shopper sessions against the final-stock product, submit checkout concurrently, then inspect `inventory_items`, `orders`, and `mutation_receipts`. Expected: one success, one stock conflict, and an exact replay returns the original order. Deferred until Docker is available.
