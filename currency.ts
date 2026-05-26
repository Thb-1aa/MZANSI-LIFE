
export const mzansiCoins = {
  balance: 2500,

  addCoins(amount: number) {
    this.balance += amount;
  },

  spendCoins(amount: number) {
    this.balance -= amount;
  }
};
