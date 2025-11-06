// console.log('Put your code here!');
class Vault {
    #secrets = [];
    addSecret(newSecret) {
        this.#secrets.push(newSecret);
    }
    listSecrets() {
        return this.#secrets;
    }
}

const vault = new Vault();
vault.addSecret("hi")
console.log(vault.listSecrets())
