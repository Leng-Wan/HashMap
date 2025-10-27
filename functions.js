import { Node } from "./node.js";
export class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.size = 0;
        this.buckets = new Array(16);
    }
    
    hash(key) {
        let primeNumber = 31;
        let hashCode = 0;
        
        for(let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        return hashCode;
    }
    set(key,value)
    {
      const index = this.hash(key)
    if (index < 0 || index >= this.buckets.length) 
    {
      throw new Error("Trying to access index out of bounds");
    }

      //check if the linked list bucket is empty
      if(!this.buckets[index])
      {
        const node = new Node(key,value)
        this.buckets[index] = node
        this.size++
      }
      //if the linked list bucket is not empty
      else 
      {
        //if found in the linked list, update
       let current = this.buckets[index]
       while(current)
       {
         if(current.key === key)
         {
           current.value = value
           return
         }
         current = current.nextNode
       }
       //if not found in the linked list 
       const node = new Node(key,value)
       node.nextNode = this.buckets[index];
       this.buckets[index] = node
       this.size++
      }
      
      //check load factor after setting
      if(this.size / this.capacity >= this.loadFactor)
      {
        this.resize()
      }
      
    }
    get(key)
    {
      const index = this.hash(key)
      if (index < 0 || index >= this.buckets.length) 
    {
      throw new Error("Trying to access index out of bounds");
    }
      //check if that index is null, return null
      if(!this.buckets[index]) return null 
      
      let current = this.buckets[index]
      while(current)
      {
        if(current.key === key)
        {
          return current.value
        }
        current = current.nextNode
      }
      
      return null
    }
    
    has(key)
    {
      return this.get(key) !== null
    }
    
    remove(key)
    {
      const index = this.hash(key)
      if (index < 0 || index >= this.buckets.length) 
    {
      throw new Error("Trying to access index out of bounds");
    }
      //if empty list 
      if(!this.buckets[index]) return false
      
      //if it is the first item
      if(this.buckets[index].key === key)
      {
        this.buckets[index] = this.buckets[index].nextNode
        this.size--
        return true
      }
      
      //if the key is in the middle or end 
      let previous = this.buckets[index]
      let current = previous.nextNode
      
      while(current)
      {
        if(current.key === key)
        {
          previous.nextNode = current.nextNode
          this.size--
          return true
        }
        previous = current
        current = current.nextNode
      }
      return false
    }
    length()
    {
      return this.size
    }
    
    clear()
    {
      this.buckets = new Array(this.capacity)
      this.size = 0;
      return
    }
    
    keys()
    {
      let keys = []
      let current = null;
      
      for(let i=0; i<this.buckets.length; i++)
      {
        current = this.buckets[i]
        while(current)
        {
          keys.push(current.key)
          current = current.nextNode
        }
      }
      return keys
      
    }
    
    values()
    {
      let values = []
      let current = null;
      
      for(let i=0; i<this.buckets.length; i++)
      {
        current = this.buckets[i]
        while(current)
        {
          values.push(current.value)
          current = current.nextNode
        }
      }
      return values
      
    }
    entries()
    {
      let items = []
      let current = null;
       for(let i=0; i<this.buckets.length; i++)
      {
        current = this.buckets[i]
        while(current)
        {
          items.push([current.key,current.value])
          current = current.nextNode
        }
      }
      return items
    }
    
    resize()
    {
      const oldBuckets = this.buckets
      this.capacity = this.capacity * 2
      this.buckets = new Array(this.capacity)
      this.size = 0;
      let current = null
      
      for(let i=0; i<oldBuckets.length; i++)
      {
        current = oldBuckets[i]
        while(current)
        {
          this.set(current.key,current.value)
          current = current.nextNode
        }
      }
      return
    }
    
}
