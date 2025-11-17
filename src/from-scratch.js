class Rectangle {
  constructor(length, width) {
    this.length = length
    this.width = width
  }
  getArea() {
    return this.length * this.width
  }
  getPerimeter() {
    return (this.length + this.width) * 2
  }
  isSquare() {
    return this.length === this.width
  }
}

class Vehicle {
  passengers = [];
  constructor(type, capacity, color) {
    this.type = type
    this.capacity = capacity
    if (color) this.color = color
    else this.color = "black"
  }
  paint(color) {
    return this.color = color
  }
  addPassenger(passenger) {
    if (this.passengers.length === this.capacity) {
      return -1
    }
    this.passengers.push(passenger)
    return this.passengers.length
  }
}

class PasswordManager {
  #privPassword = ''
  constructor(password) {
    this.#privPassword = password
  }
  checkPassword(attempt) {
    return attempt === this.#privPassword ? true : false
  }
  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#privPassword) {
      this.#privPassword = newPassword
      return true
    }
    return false
  }
}

class TodoList {
  #items = []
  constructor(title) {
    this.title = title
  }
  addItem(description) {
    this.#items.push(description)
    return this.#items.length
  }
  removeItem(description) {
    const i = this.#items.indexOf(description)
    if (i === -1) {
      return null
    }
    this.#items.splice(i, 1)
    return description
  }
  getItems() {
    const itemsList = [...this.#items]
    return itemsList
  }
}

class BankAccount {
  #balance = 0
  static #totalBalance = 0;
  constructor(firstName, lastName, balance) {
    this.firstName = firstName
    this.lastName = lastName
    if (balance) {
      this.#balance = balance
      BankAccount.#totalBalance += balance
    }
  }
  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  deposit(amount) {
    this.#balance += amount
    BankAccount.#totalBalance += amount
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  withdraw(amount) {
    if (amount > this.#balance) {
      return 'You do not have enough funds.'
    }
    this.#balance -= amount
    BankAccount.#totalBalance -= amount
    return `Your balance is $${this.#balance.toFixed(2)}.`
  }
  static getTotalHoldings() {
    return BankAccount.#totalBalance
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
