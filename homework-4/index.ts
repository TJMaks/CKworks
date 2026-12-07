type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderTotal {
  subtotal: number;
  deliveryCost: number;
  urgencyFee: number;
  total: number;
}

const COURIER_DELIVERY_COST = 300;
const URGENCY_FEE = 500;

function calculateOrder(order: Order): OrderTotal {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? COURIER_DELIVERY_COST : 0;
  const urgencyFee = order.urgent ? URGENCY_FEE : 0;

  return {
    subtotal,
    deliveryCost,
    urgencyFee,
    total: subtotal + deliveryCost + urgencyFee,
  };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название не должно быть пустым";
  }

  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const problem = validateOrder(order);

  if (problem !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${problem}`);
    return;
  }

  const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyFee} | итого: ${total}`,
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
