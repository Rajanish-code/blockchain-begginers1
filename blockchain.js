const SHA256 = require("crypto-js/sha256");

class Block{

    constructor(index,timestamp,data,previousHash=""){
      this.index = index;
      this.timestamp = timestamp;
      this.data = data;
      this.previousHash = previousHash;
      this.hash = this.calculateHash();
    }

    calculateHash(){
        return SHA256(
        this.index +
        this.timestamp +
        JSON.stringify(this.data) +
        this.previousHash
        ).toString();
    }
}


class Blockchain{

    constructor(){
        this.chain = [this.createGenesisBlock()]
    }

     createGenesisBlock(){
       return new Block(
        0,
        Date.now(),
        "Genesis Block",
        "0"
       );
     }

     getLatestBlock(){
        return this.chain[this.chain.length - 1];
     }

     addBlock(newBlock){
          newBlock.previousHash = this.getLatestBlock().hash;
          newBlock.hash = newBlock.calculateHash();
          this.chain.push(newBlock);
     }

     isChainValid(){
        for(let i = 1; i<this.chain.length;i++){
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if(currentBlock.hash !== currentBlock.previousHash){
                return false;
            }

            if(currentBlock.previousHash !== previousBlock.hash){
                return false;
            }

        }
        return true;
     }
}


const myBlockchain = new Blockchain();

myBlockchain.addBlock(
    new Block(
        1,
        Date.now(),
        {
            from:"Rajanish Kumar",
            to:"Raju Kumar",
            amount:100
        }
    )
);

myBlockchain.addBlock(
    new Block(
        2,
        Date.now(),
        {
            from:"Raju Kumar",
            to:"Rahul Kumar",
            amount:50
        }
    )
);


// console.log(JSON.stringify(myBlockchain,null,2));

// console.log("Blockchain valid : ",myBlockchain.isChainValid());
myBlockchain.chain[1].data.amount = 1000000;

console.log(myBlockchain.isChainValid());