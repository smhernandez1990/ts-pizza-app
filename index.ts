type Pizza = {
    id: number
    name: string
    price: number
}

type Order = {
    id: number
    pizza: Pizza
    status: 'ordered' | 'completed'
}

let cashInRegister: number = 100
let nextOrderId: number = 1
let nextPizzaId: number = 1

const menu: Pizza[] = [
    { id: nextPizzaId++, name: 'Margherita', price: 8 },
    { id: nextPizzaId++, name: 'Veggie', price: 10 },
    { id: nextPizzaId++, name: 'Sheet', price: 20 },
    { id: nextPizzaId++, name: 'White', price: 10 },
]


const orderQueue: Order[] = []

const addNewPizza = (pizzaObj: Omit<Pizza, 'id'>): Pizza => {
    const newPizza: Pizza = {
        id: nextPizzaId++,
        ...pizzaObj
    }
    menu.push(newPizza)
    return newPizza
}

const placeOrder = (pizzaName: string): Order | undefined => {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
    if (!selectedPizza) {
        console.error(`${pizzaName} is not currently available on the menu`)
        return
    }
    cashInRegister += selectedPizza.price
    const newOrder: Order = { id: nextOrderId++, pizza: selectedPizza, status: 'ordered' }
    orderQueue.push(newOrder)
    return newOrder
}

const completeOrder = (orderId: number): Order | undefined => {
    const order = orderQueue.find(order => order.id === orderId)
    if (!order) {
        console.error(`${orderId} does not exist`)
        return
    }
    order.status = 'completed'
    return order
}

const getPizzaDetail = (identifier: string | number): Pizza | undefined => {
    if (typeof identifier === 'string') {
        return menu.find(pizza => pizza.name.toLowerCase() === identifier.toLowerCase())
    } else if (typeof identifier === 'number') {
        return menu.find(pizza => pizza.id === identifier)
    } else {
        throw new TypeError('Parameter \'identifier\' must be a string or a number')
    }
}

addNewPizza({ name: 'vegan vodka', price: 10 })
addNewPizza({ name: 'vegan pepperoni', price: 12 })
addNewPizza({ name: 'vegan hawaiian', price: 15 })

placeOrder('vegan vodka')
completeOrder(1)

console.log('Menu:', menu)
console.log('Cash In Register:', cashInRegister)
console.log('Order Queue', orderQueue)
