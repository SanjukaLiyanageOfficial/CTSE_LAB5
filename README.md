# Complete Microservices Project

This project implements a complete microservices architecture using Node.js, Express, and Docker. 
It consists of an API Gateway and three distinct microservices (Item, Order, Payment) communicating via the API Gateway.

## Architecture

- **API Gateway**: Handles routing to the appropriate microservices.
- **Item Service**: Manages inventory items.
- **Order Service**: Manages customer orders.
- **Payment Service**: Processes payments.

## Ports and Routing

| Service         | Port | Gateway Routing        |
|-----------------|------|------------------------|
| API Gateway     | 8080 | N/A                    |
| Item Service    | 8081 | `/items` -> `8081`     |
| Order Service   | 8082 | `/orders` -> `8082`    |
| Payment Service | 8083 | `/payments` -> `8083`  |

## Available Endpoints

### Item Service
- `GET /items`: Returns the list of items
- `POST /items`: Adds a new item
- `GET /items/:id`: Gets an item by ID

### Order Service
- `GET /orders`: Returns the list of orders
- `POST /orders`: Adds a new order
- `GET /orders/:id`: Gets an order by ID

### Payment Service
- `GET /payments`: Returns the list of payments
- `POST /payments/process`: Processes a new payment
- `GET /payments/:id`: Gets a payment by ID

## How to Run

1. Ensure you have [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) installed.
2. Open a terminal in the root directory (where `docker-compose.yml` is located).
3. Run the following command to build and start all containers:

   ```bash
   docker-compose up --build
   ```

4. Once the containers are running, you can interact with the API Gateway at `http://localhost:8080`.

### Example Requests

Create a new item:
```bash
curl -X POST http://localhost:8080/items \
-H "Content-Type: application/json" \
-d '{"name": "Laptop", "price": 1200}'
```

Get all items:
```bash
curl http://localhost:8080/items
```
